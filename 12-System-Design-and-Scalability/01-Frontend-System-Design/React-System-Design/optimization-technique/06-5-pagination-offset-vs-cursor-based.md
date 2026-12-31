# 5. Pagination — Offset vs Cursor-Based

## Offset Pagination

```txt
GET /items?page=2&size=20
```

Uses `OFFSET` in database.

### Cons

- Slow for large tables
- Data shifts when new items added
- Bad UX with sorting

---

## Cursor-Based Pagination

```txt
GET /items?cursor=xyz&size=20
```

Uses a **cursor** (id/timestamp).

### Pros

✅ Fast

✅ Consistent

✅ Works well with infinite scrolling

✅ Used by Facebook, Instagram, LinkedIn

---

## When to Use

- **Offset**: Small tables (blogs, admin dashboards)
- **Cursor**: Large tables (feeds, comments, notifications)

---

