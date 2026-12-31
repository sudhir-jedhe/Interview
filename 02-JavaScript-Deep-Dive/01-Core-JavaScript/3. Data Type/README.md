# JavaScript Tutorial — Chapter 3: Data Types, Coercion & Equality

> **Back to Core JS:** [01-Core-JavaScript/README.md](../README.md) · **Track Index:** [INDEX.md](../../INDEX.md) · **1-Page Summary:** [00-CHEAT-SHEET.md](00-CHEAT-SHEET.md)  
> Primitives vs references, `null`/`undefined`, type coercion, `==` vs `===` & `typeof`. (**112** study files)

---

## Learning Curve Map

```mermaid
flowchart LR
  L1["1. Data Types and Primitive"]
  L2["2. null undefined and undec"]
  L3["3. Value vs Reference"]
  L4["4. Type Coercion and Conver"]
  L5["5. Equality and Abstract Eq"]
  L6["6. Type Checking and instan"]
  L7["7. Output Traps and Intervi"]
  L1 --> L2
  L2 --> L3
  L3 --> L4
  L4 --> L5
  L5 --> L6
  L6 --> L7
```

---

## W3Schools-Style Lesson Path

| Lesson | Topic | Files | Code % | Start |
| :-: | :--- | ---: | :---: | :---: |
| **0** | **1-Page Cheat Sheet** | — | — | [Open](00-CHEAT-SHEET.md) |
| **1** | **01-Data-Types-and-Primitives** | 17 | 82% | [Lesson 1 →](01-Data-Types-and-Primitives/README.md) |
| **2** | **02-null-undefined-and-undeclared** | 31 | 77% | [Lesson 2 →](02-null-undefined-and-undeclared/README.md) |
| **3** | **03-Value-vs-Reference** | 5 | 100% | [Lesson 3 →](03-Value-vs-Reference/) |
| **4** | **04-Type-Coercion-and-Conversion** | 11 | 100% | [Lesson 4 →](04-Type-Coercion-and-Conversion/README.md) |
| **5** | **05-Equality-and-Abstract-Equality** | 34 | 76% | [Lesson 5 →](05-Equality-and-Abstract-Equality/) |
| **6** | **06-Type-Checking-and-instanceof** | 7 | 100% | [Lesson 6 →](06-Type-Checking-and-instanceof/README.md) |
| **7** | **07-Output-Traps-and-Interview** | 7 | 86% | [Lesson 7 →](07-Output-Traps-and-Interview/README.md) |

---

## Detailed Lesson Contents

### Lesson 1 — 01-Data-Types-and-Primitives
- **Folder Guide:** [01-Data-Types-and-Primitives/README.md](01-Data-Types-and-Primitives/README.md)
1. [01-what-do-you-mean-by-primitive-data-type.md](01-Data-Types-and-Primitives/01-what-do-you-mean-by-primitive-data-type.md)
2. [02-javascript-object-data-type.md](01-Data-Types-and-Primitives/02-javascript-object-data-type.md)
3. [03-isnan.md](01-Data-Types-and-Primitives/03-isnan.md)
4. [04-boolean.md](01-Data-Types-and-Primitives/04-boolean.md)
5. [05-numeric-separators.md](01-Data-Types-and-Primitives/05-numeric-separators.md)
6. [06-bigint.md](01-Data-Types-and-Primitives/06-bigint.md)
7. [07-boolean.md](01-Data-Types-and-Primitives/07-boolean.md)
8. [08-javascript-nan.md](01-Data-Types-and-Primitives/08-javascript-nan.md)
9. [09-data-types.md](01-Data-Types-and-Primitives/09-data-types.md)
10. [10-falsy.md](01-Data-Types-and-Primitives/10-falsy.md)
- **Subfolders:** [3-2-javascript-primitives/](01-Data-Types-and-Primitives/3-2-javascript-primitives/README.md)

### Lesson 2 — 02-null-undefined-and-undeclared
- **Folder Guide:** [02-null-undefined-and-undeclared/README.md](02-null-undefined-and-undeclared/README.md)
1. [01-null.md](02-null-undefined-and-undeclared/01-null.md)
2. [02-undefined.md](02-null-undefined-and-undeclared/02-undefined.md)
3. [03-undeclared-and-undefined.md](02-null-undefined-and-undeclared/03-undeclared-and-undefined.md)
4. [04-null-and-undefined.md](02-null-undefined-and-undeclared/04-null-and-undefined.md)
5. [05-undeclared-undefined-null.md](02-null-undefined-and-undeclared/05-undeclared-undefined-null.md)
6. [06-null-vs-null.md](02-null-undefined-and-undeclared/06-null-vs-null.md)
7. [07-null-key-differences-between-null-and-und.md](02-null-undefined-and-undeclared/07-null-key-differences-between-null-and-und.md)
8. [08-difference-between-undefined-and-undeclared.md](02-null-undefined-and-undeclared/08-difference-between-undefined-and-undeclared.md)
9. [09-explain-the-difference-between-null-and-undefined.md](02-null-undefined-and-undeclared/09-explain-the-difference-between-null-and-undefined.md)
10. [10-null-undefined.md](02-null-undefined-and-undeclared/10-null-undefined.md)
- *…plus 2 more files inside [02-null-undefined-and-undeclared/](02-null-undefined-and-undeclared/README.md)*
- **Subfolders:** [3-2-4-javascript-undefined/](02-null-undefined-and-undeclared/3-2-4-javascript-undefined/README.md) · [3-2-6-undefined-to-null/](02-null-undefined-and-undeclared/3-2-6-undefined-to-null/README.md)

### Lesson 3 — 03-Value-vs-Reference
1. [01-pass-by-reference-or-pass-by-value.md](03-Value-vs-Reference/01-pass-by-reference-or-pass-by-value.md)
2. [02-call-by-value-call-by-reference.md](03-Value-vs-Reference/02-call-by-value-call-by-reference.md)
- **Subfolders:** [03-call-by-value-call-by-reference/](03-Value-vs-Reference/03-call-by-value-call-by-reference/README.md)

### Lesson 4 — 04-Type-Coercion-and-Conversion
- **Folder Guide:** [04-Type-Coercion-and-Conversion/README.md](04-Type-Coercion-and-Conversion/README.md)
1. [01-what-is-the-difference-between-implicit-and-explicit.md](04-Type-Coercion-and-Conversion/01-what-is-the-difference-between-implicit-and-explicit.md)
2. [02-note.md](04-Type-Coercion-and-Conversion/02-note.md)
3. [03-+.md](04-Type-Coercion-and-Conversion/03-+.md)
4. [04-coercion-notes.md](04-Type-Coercion-and-Conversion/04-coercion-notes.md)
5. [05-boxing.md](04-Type-Coercion-and-Conversion/05-boxing.md)
6. [06-autoboxing-in-javascript.md](04-Type-Coercion-and-Conversion/06-autoboxing-in-javascript.md)
7. [07-javascript-type-coercion.md](04-Type-Coercion-and-Conversion/07-javascript-type-coercion.md)
8. [08-javascript-type-conversion.md](04-Type-Coercion-and-Conversion/08-javascript-type-conversion.md)
9. [09-coercion.md](04-Type-Coercion-and-Conversion/09-coercion.md)
10. [10-javascript-tostring.md](04-Type-Coercion-and-Conversion/10-javascript-tostring.md)
- *…plus 1 more files inside [04-Type-Coercion-and-Conversion/](04-Type-Coercion-and-Conversion/README.md)*

### Lesson 5 — 05-Equality-and-Abstract-Equality
1. [01-is-true-then-why-howto-make-it-true.md](05-Equality-and-Abstract-Equality/01-is-true-then-why-howto-make-it-true.md)
2. [02-equal.md](05-Equality-and-Abstract-Equality/02-equal.md)
3. [04-explain-step-by-step-how-javascript-s-abstract-equality.md](05-Equality-and-Abstract-Equality/04-explain-step-by-step-how-javascript-s-abstract-equality.md)
- **Subfolders:** [03-object-is/](05-Equality-and-Abstract-Equality/03-object-is/README.md) · [equality-coercion-and-operators-mega-guide/](05-Equality-and-Abstract-Equality/equality-coercion-and-operators-mega-guide/README.md)

### Lesson 6 — 06-Type-Checking-and-instanceof
- **Folder Guide:** [06-Type-Checking-and-instanceof/README.md](06-Type-Checking-and-instanceof/README.md)
1. [01-instanceof.md](06-Type-Checking-and-instanceof/01-instanceof.md)
2. [02-detecttype.md](06-Type-Checking-and-instanceof/02-detecttype.md)
3. [03-primitive-instanceof.md](06-Type-Checking-and-instanceof/03-primitive-instanceof.md)
4. [04-difference-between-instanceof-and-typeof.md](06-Type-Checking-and-instanceof/04-difference-between-instanceof-and-typeof.md)
5. [05-typechecking.md](06-Type-Checking-and-instanceof/05-typechecking.md)
6. [06-detectdatatype.md](06-Type-Checking-and-instanceof/06-detectdatatype.md)
7. [07-instanceof-javascript-quiz-and-explanation.md](06-Type-Checking-and-instanceof/07-instanceof-javascript-quiz-and-explanation.md)

### Lesson 7 — 07-Output-Traps-and-Interview
- **Folder Guide:** [07-Output-Traps-and-Interview/README.md](07-Output-Traps-and-Interview/README.md)
1. [1.md](07-Output-Traps-and-Interview/1.md)
2. [10.md](07-Output-Traps-and-Interview/10.md)
3. [3.md](07-Output-Traps-and-Interview/3.md)
4. [4.md](07-Output-Traps-and-Interview/4.md)
5. [7.md](07-Output-Traps-and-Interview/7.md)
6. [9.md](07-Output-Traps-and-Interview/9.md)
7. [Interview.md](07-Output-Traps-and-Interview/Interview.md)

---

## Navigation

⬅ **Previous Chapter:** [2. Variable Scope & Hoisting](../2.%20Variable%20Scope%20%26%20Hoisting/README.md) &nbsp;|&nbsp; **All Chapters:** [01-Core-JavaScript](../README.md) &nbsp;|&nbsp; **Next Chapter:** [4. EventLoop](../4.%20EventLoop/README.md) ➡
