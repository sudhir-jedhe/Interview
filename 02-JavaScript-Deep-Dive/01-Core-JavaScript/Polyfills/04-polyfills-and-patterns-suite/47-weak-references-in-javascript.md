# Weak References in JavaScript

### 14. **Weak References in JavaScript**

Weak references allow you to hold a reference to an object without preventing it from being garbage collected. This is useful for caching.

#### Example

```javascript
let obj = { name: "Bob" };
let weakRef = new WeakRef(obj);

console.log(weakRef.deref()); // { name: "Bob" }

obj = null;  // obj can now be garbage collected
```

---

