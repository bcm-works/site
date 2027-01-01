ARG IMAGE_TITLE="bcm-works-site"
ARG IMAGE_AUTHORS="Brendan Murty <brendan@bcm.works>"
ARG IMAGE_DESCRIPTION="Website at bcm.works"
ARG IMAGE_URL="https://github.com/bcm-works/site"
ARG IMAGE_SOURCE="https://github.com/bcm-works/site"

FROM ghcr.io/pnpm/pnpm:12 AS build
# Build - Install dependencies and build the site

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
cat > /etc/nginx/conf.d/default.conf <<'NGINX'
server {
  listen __SITE_PORT__;
  server_name _;

  root /usr/share/nginx/html;
  index index.html;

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
