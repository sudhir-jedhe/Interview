# JavaScript Tutorial — Output-Based JavaScript Traps

> **Back to Core JS:** [01-Core-JavaScript/README.md](../README.md) · **Track Index:** [INDEX.md](../../INDEX.md) · **1-Page Summary:** [00-CHEAT-SHEET.md](00-CHEAT-SHEET.md)  
> Predict tricky console outputs covering hoisting, coercion, async & `this`. (**665** study files)

---

## Learning Curve Map

```mermaid
flowchart LR
  L1["1. output"]
  L2["2. output traps 47 programs"]
  L3["3. output traps 50 programs"]
  L4["4. output traps 51 programs"]
  L5["5. output traps 88 programs"]
  L6["6. solution 1 typeof check "]
  L7["7. output"]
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
| **1** | **12-output** | 246 | 71% | [Lesson 1 →](12-output/README.md) |
| **2** | **28-output-traps-47-programs** | 48 | 98% | [Lesson 2 →](28-output-traps-47-programs/README.md) |
| **3** | **29-output-traps-50-programs** | 51 | 96% | [Lesson 3 →](29-output-traps-50-programs/README.md) |
| **4** | **30-output-traps-51-programs** | 52 | 96% | [Lesson 4 →](30-output-traps-51-programs/README.md) |
| **5** | **32-output-traps-88-programs** | 89 | 97% | [Lesson 5 →](32-output-traps-88-programs/README.md) |
| **6** | **34-solution-1-typeof-check-standard** | 3 | 67% | [Lesson 6 →](34-solution-1-typeof-check-standard/README.md) |
| **7** | **output** | 139 | 100% | [Lesson 7 →](output/README.md) |
| **8** | **Chapter Notes** | 37 | — | [Read Below](#chapter-notes) |

---

## Detailed Lesson Contents

### Lesson 1 — 12-output
- **Folder Guide:** [12-output/README.md](12-output/README.md)
1. [01-basicjs.md](12-output/01-basicjs.md)
2. [02-networking.md](12-output/02-networking.md)
3. [03-code-snippet.md](12-output/03-code-snippet.md)
4. [04-why-this-happens.md](12-output/04-why-this-happens.md)
5. [05-original-code-snippet.md](12-output/05-original-code-snippet.md)
6. [06-code-snippet.md](12-output/06-code-snippet.md)
7. [07-code-snippet.md](12-output/07-code-snippet.md)
8. [08-explanation.md](12-output/08-explanation.md)
9. [09-using-var.md](12-output/09-using-var.md)
10. [10-step-by-step-explanation.md](12-output/10-step-by-step-explanation.md)
- *…plus 26 more files inside [12-output/](12-output/README.md)*
- **Subfolders:** [29-output-traps-80-programs/](12-output/29-output-traps-80-programs/README.md) · [37-frontend-interview-qa/](12-output/37-frontend-interview-qa/README.md) · [tryCatch/](12-output/tryCatch/)

### Lesson 2 — 28-output-traps-47-programs
- **Folder Guide:** [28-output-traps-47-programs/README.md](28-output-traps-47-programs/README.md)
1. [00-intro-preamble.md](28-output-traps-47-programs/00-intro-preamble.md)
2. [01-function-overwriting-vs-variable-assignment.md](28-output-traps-47-programs/01-function-overwriting-vs-variable-assignment.md)
3. [02-array-element-mutation-via-reference.md](28-output-traps-47-programs/02-array-element-mutation-via-reference.md)
4. [03-event-loop-settimeout-vs-synchronous-log.md](28-output-traps-47-programs/03-event-loop-settimeout-vs-synchronous-log.md)
5. [04-mutating-const-object-properties.md](28-output-traps-47-programs/04-mutating-const-object-properties.md)
6. [05-synchronous-promise-executor.md](28-output-traps-47-programs/05-synchronous-promise-executor.md)
7. [06-array-shallow-copy-via-slice.md](28-output-traps-47-programs/06-array-shallow-copy-via-slice.md)
8. [07-the-delete-operator-on-variables.md](28-output-traps-47-programs/07-the-delete-operator-on-variables.md)
9. [08-duplicate-keys-in-object-literal.md](28-output-traps-47-programs/08-duplicate-keys-in-object-literal.md)
10. [09-object-method-this-context.md](28-output-traps-47-programs/09-object-method-this-context.md)
- *…plus 38 more files inside [28-output-traps-47-programs/](28-output-traps-47-programs/README.md)*

### Lesson 3 — 29-output-traps-50-programs
- **Folder Guide:** [29-output-traps-50-programs/README.md](29-output-traps-50-programs/README.md)
1. [00-intro-preamble.md](29-output-traps-50-programs/00-intro-preamble.md)
2. [01-object-dynamic-property-access.md](29-output-traps-50-programs/01-object-dynamic-property-access.md)
3. [02-primitive-number-vs-number-object.md](29-output-traps-50-programs/02-primitive-number-vs-number-object.md)
4. [03-method-shorthand-vs-arrow-method-this.md](29-output-traps-50-programs/03-method-shorthand-vs-arrow-method-this.md)
5. [04-object-reference-mutation.md](29-output-traps-50-programs/04-object-reference-mutation.md)
6. [05-var-vs-let-in-asynchronous-loops.md](29-output-traps-50-programs/05-var-vs-let-in-asynchronous-loops.md)
7. [06-function-constructor-vs-prototype-methods.md](29-output-traps-50-programs/06-function-constructor-vs-prototype-methods.md)
8. [07-variable-hoisting-var-vs-let-tdz.md](29-output-traps-50-programs/07-variable-hoisting-var-vs-let-tdz.md)
9. [08-static-methods-on-es6-classes.md](29-output-traps-50-programs/08-static-methods-on-es6-classes.md)
10. [09-objects-as-keys-in-plain-objects.md](29-output-traps-50-programs/09-objects-as-keys-in-plain-objects.md)
- *…plus 41 more files inside [29-output-traps-50-programs/](29-output-traps-50-programs/README.md)*

### Lesson 4 — 30-output-traps-51-programs
- **Folder Guide:** [30-output-traps-51-programs/README.md](30-output-traps-51-programs/README.md)
1. [00-intro-preamble.md](30-output-traps-51-programs/00-intro-preamble.md)
2. [01-duplicate-parameter-names-in-functions.md](30-output-traps-51-programs/01-duplicate-parameter-names-in-functions.md)
3. [02-invoke-a-function-without-using-parentheses.md](30-output-traps-51-programs/02-invoke-a-function-without-using-parentheses.md)
4. [03-enforcing-number-types-at-runtime.md](30-output-traps-51-programs/03-enforcing-number-types-at-runtime.md)
5. [04-json-stringify-on-functions-in-objects-vs-arrays.md](30-output-traps-51-programs/04-json-stringify-on-functions-in-objects-vs-arrays.md)
6. [05-layout-shift-cls-with-images.md](30-output-traps-51-programs/05-layout-shift-cls-with-images.md)
7. [06-maximum-call-stack-size-exceeded-infinite-recursion.md](30-output-traps-51-programs/06-maximum-call-stack-size-exceeded-infinite-recursion.md)
8. [07-non-ascii-identifiers-function-hoisting.md](30-output-traps-51-programs/07-non-ascii-identifiers-function-hoisting.md)
9. [08-3-ways-to-convert-a-set-to-an.md](30-output-traps-51-programs/08-3-ways-to-convert-a-set-to-an.md)
10. [09-splitting-with-regex-delimiters.md](30-output-traps-51-programs/09-splitting-with-regex-delimiters.md)
- *…plus 42 more files inside [30-output-traps-51-programs/](30-output-traps-51-programs/README.md)*

### Lesson 5 — 32-output-traps-88-programs
- **Folder Guide:** [32-output-traps-88-programs/README.md](32-output-traps-88-programs/README.md)
1. [00-intro-preamble.md](32-output-traps-88-programs/00-intro-preamble.md)
2. [01-new-string-object-vs-string-primitive.md](32-output-traps-88-programs/01-new-string-object-vs-string-primitive.md)
3. [02-making-a-function-argument-mandatory.md](32-output-traps-88-programs/02-making-a-function-argument-mandatory.md)
4. [03-dynamically-calling-a-function-by-variable-name.md](32-output-traps-88-programs/03-dynamically-calling-a-function-by-variable-name.md)
5. [04-async-function-execution-order-event-loop.md](32-output-traps-88-programs/04-async-function-execution-order-event-loop.md)
6. [05-named-function-expression-nfe-scope.md](32-output-traps-88-programs/05-named-function-expression-nfe-scope.md)
7. [06-checking-array-for-any-failing-students.md](32-output-traps-88-programs/06-checking-array-for-any-failing-students.md)
8. [07-comma-operator-in-grouping-parentheses.md](32-output-traps-88-programs/07-comma-operator-in-grouping-parentheses.md)
9. [08-toreversed-vs-reverse-mutability.md](32-output-traps-88-programs/08-toreversed-vs-reverse-mutability.md)
10. [09-character-frequency-counter.md](32-output-traps-88-programs/09-character-frequency-counter.md)
- *…plus 79 more files inside [32-output-traps-88-programs/](32-output-traps-88-programs/README.md)*

### Lesson 6 — 34-solution-1-typeof-check-standard
- **Folder Guide:** [34-solution-1-typeof-check-standard/README.md](34-solution-1-typeof-check-standard/README.md)
1. [00-problem-statement.md](34-solution-1-typeof-check-standard/00-problem-statement.md)
2. [01-solution-1-typeof-check-standard.md](34-solution-1-typeof-check-standard/01-solution-1-typeof-check-standard.md)
3. [02-solution-2-typeof-nan-check-safer.md](34-solution-1-typeof-check-standard/02-solution-2-typeof-nan-check-safer.md)

### Lesson 7 — output
- **Folder Guide:** [output/README.md](output/README.md)
1. [1.md](output/1.md)
2. [10.md](output/10.md)
3. [100.md](output/100.md)
4. [101.md](output/101.md)
5. [102.md](output/102.md)
6. [103.md](output/103.md)
7. [104.md](output/104.md)
8. [105.md](output/105.md)
9. [106.md](output/106.md)
10. [107.md](output/107.md)
- *…plus 129 more files inside [output/](output/README.md)*

### Chapter Notes
1. [01-41.md](01-41.md)
2. [02-explanation-how-closures-work.md](02-explanation-how-closures-work.md)
3. [03-console-log-application-started.md](03-console-log-application-started.md)
4. [04-why-this-happens.md](04-why-this-happens.md)
5. [05-in-sloppy-mode-default.md](05-in-sloppy-mode-default.md)
6. [06-breakdown.md](06-breakdown.md)
7. [07-object-construction.md](07-object-construction.md)
8. [08-step-by-step-execution-trace.md](08-step-by-step-execution-trace.md)
9. [09-case-1-var-magic-1-declared-before-the-function-call.md](09-case-1-var-magic-1-declared-before-the-function-call.md)
10. [10-why-it-fails.md](10-why-it-fails.md)
11. [11-what-happens-with-console-log-obj-c.md](11-what-happens-with-console-log-obj-c.md)
12. [12-the-code-snippet-shown-in-the-image-is.md](12-the-code-snippet-shown-in-the-image-is.md)
13. [13-the-context-loss-implicit-binding.md](13-the-context-loss-implicit-binding.md)
14. [14-the-synchronous-promise-executor.md](14-the-synchronous-promise-executor.md)
15. [15-if-you-hesitate-here-revisit-javascript-s-number-system.md](15-if-you-hesitate-here-revisit-javascript-s-number-system.md)
16. [16-sets-and-object-references.md](16-sets-and-object-references.md)
17. [17-scope-accidental-globals.md](17-scope-accidental-globals.md)
18. [18-the-array-filter-narrowing-failure-the-is-keyword.md](18-the-array-filter-narrowing-failure-the-is-keyword.md)
19. [19-the-useeffect-fetching-race-condition.md](19-the-useeffect-fetching-race-condition.md)
20. [20-the-uncleared-event-listener-the-spa-ghost.md](20-the-uncleared-event-listener-the-spa-ghost.md)
21. [21-the-infinite-useeffect-loop-referential-inequality.md](21-the-infinite-useeffect-loop-referential-inequality.md)
22. [22-the-stale-usecallback-closure.md](22-the-stale-usecallback-closure.md)
23. [23-live-vs-static-dom-collections.md](23-live-vs-static-dom-collections.md)
24. [24-part-1-var-let-and-const.md](24-part-1-var-let-and-const.md)
25. [26-the-code-in-question.md](26-the-code-in-question.md)
- *…plus 12 more files in this folder.*

---

## Navigation

⬅ **Previous Chapter:** [Usecase](../Usecase/README.md) &nbsp;|&nbsp; **All Chapters:** [01-Core-JavaScript](../README.md) &nbsp;|&nbsp; **Next Chapter:** [13. Problems](../13.%20Problems/README.md) ➡
