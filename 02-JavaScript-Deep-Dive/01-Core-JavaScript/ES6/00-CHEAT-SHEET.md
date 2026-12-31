# ES6+ (2012–2025), Classes & Prototypes — Quick Cheat Sheet

> **Back to Chapter:** [README.md](README.md) · **Core-JS Hub:** [01-Core-JavaScript/README.md](../README.md) · **Track Cheat Sheet:** [02-JavaScript-Deep-Dive](../../00-CHEAT-SHEET.md)

---

## 1. Prototype Chain vs `class`
- ES6 `class` is syntactic sugar over **constructor functions + prototype delegation** (with stricter rules: TDZ, always strict mode, must use `new`, non-enumerable methods).
- Lookup order: `instance` → `Class.prototype` → `Parent.prototype` → `Object.prototype` → `null`.

## 2. High-Impact Modern Features (ES2015–ES2024)
- **ES6:** `let`/`const`, arrow fns, destructuring, spread/rest, `class`, `Symbol`, `Map`/`Set`, Promises, ESM
- **ES2020:** `?.`, `??`, `BigInt`, `Promise.allSettled`, `globalThis`
- **ES2022:** Class private fields `#x`, top-level `await`, `Object.hasOwn`, `.at()`
- **ES2023–2024:** `toSorted`/`toReversed`/`toSpliced`, `Object.groupBy`, `Promise.withResolvers`

## 3. Self-Check
### Q1. How is a private class field (`#count`) different from `_count`?
<details><summary>Show Answer</summary>
`#count` is **engine-enforced private** (throws `SyntaxError` outside the class body). `_count` is only a naming convention and remains publicly readable.
</details>
