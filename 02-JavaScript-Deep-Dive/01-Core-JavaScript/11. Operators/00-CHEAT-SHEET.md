# Chapter 11: Operators, Short-Circuiting & Bitwise — Quick Cheat Sheet

> **Back to Chapter:** [README.md](README.md) · **Core-JS Hub:** [01-Core-JavaScript/README.md](../README.md) · **Track Cheat Sheet:** [02-JavaScript-Deep-Dive](../../00-CHEAT-SHEET.md)

---

## 1. `||` vs `??` (Nullish Coalescing)
| Expression | Result | Why |
| :--- | :---: | :--- |
| `0 \|\| 10` | `10` | `0` is falsy |
| `0 ?? 10` | `0` | `??` only falls back on `null` or `undefined`! |
| `"" ?? "fallback"` | `""` | Empty string is NOT nullish |
| `null ?? "fallback"` | `"fallback"` | Nullish |

## 2. Short-Circuit & Optional Chaining
- `a && b`: returns `a` if falsy, else `b`
- `a?.b?.()`: returns `undefined` instead of throwing `TypeError` when `a`/`b` is nullish

## 3. Output Trap
```js
console.log(1 < 2 < 3, 3 > 2 > 1);
```
<details><summary>Show Answer</summary>
`true false` — Left-to-right: `(3 > 2) > 1` → `true > 1` → `1 > 1` → `false`!
</details>
