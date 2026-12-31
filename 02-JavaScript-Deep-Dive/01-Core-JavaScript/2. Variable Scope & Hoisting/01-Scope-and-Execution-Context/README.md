# 01 — Scope & Execution Context (Sequential Learning Curve)

> **Chapter:** [2. Variable Scope & Hoisting](../README.md) · **Track Index:** [INDEX.md](../../../INDEX.md)  
> **Start Here — Consolidated 13-Chapter Master Guide:** [JAVASCRIPT-MASTER-LEARNING-GUIDE.md](JAVASCRIPT-MASTER-LEARNING-GUIDE.md) *(unifies all 10 notes below into one continuous Senior React curriculum with `[Correction]` notes, output traps, coding problems & revision sheet!)*  
> **10 deep-dive source notes** ordered from **Beginner → Intermediate → Senior / V8 Internals** (all preserved untouched).  
> **Up Next →** [02-var-let-const-and-Block-Scope](../02-var-let-const-and-Block-Scope/README.md)

---

## Stage 1 — Scope Foundations (Beginner → Intermediate)

| # | Note | Level | Lines | Focus |
| :-: | :--- | :---: | ---: | :--- |
| **01** | [01-what-is-scope.md](01-what-is-scope.md) | 🟢 Beginner | 552 | Global, Function, and Block scope overview |
| **02** | [02-lexical-scope-and-scope-chain.md](02-lexical-scope-and-scope-chain.md) | 🟢 Beginner | 882 | Definition site vs. call site, Scope Chain, closure foundation |
| **03** | [03-variable-shadowing-basics.md](03-variable-shadowing-basics.md) | 🟢 Beginner | 548 | Valid vs. illegal shadowing, parameter shadowing, lookup |
| **04** | [04-variable-shadowing-let-const-and-tdz.md](04-variable-shadowing-let-const-and-tdz.md) | 🟡 Intermediate | 697 | Nested blocks, `let`/`const` shadowing & TDZ edge cases |

## Stage 2 — Execution Context Lifecycle (Intermediate → Advanced)

| # | Note | Level | Lines | Focus |
| :-: | :--- | :---: | ---: | :--- |
| **05** | [05-execution-context-and-call-stack.md](05-execution-context-and-call-stack.md) | 🟡 Intermediate | 2,345 | GEC, FEC, Eval EC, and the Call Stack |
| **06** | [06-creation-phase-vs-execution-phase.md](06-creation-phase-vs-execution-phase.md) | 🟡 Intermediate | 617 | Two-pass setup for `var`, `let`, `const`, and functions |
| **07** | [07-execution-context-and-lexical-environments-deep-dive.md](07-execution-context-and-lexical-environments-deep-dive.md) | 🟠 Advanced | 3,360 | Full anatomy linking EC, Lexical Environment & Closures |

## Stage 3 — ECMAScript Spec & V8 Internals (Senior / Staff)

| # | Note | Level | Lines | Focus |
| :-: | :--- | :---: | ---: | :--- |
| **08** | [08-global-environment-record-vs-globalThis.md](08-global-environment-record-vs-globalThis.md) | 🔴 Senior | 115 | Declarative Record vs. Object Record (`window`/`globalThis`) |
| **09** | [09-ecmascript-global-identifier-lookup.md](09-ecmascript-global-identifier-lookup.md) | 🔴 Senior | 124 | `GetBindingValue(name)` spec resolution algorithm |
| **10** | [10-v8-lexical-vs-variable-environment.md](10-v8-lexical-vs-variable-environment.md) | 🔴 Staff / V8 | 812 | C++ memory layout & V8 Ignition bytecode inspection |

---

## Study Tip: Two Ways to Read This Folder
- **Quick Interview Prep (45 min):** Read `01` → `02` → `03` → `06` → `08` → `10`.
- **Full Deep Mastery:** Read `01` through `10` in exact numerical order, running snippets in Node/DevTools.
