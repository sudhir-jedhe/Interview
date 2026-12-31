# Chapter 3: Data Types, Coercion & Equality — Quick Cheat Sheet

> **Back to Chapter:** [README.md](README.md) · **Core-JS Hub:** [01-Core-JavaScript/README.md](../README.md) · **Track Cheat Sheet:** [02-JavaScript-Deep-Dive](../../00-CHEAT-SHEET.md)

---

## 1. 8 ECMAScript Data Types
| Primitives (7 — immutable, copied by value) | Reference (1 — mutable, copied by reference) |
| :--- | :--- |
| `string`, `number`, `bigint`, `boolean`, `undefined`, `symbol`, `null` | `object` *(includes Arrays, Functions, Dates, Maps, Sets)* |

## 2. `typeof` Quirks & Reliable Checks
| Value | `typeof` | Better Check |
| :--- | :--- | :--- |
| `null` | `"object"` *(legacy bug!)* | `v === null` |
| `[]` | `"object"` | `Array.isArray(v)` |
| `NaN` | `"number"` | `Number.isNaN(v)` |
| `() => {}` | `"function"` | `typeof v === "function"` |

## 3. `==` vs `===` vs `Object.is`
- `null == undefined` → `true` (`===` is `false`)
- `NaN === NaN` → `false` (`Object.is(NaN, NaN)` is `true`)
- `+0 === -0` → `true` (`Object.is(+0, -0)` is `false`)

## 4. Output Traps
### Trap 1: `console.log(Boolean("false"), Boolean([]), Boolean({}), Boolean(0))`
<details><summary>Show Answer</summary>
`true true true false` — Only 8 falsy values exist: `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`.
</details>
### Trap 2: `console.log(1 + "2" + 3, 1 + 2 + "3")`
<details><summary>Show Answer</summary>
`"123" "33"` — `+` evaluates left-to-right; once a string appears, it concatenates.
</details>
