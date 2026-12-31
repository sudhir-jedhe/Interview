# Promise.resolve Parameter Resolution (9.01.20 PM.png)

### 6. `Promise.resolve` Parameter Resolution (`9.01.20 PM.png`)

```javascript
Promise.resolve(() => {
  return "🍊";
}).then((data) => {
  console.log(data);
});

```

* **Concept:** `Promise.resolve(val)` does **not** invoke functions passed to it—it simply wraps whatever argument it receives into a resolved promise.
* Since the argument is a function `() => { return "🍊"; }`, `data` is that function itself.
* **Output:** `[Function (anonymous)]`

---

