#!/usr/bin/env bash
#
#
# Infra setup for Railway
#  - Docs at https://docs.railway.com/cli
#
#

REPO="$(cd "$(dirname "$0")/.." && pwd)"

echo 'Installing the Railway CLI'

bash <(curl -fsSL railway.com/install.sh)

echo 'Configuring Railway CLI'

source "$HOME/.railway/env"
railway telemetry disable

echo 'Installing dependencies'

cd "$REPO"
pnpm install

echo 'Prompting Railway login'

cd "$REPO/infra"
railway login
railway link

