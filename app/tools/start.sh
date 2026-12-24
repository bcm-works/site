#!/usr/bin/env bash

DIR="$(cd "$(dirname "$0")" && pwd)"

bash "${DIR}/setup.sh"

echo 'Building the site'

npm run build >/dev/null 2>&1

echo 'Starting the local web server'

exec npm run serve

