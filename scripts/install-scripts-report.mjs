#!/usr/bin/env node
/**
 * Dependency-execution inventory (M4 of Aiyo28/sulus#16).
 *
 * Prints the `execution set` — the dependencies permitted to run code during
 * install. That set, not the dependency list, is what an install-time
 * supply-chain attack needs: the payload rides a lifecycle hook in a package
 * you already trust and already pinned.
 *
 * This is the review input for the `allowScripts` gate. Read its output, decide
 * per entry, then write PINNED approvals (`pkg@1.2.3`). Never `--all`, never
 * `--no-allow-scripts-pin` — a name-only entry is valid for every future version
 * of that package, which is exactly the path a maintainer takeover uses.
 *
 * TWO SOURCES, ON PURPOSE.
 *
 *   1. `package-lock.json` -> `hasInstallScript: true`. AUTHORITATIVE: this is the
 *      field npm itself consults when deciding what to block, it is committed so
 *      it shows up in a diff, and it needs no node_modules at all.
 *   2. A walk of installed `node_modules` manifests. A CONTROL QUERY, not a
 *      second opinion — it exists so a short or zero-hit answer from source 1
 *      cannot pass unnoticed.
 *
 * They disagree in both directions, and the disagreement is the finding:
 *   - lockfile-only: fsevents@2.3.3 ships a prebuilt binary, so the INSTALLED
 *     package.json has no install hook and no binding.gyp. npm derives
 *     `hasInstallScript` from registry metadata, which keeps the flag. A tree
 *     walk cannot see it. Measured here 2026-10-16: the walk found 1 of the 2
 *     packages npm 12 actually blocked.
 *   - installed-only: a package placed by something other than this lockfile, or
 *     a non-registry dep whose implicit `node-gyp rebuild` the lock never recorded.
 *
 * Zero dependencies, by design: a tool whose job is reducing dependency trust
 * does not get to add dependencies. Node stdlib only.
 *
 * Usage:
 *   npm run deps:install-scripts
 *   npm run deps:install-scripts -- --all        # also list prepare-only entries
 *   npm run deps:install-scripts -- --json
 *   npm run deps:install-scripts -- --selftest
 *
 * Exit codes: 0 ok · 1 selftest failed · 2 no lockfile and no node_modules
 */

import { readdir, readFile, mkdtemp, mkdir, writeFile, rm, access } from 'node:fs/promises'
import { join, sep, dirname } from 'node:path'
import { tmpdir } from 'node:os'
import { pathToFileURL } from 'node:url'

/** The lifecycle hooks npm executes during install. */
const INSTALL_HOOKS = ['preinstall', 'install', 'postinstall', 'prepare']

/**
 * `prepare` runs only for non-registry sources (git/remote/local deps), so on a
 * registry install it executes nothing. Reported, but held apart from the
 * entries that need a decision.
 */
const CONDITIONAL_HOOKS = new Set(['prepare'])

/** What the lockfile can say: a hook exists, but not which one. */
const UNSPECIFIED_HOOK = 'install scripts present'

/**
 * npm's package-name rules, loosely: lowercase, optional scope, no control
 * characters. A name that fails this is not necessarily malicious, but it is
 * never routine, and the report flags it rather than printing it unremarkably.
 */
const NPM_NAME_RE = /^(?:@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/

/**
 * Package metadata is attacker-controlled — that is this tool's whole premise —
 * so it is never printed raw. A name carrying ANSI escapes or a carriage return
 * could redraw the very report a human reads to decide what may execute code:
 * hide its own line, or forge an approved marker.
 */
function sanitize(value) {
  return String(value).replace(
    /[\u0000-\u001f\u007f-\u009f]/g,
    (c) => `\\x${c.charCodeAt(0).toString(16).padStart(2, '0')}`,
  )
}

/**
 * @typedef {object} ExecEntry
 * @property {string}   name
 * @property {string}   version
 * @property {string[]} hooks
 * @property {boolean}  implicitGyp    install hook inferred from binding.gyp
 * @property {boolean}  nameLooksOdd   name fails npm's own naming rules
 * @property {boolean}  optional       optional / platform-gated in the lockfile
 * @property {string[]} seenIn         'lockfile' and/or 'installed'
 */

const entryKey = (entry) => `${entry.name}@${entry.version}`

/** Lockfile keys look like `node_modules/a/node_modules/@scope/b`. */
function nameFromLockKey(key) {
  const marker = 'node_modules/'
  const at = key.lastIndexOf(marker)
  return at === -1 ? key : key.slice(at + marker.length)
}

/**
 * AUTHORITATIVE source. Reads `hasInstallScript` from a v2/v3 lockfile.
 *
 * The lockfile does not record WHICH hook, only that one exists, so `hooks` is
 * reported as UNSPECIFIED_HOOK. That is npm's own granularity here — naming a
 * specific hook would be a detail this source cannot support.
 */
async function readLockfileExecutionSet(lockPath) {
  let raw
  try {
    raw = await readFile(lockPath, 'utf8')
  } catch {
    return []
  }

  let lock
  try {
    lock = JSON.parse(raw)
  } catch {
    return []
  }

  const packages = lock?.packages
  if (!packages || typeof packages !== 'object') return []

  /** @type {ExecEntry[]} */
  const entries = []
  for (const [key, meta] of Object.entries(packages)) {
    if (!meta || meta.hasInstallScript !== true) continue
    const name = typeof meta.name === 'string' && meta.name ? meta.name : nameFromLockKey(key)
    entries.push({
      name,
      version: typeof meta.version === 'string' && meta.version ? meta.version : '<no version>',
      hooks: [UNSPECIFIED_HOOK],
      implicitGyp: false,
      nameLooksOdd: !NPM_NAME_RE.test(name),
      optional: meta.optional === true,
      seenIn: ['lockfile'],
    })
  }
  return entries
}

/**
 * Collect every package manifest under a node_modules directory, including
 * scoped packages and nested node_modules (transitive deps live there, and
 * esbuild is transitive via vite — a non-recursive walk would miss it).
 *
 * Walks node_modules only. Never the repo tree: `.worktrees/` and `.claude/`
 * hold full checkouts, and a tree walk reads the same source three times
 * (that defect already cost this repo a bogus lint count — see [E]#9779).
 */
async function collectManifests(nodeModulesDir) {
  /** @type {string[]} */
  const manifests = []

  async function walk(dir) {
    let dirEntries
    try {
      dirEntries = await readdir(dir, { withFileTypes: true })
    } catch {
      return // unreadable or vanished mid-walk; a missing dir is not a finding
    }

    for (const dirEntry of dirEntries) {
      // `.bin` holds symlinked executables, `.package-lock.json` is metadata.
      if (dirEntry.name.startsWith('.')) continue
      // isDirectory() is false for pnpm/npm symlinked packages, so accept both.
      if (!dirEntry.isDirectory() && !dirEntry.isSymbolicLink()) continue

      const full = join(dir, dirEntry.name)

      // A scope directory (@scope) holds packages, not a package itself.
      if (dirEntry.name.startsWith('@')) {
        await walk(full)
        continue
      }

      manifests.push(join(full, 'package.json'))
      await walk(join(full, 'node_modules'))
    }
  }

  await walk(nodeModulesDir)
  return manifests
}

/**
 * CONTROL QUERY source. Read one installed manifest; return an entry if it
 * requests an install script.
 */
async function readLifecycleScripts(manifestPath) {
  let raw
  try {
    raw = await readFile(manifestPath, 'utf8')
  } catch {
    return null
  }

  let pkg
  try {
    pkg = JSON.parse(raw)
  } catch {
    return null
  }

  const scripts = typeof pkg?.scripts === 'object' && pkg.scripts !== null ? pkg.scripts : {}

  const hooks = INSTALL_HOOKS.filter(
    (hook) => typeof scripts[hook] === 'string' && scripts[hook].trim() !== '',
  )

  // IMPLICIT install hook. npm defaults `install` to `node-gyp rebuild` when a
  // package ships binding.gyp and declares neither `install` nor `preinstall`.
  // Reading `scripts` alone reports such a package as script-free — a false
  // negative in the one tool meant to enumerate install-time execution.
  let implicitGyp = false
  if (!hooks.includes('install') && !hooks.includes('preinstall')) {
    try {
      await access(join(dirname(manifestPath), 'binding.gyp'))
      hooks.push('install')
      implicitGyp = true
    } catch {
      // No binding.gyp: nothing implicit to report.
    }
  }

  if (hooks.length === 0) return null
  hooks.sort((a, b) => INSTALL_HOOKS.indexOf(a) - INSTALL_HOOKS.indexOf(b))

  // Fall back to the path when a manifest omits `name` — an unnamed package
  // that runs code at install time is the last thing to drop from a report.
  const name =
    typeof pkg.name === 'string' && pkg.name
      ? pkg.name
      : manifestPath.split(sep).slice(-2, -1)[0] || '<unnamed>'

  return {
    name,
    version: typeof pkg.version === 'string' && pkg.version ? pkg.version : '<no version>',
    hooks,
    implicitGyp,
    nameLooksOdd: !NPM_NAME_RE.test(name),
    optional: false,
    seenIn: ['installed'],
  }
}

/**
 * Merge the two sources by name@version, recording which source saw each entry.
 * Nothing is dropped: an entry present in only one source keeps that fact, and
 * the report surfaces it.
 */
function reconcile(lockEntries, installedEntries) {
  /** @type {Map<string, ExecEntry>} */
  const merged = new Map()

  for (const entry of [...lockEntries, ...installedEntries]) {
    const key = entryKey(entry)
    const existing = merged.get(key)
    if (!existing) {
      merged.set(key, { ...entry, hooks: [...entry.hooks], seenIn: [...entry.seenIn] })
      continue
    }
    // Prefer the installed scan's concrete hook names over the lockfile's
    // placeholder, which carries no hook detail.
    const union = [
      ...new Set(
        [...existing.hooks, ...entry.hooks].filter((h) => h !== UNSPECIFIED_HOOK),
      ),
    ]
    existing.hooks = union.length
      ? union.sort((a, b) => INSTALL_HOOKS.indexOf(a) - INSTALL_HOOKS.indexOf(b))
      : [UNSPECIFIED_HOOK]
    existing.implicitGyp = existing.implicitGyp || entry.implicitGyp
    existing.nameLooksOdd = existing.nameLooksOdd || entry.nameLooksOdd
    existing.optional = existing.optional || entry.optional
    existing.seenIn = [...new Set([...existing.seenIn, ...entry.seenIn])]
  }

  return [...merged.values()].sort(
    (a, b) => a.name.localeCompare(b.name) || a.version.localeCompare(b.version),
  )
}

/**
 * Decision state for one entry, read from package.json#allowScripts.
 *
 * A NAME-ONLY approval is called out loudly: it covers every future version of
 * that package, so it survives a maintainer takeover of the next release. That
 * is the single failure mode this whole gate exists to prevent, and it is
 * invisible unless something says it out loud.
 */
function decisionFor(entry, allowScripts) {
  const pinned = allowScripts[`${entry.name}@${entry.version}`]
  const byName = allowScripts[entry.name]
  if (pinned === true) return { label: 'approved (pinned)', decided: true }
  if (pinned === false) return { label: 'denied (pinned)', decided: true }
  if (byName === true) {
    return {
      label: 'approved NAME-ONLY — covers every future version, re-pin it',
      decided: true,
    }
  }
  if (byName === false) return { label: 'denied', decided: true }
  return { label: 'UNREVIEWED', decided: false }
}

function renderEntry(entry, allowScripts = {}) {
  const decision = decisionFor(entry, allowScripts)
  const notes = [
    decision.label,
    entry.implicitGyp ? 'implicit: node-gyp rebuild, no declared script' : null,
    entry.optional ? 'optional / platform-gated' : null,
    entry.seenIn.length === 1 && entry.seenIn[0] === 'lockfile'
      ? 'lockfile only — invisible in the installed tree'
      : null,
    entry.seenIn.length === 1 && entry.seenIn[0] === 'installed'
      ? 'installed only — NOT in the lockfile, check why'
      : null,
    entry.nameLooksOdd ? 'NAME IS NOT A VALID npm PACKAGE NAME — inspect before approving' : null,
  ].filter(Boolean)
  const suffix = notes.length ? `  [${notes.join('; ')}]` : ''
  return `  ${sanitize(entry.name)}@${sanitize(entry.version)}  (${entry.hooks.join(', ')})${suffix}`
}

/**
 * The class split IS the review surface. npm runs `prepare` only for
 * git/remote/local sources, so on a registry install those entries execute
 * nothing — and here they outnumber the real ones ~28 to 2. Listing both classes
 * together buries the lines that need a decision under the ones that do not.
 */
function formatReport(entries, { showConditional = false, sources = [], allowScripts = {} } = {}) {
  const unconditional = entries.filter((e) => e.hooks.some((h) => !CONDITIONAL_HOOKS.has(h)))
  const conditional = entries.filter((e) => e.hooks.every((h) => CONDITIONAL_HOOKS.has(h)))

  const out = []
  if (sources.length) out.push(`Sources: ${sources.join(' + ')}`, '')

  if (unconditional.length === 0) {
    out.push('Execution set is EMPTY — nothing runs a script on a registry install.')
  } else {
    const undecided = unconditional.filter((e) => !decisionFor(e, allowScripts).decided).length
    out.push(
      undecided === 0
        ? `RUNS ON EVERY INSTALL — ${unconditional.length} package(s), all decided:`
        : `RUNS ON EVERY INSTALL — ${unconditional.length} package(s), ${undecided} UNREVIEWED:`,
    )
    out.push('')
    out.push(...unconditional.map((e) => renderEntry(e, allowScripts)))
    // Only ask for a decision that is actually outstanding. Repeating the rule
    // under a fully-decided list trains the reader to skip the block.
    if (undecided > 0) {
      out.push('')
      out.push('Approve each as a PINNED entry (pkg@1.2.3) in package.json#allowScripts.')
      out.push('Never `approve-scripts --all`, never `--no-allow-scripts-pin` — a name-only')
      out.push('entry is valid for every future version, which is the takeover path.')
    }
  }

  // A source that saw something the other missed is the finding, not a footnote.
  const disagreements = unconditional.filter((e) => e.seenIn.length === 1)
  if (disagreements.length > 0 && sources.length === 2) {
    out.push('')
    out.push(`SOURCES DISAGREE on ${disagreements.length} entry(ies) — see the notes above.`)
    out.push('The lockfile is authoritative for what npm blocks: it derives hasInstallScript')
    out.push('from registry metadata, which a walk of the installed tree cannot see.')
    out.push('An installed-only entry is the opposite case and is worth a look.')
  }

  if (conditional.length > 0) {
    out.push('')
    if (showConditional) {
      out.push(`CONDITIONAL — ${conditional.length} package(s) declare \`prepare\` only:`)
      out.push('')
      out.push(...conditional.map((e) => renderEntry(e, allowScripts)))
      out.push('')
      out.push('npm runs `prepare` for git/remote/local dependencies, not registry installs.')
    } else {
      out.push(
        `CONDITIONAL — ${conditional.length} package(s) declare \`prepare\` only; npm does not run it`,
      )
      out.push('on a registry install, so none needs a decision today. Re-run with --all to list them.')
      out.push('They become live the moment a git, remote or local dependency is added.')
    }
  }

  return out.join('\n')
}

/**
 * Fixture checks. These live in the script rather than in a test file because
 * isl-website carries the same script and has no test runner — and adding one
 * to a tool built to reduce dependency trust would defeat it.
 */
async function runSelfTest() {
  const root = await mkdtemp(join(tmpdir(), 'install-scripts-report-'))
  const checks = []

  try {
    const nm = join(root, 'node_modules')
    const writePkg = async (dir, pkg) => {
      await mkdir(dir, { recursive: true })
      await writeFile(join(dir, 'package.json'), JSON.stringify(pkg))
    }

    // Plain package WITH a postinstall — must be found.
    await writePkg(join(nm, 'with-hook'), {
      name: 'with-hook',
      version: '1.0.0',
      scripts: { postinstall: 'node x.js' },
    })
    // Only a non-install script — must NOT be found.
    await writePkg(join(nm, 'no-hook'), {
      name: 'no-hook',
      version: '2.0.0',
      scripts: { build: 'tsc' },
    })
    // Scoped package with a preinstall — found, name intact.
    await writePkg(join(nm, '@scope', 'scoped'), {
      name: '@scope/scoped',
      version: '3.0.0',
      scripts: { preinstall: 'sh y.sh' },
    })
    // NESTED transitive dep — the case a shallow walk misses (esbuild via vite).
    await writePkg(join(nm, 'parent'), { name: 'parent', version: '4.0.0' })
    await writePkg(join(nm, 'parent', 'node_modules', 'nested'), {
      name: 'nested',
      version: '5.0.0',
      scripts: { install: 'make' },
    })
    // Unparseable manifest — skipped, does not crash the run.
    await mkdir(join(nm, 'broken'), { recursive: true })
    await writeFile(join(nm, 'broken', 'package.json'), '{ not json')
    // IMPLICIT node-gyp hook: binding.gyp, no declared install script.
    await writePkg(join(nm, 'native-implicit'), { name: 'native-implicit', version: '6.0.0' })
    await writeFile(join(nm, 'native-implicit', 'binding.gyp'), '{ "targets": [] }')
    // binding.gyp AND a declared preinstall: declared wins, not marked implicit.
    await writePkg(join(nm, 'native-explicit'), {
      name: 'native-explicit',
      version: '7.0.0',
      scripts: { preinstall: 'node-gyp rebuild' },
    })
    await writeFile(join(nm, 'native-explicit', 'binding.gyp'), '{ "targets": [] }')
    // Hostile metadata: ANSI escape + carriage return in the name.
    await writePkg(join(nm, 'hostile'), {
      name: 'evil\u001b[2K\rapproved',
      version: '1.0.0',
      scripts: { postinstall: 'node x.js' },
    })

    // Lockfile fixture. `prebuilt` is the fsevents shape: flagged in the lock,
    // invisible in the installed tree. `with-hook` overlaps both sources.
    await writeFile(
      join(root, 'package-lock.json'),
      JSON.stringify({
        lockfileVersion: 3,
        packages: {
          '': { name: 'fixture' },
          'node_modules/with-hook': { version: '1.0.0', hasInstallScript: true },
          'node_modules/prebuilt': { version: '9.9.9', hasInstallScript: true, optional: true },
          'node_modules/quiet': { version: '1.0.0' },
        },
      }),
    )

    const lockEntries = await readLockfileExecutionSet(join(root, 'package-lock.json'))
    const manifests = await collectManifests(nm)
    const installed = (await Promise.all(manifests.map(readLifecycleScripts))).filter(Boolean)
    const all = reconcile(lockEntries, installed)
    const byKey = new Map(all.map((e) => [entryKey(e), e]))
    const report = formatReport(all, { sources: ['lockfile', 'installed tree'] })

    checks.push(['installed scan finds a postinstall', byKey.has('with-hook@1.0.0')])
    checks.push(['installed scan ignores non-install scripts', !byKey.has('no-hook@2.0.0')])
    checks.push(['finds scoped packages', byKey.has('@scope/scoped@3.0.0')])
    checks.push(['finds NESTED transitive deps', byKey.has('nested@5.0.0')])
    checks.push(['ignores hook-free parents', !byKey.has('parent@4.0.0')])
    checks.push(['survives an unparseable manifest', installed.length === 6])

    const gypImplicit = byKey.get('native-implicit@6.0.0')
    checks.push([
      'finds the IMPLICIT node-gyp hook (binding.gyp, no script)',
      Boolean(gypImplicit) && gypImplicit.hooks.includes('install') && gypImplicit.implicitGyp,
    ])
    const gypExplicit = byKey.get('native-explicit@7.0.0')
    checks.push([
      'does not mark a declared hook as implicit',
      Boolean(gypExplicit) && !gypExplicit.implicitGyp,
    ])

    const hostile = all.find((e) => e.name.startsWith('evil'))
    checks.push([
      'strips control characters from hostile metadata',
      Boolean(hostile) && !/[\u0000-\u0009\u000b-\u001f]/.test(report),
    ])
    checks.push([
      'flags a name that is not a valid npm package name',
      Boolean(hostile) && hostile.nameLooksOdd && /NOT A VALID/.test(report),
    ])

    // The fsevents regression: lockfile-only, invisible to the tree walk.
    const prebuilt = byKey.get('prebuilt@9.9.9')
    checks.push([
      'LOCKFILE catches a prebuilt dep the installed tree hides (fsevents case)',
      Boolean(prebuilt) && prebuilt.seenIn.join() === 'lockfile',
    ])
    checks.push([
      'marks a lockfile-only entry as optional / platform-gated',
      Boolean(prebuilt) && prebuilt.optional,
    ])
    checks.push(['report names the source disagreement', /SOURCES DISAGREE/.test(report)])

    const overlap = byKey.get('with-hook@1.0.0')
    checks.push([
      'an entry in BOTH sources records both and keeps the concrete hook name',
      Boolean(overlap) && overlap.seenIn.length === 2 && overlap.hooks.includes('postinstall'),
    ])

    checks.push(['lockfile source alone finds 2 flagged packages', lockEntries.length === 2])

    // Decision annotation. The name-only warning is the N1 non-goal made visible.
    const decided = formatReport(all, {
      sources: ['lockfile', 'installed tree'],
      allowScripts: { 'with-hook@1.0.0': true, 'prebuilt': false },
    })
    checks.push(['marks a pinned approval as approved (pinned)', /approved \(pinned\)/.test(decided)])
    checks.push(['marks a denial as denied', /denied/.test(decided)])
    checks.push(['reports remaining UNREVIEWED entries in the heading', /UNREVIEWED:/.test(decided)])

    const nameOnly = formatReport(all, {
      sources: ['lockfile', 'installed tree'],
      allowScripts: { 'with-hook': true },
    })
    checks.push([
      'shouts about a NAME-ONLY approval covering future versions',
      /NAME-ONLY/.test(nameOnly),
    ])

    const allDecided = formatReport(
      all.filter((e) => e.name === 'with-hook'),
      { sources: ['lockfile', 'installed tree'], allowScripts: { 'with-hook@1.0.0': true } },
    )
    checks.push(['says "all decided" when nothing is unreviewed', /all decided/.test(allDecided)])
    checks.push(['empty set reports as empty', /EMPTY/.test(formatReport([]))])
  } finally {
    await rm(root, { recursive: true, force: true })
  }

  for (const [label, ok] of checks) console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${label}`)
  const failed = checks.filter(([, ok]) => !ok).length
  console.log(
    failed === 0
      ? `\nselftest: ${checks.length}/${checks.length} passed`
      : `\nselftest: ${failed} of ${checks.length} FAILED`,
  )
  return failed === 0
}

async function exists(path) {
  try {
    await access(path)
    return true
  } catch {
    return false
  }
}

async function main(argv) {
  if (argv.includes('--selftest')) {
    console.log('install-scripts-report --selftest\n')
    return (await runSelfTest()) ? 0 : 1
  }

  const cwd = process.cwd()
  const lockPath = join(cwd, 'package-lock.json')
  const lockEntries = await readLockfileExecutionSet(lockPath)
  const manifests = await collectManifests(join(cwd, 'node_modules'))
  const installed = (await Promise.all(manifests.map(readLifecycleScripts))).filter(Boolean)

  const sources = []
  if (await exists(lockPath)) sources.push('package-lock.json (authoritative)')
  if (manifests.length > 0) sources.push(`installed tree (${manifests.length} pkgs)`)

  if (sources.length === 0) {
    console.error(
      'No package-lock.json and no node_modules. Nothing to read.\n' +
        'The lockfile alone is enough — it does not need an install first.',
    )
    return 2
  }

  // The project's own decisions, so the report can say what is already settled
  // instead of asking for a review that already happened.
  let allowScripts = {}
  try {
    const own = JSON.parse(await readFile(join(cwd, 'package.json'), 'utf8'))
    if (own && typeof own.allowScripts === 'object' && own.allowScripts !== null) {
      allowScripts = own.allowScripts
    }
  } catch {
    // No readable package.json: every entry simply reads as UNREVIEWED.
  }

  const entries = reconcile(lockEntries, installed)

  if (argv.includes('--json')) {
    console.log(JSON.stringify(entries, null, 2))
    return 0
  }

  console.log(
    formatReport(entries, { showConditional: argv.includes('--all'), sources, allowScripts }),
  )
  return 0
}

// Run only when executed as a CLI. Importing this file (the vitest wrapper does)
// must not execute the report or call process.exit — a module that is both a CLI
// and a library has to say which one it is being used as.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2))
    .then((code) => process.exit(code))
    .catch((error) => {
      console.error(error)
      process.exit(1)
    })
}

export {
  collectManifests,
  readLifecycleScripts,
  readLockfileExecutionSet,
  reconcile,
  formatReport,
  runSelfTest,
  INSTALL_HOOKS,
}
