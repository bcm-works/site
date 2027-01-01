#!/usr/bin/env bash
#
#
# Deploy the Docker container to GitHub Packages
#
#

REPO="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO"

# Exit early if GitHub CLI isn't found
if ! command -v gh >/dev/null 2>&1; then
  echo 'Cancelled, GitHub CLI is required'
  exit 1
fi

# Exit early if Docker isn't found
if ! command -v docker >/dev/null 2>&1; then
  echo 'Cancelled, Docker is required'
  exit 1
fi

echo ''
echo 'This script build and deploy a new Docker image to GitHub Packages.'
echo 'This may trigger a deployment. Continue?'
read -n 1 -rp '[y/N] > ' CONTINUE_SETUP
if [[ "$CONTINUE_SETUP" != "y" ]]; then
  echo 'Cancelled'
  exit 0
fi

echo ''

if [ -f ".env" ]; then
  echo 'Loading vars from env file.'
  source ".env"
else
  echo 'Loading vars from session.'
fi

echo 'Prompting GitHub CLI auth'

if gh auth status >/dev/null 2>&1; then
  gh auth refresh --scopes repo,read:user,write:packages
else
  gh auth login \
    --web --clipboard --git-protocol ssh --skip-ssh-key \
    --scopes repo,read:user,write:packages
fi

echo 'Logging in to Docker CLI using GitHub auth token'

gh auth token | docker login ghcr.io -u "$GITHUB_USERNAME" --password-stdin

bash "$REPO/bin/docker-build.sh"

echo 'Tagging Docker Image'

REMOTE_DOCKER_IMAGE="ghcr.io/$GITHUB_USERNAME/$GITHUB_REPO"
TAG_COMMIT="commit-$(git rev-parse --short HEAD)"

docker tag "bcm-site-local:latest" "$REMOTE_DOCKER_IMAGE:latest"
docker tag "bcm-site-local:latest" "$REMOTE_DOCKER_IMAGE:$TAG_COMMIT"

echo "Pushing Docker Image to $REMOTE_DOCKER_IMAGE"

docker push "$REMOTE_DOCKER_IMAGE:latest"
docker push "$REMOTE_DOCKER_IMAGE:$TAG_COMMIT"

