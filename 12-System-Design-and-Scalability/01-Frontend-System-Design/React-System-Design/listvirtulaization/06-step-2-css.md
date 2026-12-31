# Step 2: CSS

```css
#container {
  height: 400px;
  overflow-y: auto;
  position: relative;

  border: 1px solid #ccc;
}

#spacer {
  position: relative;
}

#items {
  position: absolute;
  top: 0;
  width: 100%;
}

.row {
  height: 40px;

  display: flex;
  align-items: center;

  padding-left: 10px;

  border-bottom: 1px solid #eee;
}
```

---

# Step 3: Data

```js
const items = Array.from({ length: 100000 }, (_, index) => ({
  id: index,
  label: `Item ${index + 1}`,
}));
```

---

