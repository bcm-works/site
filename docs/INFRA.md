# Infrastructure and Deployment

The site is built into a static `public/` directory, packaged into a Docker
image, and served by a Cloudflare Container. GitHub Actions builds and
publishes the image to Docker Hub, mirrors it to Cloudflare's managed
registry, and deploys a digest-pinned Cloudflare Worker.

## Cloudflare Setup

1. Login to the [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Go to `Domains > Overview`.
3. Add the website domain, disable the `Bot Preference Sync` option.
4. Complete the required DNS updates and verify the domain.
5. Copy the account ID from the Cloudflare dashboard for
   `CLOUDFLARE_ACCOUNT_ID`.

The first deployment creates the `site` Worker, Durable Object namespace, and
Container application using `wrangler.json`.

Create a new API token for deployment:

1. Go to `Profile > API Tokens`.
2. Create a token scoped to the relevant account.
3. Grant it permission to deploy Workers and manage Containers.
4. Copy it to the `CLOUDFLARE_API_TOKEN` environment secret.

Assign the website domain to the Worker:

1. Open the Worker and select `Custom domains`.
2. Add the domain and complete Cloudflare's domain verification.
3. Wait for the certificate and DNS changes to become active.
4. Verify that the HTTPS version loads without errors.

## GitHub Repository Setup

Open `Settings > Environments` and create an environment named `ci-build`.

Add these environment secrets:

- `SITE_AUTHOR`
- `SITE_URL`
- `SITE_LANG`
- `SITE_FEED_TITLE`
- `SITE_FEED_DESC`
- `SITE_FEED_DEFAULT_TITLE`
- `CLOUDFLARE_ANALTICS_TOKEN` - Cloudflare Web Analytics domain token
- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_API_TOKEN`
- `DOCKERHUB_USERNAME`
- `DOCKERHUB_TOKEN`

Add this repository variable:

- `DOCKERHUB_IMAGE` - Docker Hub image name, for example `account/site`

The Docker Hub repository should be public. Cloudflare pulls the mirrored
image from its managed registry, so Docker Hub credentials are only used by
GitHub Actions.

## Deployment Flow

1. GitHub Actions builds `public/` with `pnpm run build`.
2. Tests and TypeScript checks run.
3. The image is built for `linux/amd64` and pushed to Docker Hub.
4. The same image is pushed to Cloudflare's managed registry.
5. The Cloudflare image digest is inserted into a temporary Wrangler config.
6. Wrangler deploys the Worker and Container using that immutable digest.

Do not replace the digest with a mutable tag in production. A running
Container continues to use the image from its startup configuration, while
new instances use the newly deployed digest.
