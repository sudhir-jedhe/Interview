# The in Operator & Prototype Chain Checks (10.40.12 PM.png)

### 7. The `in` Operator & Prototype Chain Checks (`10.40.12 PM.png`)

```javascript
const obj = {};
let key = "constructor";

if (key in obj) {
  console.log('Key Found');
} else {
  console.log('Key Not Found');
}

```

* **Explanation:** Unlike `Object.hasOwn()` (which only checks own properties), the **`in` operator checks both own properties and inherited properties** up the prototype chain.
* Since `{}` inherits from `Object.prototype`, `Object.prototype.constructor` exists on the prototype chain.
* **Output:** `'Key Found'`

---

