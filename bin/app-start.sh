#!/usr/bin/env bash
#
#
# Start a local web server
#
#

REPO="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO"

bash "${REPO}/bin/app-setup.sh"

echo 'Building the site'

pnpm run build >/dev/null 2>&1

echo 'Starting the local web server'

exec pnpm run serve

