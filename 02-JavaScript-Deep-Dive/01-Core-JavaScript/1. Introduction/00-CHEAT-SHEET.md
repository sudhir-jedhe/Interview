# Chapter 1: JavaScript Introduction & Runtime — Quick Cheat Sheet

> **Back to Chapter:** [README.md](README.md) · **Core-JS Hub:** [01-Core-JavaScript/README.md](../README.md) · **Track Cheat Sheet:** [02-JavaScript-Deep-Dive](../../00-CHEAT-SHEET.md)

---

## 1. Where JavaScript Runs
| Environment | Engine | Host APIs |
| :--- | :--- | :--- |
| **Browser (Chrome/Node)** | V8 | DOM, `fetch`, `localStorage`, `setTimeout` |
| **Firefox** | SpiderMonkey | DOM, Web APIs |
| **Safari** | JavaScriptCore | DOM, Web APIs |
| **Node.js / Deno / Bun** | V8 / JSC | `fs`, `http`, `process`, streams |

## 2. How `<script>` Loading Works
```text
<script src>        → Stops HTML parse → downloads → executes immediately
<script defer src>  → Downloads in parallel → runs IN ORDER after HTML parsed
<script async src>  → Downloads in parallel → runs AS SOON as downloaded (order random)
<script type=module>→ Deferred by default, strict mode, private module scope!
```

## 3. Self-Check
### Q1. Is JavaScript compiled or interpreted?
<details><summary>Show Answer</summary>
**Both (JIT-compiled).** Modern engines like V8 parse → interpret bytecode (Ignition) → optimize hot paths into native machine code (TurboFan) with deoptimization bailouts.
</details>
