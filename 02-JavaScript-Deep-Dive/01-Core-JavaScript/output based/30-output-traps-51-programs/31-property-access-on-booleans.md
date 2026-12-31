# Property Access on Booleans (10.47.55 PM.png)

### 2. Property Access on Booleans (`10.47.55 PM.png`)

```javascript
let isPass = false;
console.log(isPass.randomKey);

```

* **Concept:** When accessing properties on primitives (like booleans, numbers, strings), JavaScript temporarily boxes the primitive into an `Object` wrapper (`new Boolean(false)`).
* Since `randomKey` does not exist on `Boolean.prototype`, it returns `undefined` without throwing an error.
* **Output:** `undefined`

---

