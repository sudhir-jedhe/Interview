# JavaScript Tutorial — Chapter 2: Scope, `var`/`let`/`const`, TDZ & Hoisting

> **Back to Core JS:** [01-Core-JavaScript/README.md](../README.md) · **Track Index:** [INDEX.md](../../INDEX.md) · **1-Page Summary:** [00-CHEAT-SHEET.md](00-CHEAT-SHEET.md)  
> Designed like a **W3Schools progressive tutorial**: start at Lesson 1 and click **Next Lesson** until you can pass the quiz & output traps without peeking!

---

## Learning Curve Map

```mermaid
flowchart LR
  L1["1. Scope & EC (Beginner to V8)"] --> L2["2. var / let / const & Block Scope"]
  L2 --> L3["3. Temporal Dead Zone (TDZ)"]
  L3 --> L4["4. Hoisting Mechanics"]
  L4 --> L5["5. Mutability & Descriptors"]
  L5 --> L6["6. Statements & using / await using"]
  L6 --> L7["7. Module Scope & IIFE"]
  L7 --> L8["8. Output Traps & Interview Q&A"]
```

---

## W3Schools-Style Lesson Path

| Lesson | Topic | Level | Key Question You'll Answer | Start |
| :-: | :--- | :---: | :--- | :---: |
| **0** | **1-Page Cheat Sheet** | ⚡ Quick Ref | All tables, diagrams & 5 output traps | [Open](00-CHEAT-SHEET.md) |
| **1** | **Scope & Execution Context** *(10 notes)* | 🟢 → 🔴 | Where can variables be accessed & how does V8 run them? | [Lesson 1 →](01-Scope-and-Execution-Context/README.md) |
| **2** | **`var`, `let`, `const` & Block Scope** *(15 notes)* | 🟢 → 🟡 | Why did ES6 add `let`/`const` & per-iteration loop bindings? | [Lesson 2 →](02-var-let-const-and-Block-Scope/README.md) |
| **3** | **Temporal Dead Zone (TDZ)** *(5 notes)* | 🟡 Intermediate | Why does reading `let`/`const` early throw `ReferenceError`? | [Lesson 3 →](03-Temporal-Dead-Zone-TDZ/README.md) |
| **4** | **Hoisting Mechanics** *(5 notes + worked examples)* | 🟡 → 🟠 | How do `var`, functions, classes & `if`-blocks hoist? | [Lesson 4 →](04-Hoisting-Mechanics/README.md) |
| **5** | **Mutability & Property Descriptors** *(4 notes)* | 🟠 Advanced | Why can you mutate a `const` object, and how do you lock it? | [Lesson 5 →](05-Mutability-and-Property-Descriptors/) |
| **6** | **Statements & Resource Management** *(3 notes)* | 🔴 Senior | How do labels, Completion Records & `using` work? | [Lesson 6 →](06-Statements-and-Resource-Management/) |
| **7** | **Module Scope & IIFE** *(2 focused units)* | 🟡 Intermediate | How do ES Modules & IIFEs keep globals clean? | [Lesson 7 →](07-Module-Scope-and-IIFE/) |
| **8** | **Output Traps & Interview Q&A** *(5 notes)* | ✅ Practice | Can you predict tricky scope & hoisting outputs? | [Lesson 8 →](08-Output-and-Interview/) |

> **What moved out (zero content lost):** Parts `04`–`61` of the old `2.13` mega-note were actually Design Patterns, SOLID, Clean Code, Enterprise React, and React System Design scenarios—now neatly placed in:
> - `09-Architecture-and-System-Patterns/02-Design-Patterns/js-design-patterns-5-pack/`
> - `09-Architecture-and-System-Patterns/01-OOP-Principles/solid-principles-js-react/`
> - `09-Architecture-and-System-Patterns/02-Design-Patterns/clean-code-principles/`
> - `05-React-Deep-Dive/03-Component-Patterns/03-architecture-and-design-systems/enterprise-react-series/`
> - `12-System-Design-and-Scalability/01-Frontend-System-Design/React-System-Design/enterprise-scenarios-1-to-7/`

---

## Detailed Lesson Contents

### Lesson 1 — Scope & Execution Context
- **Start with the curated roadmap:** [01-Scope-and-Execution-Context/README.md](01-Scope-and-Execution-Context/README.md) (`01` → `10`)

### Lesson 2 — `var`, `let`, `const` & Block Scope
1. [01-what-is-var-let-const.md](02-var-let-const-and-Block-Scope/01-what-is-var-let-const.md)
2. [04-javascript-var-let-and-const.md](02-var-let-const-and-Block-Scope/04-javascript-var-let-and-const.md)
3. [06-var-ignores-block-scope.md](02-var-let-const-and-Block-Scope/06-var-ignores-block-scope.md)
4. [07-compare-let-var-const.md](02-var-let-const-and-Block-Scope/07-compare-let-var-const.md)
5. [08-const.md](02-var-let-const-and-Block-Scope/08-const.md) · [11-var.md](02-var-let-const-and-Block-Scope/11-var.md) · [12-let.md](02-var-let-const-and-Block-Scope/12-let.md)
6. [02-explain-why-declaring-let-or-const-inside-multiple-switch.md](02-var-let-const-and-Block-Scope/02-explain-why-declaring-let-or-const-inside-multiple-switch.md) · [03-let-inside-switch-block-scope.md](02-var-let-const-and-Block-Scope/03-let-inside-switch-block-scope.md)
7. [05-why-let-and-const-are-not-added-to-global-scope-variable.md](02-var-let-const-and-Block-Scope/05-why-let-and-const-are-not-added-to-global-scope-variable.md) · [09-undeclaredvariable.md](02-var-let-const-and-Block-Scope/09-undeclaredvariable.md)
8. [10-how-do-you-configure-the-no-shadow-and-no-shadow.md](02-var-let-const-and-Block-Scope/10-how-do-you-configure-the-no-shadow-and-no-shadow.md)
9. [13-how-did-the-iife-immediately-invoked-function-expression.md](02-var-let-const-and-Block-Scope/13-how-did-the-iife-immediately-invoked-function-expression/README.md)
10. [14-explain-how-block-scoping-and-let-bindings-work-under-the.md](02-var-let-const-and-Block-Scope/14-explain-how-block-scoping-and-let-bindings-work-under-the.md) · [15-how-does-the-javascript-engine-create-a-new-per-iteration.md](02-var-let-const-and-Block-Scope/15-how-does-the-javascript-engine-create-a-new-per-iteration.md)

### Lesson 3 — Temporal Dead Zone (TDZ)
1. [01-what-is-the-temporal-dead-zone-tdz-in-javascript-and-why.md](03-Temporal-Dead-Zone-TDZ/01-what-is-the-temporal-dead-zone-tdz-in-javascript-and-why/README.md)
2. [02-temporal-dead-zone.md](03-Temporal-Dead-Zone-TDZ/02-temporal-dead-zone.md) · [03-temporal-deadzone.md](03-Temporal-Dead-Zone-TDZ/03-temporal-deadzone.md) · [04-temporal-dead-zone.md](03-Temporal-Dead-Zone-TDZ/04-temporal-dead-zone.md)
3. [05-explain-the-temporal-dead-zone-tdz-in-javascript-with.md](03-Temporal-Dead-Zone-TDZ/05-explain-the-temporal-dead-zone-tdz-in-javascript-with.md)

### Lesson 4 — Hoisting Mechanics
1. [01-what-is-hoisting.md](04-Hoisting-Mechanics/01-what-is-hoisting.md) · [02-what-is-hoisting.md](04-Hoisting-Mechanics/02-what-is-hoisting.md)
2. [03-hoisting-mechanics-for-functions-classes-and-vars.md](04-Hoisting-Mechanics/03-hoisting-mechanics-for-functions-classes-and-vars.md)
3. [04-explain-how-function-declarations-hoist-inside-if-blocks.md](04-Hoisting-Mechanics/04-explain-how-function-declarations-hoist-inside-if-blocks.md)
4. [05-tricky-js-hoisting-interview-questions-var-let-const.md](04-Hoisting-Mechanics/05-tricky-js-hoisting-interview-questions-var-let-const.md)
5. [2-6-2-hoisting-example-1/README.md](04-Hoisting-Mechanics/2-6-2-hoisting-example-1/README.md) *(worked examples)*

### Lesson 5 — Mutability & Property Descriptors
1. [01-what-is-mutable.md](05-Mutability-and-Property-Descriptors/01-what-is-mutable.md)
2. [02-writable-false.md](05-Mutability-and-Property-Descriptors/02-writable-false.md)
3. [03-configurable-true.md](05-Mutability-and-Property-Descriptors/03-configurable-true.md)
4. [04-to-prevent-an-object-or-array-from-being-mutated-in.md](05-Mutability-and-Property-Descriptors/04-to-prevent-an-object-or-array-from-being-mutated-in.md)

### Lesson 6 — Statements & Explicit Resource Management
1. [01-explain-how-javascript-labeled-statements-and-labeled.md](06-Statements-and-Resource-Management/01-explain-how-javascript-labeled-statements-and-labeled.md)
2. [02-js-explicit-resource-management-using-await-using-try.md](06-Statements-and-Resource-Management/02-js-explicit-resource-management-using-await-using-try.md)
3. [03-ecmascript-completion-records-in-try-catch-finally-catch.md](06-Statements-and-Resource-Management/03-ecmascript-completion-records-in-try-catch-finally-catch.md)

### Lesson 7 — Module Scope & IIFE
1. [01-what-is-module-in-js-scope-and-import-export.md](07-Module-Scope-and-IIFE/01-what-is-module-in-js-scope-and-import-export.md)
2. [2-13-wrap-code-in-es-modules-iifes-immediately-invoked-function/README.md](07-Module-Scope-and-IIFE/2-13-wrap-code-in-es-modules-iifes-immediately-invoked-function/README.md) *(parts `00`–`03`)*

### Lesson 8 — Output Traps & Interview Q&A
1. [01-interview.md](08-Output-and-Interview/01-interview.md) *(20 hoisting & scope questions)*
2. Output Drills: [1.md](08-Output-and-Interview/Output/1.md) · [2.md](08-Output-and-Interview/Output/2.md) · [3.md](08-Output-and-Interview/Output/3.md) · [4.md](08-Output-and-Interview/Output/4.md)

---

## Navigation
⬅ **Previous Chapter:** [1. Introduction](../1.%20Introduction/README.md) &nbsp;|&nbsp; **Next Chapter:** [3. Data Type](../3.%20Data%20Type/README.md) ➡
