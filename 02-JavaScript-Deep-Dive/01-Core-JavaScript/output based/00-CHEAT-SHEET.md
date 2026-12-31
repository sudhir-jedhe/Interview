# Output-Based JavaScript Traps — Quick Cheat Sheet

> **Back to Chapter:** [README.md](README.md) · **Core-JS Hub:** [01-Core-JavaScript/README.md](../README.md) · **Track Cheat Sheet:** [02-JavaScript-Deep-Dive](../../00-CHEAT-SHEET.md)

---

## 1. 4-Step Method for ANY Output-Based Question
1. **Creation Phase:** Hoist function declarations & `var` (`undefined`); mark `let`/`const` as TDZ.
2. **Sync Pass:** Execute top-to-bottom; remember Promise executor is sync!
3. **Microtasks:** Drain ALL `Promise.then` / `queueMicrotask` callbacks (including nested ones).
4. **Macrotasks:** Run ONE `setTimeout` / `setInterval` callback, then go back to Step 3!

## 2. Final Warmup Trap
```js
const a = {};
const b = { key: "b" };
const c = { key: "c" };
a[b] = 123;
a[c] = 456;
console.log(a[b]);
```
<details><summary>Show Answer</summary>
`456` — Plain object keys are coerced to strings, so both `b` and `c` become `"[object Object]"`! Use a `Map` for object keys.
</details>
