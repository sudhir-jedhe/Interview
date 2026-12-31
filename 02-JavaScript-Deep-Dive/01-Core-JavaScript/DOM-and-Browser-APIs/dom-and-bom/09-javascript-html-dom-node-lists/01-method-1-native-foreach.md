# Method 1: Native .forEach()

### Method 1: Native `.forEach()`

Unlike `HTMLCollection`, modern `NodeList` objects have a built-in `.forEach()` method:

```javascript
const items = document.querySelectorAll(".item");

items.forEach((node, index) => {
  console.log(`Node ${index}:`, node.textContent);
});

```

---

