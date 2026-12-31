# Best Practices for Managing Closures

Closures themselves are not leaks.

Leaks occur when closures retain references longer than necessary.

---

## ✅ Keep Closures Small

Bad:

```javascript
const hugeData = new Array(1000000);

button.onclick = () => {
  process(hugeData);
};
```

Closure retains:

```text
1M Records
```

indefinitely.

---

## ✅ Avoid Capturing DOM Nodes

Bad:

```javascript
const element = document.getElementById("grid");

function listener() {
  console.log(element.innerHTML);
}
```

If the element is removed but the closure survives, the DOM node may remain in memory.

---

## ✅ Null Large References

```javascript
let data = loadHugeDataset();

/* use data */

data = null;
```

after the data is no longer required.

---

## ✅ Cleanup Event Listeners

Every listener creates a closure.

```javascript
button.addEventListener("click", handler);
```

Always remove it:

```javascript
button.removeEventListener("click", handler);
```

Event listeners frequently keep closures alive much longer than expected.

---

## ✅ Cleanup Timers

Timers also retain closures.

```javascript
const id = setInterval(() => {
  processData();
}, 1000);
```

Cleanup:

```javascript
clearInterval(id);
```

Uncleared timers are a common production memory leak source.

---

## ✅ Use useCallback Carefully

Bad:

```jsx
const handler = useCallback(() => {
  // captures 20 props
  // captures huge data
}, []);
```

The callback may unintentionally keep large objects alive.

Capture only what is necessary.

---

