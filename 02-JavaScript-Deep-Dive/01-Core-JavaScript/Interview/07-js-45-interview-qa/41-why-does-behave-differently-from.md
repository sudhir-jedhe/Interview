# Why does == behave differently from ===?

#### 41. Why does `==` behave differently from `===`?

* **`==` (Abstract Equality):** Performs implicit **type coercion** if the types on both sides differ before comparing values.
* **`===` (Strict Equality):** Compares both **type** and **value** without performing implicit type conversion.

```javascript
console.log(5 == '5');   // true  (Coerces string '5' to number 5)
console.log(5 === '5');  // false (Types differ: number vs string)

console.log(null == undefined);  // true
console.log(null === undefined); // false

```

---

