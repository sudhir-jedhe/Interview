# Question 79: What are Proxy invariants, and why can a Proxy trap throw even when the trap 

### Question 79: What are Proxy invariants, and why can a Proxy trap throw even when the trap itself returns a valid-looking value?

- **Category:** Scenario | **Level:** Advanced
- **Direct Answer:** Proxy invariants are engine-enforced consistency rules that prevent a Proxy from reporting results that contradict non-configurable or non-extensible guarantees on the target object; violating them throws a `TypeError`.
- **Detailed Explanation:**
- **Examples of Invariants:**
- If a target property is `configurable: false` and `writable: false`, a `get` trap **must** return that exact property value.
- An `ownKeys` trap cannot hide a `configurable: false` own property of the target, nor report extra keys if the target is non-extensible.
- A `has` trap cannot return `false` for a non-configurable own property.

- **Example:**

```javascript
const target = {};
Object.defineProperty(target, "id", {
  value: 1,
  configurable: false,
  writable: false,
});

const badProxy = new Proxy(target, {
  get() {
    return 999;
  }, // Violates invariant!
});
// console.log(badProxy.id); // TypeError: 'get' on proxy: property 'id' is a read-only and non-configurable data property...
```

- **Why This Is Advanced:** Knowing trap names is intermediate; understanding invariants prevents subtle runtime `TypeError` crashes when wrapping frozen or sealed objects.

---

