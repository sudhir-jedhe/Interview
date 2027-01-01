# Implementing Sortable Columns with ARIA

## Use a Button

❌ Bad

```js
<th onClick={sort}>Name</th>
```

Not keyboard accessible.

---

✅ Good

```js
<th>
  <button onClick={sort}>Name</button>
</th>
```

---

## Add `aria-sort`

```js
<th
  aria-sort="ascending"
>
```

Possible values:

aria-sort="none"aria-sort="ascending"aria-sort="descending"aria-sort="other"![Visualization](../../../../Assets/images/extracted/25-implementing-sortable-columns-with-aria-63ae4ed0-01.png)

---

## Dynamic Example

```js
<th
  aria-sort={
    sortDirection
  }
>
```

Screen reader announcement:

```text
Name
Sorted ascending
```

---
