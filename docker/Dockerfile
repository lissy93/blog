# syntax=docker/dockerfile:1

# Builds the notes blog, and serves it with nginx (as non-root, on port 8080)
# Run from the repo root, which is the build context:
#   docker build -f docker/Dockerfile -t notes .
#   docker run -p 8080:8080 notes

# Build the static site. The output is identical for every platform, so this stage
# runs natively on the build machine, and is shared by all target architectures
FROM --platform=$BUILDPLATFORM node:26.13.1-alpine@sha256:6bd9ab43c0ec0190ca7b2d193906cb8b7edf6e7f4afa43ddeccd6452710bffb5 AS build
WORKDIR /app

# Install dependencies first, so that layer is reused until the lockfile changes
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm,sharing=locked \
    npm ci --no-audit --no-fund

# Copy only what the build needs, so no .dockerignore is needed to keep out
# node_modules, build output or secrets
COPY astro.config.ts tsconfig.json ./
COPY content content
COPY public public
COPY scripts scripts
COPY src src

RUN npm run build && mkdir nginx && node scripts/nginx.ts nginx

# Serve the site with nginx. This stage only copies files in (no RUN), so it needs
# no emulation when building for other architectures
FROM nginx/nginx-unprivileged:1.30.8-alpine-slim@sha256:04c98c78c1de60ddeada00d7d2207dcd146ecd07b61b9941c9a5799cfb258d28

LABEL org.opencontainers.image.title="Alicia's Notes" \
      org.opencontainers.image.description="Notes, guides and snippets on code, self-hosting, security and tools" \
      org.opencontainers.image.url="https://notes.aliciasykes.com" \
      org.opencontainers.image.source="https://github.com/lissy93/notes" \
      org.opencontainers.image.licenses="MIT"

ENV NGINX_ENTRYPOINT_QUIET_LOGS=1

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/nginx/maps.conf /etc/nginx/conf.d/maps.conf
COPY --from=build /app/nginx/server.conf /etc/nginx/notes/server.conf
COPY --from=build /app/dist /usr/share/nginx/html

# Files stay owned by root, so the server can read the site but not modify it
USER 101
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --start-interval=2s --retries=3 \
  CMD ["wget", "-q", "--spider", "http://127.0.0.1:8080/healthz"]
