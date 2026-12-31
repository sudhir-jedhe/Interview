# Arrow Function and this Context (Screenshot 2026-08-24 at 5.46.03 AM)

### 3. Arrow Function and `this` Context (`Screenshot 2026-08-24 at 5.46.03 AM`)

**Snippet:**

```javascript
const arrowFunc = () => {
  console.log(this.count);
};
arrowFunc();

```

* **Output:** `undefined`
* **Explanation:**
* Arrow functions inherit `this` lexically from their enclosing scope (here, the global execution context).
* `count` is not defined on the global object (`window`/`global`), so `this.count` evaluates to `undefined`.

---

