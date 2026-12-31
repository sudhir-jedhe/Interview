# Step 5: Render Visible Rows

```js
function render() {
  const scrollTop = container.scrollTop;

  const startIndex = Math.floor(scrollTop / ITEM_HEIGHT);

  const endIndex = startIndex + VISIBLE_ITEMS + 5;

  const visibleItems = items.slice(startIndex, endIndex);

  itemsContainer.innerHTML = "";

  visibleItems.forEach((item, index) => {
    const div = document.createElement("div");

    div.className = "row";

    div.style.position = "absolute";

    div.style.top = `${(startIndex + index) * ITEM_HEIGHT}px`;

    div.textContent = item.label;

    itemsContainer.appendChild(div);
  });
}
```

---

# Step 6: Listen To Scroll

```js
container.addEventListener("scroll", render);
```

Initial render:

```js
render();
```

---

