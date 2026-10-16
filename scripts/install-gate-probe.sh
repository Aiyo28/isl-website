#!/usr/bin/env bash
# Adversarial probe for the install-script gate (acceptance test for M1 of #16).
#
# Installs a throwaway local dependency whose `postinstall` writes a sentinel
# file, then reports whether it ran. This is the only check that tests the gate
# rather than the config file: asserting `allowScripts` exists in package.json
# proves a field was written, not that npm refused to execute anything.
#
# Everything happens in a fresh mktemp dir. It never touches this repo, never
# installs anything here, and cleans up after itself.
#
#   ./scripts/install-gate-probe.sh                  # report the current state
#   ./scripts/install-gate-probe.sh --expect-blocked # exit 1 unless blocked
#
# Expected result flips with the toolchain, which is the point:
#   npm 10.x  → SENTINEL PRESENT (gate absent). Recorded 2026-10-16 on npm 10.9.4.
#   npm 12.x  → SENTINEL ABSENT  (gate active). Run with --expect-blocked then.
#
# npm 12 needs Node ^22.22.2 || ^24.15.0 || >=26.0.0; this machine was on
# 22.22.0 when the probe was written, so the gate was unreachable, not unset.

set -euo pipefail

EXPECT_BLOCKED=0
[[ "${1:-}" == "--expect-blocked" ]] && EXPECT_BLOCKED=1

PROBE_DIR="$(mktemp -d "${TMPDIR:-/tmp}/install-gate-probe-XXXXXX")"
cleanup() { rm -rf "$PROBE_DIR"; }
trap cleanup EXIT

mkdir -p "$PROBE_DIR/app" "$PROBE_DIR/dep"
SENTINEL="$PROBE_DIR/SENTINEL"

# The hostile dependency. The payload is a file write — the real thing would
# read ~/.ssh and re-ship your packages, but the question both answer is the
# same: does arbitrary code run during install?
cat > "$PROBE_DIR/dep/package.json" <<'DEP'
{
  "name": "install-gate-probe-dep",
  "version": "1.0.0",
  "scripts": {
    "postinstall": "node -e \"require('fs').writeFileSync(process.env.PROBE_SENTINEL,'executed')\""
  }
}
DEP

cat > "$PROBE_DIR/app/package.json" <<APP
{
  "name": "install-gate-probe-app",
  "version": "1.0.0",
  "private": true,
  "dependencies": { "install-gate-probe-dep": "file:../dep" }
}
APP

echo "npm:  $(npm --version)"
echo "node: $(node --version)"
echo

PROBE_SENTINEL="$SENTINEL" npm --prefix "$PROBE_DIR/app" install \
  --silent --no-audit --no-fund >/dev/null 2>&1 || true

if [[ -f "$SENTINEL" ]]; then
  echo "SENTINEL PRESENT → the dependency's postinstall EXECUTED. Gate is ABSENT."
  if (( EXPECT_BLOCKED )); then
    echo
    echo "FAIL: expected the gate to block it."
    exit 1
  fi
  echo "(Expected on npm 10.x. Not a test failure — a statement of current exposure.)"
else
  echo "SENTINEL ABSENT → the postinstall was BLOCKED. Gate is ACTIVE."
fi
