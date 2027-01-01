#!/usr/bin/env bash
#
#
# Initial project setup
#
#

REPO="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO"

# Exit early if PNPM isn't found
if ! command -v pnpm >/dev/null 2>&1; then
  echo 'Please install PNPM first - https://pnpm.io/installation'
  exit 1
fi

echo 'Installing dependencies'

pnpm run install-clean >/dev/null 2>&1

echo 'Initialising ENV file'

if [[ ! -f .env ]]; then
  cp .env.example .env
fi

echo 'Setup completed'

