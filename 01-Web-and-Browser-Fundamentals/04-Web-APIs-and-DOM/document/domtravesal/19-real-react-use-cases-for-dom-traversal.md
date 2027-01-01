# Real React Use Cases for DOM Traversal

### Focus Management

```js
inputRef.current.focus();
```

---

### Scroll to Element

```js
sectionRef.current.scrollIntoView();
```

---

### Measuring Elements

```js
const width = divRef.current.offsetWidth;
```

---

### Drag & Drop

```js
itemRef.current.parentElement;
```

---

### Event Delegation in Lists

```js
event.target.closest(".list-item");
```

---
