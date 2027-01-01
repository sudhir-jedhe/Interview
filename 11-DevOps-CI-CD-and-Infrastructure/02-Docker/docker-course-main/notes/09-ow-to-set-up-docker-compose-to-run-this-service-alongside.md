# Project Layout

Docker Compose orchestrates multi-container applications using a declarative YAML file. It configures shared networks, storage volumes, environment variables, and startup dependencies automatically.

Here is how to run the Node.js application alongside both a PostgreSQL database and a Redis cache.

---

### Project Layout

```text
docker-demo/
├── .env
├── docker-compose.yml
├── Dockerfile
├── package.json
└── server.js

```

---

### Step 1: Define Environment Variables (`.env`)

Store secrets and configurable variables in a `.env` file in the same directory. Compose automatically reads this file.

```ini
# Application
NODE_ENV=production
APP_PORT=8080

# PostgreSQL
POSTGRES_USER=app_user
POSTGRES_PASSWORD=secret_postgres_pass
POSTGRES_DB=app_db
POSTGRES_PORT=5432

# Redis
REDIS_PORT=6379

```

---

### Step 2: Create the Compose Specification (`docker-compose.yml`)

This configuration establishes:

1. **Health checks & dependency ordering:** The application service waits until PostgreSQL is actively accepting connections before booting.
2. **Persistent storage:** Named volumes ensure Postgres and Redis retain data across container restarts.
3. **Bridge networking:** Services communicate internally via DNS hostnames matching their service names (`db` and `redis`).

```yaml
version: "3.8"

services:
  app:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: demo_app
    restart: unless-stopped
    ports:
      - "${APP_PORT}:3000"
    environment:
      - NODE_ENV=${NODE_ENV}
      - PORT=3000
      - DATABASE_URL=postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@db:5432/${POSTGRES_DB}
      - REDIS_HOST=redis
      - REDIS_PORT=6379
    depends_on:
      db:
        condition: service_healthy
      redis:
        condition: service_started
    networks:
      - internal_network

  db:
    image: postgres:16-alpine
    container_name: demo_postgres
    restart: unless-stopped
    environment:
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
      POSTGRES_DB: ${POSTGRES_DB}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      # Expose locally for debugging (optional; omit in strict prod)
      - "127.0.0.1:${POSTGRES_PORT}:5432"
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${POSTGRES_USER} -d ${POSTGRES_DB}"]
      interval: 5s
      timeout: 5s
      retries: 5
    networks:
      - internal_network

  redis:
    image: redis:7-alpine
    container_name: demo_redis
    restart: unless-stopped
    command: ["redis-server", "--appendonly", "yes"]
    volumes:
      - redis_data:/data
    ports:
      - "127.0.0.1:${REDIS_PORT}:6379"
    networks:
      - internal_network

volumes:
  postgres_data:
  redis_data:

networks:
  internal_network:
    driver: bridge

```

---

### Step 3: Manage the Stack

**1. Launch the cluster in the background:**

```bash
docker compose up -d --build

```

**2. Check real-time service status:**

```bash
docker compose ps

```

The `app` container will wait for `db` to transition to `(healthy)` before starting.

**3. Inspect live logs across all containers (or a specific service):**

```bash
# All logs
docker compose logs -f

# App service logs only
docker compose logs -f app

```

**4. Execute commands inside running containers:**

```bash
# Connect to PostgreSQL CLI
docker compose exec db psql -U app_user -d app_db

# Connect to Redis CLI
docker compose exec redis redis-cli ping

```

**5. Tear down containers and networks:**

```bash
# Preserves data volumes
docker compose down

# To completely wipe containers AND persistent volume data:
docker compose down -v

```
