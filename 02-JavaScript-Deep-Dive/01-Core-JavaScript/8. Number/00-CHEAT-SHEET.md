# Chapter 8A: Numbers, `NaN`, Precision & `BigInt` — Quick Cheat Sheet

> **Back to Chapter:** [README.md](README.md) · **Core-JS Hub:** [01-Core-JavaScript/README.md](../README.md) · **Track Cheat Sheet:** [02-JavaScript-Deep-Dive](../../00-CHEAT-SHEET.md)

---

## 1. Floating-Point & Safe Integer Rules
- `0.1 + 0.2 === 0.3` is **`false`** (`0.30000000000000004`) — compare with `Math.abs(a - b) < Number.EPSILON` (or store cents as integers).
- `Number.MAX_SAFE_INTEGER` = `2**53 - 1` (`9007199254740991`). Beyond this, use **`BigInt`** (`123n`).
- Prefer `Number.isNaN(x)` over global `isNaN(x)` (`isNaN("hi")` is `true`, `Number.isNaN("hi")` is `false`).

## 2. Output Trap
```js
console.log(typeof NaN, Number.isNaN("abc"), isNaN("abc"));
```
<details><summary>Show Answer</summary>
`"number" false true` — Global `isNaN` coerces to number first; `Number.isNaN` does not.
</details>
