# 8. Memory Optimization

## Avoid Per-Node Closures

Bad:

```javascript
rows.forEach(row => {
  row.addEventListener(
    "click",
    () => {
       ...
    }
  );
});
```

Creates:

```text
100,000 Functions
```

---

## Reuse Handlers

```javascript
function handleClick(e) {}

grid.addEventListener("click", handleClick);
```

---

## Remove Global Listeners

```javascript
removeEventListener();
```

when modals, popups, or temporary components are removed.

---

