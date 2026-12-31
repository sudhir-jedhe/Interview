# Fetch API, Axios, Retries & Caching — Quick Cheat Sheet

> **Back to Chapter:** [README.md](README.md) · **Core-JS Hub:** [01-Core-JavaScript/README.md](../README.md) · **Track Cheat Sheet:** [02-JavaScript-Deep-Dive](../../00-CHEAT-SHEET.md)

---

## 1. Critical `fetch()` Gotcha
`fetch()` **does NOT reject on HTTP 404 or 500!** It only rejects on network failure or abort. Always check `if (!res.ok) throw new Error(...)`.

## 2. Cancellation Pattern
```js
const controller = new AbortController();
fetch(url, { signal: controller.signal });
// later:
controller.abort(); // cancels in-flight request!
```

## 3. Common HTTP Status Codes
- `200 OK` · `201 Created` · `204 No Content` · `304 Not Modified`
- `400 Bad Request` · `401 Unauthorized` · `403 Forbidden` · `404 Not Found` · `429 Too Many Requests`
- `500 Internal Server Error` · `502 Bad Gateway` · `503 Service Unavailable`
