# Differences between null and undefined

### 1. Differences between `null` and `undefined`

* **`undefined`**: Represents the unintentional absence of any value. A variable that has been declared but not assigned a value is `undefined`. Functions without a return statement implicitly return `undefined`.
* **`null`**: Represents the intentional assignment of an "empty" or non-existent value. It is explicitly set by code to indicate "no object" or "no value."
* **Type comparison**:
* `typeof undefined === "undefined"`
* `typeof null === "object"` (a historical, unfixable bug in the original JavaScript implementation).

* **Equality**:
* `null == undefined` evaluates to `true` (loose equality treats them as equivalent empty values).
* `null === undefined` evaluates to `false` (distinct primitive types).

* **Arithmetic coercion**: `Number(null) === 0`, whereas `Number(undefined) === NaN`.

---

