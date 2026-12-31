# Combine Infinite Scroll + Virtualization

This is how large applications work.

```txt
Server
   │
   ▼

Page 1
Page 2
Page 3

   │

Virtualizer

   │

Only Visible Rows
```

---

## Architecture

```txt
Scroll
  │
  ▼

Virtualizer
  │
  ├── Visible Rows
  │
  └── Load More Trigger
          │
          ▼
      API Request
          │
          ▼
      Append Data
          │
          ▼
      Recalculate Layout
```

---

# Full Interview Solution

```js
Search
   ↓
Debounce
   ↓
Server Filtering
   ↓
Infinite Pagination
   ↓
Virtualization
   ↓
Visible Rows Only
```

---

