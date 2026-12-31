# Missing Parameters & Optional Chaining (9.14.41 PM.png)

### 2. Missing Parameters & Optional Chaining (`9.14.41 PM.png`)

```javascript
function transform(arr) {
  console.log(arr[99]);
}

transform();

```

* **The Problem:** Calling `transform()` without arguments sets `arr = undefined`.
* Evaluating `arr[99]` attempts to access a property on `undefined`, triggering a runtime exception.
* **Error:** `TypeError: Cannot read properties of undefined (reading '99')`
* **Fix:** Use optional chaining `arr?.[99]` or default parameter `function transform(arr = [])`.

---

