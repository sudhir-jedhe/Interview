# JavaScript Tutorial — Chapter 4: Event Loop, Call Stack & Microtasks

> **Back to Core JS:** [01-Core-JavaScript/README.md](../README.md) · **Track Index:** [INDEX.md](../../INDEX.md) · **1-Page Summary:** [00-CHEAT-SHEET.md](00-CHEAT-SHEET.md)  
> How single-threaded JS schedules sync, microtasks, rendering & macrotasks. (**20** study files)

---

## Learning Curve Map

```mermaid
flowchart LR
  L1["1. Call Stack and Execution"]
  L2["2. Microtasks vs Macrotasks"]
  L3["3. Browser vs NodeJS Event "]
  L4["4. Task Scheduling APIs"]
  L5["5. Simulation and Output Fl"]
  L6["6. event loop and async dee"]
  L1 --> L2
  L2 --> L3
  L3 --> L4
  L4 --> L5
  L5 --> L6
```

---

## W3Schools-Style Lesson Path

| Lesson | Topic | Files | Code % | Start |
| :-: | :--- | ---: | :---: | :---: |
| **0** | **1-Page Cheat Sheet** | — | — | [Open](00-CHEAT-SHEET.md) |
| **1** | **01-Call-Stack-and-Execution-Fundamentals** | 8 | 100% | [Lesson 1 →](01-Call-Stack-and-Execution-Fundamentals/README.md) |
| **2** | **02-Microtasks-vs-Macrotasks** | 3 | 100% | [Lesson 2 →](02-Microtasks-vs-Macrotasks/) |
| **3** | **03-Browser-vs-NodeJS-Event-Loop** | 3 | 67% | [Lesson 3 →](03-Browser-vs-NodeJS-Event-Loop/) |
| **4** | **04-Task-Scheduling-APIs** | 2 | 100% | [Lesson 4 →](04-Task-Scheduling-APIs/) |
| **5** | **05-Simulation-and-Output-Flow** | 2 | 100% | [Lesson 5 →](05-Simulation-and-Output-Flow/) |
| **6** | **event-loop-and-async-deep-dive** | 2 | 50% | [Lesson 6 →](event-loop-and-async-deep-dive/README.md) |

---

## Detailed Lesson Contents

### Lesson 1 — 01-Call-Stack-and-Execution-Fundamentals
- **Folder Guide:** [01-Call-Stack-and-Execution-Fundamentals/README.md](01-Call-Stack-and-Execution-Fundamentals/README.md)
1. [01-event-loop-basics.md](01-Call-Stack-and-Execution-Fundamentals/01-event-loop-basics.md)
2. [02-javascript-event-loop.md](01-Call-Stack-and-Execution-Fundamentals/02-javascript-event-loop.md)
3. [03-event-loop-and-task-queues.md](01-Call-Stack-and-Execution-Fundamentals/03-event-loop-and-task-queues.md)
4. [04-event-loop-single-vs-multi-threaded.md](01-Call-Stack-and-Execution-Fundamentals/04-event-loop-single-vs-multi-threaded.md)
5. [05-event-loop-complete-guide.md](01-Call-Stack-and-Execution-Fundamentals/05-event-loop-complete-guide.md)
6. [06-what-is-a-call-stack-in-javascript.md](01-Call-Stack-and-Execution-Fundamentals/06-what-is-a-call-stack-in-javascript.md)
7. [07-explain-how-the-javascript-event-loop-call-stack.md](01-Call-Stack-and-Execution-Fundamentals/07-explain-how-the-javascript-event-loop-call-stack.md)
8. [08-explain-how-javascript-execution-context-call-stack-and.md](01-Call-Stack-and-Execution-Fundamentals/08-explain-how-javascript-execution-context-call-stack-and.md)

### Lesson 2 — 02-Microtasks-vs-Macrotasks
1. [01-explain-microtasks-vs-macrotasks-with-a-real-example.md](02-Microtasks-vs-Macrotasks/01-explain-microtasks-vs-macrotasks-with-a-real-example.md)
2. [02-microtasks-have-higher-priority-than-macrotasks.md](02-Microtasks-vs-Macrotasks/02-microtasks-have-higher-priority-than-macrotasks.md)
3. [03-how-do-microtasks-macrotasks-and-the-event-loop.md](02-Microtasks-vs-Macrotasks/03-how-do-microtasks-macrotasks-and-the-event-loop.md)

### Lesson 3 — 03-Browser-vs-NodeJS-Event-Loop
1. [01-what-are-the-key-architectural-differences-between-the.md](03-Browser-vs-NodeJS-Event-Loop/01-what-are-the-key-architectural-differences-between-the.md)
2. [02-queuemicrotask-vs-settimeout-fn-0-node-js-process.md](03-Browser-vs-NodeJS-Event-Loop/02-queuemicrotask-vs-settimeout-fn-0-node-js-process.md)
3. [03-node-js-process-nexttick-vs-promise-microtasks.md](03-Browser-vs-NodeJS-Event-Loop/03-node-js-process-nexttick-vs-promise-microtasks.md)

### Lesson 4 — 04-Task-Scheduling-APIs
1. [01-how-does-the-prioritized-task-scheduling-api-scheduler.md](04-Task-Scheduling-APIs/01-how-does-the-prioritized-task-scheduling-api-scheduler.md)
2. [02-how-does-scheduler-yield-work-as-a-modern-alternative-to.md](04-Task-Scheduling-APIs/02-how-does-scheduler-yield-work-as-a-modern-alternative-to.md)

### Lesson 5 — 05-Simulation-and-Output-Flow
1. [01-custom-event-loop-simulation.md](05-Simulation-and-Output-Flow/01-custom-event-loop-simulation.md)
2. [02-flow-output.md](05-Simulation-and-Output-Flow/02-flow-output.md)

### Lesson 6 — event-loop-and-async-deep-dive
- **Folder Guide:** [event-loop-and-async-deep-dive/README.md](event-loop-and-async-deep-dive/README.md)
1. [09-javascript-event-loop-and-asynchronous-javascript.md](event-loop-and-async-deep-dive/09-javascript-event-loop-and-asynchronous-javascript.md)
2. [10-1-4-correct.md](event-loop-and-async-deep-dive/10-1-4-correct.md)

---

## Navigation

⬅ **Previous Chapter:** [3. Data Type](../3.%20Data%20Type/README.md) &nbsp;|&nbsp; **All Chapters:** [01-Core-JavaScript](../README.md) &nbsp;|&nbsp; **Next Chapter:** [5. Function](../5.%20Function/README.md) ➡
