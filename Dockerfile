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
RUN pnpm install --frozen-lockfile

COPY app/ ./app/
COPY content/ ./content/
COPY _config.ts ./
COPY tsconfig.json ./
RUN pnpm run build

FROM docker.io/nginx/nginx-unprivileged:1.30.9-alpine3.24-slim AS nginx
# Nginx - Configure the web server

ARG SITE_PORT=8000

RUN <<'EOF'
cat > /etc/nginx/conf.d/logging.conf <<'NGINX'
map $status $log_errors {
  default 0;
  ~^[45] 1;
}
NGINX

cat > /etc/nginx/conf.d/default.conf <<'NGINX'
server {
  listen __SITE_PORT__;
  server_name _;

  root /usr/share/nginx/html;
  index index.html;
  error_log /var/log/nginx/error.log warn;
  access_log /var/log/nginx/access.log combined if=$log_errors;

  location = /health {
    add_header Cache-Control "no-store";
    try_files /health =404;
  }

  location / {
    try_files $uri $uri/ =404;
  }
}
NGINX
EOF

RUN sed -i "s/__SITE_PORT__/${SITE_PORT}/" /etc/nginx/conf.d/default.conf

COPY --from=build /site/public/ /usr/share/nginx/html/

FROM scratch AS server
# Server - Set the Docker Image annotations, and construct the final output

ARG SITE_PORT=8000
ARG IMAGE_TITLE
ARG IMAGE_AUTHORS
ARG IMAGE_DESCRIPTION
ARG IMAGE_URL

LABEL org.opencontainers.image.title "${IMAGE_TITLE}" \
      org.opencontainers.image.authors "${IMAGE_AUTHORS}" \
      org.opencontainers.image.description "${IMAGE_DESCRIPTION}" \
      org.opencontainers.image.url "${IMAGE_URL}" \
      org.opencontainers.image.source "${IMAGE_SOURCE}"

COPY --from=nginx / /

USER 101
ENTRYPOINT ["/docker-entrypoint.sh"]
CMD ["/usr/sbin/nginx", "-g", "daemon off;"]
EXPOSE ${SITE_PORT}
