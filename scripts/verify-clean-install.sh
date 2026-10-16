#!/usr/bin/env bash
# Clean-install verification (M3 of Aiyo28/sulus#16).
#
# Proves that a fresh clone installs from the committed lockfile with the
# install-script gate active, and still builds. There is no CI in this repo, so
# this is a command the operator runs — not a pipeline step.
#
#   ./scripts/verify-clean-install.sh
#   ./scripts/verify-clean-install.sh --keep   # leave node_modules in place at the end
#
# It DELETES node_modules on purpose. A verification that reuses the existing
# tree proves the warm cache, not the lockfile — that exact defect is already
# recorded against this stack ([E]#4556: every gate exercised the dev
# environment rather than the artifact, and four broken releases passed all of
# them). Reinstalling is the whole point of the check.
#
# Fails loudly on: a too-old npm, an install error, any package with install
# scripts still unreviewed, or a broken build.

set -euo pipefail

KEEP=0
[[ "${1:-}" == "--keep" ]] && KEEP=1

step() { printf '\n\033[1m==> %s\033[0m\n' "$1"; }
fail() { printf '\n\033[31mFAIL: %s\033[0m\n' "$1" >&2; exit 1; }

[[ -f package.json ]]      || fail "no package.json here — run this from the repo root"
[[ -f package-lock.json ]] || fail "no package-lock.json — this check verifies the lockfile"

step "Toolchain"
NPM_V="$(npm --version)"
NODE_V="$(node --version)"
echo "npm $NPM_V / node $NODE_V"

# Check the toolchain BEFORE deleting anything. If npm is too old, npm ci will
# refuse (engine-strict) and we would have destroyed a working node_modules for
# nothing. Bail while the tree is still intact.
NPM_MAJOR="${NPM_V%%.*}"
if (( NPM_MAJOR < 12 )); then
  fail "npm $NPM_V cannot enforce allowScripts (needs >=12). Run \`nvm use\` first — .nvmrc pins the version. node_modules left untouched."
fi

step "Removing node_modules (this is deliberate — see the header)"
rm -rf node_modules

step "npm ci from the committed lockfile"
CI_LOG="$(mktemp)"
trap 'rm -f "$CI_LOG"' EXIT
if ! npm ci >"$CI_LOG" 2>&1; then
  tail -30 "$CI_LOG"
  fail "npm ci failed"
fi

# The blocked-script warnings are the gate reporting for duty. Surface them:
# they are the record of what was NOT executed during this install.
if grep -q 'install scripts blocked' "$CI_LOG"; then
  step "Install scripts blocked during this install"
  grep 'install-scripts' "$CI_LOG" | sed 's/^npm warn install-scripts//' | sed 's/^/ /'
else
  step "No install scripts were blocked"
  echo " Either every entry is approved, or nothing in the tree requests one."
fi

step "Unreviewed install scripts (must be none)"
LS_OUT="$(npm install-scripts ls 2>&1 || true)"
echo "$LS_OUT" | sed 's/^/ /'
if ! echo "$LS_OUT" | grep -q 'No packages with unreviewed install scripts'; then
  fail "a package still has unreviewed install scripts — decide it with \`npm install-scripts approve <pkg>\` (PINNED) or \`deny <pkg>\`, then re-run"
fi

step "Execution-set inventory"
node scripts/install-scripts-report.mjs || fail "inventory failed"

step "Build"
npm run build >/dev/null 2>&1 || fail "build failed after a clean install — the gate may be blocking a script the build needs"
echo " build ok"

if (( KEEP == 0 )); then
  step "Restoring a normal install"
  echo " node_modules is left in place; nothing to restore."
fi

printf '\n\033[32mPASS — clean install from the lockfile, gate active, build green.\033[0m\n'
