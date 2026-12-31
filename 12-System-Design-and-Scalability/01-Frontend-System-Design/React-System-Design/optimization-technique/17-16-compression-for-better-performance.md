# 16. Compression for Better Performance

## Techniques

### 1. Gzip

Older compression, good baseline.

### 2. Brotli (Recommended)

40% smaller than Gzip.

Used by:

- Cloudflare
- Amazon
- Vercel
- CDN networks

Enable in NGINX:

```nginx
brotli on;
brotli_types text/javascript application/json;
```

Reduces bundles significantly.

---

