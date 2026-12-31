# 1. Code Examples for Cleaning Up Event Listeners

Forgotten event listeners are one of the most common causes of memory leaks because they keep references to DOM elements, handlers, and captured variables alive.

---

## Vanilla JavaScript

### ❌ Memory Leak

```javascript
const button = document.getElementById("save");

button.addEventListener("click", handleSave);

// Element removed
button.remove();

// Listener still exists
```

Problem:

```text
Element removed
↓
Listener reference remains
↓
GC cannot reclaim memory
```

---

### ✅ Correct Cleanup

```javascript
const button = document.getElementById("save");

function handleSave() {
  console.log("saved");
}

button.addEventListener("click", handleSave);

// Cleanup
button.removeEventListener("click", handleSave);

button.remove();
```

---

## React Example

### ❌ Wrong

```jsx
useEffect(() => {
  window.addEventListener("resize", onResize);
}, []);
```

The listener remains after component unmount.

---

### ✅ Correct

```jsx
useEffect(() => {
  function onResize() {
    console.log(window.innerWidth);
  }

  window.addEventListener("resize", onResize);

  return () => {
    window.removeEventListener("resize", onResize);
  };
}, []);
```

Proper cleanup of side effects such as event listeners is a recommended solution for React memory leaks.

---

## Using AbortController

Modern browsers support automatic listener cleanup.

```javascript
const controller = new AbortController();

window.addEventListener("resize", onResize, {
  signal: controller.signal,
});

// Cleanup
controller.abort();
```

---

