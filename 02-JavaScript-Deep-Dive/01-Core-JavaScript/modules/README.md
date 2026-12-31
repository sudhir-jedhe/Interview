# JavaScript Tutorial — Modules: ESM, CJS, Dynamic Import & Bundlers

> **Back to Core JS:** [01-Core-JavaScript/README.md](../README.md) · **Track Index:** [INDEX.md](../../INDEX.md) · **1-Page Summary:** [00-CHEAT-SHEET.md](00-CHEAT-SHEET.md)  
> Static vs dynamic imports, circular deps, tree-shaking & bundlers. (**39** study files)

---

## Learning Curve Map

```mermaid
flowchart LR
  L1["1. Fundamentals and History"]
  L2["2. ESM Execution and Top Le"]
  L3["3. Dynamic Import and Circu"]
  L4["4. Bundlers and Tree Shakin"]
  L5["5. modules and bundlers sen"]
  L1 --> L2
  L2 --> L3
  L3 --> L4
  L4 --> L5
```

---

## W3Schools-Style Lesson Path

| Lesson | Topic | Files | Code % | Start |
| :-: | :--- | ---: | :---: | :---: |
| **0** | **1-Page Cheat Sheet** | — | — | [Open](00-CHEAT-SHEET.md) |
| **1** | **01-Fundamentals-and-History** | 13 | 100% | [Lesson 1 →](01-Fundamentals-and-History/README.md) |
| **2** | **02-ESM-Execution-and-Top-Level-Await** | 3 | 100% | [Lesson 2 →](02-ESM-Execution-and-Top-Level-Await/) |
| **3** | **03-Dynamic-Import-and-Circular-Deps** | 8 | 100% | [Lesson 3 →](03-Dynamic-Import-and-Circular-Deps/README.md) |
| **4** | **04-Bundlers-and-Tree-Shaking** | 14 | 100% | [Lesson 4 →](04-Bundlers-and-Tree-Shaking/README.md) |
| **5** | **modules-and-bundlers-senior-guide** | 1 | 100% | [Lesson 5 →](modules-and-bundlers-senior-guide/README.md) |

---

## Detailed Lesson Contents

### Lesson 1 — 01-Fundamentals-and-History
- **Folder Guide:** [01-Fundamentals-and-History/README.md](01-Fundamentals-and-History/README.md)
1. [01-what-is-modules-and-its-need.md](01-Fundamentals-and-History/01-what-is-modules-and-its-need.md)
2. [02-wrap-code-in-es-modules-iifes-immediately-invoked.md](01-Fundamentals-and-History/02-wrap-code-in-es-modules-iifes-immediately-invoked.md)
3. [03-how-do-css-module-scripts-work-with-document.md](01-Fundamentals-and-History/03-how-do-css-module-scripts-work-with-document.md)
4. [04-live-bindings-in-es-modules-vs-commonjs.md](01-Fundamentals-and-History/04-live-bindings-in-es-modules-vs-commonjs.md)
5. [05-javascript-module-system.md](01-Fundamentals-and-History/05-javascript-module-system.md)
6. [06-how-did-javascript-transition-from-iife-to-amd-umd.md](01-Fundamentals-and-History/06-how-did-javascript-transition-from-iife-to-amd-umd.md)
7. [07-source-map-code.md](01-Fundamentals-and-History/07-source-map-code.md)
8. [08-javascript-modules.md](01-Fundamentals-and-History/08-javascript-modules.md)
9. [09-why-are-import-attributes-needed.md](01-Fundamentals-and-History/09-why-are-import-attributes-needed.md)
10. [11-how-was-the-iife-module-pattern-used-to-create-private.md](01-Fundamentals-and-History/11-how-was-the-iife-module-pattern-used-to-create-private.md)
- **Subfolders:** [10-monorepo/](01-Fundamentals-and-History/10-monorepo/README.md)

### Lesson 2 — 02-ESM-Execution-and-Top-Level-Await
1. [01-how-does-top-level-await-work-across-the-es-module.md](02-ESM-Execution-and-Top-Level-Await/01-how-does-top-level-await-work-across-the-es-module.md)
2. [02-three-phases-of-esm-execution-construction-parsing.md](02-ESM-Execution-and-Top-Level-Await/02-three-phases-of-esm-execution-construction-parsing.md)
3. [03-how-does-the-v8-engine-allocate-and-link-module.md](02-ESM-Execution-and-Top-Level-Await/03-how-does-the-v8-engine-allocate-and-link-module.md)

### Lesson 3 — 03-Dynamic-Import-and-Circular-Deps
- **Folder Guide:** [03-Dynamic-Import-and-Circular-Deps/README.md](03-Dynamic-Import-and-Circular-Deps/README.md)
1. [01-dynamic-import-vs-static-import-evaluation.md](03-Dynamic-Import-and-Circular-Deps/01-dynamic-import-vs-static-import-evaluation.md)
2. [02-detect-and-prevent-circular-dependencies-in-ts-js.md](03-Dynamic-Import-and-Circular-Deps/02-detect-and-prevent-circular-dependencies-in-ts-js.md)
3. [03-safely-load-dynamic-json-or-css-modules-with-try-catch.md](03-Dynamic-Import-and-Circular-Deps/03-safely-load-dynamic-json-or-css-modules-with-try-catch.md)
4. [04-how-do-import-attributes-formerly-import-assertions-work.md](03-Dynamic-Import-and-Circular-Deps/04-how-do-import-attributes-formerly-import-assertions-work.md)
5. [05-how-do-circular-dependencies-behave-differently-in-es.md](03-Dynamic-Import-and-Circular-Deps/05-how-do-circular-dependencies-behave-differently-in-es.md)
6. [06-how-does-dynamic-import-interact-with-top-level-await-and.md](03-Dynamic-Import-and-Circular-Deps/06-how-does-dynamic-import-interact-with-top-level-await-and.md)
7. [07-detect-and-prevent-circular-dependencies-in-ts-js-how-do.md](03-Dynamic-Import-and-Circular-Deps/07-detect-and-prevent-circular-dependencies-in-ts-js-how-do.md)
8. [08-how-do-import-attributes-formerly-import-assertions-work.md](03-Dynamic-Import-and-Circular-Deps/08-how-do-import-attributes-formerly-import-assertions-work.md)

### Lesson 4 — 04-Bundlers-and-Tree-Shaking
- **Folder Guide:** [04-Bundlers-and-Tree-Shaking/README.md](04-Bundlers-and-Tree-Shaking/README.md)
1. [01-package-json-sideeffects-false-vs-pure-annotations-pure.md](04-Bundlers-and-Tree-Shaking/01-package-json-sideeffects-false-vs-pure-annotations-pure.md)
2. [02-package-json-sideeffects-false-vs-pure-annotations-pure.md](04-Bundlers-and-Tree-Shaking/02-package-json-sideeffects-false-vs-pure-annotations-pure.md)
3. [03-how-do-modern-bundlers-like-vite-rollup-and-webpack.md](04-Bundlers-and-Tree-Shaking/03-how-do-modern-bundlers-like-vite-rollup-and-webpack.md)
4. [04-esm-export-import-achieve-module-level-data-encapsulation.md](04-Bundlers-and-Tree-Shaking/04-esm-export-import-achieve-module-level-data-encapsulation.md)
5. [05-package-json-sideeffects-false-vs-pure-annotations-pure.md](04-Bundlers-and-Tree-Shaking/05-package-json-sideeffects-false-vs-pure-annotations-pure.md)
6. [06-package-json-sideeffects-false-vs-pure-annotations-pure.md](04-Bundlers-and-Tree-Shaking/06-package-json-sideeffects-false-vs-pure-annotations-pure.md)
7. [07-package-json-sideeffects-false-vs-pure-annotations-pure.md](04-Bundlers-and-Tree-Shaking/07-package-json-sideeffects-false-vs-pure-annotations-pure.md)
8. [08-tree-shaking.md](04-Bundlers-and-Tree-Shaking/08-tree-shaking.md)
9. [09-package-json-sideeffects-false-vs-pure-annotations-pure.md](04-Bundlers-and-Tree-Shaking/09-package-json-sideeffects-false-vs-pure-annotations-pure.md)
10. [10-package-json-sideeffects-false-vs-pure-annotations-pure.md](04-Bundlers-and-Tree-Shaking/10-package-json-sideeffects-false-vs-pure-annotations-pure.md)
- *…plus 4 more files inside [04-Bundlers-and-Tree-Shaking/](04-Bundlers-and-Tree-Shaking/README.md)*

### Lesson 5 — modules-and-bundlers-senior-guide
- **Folder Guide:** [modules-and-bundlers-senior-guide/README.md](modules-and-bundlers-senior-guide/README.md)
1. [12-javascript-modules-and-bundlers-complete-senior.md](modules-and-bundlers-senior-guide/12-javascript-modules-and-bundlers-complete-senior.md)

---

## Navigation

⬅ **Previous Chapter:** [ES6](../ES6/README.md) &nbsp;|&nbsp; **All Chapters:** [01-Core-JavaScript](../README.md) &nbsp;|&nbsp; **Next Chapter:** [DOM-and-Browser-APIs](../DOM-and-Browser-APIs/README.md) ➡
