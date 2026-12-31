# Chapter 7: Arrays, Iteration, Polyfills & Transforms — Quick Cheat Sheet

> **Back to Chapter:** [README.md](README.md) · **Core-JS Hub:** [01-Core-JavaScript/README.md](../README.md) · **Track Cheat Sheet:** [02-JavaScript-Deep-Dive](../../00-CHEAT-SHEET.md)

---

## 1. Mutating vs Non-Mutating Methods
| Non-Mutating (returns new array) | Mutating (changes original!) | ES2023 Safe Alternatives |
| :--- | :--- | :--- |
| `map`, `filter`, `slice`, `concat`, `flat`, `flatMap` | `push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse` | `toSorted()`, `toReversed()`, `toSpliced()`, `with()` |

## 2. Numeric Sorting Trap
```js
[10, 2, 1].sort();             // [1, 10, 2]  ← lexicographic string sort!
[10, 2, 1].sort((a, b) => a - b); // [1, 2, 10] ✅
```

## 3. Output Trap
```js
console.log(["1", "2", "3"].map(parseInt));
```
<details><summary>Show Answer</summary>
`[1, NaN, NaN]` — `map` passes `(value, index)` so `parseInt("2", 1)` and `parseInt("3", 2)` use invalid radices! Use `.map(Number)`.
</details>
