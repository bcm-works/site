ARG IMAGE_TITLE="bcm-works-site"
ARG IMAGE_AUTHORS="Brendan Murty <brendan@bcm.works>"
ARG IMAGE_DESCRIPTION="Website at bcm.works"
ARG IMAGE_URL="https://github.com/bcm-works/site"
ARG IMAGE_SOURCE="https://github.com/bcm-works/site"

FROM ghcr.io/pnpm/pnpm:12 AS build
# Build - Load env vars, install dependencies and build the site

ARG SITE_ENV
ARG SITE_TIMEZONE
ARG SITE_BUILD_DIR
ARG SITE_PUBLIC_DIR
ARG SITE_FEED_TITLE
ARG SITE_FEED_DESC
ARG SITE_FEED_DEFAULT_TITLE
ARG SITE_LANG
ARG SITE_AUTHOR
ARG SITE_URL
ARG SITE_PORT
ARG SITE_POSTHOG_ID
ARG SITE_POSTHOG_API_HOST
ARG SITE_POSTHOG_UI_HOST
ARG CLOUDFLARE_ANALTICS_TOKEN

ENV SITE_ENV="${SITE_ENV}" \
    SITE_TIMEZONE="${SITE_TIMEZONE}" \
    SITE_BUILD_DIR="${SITE_BUILD_DIR}" \
    SITE_PUBLIC_DIR="${SITE_PUBLIC_DIR}" \
    SITE_FEED_TITLE="${SITE_FEED_TITLE}" \
    SITE_FEED_DESC="${SITE_FEED_DESC}" \
    SITE_FEED_DEFAULT_TITLE="${SITE_FEED_DEFAULT_TITLE}" \
    SITE_LANG="${SITE_LANG}" \
    SITE_AUTHOR="${SITE_AUTHOR}" \
    SITE_URL="${SITE_URL}" \
    SITE_PORT="${SITE_PORT}" \
    SITE_POSTHOG_ID="${SITE_POSTHOG_ID}" \
    SITE_POSTHOG_API_HOST="${SITE_POSTHOG_API_HOST}" \
    SITE_POSTHOG_UI_HOST="${SITE_POSTHOG_UI_HOST}" \
    CLOUDFLARE_ANALTICS_TOKEN="${CLOUDFLARE_ANALTICS_TOKEN}"

WORKDIR /site

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

RUN pnpm run install-ci

COPY app/ ./app/
COPY content/ ./content/
COPY _config.ts ./
COPY tsconfig.json ./

RUN pnpm run build

FROM scratch AS server
# Node.js - Serve the static site and export Railway traces

ARG SITE_PORT=8000
ENV PORT="${SITE_PORT}" \
    NODE_ENV="production" \
    OTEL_METRICS_EXPORTER="none" \
    OTEL_LOGS_EXPORTER="none"

WORKDIR /site

COPY --from=build /opt/pnpm/pnpm /opt/pnpm/pnpm
COPY --from=build /lib/ /lib/
COPY --from=build /usr/lib/ /usr/lib/
COPY --from=build /etc/ssl/ /etc/ssl/
COPY --from=build /site/node_modules/ /site/node_modules/
COPY --from=build /site/public/ /site/public/

ARG IMAGE_TITLE
ARG IMAGE_AUTHORS
ARG IMAGE_DESCRIPTION
ARG IMAGE_URL

LABEL org.opencontainers.image.title "${IMAGE_TITLE}" \
      org.opencontainers.image.authors "${IMAGE_AUTHORS}" \
      org.opencontainers.image.description "${IMAGE_DESCRIPTION}" \
      org.opencontainers.image.url "${IMAGE_URL}" \
      org.opencontainers.image.source "${IMAGE_SOURCE}"

USER 101

ENTRYPOINT ["/opt/pnpm/pnpm"]

CMD ["--experimental-loader=@opentelemetry/instrumentation/hook.mjs", "--import", "@opentelemetry/auto-instrumentations-node/register", "node_modules/serve/build/main.js", "public", "--listen", "tcp://0.0.0.0:8000", "--no-clipboard"]

EXPOSE ${SITE_PORT}
