# Problem

Suppose we have:

```js
const items = Array.from({ length: 100000 }, (_, i) => `Item ${i + 1}`);
```

Rendering:

```js
items.map(...)
```

creates:

```txt
100,000 DOM Nodes
```

Problems:

```txt
❌ Slow rendering
❌ Large memory usage
❌ Janky scrolling
❌ Browser freezes
```

---

