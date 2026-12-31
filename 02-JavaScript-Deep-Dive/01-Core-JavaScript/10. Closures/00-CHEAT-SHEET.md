# Chapter 10: Closures, Lexical Scope & Memory — Quick Cheat Sheet

> **Back to Chapter:** [README.md](README.md) · **Core-JS Hub:** [01-Core-JavaScript/README.md](../README.md) · **Track Cheat Sheet:** [02-JavaScript-Deep-Dive](../../00-CHEAT-SHEET.md)

---

## 1. Mental Model
```text
outer() finishes and pops off Call Stack
   └── Its Lexical Environment STAYS ALIVE on the Heap
       because inner() holds a live [[Environment]] reference!
```

## 2. Common Real-World Uses
- Private state & module pattern (data encapsulation)
- Function factories (`makeAdder(5)`), currying, partial application
- Memoization caches & `debounce`/`throttle` timers
- React hooks state & callbacks *(watch out for **stale closures**!)*

## 3. Output Trap
```js
function makeCounter() {
  let count = 0;
  return () => ++count;
}
const c1 = makeCounter(), c2 = makeCounter();
console.log(c1(), c1(), c2());
```
<details><summary>Show Answer</summary>
`1 2 1` — Each call to `makeCounter()` creates an independent lexical environment.
</details>
