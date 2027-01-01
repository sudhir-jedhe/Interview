# What is Docker, and how can it be used to deploy Node.js applications?

### 81. What is Docker, and how can it be used to deploy Node.js applications?

Docker packages the Node.js application, runtime version, system dependencies, and environment configurations into an immutable container image.

```dockerfile
# Multi-stage Dockerfile
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS production
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=build /app/dist ./dist
USER node
CMD ["node", "dist/index.js"]

```

---

