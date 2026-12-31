# 2. Virtualization + Search Filtering

A common interview question:

> How would you virtualize 100,000 searchable users?

---

## Without Optimization

```js
items
  .filter(...)
  .map(...)
```

Problems:

```txt
100,000 filter operations
100,000 DOM nodes
```

---

## Virtualized Search

Step 1:

```js
let filteredItems = items;
```

---

Step 2:

```js
function handleSearch(query) {
  filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase()),
  );

  render();
}
```

---

## Render Visible Part Only

```js
const visible = filteredItems.slice(startIndex, endIndex);
```

---

### Example

Before search:

```txt
100000 users
```

After search:

```txt
250 matching users
```

Render:

```txt
Only 20 visible users
```

---

## Add Debouncing

```js
let timer;

searchInput.addEventListener("input", (event) => {
  clearTimeout(timer);

  timer = setTimeout(() => {
    handleSearch(event.target.value);
  }, 300);
});
```

---

## Search Flow

```txt
User Types
      ↓
Debounce 300ms
      ↓
Filter Dataset
      ↓
Recalculate Virtual Window
      ↓
Render Visible Rows
```

---

