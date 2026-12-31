# **13. Senior-Level Interview Questions**

1. What is the difference between implicit and explicit type coercion?
2. Explain the `ToPrimitive` abstract operation.
3. What is the difference between `valueOf()` and `toString()`?
4. What is `Symbol.toPrimitive` and why is it useful?
5. What are the three conversion hints?
6. Why does `[] + []` return an empty string?
7. Why does `[] + {}` return `"[object Object]"`?
8. Why does `"10" - 5` return `5`, but `"10" + 5` return `"105"`?
9. Why does `Number(null)` return `0`, but `Number(undefined)` return `NaN`?
10. Why does `Boolean([])` return `true`?
11. What is the difference between `Number()` and `parseInt()`?
12. Why does `10n + 10` throw a TypeError?
13. Why does `String(Symbol("id"))` work but `Symbol("id") + ""` throw?
14. What is the difference between unary plus and binary plus?
15. How can implicit coercion cause bugs in React conditional rendering?

## **14. Interactive Interview Practice**

Try these questions without executing the code first.

**JavaScript coercion quiz**

0/ answered

## **15. Final Revision**

| Concept              | Remember                                                       |
| -------------------- | -------------------------------------------------------------- |
| `ToPrimitive`        | Object → Primitive                                             |
| `ToNumber`           | Value → Number                                                 |
| `ToString`           | Value → String                                                 |
| `ToBoolean`          | Value → Boolean                                                |
| `Symbol.toPrimitive` | Customizes object primitive conversion                         |
| `valueOf()`          | Provides an object's primitive representation when appropriate |
| `toString()`         | Provides a string representation                               |
| Unary `+`            | Numeric conversion                                             |
| Binary `+`           | Addition or concatenation                                      |
| `-`, `*`, `/`        | Generally perform numeric conversion                           |
| `Number()`           | Converts the complete value                                    |
| `parseInt()`         | Parses an integer prefix                                       |
| `parseFloat()`       | Parses a decimal-number prefix                                 |

**Senior developer takeaway:** Never depend on implicit type coercion for business-critical calculations or API validation. Explicitly validate and convert data at application boundaries. Understand implicit coercion so you can debug JavaScript behavior and explain it confidently in interviews.

**Recommended next topic:** JavaScript Operators — Arithmetic, Comparison, Logical, Bitwise, Nullish Coalescing, Optional Chaining, Short-Circuit Evaluation, and Operator Precedence.

