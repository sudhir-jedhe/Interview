# Question 78: How do Proxy and Reflect work together for JavaScript metaprogramming?

### Question 78: How do `Proxy` and `Reflect` work together for JavaScript metaprogramming?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** `Proxy` intercepts fundamental internal object operations (`[[Get]]`, `[[Set]]`, `[[HasProperty]]`, `[[OwnPropertyKeys]]`) via handler traps, while `Reflect` exposes matching methods to safely forward default behavior with accurate `receiver` semantics.
- **Detailed Explanation:**
- Forwarding with `Reflect.get(target, key, receiver)` instead of `target[key]` ensures that if `target` has a getter relying on `this`, `this` points to the Proxy (`receiver`) rather than the raw target.
- Powers modern reactive frameworks (such as Vue 3), validation wrappers, and virtualization layers.

- **Example:**

```javascript
const target = {
  _val: 10,
  get value() {
    return this._val;
  },
};

const proxy = new Proxy(target, {
  get(t, key, receiver) {
    console.log(`Reading ${String(key)}`);
    return Reflect.get(t, key, receiver);
  },
});
console.log(proxy.value); // Logs "Reading value", returns 10
```

- **Common Mistake:** A `Proxy` is not a security sandbox—any code holding a reference to the underlying `target` bypasses the traps completely.

---

