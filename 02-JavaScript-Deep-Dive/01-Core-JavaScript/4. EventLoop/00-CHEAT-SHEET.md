# Chapter 4: Event Loop, Call Stack & Microtasks — Quick Cheat Sheet

> **Back to Chapter:** [README.md](README.md) · **Core-JS Hub:** [01-Core-JavaScript/README.md](../README.md) · **Track Cheat Sheet:** [02-JavaScript-Deep-Dive](../../00-CHEAT-SHEET.md)

---

## 1. Browser Event Loop Cycle
```text
Call Stack (sync) ──▶ ALL Microtasks ──▶ Render (rAF, Layout, Paint) ──▶ 1 Macrotask ──┐
        ▲                                                                            │
        └────────────────────────────────────────────────────────────────────────────┘
```

| Queue | Examples | Priority |
| :--- | :--- | :---: |
| **Call Stack** | Regular function calls, `new Promise(executor)` body | 1 (now) |
| **Microtasks** | `Promise.then/catch/finally`, `queueMicrotask`, `MutationObserver` | 2 (drain all!) |
| **Render** | `requestAnimationFrame` | 3 (every ~16ms) |
| **Macrotasks** | `setTimeout`, `setInterval`, I/O, `MessageChannel` | 4 (one per tick) |

## 2. Output Traps
### Trap 1
```js
Promise.resolve().then(() => {
  console.log("A");
  Promise.resolve().then(() => console.log("B"));
});
setTimeout(() => console.log("C"), 0);
```
<details><summary>Show Answer</summary>
`A B C` — Newly queued microtasks (`B`) execute before the event loop moves on to the macrotask (`C`).
</details>
### Trap 2
```js
new Promise((resolve) => {
  console.log(1);
  resolve();
  console.log(2);
}).then(() => console.log(3));
console.log(4);
```
<details><summary>Show Answer</summary>
`1 2 4 3` — The Promise **executor** runs synchronously! Only `.then` callbacks are microtasks.
</details>
