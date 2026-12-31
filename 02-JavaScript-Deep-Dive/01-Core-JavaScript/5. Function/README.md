# JavaScript Tutorial — Chapter 5: Functions, `this`, HOFs, Currying & Debounce

> **Back to Core JS:** [01-Core-JavaScript/README.md](../README.md) · **Track Index:** [INDEX.md](../../INDEX.md) · **1-Page Summary:** [00-CHEAT-SHEET.md](00-CHEAT-SHEET.md)  
> Everything about JS functions: invocation, `call`/`apply`/`bind`, HOFs, memoization & rate control. (**372** study files)

---

## Learning Curve Map

```mermaid
flowchart LR
  L1["1. Fundamentals and Invocat"]
  L2["2. Arrow Functions this and"]
  L3["3. First Class Pure and HOF"]
  L4["4. IIFE and Generators"]
  L5["5. Currying Partial and Com"]
  L6["6. Debounce Throttle and Co"]
  L7["7. Memoization and Recursio"]
  L8["8. Event Emitter and Observ"]
  L9["9. Counters Classnames and "]
  L10["10. Interview and Practice"]
  L1 --> L2
  L2 --> L3
  L3 --> L4
  L4 --> L5
  L5 --> L6
  L6 --> L7
  L7 --> L8
  L8 --> L9
  L9 --> L10
```

---

## W3Schools-Style Lesson Path

| Lesson | Topic | Files | Code % | Start |
| :-: | :--- | ---: | :---: | :---: |
| **0** | **1-Page Cheat Sheet** | — | — | [Open](00-CHEAT-SHEET.md) |
| **1** | **01-Fundamentals-and-Invocation** | 19 | 89% | [Lesson 1 →](01-Fundamentals-and-Invocation/README.md) |
| **2** | **02-Arrow-Functions-this-and-call-apply-bind** | 114 | 96% | [Lesson 2 →](02-Arrow-Functions-this-and-call-apply-bind/) |
| **3** | **03-First-Class-Pure-and-HOF** | 52 | 83% | [Lesson 3 →](03-First-Class-Pure-and-HOF/) |
| **4** | **04-IIFE-and-Generators** | 16 | 100% | [Lesson 4 →](04-IIFE-and-Generators/) |
| **5** | **05-Currying-Partial-and-Composition** | 39 | 92% | [Lesson 5 →](05-Currying-Partial-and-Composition/README.md) |
| **6** | **06-Debounce-Throttle-and-Control** | 27 | 100% | [Lesson 6 →](06-Debounce-Throttle-and-Control/README.md) |
| **7** | **07-Memoization-and-Recursion** | 60 | 72% | [Lesson 7 →](07-Memoization-and-Recursion/) |
| **8** | **08-Event-Emitter-and-Observables** | 13 | 100% | [Lesson 8 →](08-Event-Emitter-and-Observables/) |
| **9** | **09-Counters-Classnames-and-Utilities** | 31 | 100% | [Lesson 9 →](09-Counters-Classnames-and-Utilities/README.md) |
| **10** | **10-Interview-and-Practice** | 1 | 100% | [Lesson 10 →](10-Interview-and-Practice/) |

---

## Detailed Lesson Contents

### Lesson 1 — 01-Fundamentals-and-Invocation
- **Folder Guide:** [01-Fundamentals-and-Invocation/README.md](01-Fundamentals-and-Invocation/README.md)
1. [01-what-is-difference-between-argument-and-parameter-in.md](01-Fundamentals-and-Invocation/01-what-is-difference-between-argument-and-parameter-in.md)
2. [02-what-is-the-arguments-object.md](01-Fundamentals-and-Invocation/02-what-is-the-arguments-object.md)
3. [03-what-is-function.md](01-Fundamentals-and-Invocation/03-what-is-function.md)
4. [04-what-s-the-difference-between-a-function-expression-and.md](01-Fundamentals-and-Invocation/04-what-s-the-difference-between-a-function-expression-and.md)
5. [05-typesoffunction.md](01-Fundamentals-and-Invocation/05-typesoffunction.md)
6. [06-how-many-ways-can-a-function-be-invoked.md](01-Fundamentals-and-Invocation/06-how-many-ways-can-a-function-be-invoked.md)
7. [08-name.md](01-Fundamentals-and-Invocation/08-name.md)
8. [09-nestedfunction.md](01-Fundamentals-and-Invocation/09-nestedfunction.md)
9. [10-sharecode.md](01-Fundamentals-and-Invocation/10-sharecode.md)
10. [11-function-vs-object.md](01-Fundamentals-and-Invocation/11-function-vs-object.md)
- *…plus 2 more files inside [01-Fundamentals-and-Invocation/](01-Fundamentals-and-Invocation/README.md)*
- **Subfolders:** [07-length/](01-Fundamentals-and-Invocation/07-length/README.md) · [default-parameters/](01-Fundamentals-and-Invocation/default-parameters/)

### Lesson 2 — 02-Arrow-Functions-this-and-call-apply-bind
- **Subfolders:** [arrowFunction/](02-Arrow-Functions-this-and-call-apply-bind/arrowFunction/) · [call-apply-bind/](02-Arrow-Functions-this-and-call-apply-bind/call-apply-bind/README.md) · [this-keyword/](02-Arrow-Functions-this-and-call-apply-bind/this-keyword/README.md)

### Lesson 3 — 03-First-Class-Pure-and-HOF
1. [01-what-is-functional-programming.md](03-First-Class-Pure-and-HOF/01-what-is-functional-programming.md)
2. [02-filterbyfn.md](03-First-Class-Pure-and-HOF/02-filterbyfn.md)
3. [03-factory-functions.md](03-First-Class-Pure-and-HOF/03-factory-functions.md)
4. [04-functional-programming.md](03-First-Class-Pure-and-HOF/04-functional-programming.md)
- **Subfolders:** [callback function/](03-First-Class-Pure-and-HOF/callback%20function/) · [first class function/](03-First-Class-Pure-and-HOF/first%20class%20function/) · [higher order function/](03-First-Class-Pure-and-HOF/higher%20order%20function/) · [pure function/](03-First-Class-Pure-and-HOF/pure%20function/) · [unary function/](03-First-Class-Pure-and-HOF/unary%20function/)

### Lesson 4 — 04-IIFE-and-Generators
- **Subfolders:** [Generator/](04-IIFE-and-Generators/Generator/README.md) · [IIFE/](04-IIFE-and-Generators/IIFE/)

### Lesson 5 — 05-Currying-Partial-and-Composition
- **Folder Guide:** [05-Currying-Partial-and-Composition/README.md](05-Currying-Partial-and-Composition/README.md)
1. [01-returns-sum-of-the-previous-values.md](05-Currying-Partial-and-Composition/01-returns-sum-of-the-previous-values.md)
2. [02-partially-apply-function.md](05-Currying-Partial-and-Composition/02-partially-apply-function.md)
3. [03-pipe.md](05-Currying-Partial-and-Composition/03-pipe.md)
4. [04-lodash-partial.md](05-Currying-Partial-and-Composition/04-lodash-partial.md)
5. [07-chaining.md](05-Currying-Partial-and-Composition/07-chaining.md)
6. [08-compose.md](05-Currying-Partial-and-Composition/08-compose.md)
7. [09-computeamount.md](05-Currying-Partial-and-Composition/09-computeamount.md)
- **Subfolders:** [05-sum/](05-Currying-Partial-and-Composition/05-sum/README.md) · [06-partial/](05-Currying-Partial-and-Composition/06-partial/README.md) · [currying/](05-Currying-Partial-and-Composition/currying/README.md)

### Lesson 6 — 06-Debounce-Throttle-and-Control
- **Folder Guide:** [06-Debounce-Throttle-and-Control/README.md](06-Debounce-Throttle-and-Control/README.md)
1. [01-generate-values-repeatedly.md](06-Debounce-Throttle-and-Control/01-generate-values-repeatedly.md)
2. [02-toggle.md](06-Debounce-Throttle-and-Control/02-toggle.md)
3. [03-restrictcallback.md](06-Debounce-Throttle-and-Control/03-restrictcallback.md)
4. [04-lodash-once.md](06-Debounce-Throttle-and-Control/04-lodash-once.md)
5. [05-once.md](06-Debounce-Throttle-and-Control/05-once.md)
6. [06-sampling.md](06-Debounce-Throttle-and-Control/06-sampling.md)
7. [07-callbacklimit.md](06-Debounce-Throttle-and-Control/07-callbacklimit.md)
8. [08-cycle.md](06-Debounce-Throttle-and-Control/08-cycle.md)
9. [10-callbacklimitatmostonce.md](06-Debounce-Throttle-and-Control/10-callbacklimitatmostonce.md)
10. [11-design-a-function-with-cycle-functionality-for-given-list.md](06-Debounce-Throttle-and-Control/11-design-a-function-with-cycle-functionality-for-given-list.md)
- *…plus 1 more files inside [06-Debounce-Throttle-and-Control/](06-Debounce-Throttle-and-Control/README.md)*
- **Subfolders:** [09-allow-one-function-call-in-javascript/](06-Debounce-Throttle-and-Control/09-allow-one-function-call-in-javascript/README.md) · [debounce-and-throttle/](06-Debounce-Throttle-and-Control/debounce-and-throttle/README.md)

### Lesson 7 — 07-Memoization-and-Recursion
1. [01-recursion.md](07-Memoization-and-Recursion/01-recursion.md)
- **Subfolders:** [memoization/](07-Memoization-and-Recursion/memoization/)

### Lesson 8 — 08-Event-Emitter-and-Observables
1. [01-observable-subject.md](08-Event-Emitter-and-Observables/01-observable-subject.md)
2. [02-listento.md](08-Event-Emitter-and-Observables/02-listento.md)
3. [03-observablefrom.md](08-Event-Emitter-and-Observables/03-observablefrom.md)
4. [04-create-an-observable.md](08-Event-Emitter-and-Observables/04-create-an-observable.md)
- **Subfolders:** [event-emitter/](08-Event-Emitter-and-Observables/event-emitter/README.md)

### Lesson 9 — 09-Counters-Classnames-and-Utilities
- **Folder Guide:** [09-Counters-Classnames-and-Utilities/README.md](09-Counters-Classnames-and-Utilities/README.md)
1. [01-private-counter-function.md](09-Counters-Classnames-and-Utilities/01-private-counter-function.md)
2. [02-range.md](09-Counters-Classnames-and-Utilities/02-range.md)
3. [03-incrementfunction.md](09-Counters-Classnames-and-Utilities/03-incrementfunction.md)
4. [04-increment.md](09-Counters-Classnames-and-Utilities/04-increment.md)
5. [05-improvefunctionexcludeitems.md](09-Counters-Classnames-and-Utilities/05-improvefunctionexcludeitems.md)
6. [06-increment-counter.md](09-Counters-Classnames-and-Utilities/06-increment-counter.md)
7. [07-count-function.md](09-Counters-Classnames-and-Utilities/07-count-function.md)
8. [08-aggregatevalues.md](09-Counters-Classnames-and-Utilities/08-aggregatevalues.md)
- **Subfolders:** [09-createhelloworld/](09-Counters-Classnames-and-Utilities/09-createhelloworld/README.md) · [10-counter/](09-Counters-Classnames-and-Utilities/10-counter/README.md) · [classnames/](09-Counters-Classnames-and-Utilities/classnames/README.md) · [deep Filter/](09-Counters-Classnames-and-Utilities/deep%20Filter/README.md) · [utils/](09-Counters-Classnames-and-Utilities/utils/)

### Lesson 10 — 10-Interview-and-Practice
1. [01-interview.md](10-Interview-and-Practice/01-interview.md)

---

## Navigation

⬅ **Previous Chapter:** [4. EventLoop](../4.%20EventLoop/README.md) &nbsp;|&nbsp; **All Chapters:** [01-Core-JavaScript](../README.md) &nbsp;|&nbsp; **Next Chapter:** [6. Object](../6.%20Object/README.md) ➡
