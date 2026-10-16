#!/usr/bin/env node
/**
 * Dependency-execution inventory (M4 of Aiyo28/sulus#16).
 *
 * Prints every installed dependency that requests an install script — the
 * `execution set`. That set, not the dependency list, is what an install-time
 * supply-chain attack needs: the payload rides a lifecycle hook in a package
 * you already trust and already pinned.
 *
 * This is the review input for the `allowScripts` gate. Read its output, decide
 * per entry, then write PINNED approvals (`pkg@1.2.3`). Never `--all`, never
 * `--no-allow-scripts-pin` — a name-only entry is valid for every future version
 * of that package, which is exactly the path a maintainer takeover uses.
 *
 * Zero dependencies, by design: a tool whose job is reducing dependency trust
 * does not get to add dependencies. Node stdlib only.
 *
 * Usage:
 *   npm run deps:install-scripts
 *   npm run deps:install-scripts -- --selftest
 *   npm run deps:install-scripts -- --all
 *   npm run deps:install-scripts -- --json
 *
 * Exit codes: 0 ok · 1 selftest failed · 2 node_modules missing
 */

import { readdir, readFile, mkdtemp, mkdir, writeFile, rm, access } from 'node:fs/promises'
import { join, sep, dirname } from 'node:path'
import { tmpdir } from 'node:os'
import { pathToFileURL } from 'node:url'

/** The lifecycle hooks npm executes during install. */
const INSTALL_HOOKS = ['preinstall', 'install', 'postinstall', 'prepare']

/**
 * `prepare` only runs for non-registry sources (git/remote/local deps), so it is
 * reported but flagged — it is a weaker signal than the other three.
 */
const CONDITIONAL_HOOKS = new Set(['prepare'])

/**
 * npm's own package-name rules, loosely: lowercase, optional scope, no control
 * characters. A name that fails this is not necessarily malicious, but it is
 * never routine, and the report flags it rather than printing it unremarkably.
 */
const NPM_NAME_RE = /^(?:@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/

/**
 * Package metadata is attacker-controlled — that is the entire premise of this
 * tool — so it is never printed raw. A name carrying ANSI escapes or carriage
 * returns could redraw the very report a human reads to decide what may execute
 * code, e.g. hiding its own line or forging an "approved" marker.
 */
function sanitize(value) {
  return String(value).replace(
    /[\u0000-\u001f\u007f-\u009f]/g,
    (c) => `\\x${c.charCodeAt(0).toString(16).padStart(2, '0')}`,
  )
}

/** @typedef {{ name: string, version: string, hooks: string[] }} ExecEntry */

/**
 * Collect every package manifest under a node_modules directory, including
 * scoped packages and nested node_modules (transitive deps live there, and
 * esbuild is transitive via vite — a non-recursive walk would miss the only
 * real entry in this repo).
 *
 * Walks node_modules only. Never the repo tree: `.worktrees/` and `.claude/`
 * hold full checkouts, and a tree walk reads the same source three times
 * (that defect already cost this repo a bogus lint count — see [E]#9779).
 */
async function collectManifests(nodeModulesDir) {
  /** @type {string[]} */
  const manifests = []

  async function walk(dir) {
    /** @type {import('node:fs').Dirent[]} */
    let entries
    try {
      entries = await readdir(dir, { withFileTypes: true })
    } catch {
      return // unreadable or vanished mid-walk; a missing dir is not a finding
    }

    for (const entry of entries) {
      // `.bin` holds symlinked executables, `.package-lock.json` is metadata.
      if (entry.name.startsWith('.')) continue
      // isDirectory() is false for pnpm/npm symlinked packages, so accept both.
      if (!entry.isDirectory() && !entry.isSymbolicLink()) continue

      const full = join(dir, entry.name)

      // A scope directory (@scope) holds packages, not a package itself.
      if (entry.name.startsWith('@')) {
        await walk(full)
        continue
      }

      manifests.push(join(full, 'package.json'))
      // Transitive deps nest their own node_modules.
      await walk(join(full, 'node_modules'))
    }
  }

  await walk(nodeModulesDir)
  return manifests
}

/**
 * Read one manifest and return an entry if it requests an install script.
 * Returns null for manifests that are absent, unparseable, or script-free —
 * all three are the same answer to the only question being asked.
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
  // Reading `scripts` alone therefore reports a native-build package as
  // script-free — a false negative in the one tool meant to enumerate
  // install-time execution, which would silently drop it from the allowlist
  // review. Fail-open in a detector is worse than no detector.
  let implicitGyp = false
  if (!hooks.includes('install') && !hooks.includes('preinstall')) {
    const pkgDir = dirname(manifestPath)
    try {
      await access(join(pkgDir, 'binding.gyp'))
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
  }
}

/**
 * Stable, sorted, one line per entry. This is the allowlist review surface, so
 * the format is the contract: `name@version  (hooks)`.
 */
function formatReport(entries, { showConditional = false } = {}) {
  const deduped = new Map()
  for (const entry of entries) {
    const key = `${entry.name}@${entry.version}`
    const existing = deduped.get(key)
    if (existing) {
      // Same package+version reached twice in the tree; union the hooks.
      existing.hooks = [...new Set([...existing.hooks, ...entry.hooks])].sort(
        (a, b) => INSTALL_HOOKS.indexOf(a) - INSTALL_HOOKS.indexOf(b),
      )
      existing.implicitGyp = existing.implicitGyp || entry.implicitGyp
      existing.nameLooksOdd = existing.nameLooksOdd || entry.nameLooksOdd
    } else {
      deduped.set(key, { ...entry })
    }
  }

  const byName = (a, b) => a.name.localeCompare(b.name) || a.version.localeCompare(b.version)
  const all = [...deduped.values()].sort(byName)

  // The split IS the review surface. npm runs `prepare` only for git/remote/local
  // sources, so on a registry install those entries execute nothing — and in this
  // repo they outnumber the real ones 29 to 1. Listing both classes together buries
  // the one line that needs a decision under 29 that do not.
  const unconditional = all.filter((e) => e.hooks.some((h) => !CONDITIONAL_HOOKS.has(h)))
  const conditional = all.filter((e) => e.hooks.every((h) => CONDITIONAL_HOOKS.has(h)))

  const render = (entry) => {
    const hooks = entry.hooks.join(', ')
    const notes = [
      entry.implicitGyp ? 'implicit: node-gyp rebuild, no declared script' : null,
      entry.nameLooksOdd ? 'NAME IS NOT A VALID npm PACKAGE NAME — inspect before approving' : null,
    ].filter(Boolean)
    const suffix = notes.length ? `  [${notes.join('; ')}]` : ''
    return `  ${sanitize(entry.name)}@${sanitize(entry.version)}  (${hooks})${suffix}`
  }
  const out = []

  if (unconditional.length === 0) {
    out.push('Execution set is EMPTY — no installed dependency runs a script on a registry install.')
  } else {
    out.push(`RUNS ON EVERY INSTALL — ${unconditional.length} package(s), review each:`)
    out.push('')
    out.push(...unconditional.map(render))
    out.push('')
    out.push('Approve each as a PINNED entry (pkg@1.2.3) in package.json#allowScripts.')
    out.push('Never `approve-scripts --all`, never `--no-allow-scripts-pin` — a name-only')
    out.push('entry is valid for every future version, which is the takeover path.')
  }

  if (conditional.length > 0) {
    out.push('')
    if (showConditional) {
      out.push(`CONDITIONAL — ${conditional.length} package(s) declare \`prepare\` only:`)
      out.push('')
      out.push(...conditional.map(render))
      out.push('')
      out.push('npm runs `prepare` for git/remote/local dependencies, not registry installs.')
      out.push('No decision needed while every dependency resolves from the registry.')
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
 * Build a throwaway fixture with a known install script and assert the walk
 * finds it. This exists so the script is verifiable in a repo with no test
 * runner — adding one here would mean adding dependencies to a tool built to
 * reduce dependency trust.
 */
async function runSelfTest() {
  const root = await mkdtemp(join(tmpdir(), 'install-scripts-report-'))
  const checks = []

  try {
    const nm = join(root, 'node_modules')

    // Plain package WITH a postinstall — must be found.
    await mkdir(join(nm, 'with-hook'), { recursive: true })
    await writeFile(
      join(nm, 'with-hook', 'package.json'),
      JSON.stringify({ name: 'with-hook', version: '1.0.0', scripts: { postinstall: 'node x.js' } }),
    )

    // Package with only a non-install script — must NOT be found.
    await mkdir(join(nm, 'no-hook'), { recursive: true })
    await writeFile(
      join(nm, 'no-hook', 'package.json'),
      JSON.stringify({ name: 'no-hook', version: '2.0.0', scripts: { build: 'tsc' } }),
    )

    // Scoped package with a preinstall — must be found, name kept intact.
    await mkdir(join(nm, '@scope', 'scoped'), { recursive: true })
    await writeFile(
      join(nm, '@scope', 'scoped', 'package.json'),
      JSON.stringify({ name: '@scope/scoped', version: '3.0.0', scripts: { preinstall: 'sh y.sh' } }),
    )

    // NESTED transitive dep with an install hook — the case a shallow walk
    // misses, and the case that actually matters here (esbuild via vite).
    await mkdir(join(nm, 'parent', 'node_modules', 'nested'), { recursive: true })
    await writeFile(
      join(nm, 'parent', 'package.json'),
      JSON.stringify({ name: 'parent', version: '4.0.0' }),
    )
    await writeFile(
      join(nm, 'parent', 'node_modules', 'nested', 'package.json'),
      JSON.stringify({ name: 'nested', version: '5.0.0', scripts: { install: 'make' } }),
    )

    // Unparseable manifest — must be skipped, not crash the run.
    await mkdir(join(nm, 'broken'), { recursive: true })
    await writeFile(join(nm, 'broken', 'package.json'), '{ not json')

    // IMPLICIT node-gyp hook: binding.gyp present, NO declared install script.
    // npm defaults `install` to `node-gyp rebuild` here, so a scripts-only read
    // reports this package as safe. Regression fixture for that fail-open.
    await mkdir(join(nm, 'native-implicit'), { recursive: true })
    await writeFile(
      join(nm, 'native-implicit', 'package.json'),
      JSON.stringify({ name: 'native-implicit', version: '6.0.0' }),
    )
    await writeFile(join(nm, 'native-implicit', 'binding.gyp'), '{ "targets": [] }')

    // binding.gyp AND an explicit preinstall: the declared hook wins, and the
    // entry must NOT be marked implicit.
    await mkdir(join(nm, 'native-explicit'), { recursive: true })
    await writeFile(
      join(nm, 'native-explicit', 'package.json'),
      JSON.stringify({
        name: 'native-explicit',
        version: '7.0.0',
        scripts: { preinstall: 'node-gyp rebuild' },
      }),
    )
    await writeFile(join(nm, 'native-explicit', 'binding.gyp'), '{ "targets": [] }')

    // Hostile metadata: ANSI escape + carriage return in the name, which could
    // redraw the report a human reads to decide what may execute code.
    await mkdir(join(nm, 'hostile'), { recursive: true })
    await writeFile(
      join(nm, 'hostile', 'package.json'),
      JSON.stringify({
        name: 'evil\u001b[2K\rapproved',
        version: '1.0.0',
        scripts: { postinstall: 'node x.js' },
      }),
    )

    const manifests = await collectManifests(nm)
    const entries = (await Promise.all(manifests.map(readLifecycleScripts))).filter(Boolean)
    const found = new Set(entries.map((e) => `${e.name}@${e.version}`))

    checks.push(['finds a postinstall', found.has('with-hook@1.0.0')])
    checks.push(['ignores non-install scripts', !found.has('no-hook@2.0.0')])
    checks.push(['finds scoped packages', found.has('@scope/scoped@3.0.0')])
    checks.push(['finds NESTED transitive deps', found.has('nested@5.0.0')])
    checks.push(['ignores hook-free parents', !found.has('parent@4.0.0')])
    checks.push(['survives an unparseable manifest', entries.length === 6])

    const gypImplicit = entries.find((e) => e.name === 'native-implicit')
    checks.push([
      'finds the IMPLICIT node-gyp install hook (binding.gyp, no script)',
      Boolean(gypImplicit) && gypImplicit.hooks.includes('install') && gypImplicit.implicitGyp,
    ])

    const gypExplicit = entries.find((e) => e.name === 'native-explicit')
    checks.push([
      'does not mark a declared hook as implicit',
      Boolean(gypExplicit) && gypExplicit.hooks.includes('preinstall') && !gypExplicit.implicitGyp,
    ])

    const hostile = entries.find((e) => e.name.startsWith('evil'))
    const hostileLine = formatReport(entries)
    checks.push([
      'strips control characters from hostile metadata',
      Boolean(hostile) && !/[\u0000-\u0009\u000b-\u001f]/.test(hostileLine),
    ])
    checks.push([
      'flags a name that is not a valid npm package name',
      Boolean(hostile) && hostile.nameLooksOdd && /NOT A VALID/.test(hostileLine),
    ])
    checks.push([
      'report names the package and version',
      formatReport(entries).includes('with-hook@1.0.0'),
    ])
    checks.push([
      'empty set reports as empty',
      formatReport([]).includes('EMPTY'),
    ])
  } finally {
    await rm(root, { recursive: true, force: true })
  }

  for (const [label, ok] of checks) {
    console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${label}`)
  }

  const failed = checks.filter(([, ok]) => !ok).length
  console.log(
    failed === 0
      ? `\nselftest: ${checks.length}/${checks.length} passed`
      : `\nselftest: ${failed} of ${checks.length} FAILED`,
  )
  return failed === 0
}

async function main(argv) {
  if (argv.includes('--selftest')) {
    console.log('install-scripts-report --selftest\n')
    return (await runSelfTest()) ? 0 : 1
  }

  const nodeModulesDir = join(process.cwd(), 'node_modules')
  const manifests = await collectManifests(nodeModulesDir)

  if (manifests.length === 0) {
    console.error(
      'No node_modules found. Run `npm ci` first — this reports what IS installed,\n' +
        'not what the lockfile would install.',
    )
    return 2
  }

  const entries = (await Promise.all(manifests.map(readLifecycleScripts))).filter(Boolean)

  if (argv.includes('--json')) {
    console.log(JSON.stringify(entries, null, 2))
    return 0
  }

  console.log(formatReport(entries, { showConditional: argv.includes('--all') }))
  console.log(`\nScanned ${manifests.length} installed package(s).`)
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

export { collectManifests, readLifecycleScripts, formatReport, runSelfTest, INSTALL_HOOKS }
