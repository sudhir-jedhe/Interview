# Solution 5: Server-Side Pagination

Never send:

```text
50,000 rows
```

to the browser.

API:

```http
GET /customers?page=10&size=100
```

Response:

```json
{
  "rows": [...],
  "total": 50000
}
```

Benefits:

✅ Smaller payloads

✅ Faster startup

✅ Better scalability

---

