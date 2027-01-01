FROM ghcr.io/pnpm/pnpm:12 AS build

WORKDIR /site

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

RUN pnpm install --frozen-lockfile

COPY app/ ./app/
COPY content/ ./content/
COPY _config.ts ./
COPY tsconfig.json ./

RUN pnpm run build

FROM docker.io/nginx/nginx-unprivileged:1.30.9-alpine3.24-slim AS server

LABEL org.opencontainers.image.title="bcm-works-site" \
      org.opencontainers.image.authors="Brendan Murty <brendan@bcm.works>" \
      org.opencontainers.image.description="Website at bcm.works" \
      org.opencontainers.image.url="https://github.com/bcm-works/site"

RUN <<'EOF'
cat > /etc/nginx/conf.d/default.conf <<'NGINX'
server {
  listen 8000;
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

COPY --from=build /site/public/ /usr/share/nginx/html/

EXPOSE 8000
