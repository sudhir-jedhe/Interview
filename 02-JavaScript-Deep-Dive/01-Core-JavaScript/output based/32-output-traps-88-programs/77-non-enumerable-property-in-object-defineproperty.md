# Non-Enumerable Property in Object.defineProperty (4.21.03 AM.png)

### 8. Non-Enumerable Property in `Object.defineProperty` (`4.21.03 AM.png`)

```javascript
const obj = {};

Object.defineProperty(obj, 'a', {
  value: "char"
});

console.log(obj.a);
console.log(Object.keys(obj));

```

* **`obj.a`:** The property exists with value `"char"`.
* **`Object.keys(obj)`:** Properties defined via `Object.defineProperty` have `enumerable: false` by default. `Object.keys()` only returns own enumerable properties, so `'a'` is excluded.
* **Output:**

```text
char
[]

```

---

