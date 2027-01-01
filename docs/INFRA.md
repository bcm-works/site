# Infrastructure and Deployment

The site is built into a static `public/` directory, packaged into a Docker
image, and served by Railway. GitHub Actions builds and publishes the image to
GitHub Container Registry, then redeploys the Railway service.

## Railway Setup

1. Log in to Railway and link the project from `infra/`.
2. Review the infrastructure with `pnpm run infra-plan`.
3. Configure the service's registry credentials for GHCR.
4. Configure the public domains and environment values in Railway.

## GitHub Repository Setup

Open `Settings > Environments` and create an environment named `ci-build`.

Add these environment secrets:

- `SITE_AUTHOR`
- `SITE_URL`
- `SITE_LANG`
- `SITE_FEED_TITLE`
- `SITE_FEED_DESC`
- `SITE_FEED_DEFAULT_TITLE`
- `RAILWAY_TOKEN` - GitHub Actions secret used to redeploy the Railway service.
- `GITHUB_TOKEN` - Automatically provided to publish the GHCR image.

## Deployment Flow

1. GitHub Actions builds `public/` with `pnpm run build`.
2. Tests and TypeScript checks run.
3. The image is built for `linux/amd64` and pushed to GHCR with the commit SHA
   and `latest` tags.
4. GitHub Actions redeploys the Railway service.
5. Railway pulls the image and exposes the configured domains.

The commit SHA tag provides an immutable rollback target. The `latest` tag is
used by the Railway image service for automatic updates.
