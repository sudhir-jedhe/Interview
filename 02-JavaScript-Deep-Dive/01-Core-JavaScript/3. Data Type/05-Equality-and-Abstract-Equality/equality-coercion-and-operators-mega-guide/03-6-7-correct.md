# **6 / 7 correct**

Try again

## **11. Quick Revision Cheat Sheet**

| Expression            | Output  |
| --------------------- | ------- |
| `5 == "5"`            | `true`  |
| `5 === "5"`           | `false` |
| `true == 1`           | `true`  |
| `true == "true"`      | `false` |
| `null == undefined`   | `true`  |
| `null === undefined`  | `false` |
| `null == 0`           | `false` |
| `0 == false`          | `true`  |
| `"" == 0`             | `true`  |
| `[] == 0`             | `true`  |
| `[] == ![]`           | `true`  |
| `[1,2] == "1,2"`      | `true`  |
| `NaN == NaN`          | `false` |
| `NaN === NaN`         | `false` |
| `Object.is(NaN, NaN)` | `true`  |
| `+0 === -0`           | `true`  |
| `Object.is(+0, -0)`   | `false` |
| `[] === []`           | `false` |

### **Final interview answer**

**What is the difference between **`==`** and **`===`** in JavaScript?**

`==` is the Abstract Equality operator. It compares two operands after applying the type-conversion rules defined by ECMAScript when necessary. For example, `5 == "5"` returns `true` because the string is converted to a number.

`===` is the Strict Equality operator. It does not perform type coercion. For example, `5 === "5"` returns `false` because the operands have different types.

In production applications, I generally prefer `===` because it makes comparisons predictable. I may deliberately use `== null` when I want to check both `null` and `undefined` in one condition.

**Recommended next topic:** JavaScript Type Coercion — `ToPrimitive`, `ToNumber`, `ToString`, `ToBoolean`, `Symbol.toPrimitive`, and the `+` operator.

