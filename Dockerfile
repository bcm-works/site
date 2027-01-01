FROM ghcr.io/pnpm/pnpm:12 as builder

WORKDIR /site

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

RUN pnpm install --frozen-lockfile

COPY app/ ./app/
COPY content/ ./content/
COPY _config.ts ./
COPY tsconfig.json ./

RUN pnpm run build

FROM nginx/nginx-unprivileged:1.30.9-alpine3.24-slim AS server

RUN <<'EOF'
cat > /etc/nginx/conf.d/default.conf <<'NGINX'
server {
  listen 8080;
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

COPY --from=builder /site/public/ /usr/share/nginx/html/

EXPOSE 8080
