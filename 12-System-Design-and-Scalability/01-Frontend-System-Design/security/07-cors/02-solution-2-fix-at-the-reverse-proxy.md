# Solution 2: Fix at the Reverse Proxy / Edge Layer (Nginx)

### Solution 2: Fix at the Reverse Proxy / Edge Layer (Nginx)

Configuring CORS at your Nginx edge gateway or CDN (Cloudflare) removes the CORS workload from your application microservices and guarantees consistent headers across all routes.

```nginx
# /etc/nginx/sites-available/api.conf
server {
    listen 443 ssl http2;
    server_name api.partnerdomain.com;

    location / {
        # Define allowed frontend origins
        if ($http_origin ~* (https://app\.mydomain\.com|https://admin\.mydomain\.com)$) {
            add_header 'Access-Control-Allow-Origin' "$http_origin" always;
            add_header 'Access-Control-Allow-Credentials' 'true' always;
            add_header 'Access-Control-Allow-Methods' 'GET, POST, PUT, DELETE, OPTIONS' always;
            add_header 'Access-Control-Allow-Headers' 'Authorization, Content-Type, X-CSRF-Token' always;
        }

        # Handle Preflight OPTIONS Requests Immediately at Edge
        if ($request_method = 'OPTIONS') {
            add_header 'Access-Control-Allow-Origin' "$http_origin" always;
            add_header 'Access-Control-Allow-Credentials' 'true' always;
            add_header 'Access-Control-Allow-Methods' 'GET, POST, PUT, DELETE, OPTIONS' always;
            add_header 'Access-Control-Allow-Headers' 'Authorization, Content-Type, X-CSRF-Token' always;
            add_header 'Access-Control-Max-Age' 86400;
            add_header 'Content-Type' 'text/plain; charset=utf-8';
            add_header 'Content-Length' 0;
            return 204;
        }

        proxy_pass http://localhost:5000;
    }
}

```

---

