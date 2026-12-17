#!/usr/bin/env bash
# Run a command inside a Node 24 Linux container with this repo mounted at /app.
# Windows Smart App Control blocks Astro's native binaries on the host, so all
# pnpm/astro commands run here. node_modules lives in a named Docker volume.
# Usage: scripts/in-docker.sh pnpm install
#        scripts/in-docker.sh pnpm build
#        PORTS="-p 127.0.0.1:4321:4321" scripts/in-docker.sh pnpm dev --host 0.0.0.0
set -euo pipefail
cd "$(dirname "$0")/.."
HOST_DIR="$(pwd -W 2>/dev/null || pwd)"
MSYS_NO_PATHCONV=1 exec docker run --rm ${PORTS:-} \
  -v "$HOST_DIR:/app" -v ahsan-site-wellness-modules:/app/node_modules \
  -e ASTRO_TELEMETRY_DISABLED=1 -e COREPACK_ENABLE_DOWNLOAD_PROMPT=0 -e CI=true -w /app node:24-bookworm-slim \
  sh -c 'corepack enable >/dev/null 2>&1; exec "$@"' sh "$@"
