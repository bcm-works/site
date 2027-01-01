#!/usr/bin/env bash
#
#
# Build the Docker image
#
#

REPO="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO"

if [ -f ".env" ]; then
  echo 'Loading vars from env file.'
  source ".env"
else
  echo 'Loading vars from session.'
fi

echo "Building 'bcm-site-local' Docker Image"

docker build \
  --quiet \
  --pull \
  --no-cache \
  --platform linux/amd64 \
  --tag "bcm-site-local:latest" \
  --tag "bcm-site-local:commit-$(git rev-parse --short HEAD)" \
  --build-arg SITE_ENV="${SITE_ENV}" \
  --build-arg SITE_TIMEZONE="${SITE_TIMEZONE}" \
  --build-arg SITE_BUILD_DIR="${SITE_BUILD_DIR}" \
  --build-arg SITE_PUBLIC_DIR="${SITE_PUBLIC_DIR}" \
  --build-arg SITE_FEED_TITLE="$SITE_FEED_TITLE" \
  --build-arg SITE_FEED_DESC="$SITE_FEED_DESC" \
  --build-arg SITE_FEED_DEFAULT_TITLE="$SITE_FEED_DEFAULT_TITLE" \
  --build-arg SITE_LANG="$SITE_LANG" \
  --build-arg SITE_AUTHOR="$SITE_AUTHOR" \
  --build-arg SITE_URL="$SITE_URL" \
  --build-arg SITE_PORT="$SITE_PORT" \
  --build-arg SITE_POSTHOG_ID="$SITE_POSTHOG_ID" \
  --build-arg SITE_POSTHOG_API_HOST="$SITE_POSTHOG_API_HOST" \
  --build-arg SITE_POSTHOG_UI_HOST="$SITE_POSTHOG_UI_HOST" \
  --build-arg CLOUDFLARE_ANALTICS_TOKEN="$CLOUDFLARE_ANALTICS_TOKEN" \
  "."

