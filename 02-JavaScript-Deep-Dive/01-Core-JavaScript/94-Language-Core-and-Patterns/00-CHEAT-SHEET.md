# Language Core, Strict Mode, Errors & Patterns — Quick Cheat Sheet

> **Back to Chapter:** [README.md](README.md) · **Core-JS Hub:** [01-Core-JavaScript/README.md](../README.md) · **Track Cheat Sheet:** [02-JavaScript-Deep-Dive](../../00-CHEAT-SHEET.md)

---

## 1. What `"use strict"` Changes
- Throws on undeclared variable assignment (prevents accidental globals)
- Top-level/plain-function `this` becomes `undefined` instead of `globalThis`
- Disallows duplicate parameter names and deleting non-configurable props

## 2. Error Handling Rule
- Use `try { ... } catch (err) { ... } finally { ... }`: `finally` runs even after `return` inside `try`/`catch`!
- Note: synchronous `try/catch` will NOT catch an un-`await`ed Promise rejection.
