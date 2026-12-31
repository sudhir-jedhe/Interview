# Enumerate the benefits and drawbacks of immutability and explain how you can achieve it in

### 24. **Enumerate the benefits and drawbacks of immutability and explain how you can achieve it in your code.**

**Benefits**: Safer code, no unintended side effects, easier to reason about.
**Drawbacks**: Can lead to performance issues if not handled correctly (e.g., copying large objects).
To enforce immutability, use `Object.freeze()` or use libraries like `Immutable.js`.

---

