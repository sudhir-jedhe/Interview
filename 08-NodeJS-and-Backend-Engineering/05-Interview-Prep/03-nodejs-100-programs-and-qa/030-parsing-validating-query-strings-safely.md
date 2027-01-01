# Parsing & Validating Query Strings Safely

### 30. Parsing & Validating Query Strings Safely

**Deep Dive:**
`URLSearchParams` iterates entries cleanly without prototype pollution risks (unlike naive `querystring` object conversions where `?__proto__[admin]=true` could mutate `Object.prototype` in legacy parsers). Always clamp pagination bounds (`limit` and `offset`) to prevent database full-table scans (`LIMIT 999999999`).

```javascript
// query-pagination.mjs
export function parsePaginationQuery(searchParams) {
  const rawPage = Number.parseInt(searchParams.get("page") ?? "1", 10);
  const rawLimit = Number.parseInt(searchParams.get("limit") ?? "20", 10);

  const page = Number.isFinite(rawPage) && rawPage >= 1 ? rawPage : 1;
  const limit = Number.isFinite(rawLimit) && rawLimit >= 1 ? Math.min(rawLimit, 100) : 20;
  const tags = searchParams.getAll("tag").map((t) => t.trim()).filter(Boolean);

  return {
    page,
    limit,
    offset: (page - 1) * limit,
    tags,
  };
}

const url = new URL("http://localhost/api?page=-5&limit=500&tag=streams&tag=libuv");
console.log(parsePaginationQuery(url.searchParams));
// { page: 1, limit: 100, offset: 0, tags: ["streams", "libuv"] }

```

---

