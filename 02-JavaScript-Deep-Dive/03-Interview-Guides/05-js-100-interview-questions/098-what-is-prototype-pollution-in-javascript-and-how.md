# Question 98: What is prototype pollution in JavaScript, and how can applications reduce th

### Question 98: What is prototype pollution in JavaScript, and how can applications reduce the risk?

- **Category:** Scenario | **Level:** Advanced
- **Direct Answer:** Prototype pollution occurs when untrusted input controls property keys in recursive merge or path-assignment functions—allowing keys like `__proto__`, `constructor`, or `prototype` to inject properties onto `Object.prototype` across the entire application; prevent it by rejecting special keys, validating schemas, and using `Map` or `Object.create(null)`.
- **Detailed Explanation:**
- If an attacker sends `{"__proto__": {"isAdmin": true}}` to an unsafe deep-merge utility, `Object.prototype.isAdmin` becomes `true` for every plain object in the runtime, potentially bypassing authorization checks.
- **Defenses:** Block `__proto__`, `prototype`, and `constructor` keys; validate payloads with strict schemas (e.g., Zod); use `Map` for arbitrary user keys; use `Object.hasOwn()` when reading properties.

- **Example:**

```javascript
function safeSet(obj, key, val) {
  if (key === "__proto__" || key === "constructor" || key === "prototype") {
    return; // Block prototype pollution vector
  }
  obj[key] = val;
}
```

- **Security Mindset:** Prototypes are a core language feature; the vulnerability arises when untrusted strings are allowed to traverse prototype chains during writes.

---

