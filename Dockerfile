FROM node:26.15.1-alpine AS builder

WORKDIR /site

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

RUN npm install --global pnpm@12.31.0 && pnpm install --frozen-lockfile

COPY app/ ./app/
COPY content/ ./content/
COPY _config.ts tsconfig.json ./

RUN pnpm run build

FROM nginx:1.30.9-alpine as server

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
