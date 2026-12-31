# 02 — Variables, Block Scope, TDZ & Hoisting (Consolidated Progressive Module)

> **Back to Parent Folder:** [../README.md](../README.md) · **Chapter Cheat Sheet:** [../../00-CHEAT-SHEET.md](../../00-CHEAT-SHEET.md) · **Core JS Hub:** [../../../README.md](../../../README.md)  
> Consolidates the overlapping source notes (`01`–`09`, `15`) into **7 clean, non-overlapping, fact-checked files** — zero quiz UI noise, zero outdated TDZ myths, and every original note preserved untouched in the parent folder.

---

## Dependency Map & Study Order

```mermaid
flowchart LR
  F1["01. var / let / const Fundamentals"] --> F2["02. Hoisting & TDZ"]
  F2 --> F3["03. Block Scope, var Leaks & switch"]
  F3 --> F4["04. Global Env & Undeclared"]
  F4 --> F5["05. Loops & Per-Iteration Env"]
  F5 --> F6["06. Interview Q&A & Output Traps"]
```

| Order | File | Consolidates | Focus |
| :-: | :--- | :--- | :--- |
| **1** | [01-var-let-const-fundamentals.md](01-var-let-const-fundamentals.md) | `01`, `04`, `07`, `08` | Master table, `const` binding vs. value, `Object.freeze`/`deepFreeze`, React immutability |
| **2** | [02-hoisting-and-tdz.md](02-hoisting-and-tdz.md) | `01`, `04`, `07` | Creation phase, TDZ lifecycle, function/arrow/`class` hoisting |
| **3** | [03-block-scope-and-var-leaks.md](03-block-scope-and-var-leaks.md) | `02`, `03`, `06` | `var` block leaks, shared `switch` `LexicalEnvironment`, corrected TDZ error, ESLint `no-case-declarations` |
| **4** | [04-global-environment-and-undeclared.md](04-global-environment-and-undeclared.md) | `05`, `09` | Object vs. Declarative Record, `globalThis`, implicit globals, `undeclared` vs. `undefined` vs. `null` |
| **5** | [05-loops-and-per-iteration-env.md](05-loops-and-per-iteration-env.md) | `15` | `CreatePerIterationEnvironment`, desugared loop, binding vs. snapshot, V8 escape analysis |
| **6** | [06-interview-qa-and-output-traps.md](06-interview-qa-and-output-traps.md) | All (`01`–`09`, `15`) | 3-tier drill sheet: (A) Conceptual Q&A, (B) `<details>` Output Traps, (C) React Scenarios |

---

## Study & Interview Workflow

1. **First Pass (Learning):** Read `01` → `05` in exact order.
2. **Active Recall (Interview Prep):** Drill only [06-interview-qa-and-output-traps.md](06-interview-qa-and-output-traps.md) — predict the exact **value or error type** (`SyntaxError` vs. `ReferenceError` vs. `TypeError`) before expanding `<details>`.
3. **Final 10-Minute Warmup:** Scan only the **One-Line Interview Answer** blockquotes and **Quick Revision Tables** in files `01`–`05`.

### Key Corrections Applied During Merge
- **Hoisting myth fixed:** `let`, `const`, and `class` *are* hoisted (registered in the Environment Record) — they throw `ReferenceError` because they stay **uninitialized in the TDZ**.
- **`switch` TDZ error fixed:** Old note `03` claimed `ReferenceError: a is not defined`. The real error when jumping to `case 1` before `let a` executes in `case 0` is **`ReferenceError: Cannot access 'a' before initialization` (TDZ)** — confirmed by `02`.
- **Quiz UI noise removed:** Stripped raw `"4/5 correct"`, `"Reset"`, and `"Submit answers"` artifacts and converted drills into collapsible `<details>` blocks.
