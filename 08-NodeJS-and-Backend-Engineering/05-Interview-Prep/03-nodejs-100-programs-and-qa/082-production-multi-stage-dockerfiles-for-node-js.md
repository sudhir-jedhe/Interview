# Production Multi-Stage Dockerfiles for Node.js

### 82. Production Multi-Stage Dockerfiles for Node.js

**Deep Dive:**
A production Node container must minimize attack surface, leverage Docker layer caching, run as an unprivileged user, and handle PID 1 signal forwarding properly:

1. **Layer Caching:** Copy `package.json` and `package-lock.json` *before* copying source files so `npm ci` is cached across code-only changes.
2. **Slim Runtime Stage:** Copy only compiled `dist/` and pruned production `node_modules` into `node:22-bookworm-slim` (preferred over Alpine when native C++ glibc addons are used).
3. **PID 1 Signal Handling:** Invoke `CMD ["node", "dist/server.js"]` directly in exec form (never `npm start`, which wraps Node in `sh` and swallows `SIGTERM`!). Run as `USER node` (UID 1000).

```dockerfile
# Dockerfile
FROM node:22-bookworm-slim AS builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
RUN npm run build && npm prune --omit=dev

FROM node:22-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder --chown=node:node /app/package.json ./
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/dist ./dist

USER node
EXPOSE 4000
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s \
  CMD node -e "fetch('http://127.0.0.1:4000/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "dist/server.js"]

```

---

