# Chapter 8B: Strings, Methods & Text Problems — Quick Cheat Sheet

> **Back to Chapter:** [README.md](README.md) · **Core-JS Hub:** [01-Core-JavaScript/README.md](../README.md) · **Track Cheat Sheet:** [02-JavaScript-Deep-Dive](../../00-CHEAT-SHEET.md)

---

## 1. String Extraction Cheat Table
| Method | Negative Index? | 2nd Arg Meaning |
| :--- | :---: | :--- |
| `slice(start, end)` | ✅ Yes | End index (exclusive) |
| `substring(start, end)` | ❌ Treated as `0` | End index (swaps if `start > end`) |
| `at(index)` | ✅ Yes | Single char (`"abc".at(-1)` → `"c"`) |

## 2. Immutability Reminder
Strings in JavaScript are **immutable**: `s[0] = "X"` silently fails (or throws `TypeError` in strict mode). Always build a new string.

## 3. Output Trap
```js
console.log("🚀".length, [..."🚀"].length);
```
<details><summary>Show Answer</summary>
`2 1` — JS strings use UTF-16 code units; emojis use surrogate pairs. Spreading `[...str]` iterates by Unicode code points!
</details>
