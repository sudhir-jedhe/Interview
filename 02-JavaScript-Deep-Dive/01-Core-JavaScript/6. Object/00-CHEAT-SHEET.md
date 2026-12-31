# Chapter 6: Objects, Descriptors, Cloning, Map/Set & Proxy — Quick Cheat Sheet

> **Back to Chapter:** [README.md](README.md) · **Core-JS Hub:** [01-Core-JavaScript/README.md](../README.md) · **Track Cheat Sheet:** [02-JavaScript-Deep-Dive](../../00-CHEAT-SHEET.md)

---

## 1. Locking Objects
| Method | Add | Delete | Edit |
| :--- | :---: | :---: | :---: |
| `Object.preventExtensions` | ❌ | ✅ | ✅ |
| `Object.seal` | ❌ | ❌ | ✅ |
| `Object.freeze` | ❌ | ❌ | ❌ |

*(All three are **shallow**! Write recursion or check descriptors for nested objects.)*

## 2. Shallow vs Deep Clone
| Method | Depth | Handles `Date`/`Map`/`Set`/Cycles? | Keeps Functions? |
| :--- | :---: | :---: | :---: |
| `{ ...obj }` / `Object.assign` | Shallow | N/A | ✅ |
| `JSON.parse(JSON.stringify(obj))` | Deep | ❌ (loses `Date`, `undefined`, cycles) | ❌ |
| `structuredClone(obj)` | Deep | ✅ Yes | ❌ Throws on fn |

## 3. `Object` vs `Map`
- Use **`Map`** for non-string keys, frequent add/delete, reliable insertion order, and `.size` in $O(1)$.
- Use **`WeakMap`** for private metadata tied to object lifecycle (auto-garbage-collected).

## 4. Self-Check
### Q1. Why does `obj.hasOwnProperty("a")` fail on `Object.create(null)`?
<details><summary>Show Answer</summary>
Null-prototype objects do not inherit `Object.prototype`. Use **`Object.hasOwn(obj, "a")`** (ES2022) instead!
</details>
