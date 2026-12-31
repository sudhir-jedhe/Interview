# Searchable Virtualized List

Combine virtualization + search.

```js
const filtered = items.filter((item) =>
  item.label.toLowerCase().includes(search.toLowerCase()),
);
```

Render:

```js
filtered.slice(startIndex, endIndex);
```

Even:

```txt
100,000 rows
```

remain fast.

---

