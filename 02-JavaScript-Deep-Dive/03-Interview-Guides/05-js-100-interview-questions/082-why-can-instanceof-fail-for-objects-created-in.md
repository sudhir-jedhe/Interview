# Question 82: Why can instanceof fail for objects created in another browser realm, and why

### Question 82: Why can `instanceof` fail for objects created in another browser realm, and why is `Array.isArray()` safer for arrays?

- **Category:** Scenario | **Level:** Advanced
- **Direct Answer:** Every browser realm (such as an `<iframe>` or `vm` context) has its own global object and distinct `Array.prototype`, so `iframeArray instanceof window.Array` returns `false`; `Array.isArray()` performs an internal brand check that works reliably across realms.
- **Detailed Explanation:**
- `obj instanceof Ctor` walks `obj`'s prototype chain looking for `Ctor.prototype`. Because `iframe.contentWindow.Array !== window.Array`, their prototypes do not match.
- `Array.isArray(val)` inspects the internal `[[Array]]` exotic object slot directly, independent of prototype chains or `Symbol.hasInstance` overrides.

- **Example:**

```javascript
// Assuming an iframe in the DOM:
// const iframeArray = iframe.contentWindow.Array.of(1, 2, 3);
// console.log(iframeArray instanceof Array);     // false!
// console.log(Array.isArray(iframeArray));       // true!
```

- **Broader Lesson:** Prototype identity is realm-bound; prefer brand checks (`Array.isArray`, `ArrayBuffer.isView`, `Object.prototype.toString.call`) when validating values across frame or worker boundaries.

---

