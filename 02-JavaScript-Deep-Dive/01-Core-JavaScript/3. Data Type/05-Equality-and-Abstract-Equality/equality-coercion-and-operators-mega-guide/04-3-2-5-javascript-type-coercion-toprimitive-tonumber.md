# **3.2.5 JavaScript Type Coercion — **`ToPrimitive`**, **`ToNumber`**, **`ToString`**, **`ToBoolean`**, **`Symbol.toPrimitive`**, and the **`+`** Operator**

Type coercion is the process of converting a value from one JavaScript type to another.

JavaScript supports two types of conversion:

1. **Implicit coercion:** JavaScript automatically converts values when an operation requires it.
2. **Explicit coercion:** Developers intentionally convert values using functions such as `Number()`, `String()`, and `Boolean()`.

```js
// Explicit conversion
Number("100");   // 100
String(100);     // "100"
Boolean(1);      // true

// Implicit conversion
"100" + 10;      // "10010"
"100" - 10;      // 90
if ("hello") {
  console.log("Truthy");
}
```

Understanding type coercion is important for JavaScript interviews, debugging unexpected results, API data handling, and React applications.

## **1. JavaScript Type Coercion Overview**

JavaScript uses several abstract conversion operations internally.

**JavaScript Value**

Primitive or Object

**ToPrimitive**

Object → Primitive

**ToBoolean**

Value → Boolean

**ToNumber**

Value → Number

**ToString**

Value → String

These are ECMAScript abstract operations. They describe language behavior; they are not all directly callable JavaScript functions.

| Operation     | Purpose                      | Example         |
| ------------- | ---------------------------- | --------------- |
| `ToPrimitive` | Converts object to primitive | `[]` → `""`     |
| `ToNumber`    | Converts value to number     | `"10"` → `10`   |
| `ToString`    | Converts value to string     | `100` → `"100"` |
| `ToBoolean`   | Converts value to boolean    | `0` → `false`   |

Let's understand each operation.

