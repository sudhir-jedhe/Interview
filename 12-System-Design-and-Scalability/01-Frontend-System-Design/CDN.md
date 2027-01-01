# Content Delivery Networks (CDN) — System Design Guide

## 1. How a CDN Works

```text
User (Mumbai) ──▶ Nearest Edge PoP (Cache HIT: ~15ms!)
                       └── Cache MISS ──▶ Origin Server (US-East: ~250ms)
                                             └── Response cached at Edge using Cache-Control!
```

## 2. Essential Caching Headers

| Header | Meaning |
| :--- | :--- |
| `Cache-Control: public, max-age=31536000, immutable` | Static hashed bundles (`app.a8f31c.js`) — cache for 1 year! |
| `Cache-Control: public, s-maxage=60, stale-while-revalidate=300` | CDN caches 60s; serves stale while refreshing in background |
| `Cache-Control: private, no-store` | Personalized/auth responses — never cache at shared CDN edge! |
| `ETag` + `If-None-Match` | Conditional validation returning `304 Not Modified` (saves bandwidth) |
| `Vary: Accept-Encoding, Accept-Language` | Cache separate variants per compression/locale |

## 3. Cache Invalidation Strategies
1. **Content-hashed filenames** (preferred for JS/CSS/images — zero invalidation needed!).
2. **Short TTL + `stale-while-revalidate`** for semi-dynamic pages.
3. **Surrogate keys / tag purging** for CMS-driven pages.

## 4. Interview Q&A

**Q1. Why should `index.html` NOT use `max-age=31536000, immutable`?**

> **Answer:** `index.html` points to the hashed JS/CSS bundle URLs. If browsers cache it for a year, users will never receive new deployments! Serve `index.html` with `no-cache` (revalidate via `ETag`) while hashing & immutably caching the JS/CSS assets.
