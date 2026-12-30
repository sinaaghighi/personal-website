# SPDX-License-Identifier: GPL-3.0-or-later

# Checks the project and builds the site.
FROM node:22-slim AS build
WORKDIR /app
ENV ASTRO_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run check && npm run build

# Serves the built site. Node.js and the source code stay behind.
FROM nginx:stable-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY deploy/https.conf /etc/nginx/https.conf
COPY deploy/entrypoint.sh /docker-entrypoint.d/40-website.sh
RUN chmod +x /docker-entrypoint.d/40-website.sh && mkdir -p /etc/nginx/listen
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80 443
VOLUME /var/log/website
HEALTHCHECK --interval=1m --timeout=5s --start-period=10s --start-interval=1s \
  CMD wget -q --spider http://127.0.0.1/ || exit 1
