# 6. Keyboard Accessible Sorting

Bad:

```jsx
<th onClick={sort}>
  Name
</th>
```

Good:

```jsx
<th scope="col">
  <button
    onClick={sort}
    aria-label="Sort by name"
  >
    Name
  </button>
</th>
```

Benefits:

✅ Focusable

✅ Keyboard accessible

✅ Screen reader friendly

***

