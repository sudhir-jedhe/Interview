# Polyfills from Scratch — Quick Cheat Sheet

> **Back to Chapter:** [README.md](README.md) · **Core-JS Hub:** [01-Core-JavaScript/README.md](../README.md) · **Track Cheat Sheet:** [02-JavaScript-Deep-Dive](../../00-CHEAT-SHEET.md)

---

## 1. High-Frequency Interview Polyfills to Master Cold
1. `Function.prototype.myCall` / `myApply` / `myBind`
2. `Array.prototype.myMap` / `myFilter` / `myReduce` / `myFlat`
3. `Promise.myAll` / `myAllSettled` / `myRace` / `myAny`
4. `debounce(fn, delay)` & `throttle(fn, interval)`
5. `deepClone(obj, seen = new WeakMap())`
6. `memoize(fn)` & `curry(fn)`
7. `EventEmitter` (`on`, `off`, `emit`, `once`)

## 2. Quick Tip
Always handle edge cases: sparse arrays in `map`/`reduce`, `null`/`undefined` context in `call`/`apply`, non-promise primitives (`Promise.resolve(item)`) in `Promise.all`, and circular refs in `deepClone`!
