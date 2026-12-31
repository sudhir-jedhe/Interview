# As [] is true, should [] == true also be true?

### 5. As `[]` is true, should `[] == true` also be true?

Let's evaluate this step-by-step:

1. When evaluated in a boolean context (such as `if ([])`), JavaScript converts `[]` via `ToBoolean([])`. Every object reference in JavaScript is **truthy**, so `Boolean([]) === true`.
2. When evaluating `[] == true`, the loose equality operator (`==`) does **not** evaluate truthiness directly. Instead, it follows the ECMAScript coercion algorithm:

* Rule: If one operand is a boolean, convert the boolean to a number first: `true` becomes `1`. The comparison becomes `[] == 1`.
* Rule: Compare an object to a primitive by converting the object via `ToPrimitive([])`. For arrays, `[].toString()` produces `""`. The expression becomes `"" == 1`.
* Rule: Compare a string to a number by converting the string to a number: `Number("")` produces `0`. The comparison becomes `0 == 1`.

1. `0 == 1` evaluates to `false`.

Therefore, the premise that `[] == true` should be true is **incorrect**. `[]` is truthy, but `[] == true` is `false`.

---

