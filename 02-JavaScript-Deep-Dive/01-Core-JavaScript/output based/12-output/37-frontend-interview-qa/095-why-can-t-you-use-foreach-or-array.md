# Why can't you use forEach or array methods on a NodeList?

### 6. Why can't you use `forEach` or array methods on a `NodeList`?

* A `NodeList` is an **array-like object**, not an instance of `Array`. It contains numeric indices and a `.length` property, but does not inherit from `Array.prototype`.
* In modern browsers, `NodeList.prototype.forEach` is natively implemented. However, array methods like `.map()`, `.filter()`, `.reduce()`, `.slice()`, or `.some()` are missing.
* **To convert it to a real array:**

```javascript
const elements = Array.from(document.querySelectorAll('.item'));
// Or via spread operator:
const elements = [...document.querySelectorAll('.item')];

```

---

