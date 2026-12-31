# Option 1: Caddy (Recommended — Easiest Setup)

## Option 1: Caddy (Recommended — Easiest Setup)

Caddy automatically handles HTTPS provisioning and HTTP-to-HTTPS redirects out of the box.

### Step 1: Create a `Caddyfile`

Create a file named `Caddyfile` next to your `docker-compose.yml`:

```caddy
turbo-cache.yourdomain.com {
    # Forward requests to your duo-remote-cache container
    reverse_proxy turbo-cache:8080

    # Ensure proxy headers are correctly set
    header_up X-Forwarded-Proto https
}

```

### Step 2: Add Caddy to `docker-compose.yml`

Update your Docker Compose configuration so Caddy sits in the same network as your remote cache container:

```yaml
version: "3.8"

services:
  turbo-cache:
    image: foxis/duo-remote-cache:latest
    container_name: turbo-remote-cache
    environment:
      - TURBO_TOKEN=my-secret-team-token
      - STORAGE_PROVIDER=s3
      - STORAGE_PATH=my-turborepo-cache-bucket
      - AWS_REGION=us-east-1
      - AWS_ACCESS_KEY_ID=your-access-key
      - AWS_SECRET_ACCESS_KEY=your-secret-key
    restart: unless-stopped

  caddy:
    image: caddy:2-alpine
    container_name: caddy-proxy
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile
      - caddy_data:/data
      - caddy_config:/config

volumes:
  caddy_data:
  caddy_config:
```

---

