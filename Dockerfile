FROM node:22-bookworm-slim AS build
WORKDIR /site
COPY package*.json ./
RUN npm ci --no-audit --no-fund
COPY . .
ARG RAILWAY_ENVIRONMENT_NAME
ARG SITE_URL
ARG SEO_INDEXING_ENABLED
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM caddy:2-alpine
WORKDIR /site
COPY --from=build /site/out ./out
COPY Caddyfile ./
CMD ["caddy","run","--config","/site/Caddyfile"]
