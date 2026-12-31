# Chapter 9: Callbacks, Promises, `async`/`await` & Timers — Quick Cheat Sheet

> **Back to Chapter:** [README.md](README.md) · **Core-JS Hub:** [01-Core-JavaScript/README.md](../README.md) · **Track Cheat Sheet:** [02-JavaScript-Deep-Dive](../../00-CHEAT-SHEET.md)

---

## 1. Promise Combinators Compared
| Combinator | Resolves When | Rejects When | Use Case |
| :--- | :--- | :--- | :--- |
| `Promise.all` | ALL fulfill | **FIRST** rejects | Dependent parallel fetches |
| `Promise.allSettled` | ALL settle (never rejects) | Never | Batch reports, independent widgets |
| `Promise.race` | FIRST settles (fulfill or reject) | FIRST rejects | Request timeout wrapper |
| `Promise.any` | FIRST fulfills | ALL reject (`AggregateError`) | Fastest mirror / fallback CDN |

## 2. `async`/`await` Golden Rule
- Don't accidentally serialize independent calls with back-to-back `await`:
```js
// Slow (serial):
const a = await fetchA();
const b = await fetchB();
// Fast (parallel):
const [a, b] = await Promise.all([fetchA(), fetchB()]);
```

## 3. Output Trap
```js
Promise.resolve(1)
  .then(x => { throw new Error("boom"); })
  .catch(() => 2)
  .then(x => console.log(x));
```
<details><summary>Show Answer</summary>
`2` — `.catch()` returns a resolved Promise with `2`, so the chain continues into the next `.then()`.
</details>
