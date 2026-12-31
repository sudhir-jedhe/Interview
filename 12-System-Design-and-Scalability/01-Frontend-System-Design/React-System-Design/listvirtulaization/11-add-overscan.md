# Add Overscan

Without overscan:

```txt
Rows pop in late
```

Bad UX.

---

Add:

```js
const OVERSCAN = 5;
```

Update:

```js
const endIndex = startIndex + VISIBLE_ITEMS + OVERSCAN;
```

Now:

```txt
Extra rows rendered
```

for smoother scrolling.

---

