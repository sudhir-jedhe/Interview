# Differences between == and ===

### 2. Differences between `==` and `===`

* **`==` (Abstract / Loose Equality)**: Compares two values after performing **implicit type coercion** if the operands are of different types according to the ECMAScript Abstract Equality Comparison Algorithm.
* `'5' == 5` is `true` (string converts to number).
* `false == 0` is `true` (boolean converts to number).

* **`===` (Strict Equality)**: Compares both **value and type** without type coercion. If types differ, it returns `false` immediately.
* `'5' === 5` is `false`.
* `null === undefined` is `false`.

* **Edge Cases for `===**`:
* `NaN === NaN` is `false` (use `Number.isNaN()` or `Object.is()`).
* `-0 === +0` is `true` (whereas `Object.is(-0, +0)` is `false`).

---

