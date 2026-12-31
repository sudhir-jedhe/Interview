# Sortable Table Example

For sortable columns:

```jsx
<th
  scope="col"
  aria-sort="ascending"
>
  <button
    onClick={sortByName}
    aria-label="Sort by name"
  >
    Name
  </button>
</th>
```

Screen readers announce:

```text
Name, sorted ascending
```

***

