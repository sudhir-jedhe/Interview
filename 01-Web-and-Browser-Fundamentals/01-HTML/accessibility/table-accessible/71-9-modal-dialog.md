# 9. Modal Dialog

Attributes:

```text
role="dialog"
aria-modal
aria-labelledby
```

```js
<div role="dialog" aria-modal="true" aria-labelledby="title">
  <h2 id="title">Delete User</h2>

  <button>Confirm</button>

  <button>Cancel</button>
</div>
```

---

# 10. Navigation Landmark

```js
<nav role="navigation" aria-label="Main Menu">
  <a href="/">Home</a>

  <a href="/">About</a>
</nav>
```

---

# 11. Table Sorting

```js
<th scope="col" aria-sort="ascending">
  Name
</th>
```

Possible values:

```text
ascending
descending
none
other
```

---
