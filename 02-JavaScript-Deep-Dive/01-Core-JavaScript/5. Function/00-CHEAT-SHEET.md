# Chapter 5: Functions, `this`, HOFs, Currying & Debounce — Quick Cheat Sheet

> **Back to Chapter:** [README.md](README.md) · **Core-JS Hub:** [01-Core-JavaScript/README.md](../README.md) · **Track Cheat Sheet:** [02-JavaScript-Deep-Dive](../../00-CHEAT-SHEET.md)

---

## 1. `this` Binding Rules (Precedence Order)
1. **`new` binding**: `new Fn()` → brand-new object
2. **Explicit binding**: `fn.call(obj)`, `fn.apply(obj)`, `fn.bind(obj)`
3. **Implicit binding**: `obj.fn()` → `obj`
4. **Default binding**: `fn()` → `undefined` (strict) / `globalThis` (sloppy)
5. **Arrow function `=>`**: Ignores 1–4; inherits lexical outer `this`!

## 2. `call` vs `apply` vs `bind`
| Method | Args Format | Runs Immediately? | Returns |
| :--- | :--- | :---: | :--- |
| `call` | `a, b, c` | ✅ Yes | Return value |
| `apply` | `[a, b, c]` | ✅ Yes | Return value |
| `bind` | `a, b` (partial) | ❌ No | New bound function |

## 3. Debounce vs Throttle
- **Debounce:** Wait until user *stops* firing for `delay` ms (search input, resize end).
- **Throttle:** Execute at most once every `interval` ms (scroll position, button spam).

## 4. Output Trap
```js
const user = { name: "Ada", greet() { return this.name; } };
const fn = user.greet;
console.log(user.greet(), fn());
```
<details><summary>Show Answer</summary>
`"Ada" undefined` (strict mode) — Extracting `user.greet` loses the implicit `this` receiver. Fix with `user.greet.bind(user)`.
</details>
