#!/usr/bin/env bash
#
#
# Stop the Docker container
#
#

REPO="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO"

if [ "$(docker ps -aq -f name=bcm-site-local)" ]; then
  echo "Stopping and removing current 'bcm-site-local' container"

  docker stop "bcm-site-local" >/dev/null 2>&1
  docker rm "bcm-site-local" >/dev/null 2>&1
fi

