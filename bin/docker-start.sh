#!/usr/bin/env bash
#
#
# Start the Docker container
#  - Port can be customised by exporting the SITE_PORT before running the script.
#  - Env File Path can be customised by exporting the SITE_ENV before running the script.
#
#

REPO="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO"

bash "$REPO/bin/docker-stop.sh"

# Load '.env' if it exists

if [ -f ".env" ]; then
  echo "Loading variables from '.env'"

  source ".env"

  echo "Starting the 'bcm-site-local' container at $SITE_URL:$SITE_PORT"

  docker run \
    -d \
    --name "bcm-site-local" \
    --env-file ".env" \
    --publish "${SITE_PORT:-8000}:8000" \
    --env "CLOUDFLARE_ANALTICS_TOKEN=${CLOUDFLARE_ANALTICS_TOKEN}" \
    "bcm-site-local:latest"
else
  echo "File not found at '.env'"

  echo "Starting the 'bcm-site-local' container at $SITE_URL:$SITE_PORT"

  docker run \
    -d \
    --name "bcm-site-local" \
    --publish "${SITE_PORT:-8000}:8000" \
    --env "CLOUDFLARE_ANALTICS_TOKEN=${CLOUDFLARE_ANALTICS_TOKEN}" \
    "bcm-site-local:latest"
fi

