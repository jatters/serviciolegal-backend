# version: 5-68.0
# image: jatters/serviciolegal-strapi:5-68.0
#
# Build: docker build -t jatters/serviciolegal-strapi:5-68.0 .
# Run:   docker run -d --env-file .env -p 1337:1337 \
#          -v $(pwd)/uploads:/opt/app/public/uploads \
#          jatters/serviciolegal-strapi:5-68.0

# ============================================
# Stage 1: dependencies (full install incl. devDeps)
# ============================================
FROM node:24.22.1-alpine AS dependencies

WORKDIR /opt/app

# No python3/make/g++/vips-dev: sharp >=0.33 ships prebuilt musl binaries (@img/*)
# and no other dependency needs node-gyp. If a future install fails on a native
# build, reintroduce the toolchain in THIS stage only.

COPY package.json yarn.lock ./

# --frozen-lockfile: the image gets exactly what yarn.lock pins, or the build fails
RUN yarn config set network-timeout 600000 -g && \
    yarn install --frozen-lockfile

# ============================================
# Stage 2: builder (compiles admin panel, prunes node_modules)
# ============================================
FROM node:24.22.1-alpine AS builder

WORKDIR /opt/app

# Reuse hydrated node_modules from previous stage
COPY --from=dependencies /opt/app/node_modules ./node_modules

# Project source — `.dockerignore` keeps node_modules/.cache/.tmp out of context
COPY . .

ENV NODE_ENV=production

# Build admin panel (outputs to ./build)
RUN yarn build

# Prune to production-only deps for the runtime image
RUN yarn install --production --frozen-lockfile --ignore-scripts --prefer-offline

# Yarn 1 ignores the "libc" field: drop glibc variants, useless on Alpine (musl),
# plus packages validated as non-runtime (@types, prettier).
# DO NOT delete node_modules/typescript: @strapi/typescript-utils requires it at runtime.
RUN rm -rf node_modules/@swc/core-linux-x64-gnu \
    node_modules/@img/sharp-libvips-linux-x64 \
    node_modules/@img/sharp-linux-x64 \
    node_modules/@rollup/rollup-linux-x64-gnu \
    node_modules/@tailwindcss/oxide-linux-x64-gnu \
    node_modules/lightningcss-linux-x64-gnu \
    node_modules/@types \
    node_modules/prettier \
    node_modules/.cache

# TS types, sourcemaps, docs and tests are not used at runtime
RUN find node_modules \( -name "*.d.ts" -o -name "*.d.mts" -o -name "*.d.cts" \
    -o -name "*.map" -o -iname "*.md" \) -type f -delete && \
    find node_modules -type d -name "__tests__" -prune -exec rm -rf {} +

# git does not track the empty folder, so a clean checkout would not have it
RUN mkdir -p database/migrations

# ============================================
# Stage 3: runner (final, slim, non-root)
# ============================================
FROM node:24.22.1-alpine AS runner

WORKDIR /opt/app

# tzdata only to bake the timezone. vips is not needed: sharp uses its bundled
# libvips (@img/sharp-libvips-linuxmusl-*)
ENV TZ=America/Bogota
RUN apk add --no-cache tzdata && \
    cp /usr/share/zoneinfo/$TZ /etc/localtime && \
    echo "$TZ" > /etc/timezone && \
    apk del tzdata

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=1337
# Disable Strapi telemetry by default; flip in env if you want it
ENV STRAPI_TELEMETRY_DISABLED=true

# Non-root user with a fixed UID/GID so volume permissions stay predictable across hosts
RUN addgroup -g 1001 strapi && \
    adduser -D -u 1001 -G strapi strapi

# Production deps and built admin panel
COPY --from=builder --chown=strapi:strapi /opt/app/node_modules ./node_modules
COPY --from=builder --chown=strapi:strapi /opt/app/build ./build

# Source — Strapi loads JS at runtime (not transpiled into ./dist for JS projects)
COPY --from=builder --chown=strapi:strapi /opt/app/config ./config
COPY --from=builder --chown=strapi:strapi /opt/app/src ./src
COPY --from=builder --chown=strapi:strapi /opt/app/database ./database
COPY --from=builder --chown=strapi:strapi /opt/app/utils ./utils
COPY --from=builder --chown=strapi:strapi /opt/app/public ./public
COPY --from=builder --chown=strapi:strapi /opt/app/favicon.png ./favicon.png
COPY --from=builder --chown=strapi:strapi /opt/app/package.json ./

# Writable dirs — `public/uploads` is the volume mount target in production
RUN mkdir -p public/uploads .cache .strapi && \
    chown -R strapi:strapi public .cache .strapi

USER strapi

EXPOSE 1337

# Strapi 5 exposes /_health (returns 204 when healthy)
HEALTHCHECK --interval=30s --timeout=10s --start-period=60s --retries=3 \
    CMD node -e "require('http').get('http://localhost:1337/_health', (r) => {process.exit([200, 204].includes(r.statusCode) ? 0 : 1)})"

# node directly instead of yarn: PID 1 receives SIGTERM (graceful shutdown)
CMD ["node", "node_modules/.bin/strapi", "start"]
