# 5. Table Roles (for Custom Tables)

Native HTML:

```js
<table>
```

Preferred.

Custom implementation:

```js
<div role="table">
  <div role="row">
    <div role="columnheader">Name</div>
  </div>

  <div role="row">
    <div role="cell">Sudhir</div>
  </div>
</div>
```

---

## Table Related Roles

| Role           | Equivalent         |
| -------------- | ------------------ |
| `table`        | `<table>`          |
| `row`          | `<tr>`             |
| `columnheader` | `<th>`             |
| `rowheader`    | `<th scope="row">` |
| `cell`         | `<td>`             |

---

# 6. Grid Role

For spreadsheet-like components:

```js
<div role="grid">...</div>
```

Common in:

- AG Grid
- TanStack Table
- Excel-like interfaces

---

# 7. Menu Roles

```js
<ul role="menu">
  <li role="menuitem">Edit</li>

  <li role="menuitem">Delete</li>
</ul>
```

---

# 8. Tab Roles

```js
<div role="tablist">
  <button role="tab">Profile</button>

  <button role="tab">Settings</button>
</div>
```

---
