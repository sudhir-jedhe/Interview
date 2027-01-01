# Production Ready Dockerfile And Running My First

A production-ready Dockerfile balances three core principles: **minimal image size** (reducing attack surface and transfer times), **layer caching optimization** (faster CI builds), and **security** (running as a non-root user).

Here is a multi-stage, production-ready build for a Node.js web service, followed by the exact steps to build and run it.

1. **Create the project files:**
Create a project directory and set up a minimal `package.json` and `server.js`.

```bash
mkdir docker-demo && cd docker-demo
npm init -y
npm install express

```

Create `server.js`:

```javascript
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Hello from Docker!' });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

```

1. **Add a .dockerignore file:** Essential to keep local dependencies out of the build context.
Create `.dockerignore` in the root directory to avoid copying local build artifacts and sensitive files into the image:

```text
node_modules
npm-debug.log
.git
.gitignore
.env
Dockerfile

```

1. **Write the production-grade Dockerfile:**
Create a file named `Dockerfile`. This uses a multi-stage build, an Alpine base image, layer-cached dependency installation, and a non-root user.

```dockerfile
# ---- Base Stage ----
FROM node:20-alpine AS base
WORKDIR /usr/src/app

# ---- Dependencies Stage ----
FROM base AS dependencies
# Copy manifests first to leverage Docker layer caching
COPY package*.json ./
# Install only production dependencies cleanly
RUN npm ci --only=production

# ---- Final Production Stage ----
FROM node:20-alpine AS runner
WORKDIR /usr/src/app

# Set Node to production mode
ENV NODE_ENV=production
ENV PORT=3000

# Run as a built-in unprivileged user instead of root
USER node

# Copy dependencies and application source
COPY --chown=node:node --from=dependencies /usr/src/app/node_modules ./node_modules
COPY --chown=node:node . .

EXPOSE 3000

# Use exec array format for proper signal handling (SIGTERM)
CMD ["node", "server.js"]

```

1. **Build the Docker image:**
Run the build command from your project root. The `-t` flag tags the image with a name and version.

```bash
docker build -t docker-demo:1.0 .

```

Verify the image was created and check its footprint:

```bash
docker images | grep docker-demo

```

1. **Run and test the container:**
Launch the container in detached mode (`-d`), mapping host port 8080 to container port 3000:

```bash
docker run -d --name my-app -p 8080:3000 docker-demo:1.0

```

Test the running application:

```bash
curl http://localhost:8080/

```

Inspect logs and stop the container when finished:

```bash
# View live logs
docker logs -f my-app

# Stop and remove the container
docker stop my-app && docker rm my-app

```

---

### Key Production Practices Used

* **Alpine Base (`node:20-alpine`):** Strips out unnecessary utilities, shrinking image size down to around 150MB instead of over 1GB.
* **Separation of Concerns via Multi-Stage:** Build tools or development artifacts don't leak into the runtime runner.
* **Non-Root Execution (`USER node`):** Mitigates container-breakout vulnerabilities by ensuring the application process does not run with host-level root privileges.
* **Cached Dependency Layering:** Placing `COPY package*.json` before copying the rest of the application code ensures `npm ci` only re-runs when dependencies actually change.
