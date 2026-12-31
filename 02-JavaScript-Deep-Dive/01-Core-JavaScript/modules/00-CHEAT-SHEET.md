# Modules: ESM, CJS, Dynamic Import & Bundlers — Quick Cheat Sheet

> **Back to Chapter:** [README.md](README.md) · **Core-JS Hub:** [01-Core-JavaScript/README.md](../README.md) · **Track Cheat Sheet:** [02-JavaScript-Deep-Dive](../../00-CHEAT-SHEET.md)

---

## 1. ES Modules (ESM) vs CommonJS (CJS)
| Feature | ESM (`import`/`export`) | CommonJS (`require`) |
| :--- | :--- | :--- |
| Loading | Static / async (tree-shakeable!) | Dynamic / synchronous |
| Bindings | **Live read-only bindings** | Copied values (object refs) |
| Top-level `this` | `undefined` | `module.exports` |
| Strict mode | Always on | Opt-in |
| Top-level `await` | ✅ Supported | ❌ No |

## 2. Dynamic `import()`
- Returns a **Promise** resolving to the module namespace — enables route-level code splitting & lazy loading.
