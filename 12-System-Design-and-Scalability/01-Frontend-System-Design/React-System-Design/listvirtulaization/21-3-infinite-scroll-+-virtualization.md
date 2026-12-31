# 3. Infinite Scroll + Virtualization

Most advanced follow-up.

---

## Problem

Dataset is too large.

```txt
1,000,000 records
```

Don't load everything.

---

## Load Pages

```js
let currentPage = 1;

const pageSize = 50;

let items = [];
```

---

## Fetch Data

```js
async function loadPage() {
  const response = await fetch(
    `/api/users?page=${currentPage}&limit=${pageSize}`,
  );

  const data = await response.json();

  items = [...items, ...data.items];

  currentPage++;

  render();
}
```

---

## Detect Near Bottom

```js
container.addEventListener("scroll", () => {
  const threshold = 200;

  const nearBottom =
    container.scrollTop + container.clientHeight >
    container.scrollHeight - threshold;

  if (nearBottom) {
    loadPage();
  }
});
```

---

## Infinite Scroll Flow

```txt
Initial Load
      ↓
50 Records
      ↓
Scroll Down
      ↓
Near End
      ↓
Load Next 50
      ↓
Append Items
      ↓
Continue
```

---

