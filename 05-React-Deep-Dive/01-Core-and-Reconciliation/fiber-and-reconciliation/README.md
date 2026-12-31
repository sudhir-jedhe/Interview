# fiber and reconciliation

> **Parent Folder:** [../README.md](../README.md)  
> **51** study notes · **41** with code examples (80%)

## Study Sequence

| # | File | Code | Lines | Topic |
| :-: | :--- | :---: | ---: | :--- |
| 1 | [01-what-is-reconciliation.md](01-what-is-reconciliation.md) | — | 14 | How Reconciliation Works (The 3-Step Process) |
| 2 | [02-what-is-virtual-dom.md](02-what-is-virtual-dom.md) | — | 61 | what is virtual Dom |
| 3 | [03-what-is-the-virtual-dom.md](03-what-is-the-virtual-dom.md) | ✅ | 96 | What is the Virtual DOM? |
| 4 | [04-what-is-the-purpose-of-the-key-prop-in-react.md](04-what-is-the-purpose-of-the-key-prop-in-react.md) | ✅ | 239 | The Problem Without Keys |
| 5 | [05-component-lifecycle-methods.md](05-component-lifecycle-methods.md) | — | 81 | Life cycle methods of components |
| 6 | [06-is-virtual-dom-faster-than-real-dom.md](06-is-virtual-dom-faster-than-real-dom.md) | ✅ | 60 | 1. What Really Happens: The Performance Bottleneck |
| 7 | [07-explain-the-react-reconciliation-diffing-algorithm-a...](07-explain-the-react-reconciliation-diffing-algorithm-and.md) | — | 56 | Explain the React reconciliation diffing algorithm and the heuristic assumptions it r |
| 8 | [08-why-can-t-i-just-push-to-an-array-in-state.md](08-why-can-t-i-just-push-to-an-array-in-state.md) | ✅ | 114 | 1. The Bailout: Object.is at the Fiber Level |
| 9 | [09-how-does-react-know-what-changes-react-concilation.md](09-how-does-react-know-what-changes-react-concilation.md) | ✅ | 123 | 1. Triggering a Change: State & Props |
| 10 | [10-virtual-dom-vs-shadow-dom.md](10-virtual-dom-vs-shadow-dom.md) | ✅ | 118 | Shadow DOM vs. Virtual DOM |
| 11 | [11-explain-how-react-uses-time-slicing-shouldyield-and-...](11-explain-how-react-uses-time-slicing-shouldyield-and-the.md) | ✅ | 117 | 1. The Core Problem: Single-Threaded Event Loop Bottlenecks |
| 12 | [12-anatomy-of-react-s-render-phase.md](12-anatomy-of-react-s-render-phase.md) | ✅ | 388 | The Anatomy of React's Render Phase |
| 13 | [13-virtual-dom-in-react.md](13-virtual-dom-in-react.md) | ✅ | 286 | Virtual DOM in React: An Overview |
| 14 | [14-how-react-reconciliation-works.md](14-how-react-reconciliation-works.md) | ✅ | 252 | How React Reconciliation Works |
| 15 | [15-react-advantage-and-disadvatage.md](15-react-advantage-and-disadvatage.md) | — | 176 | 1. Component-Based Architecture |
| 16 | [16-explain-how-react-uses-lanes-and-the-scheduler-packa...](16-explain-how-react-uses-lanes-and-the-scheduler-package-to.md) | ✅ | 358 | 1. The Separation of Concerns |
| 17 | [17-reconciliation.md](17-reconciliation.md) | ✅ | 1,436 | Reconciliation in React |
| 18 | [18-how-react-actually-renders-from-jsx-to-pixels-on-the.md](18-how-react-actually-renders-from-jsx-to-pixels-on-the.md) | ✅ | 888 | How React Actually Renders — Senior React Developer Deep Dive |
| 19 | [19-actual-dom-vs-virtual-dom-vs-shadow-dom.md](19-actual-dom-vs-virtual-dom-vs-shadow-dom.md) | ✅ | 957 | Actual DOM vs Virtual DOM vs Shadow DOM: How They Work |
| 20 | [20-renderingpipeline.md](20-renderingpipeline.md) | ✅ | 1,923 | 𝗵𝗼𝘄 𝗥𝗲𝗮𝗰𝘁 𝗮𝗰𝘁𝘂𝗮𝗹𝗹𝘆 𝘄𝗼𝗿𝗸𝘀. Here's the complete journey👇 |
| 21 | [21-virtualdom.md](21-virtualdom.md) | ✅ | 1,554 | What is Virtual DOM in React? Is it really fast? |
| 22 | [22-how-reconciliation-decides-what-to-re-render.md](22-how-reconciliation-decides-what-to-re-render.md) | ✅ | 1,220 | 1. The Default Cascade: Everything Renders Downstream |
| 23 | [23-explain-how-react-reconciliation-decides-whether-to-...](23-explain-how-react-reconciliation-decides-whether-to-reuse.md) | ✅ | 149 | The Two Core Rules of Reconciliation |
| 24 | [24-how-react-s-diffing-algorithm-works-internally.md](24-how-react-s-diffing-algorithm-works-internally.md) | — | 28 | How React's Diffing Algorithm Works Internally |
| 25 | [25-what-is-the-significance-of-the-react-fiber-architec...](25-what-is-the-significance-of-the-react-fiber-architecture.md) | — | 27 | What is the significance of the React Fiber architecture? |
| 26 | [26-how-react-fiber-works.md](26-how-react-fiber-works.md) | — | 69 | 1. Why Was Fiber Needed? (Stack Reconciler vs. Fiber) |
| 27 | [27-react-fiber-architecture-the-core-engine.md](27-react-fiber-architecture-the-core-engine.md) | ✅ | 74 | React Fiber Architecture: The Core Engine |
| 28 | [28-explain-react-s-o-n-heuristic-diffing-algorithm-for-...](28-explain-react-s-o-n-heuristic-diffing-algorithm-for-keys.md) | ✅ | 111 | Explain React's O(n) heuristic diffing algorithm for keys and arrays in Fiber |
| 29 | [29-how-do-32-bit-integer-bitmasks-in-react-fiber-lanes.md](29-how-do-32-bit-integer-bitmasks-in-react-fiber-lanes.md) | ✅ | 134 | React Fiber represents priority and concurrent task groups using 31-bit integer bitma |
| 30 | [30-react-fiber-traversal-depth-first-search-fiber.md](30-react-fiber-traversal-depth-first-search-fiber.md) | ✅ | 98 | React Fiber Traversal: Depth-First Search & Fiber Architecture |
| 31 | [31-time-slicing-in-react-fiber.md](31-time-slicing-in-react-fiber.md) | ✅ | 102 | Time Slicing in React Fiber: Cooperative Multitasking on the Main Thread |
| 32 | [32-react-fiber-traversal-depth-first-search-reconciliat...](32-react-fiber-traversal-depth-first-search-reconciliation.md) | ✅ | 102 | React Fiber Traversal: Depth-First Search & Reconciliation Rules |
| 33 | [33-why-react-replaced-the-stack-reconciler-with-react-f...](33-why-react-replaced-the-stack-reconciler-with-react-fiber.md) | ✅ | 121 | Why React Replaced the Stack Reconciler with React Fiber |
| 34 | [34-how-react-tracks-work-the-flags-bitmask-on-fiber-nod...](34-how-react-tracks-work-the-flags-bitmask-on-fiber-nodes.md) | ✅ | 119 | How React Tracks Work: The flags Bitmask on Fiber Nodes |
| 35 | [35-how-react-context-triggers-updates-down-the-fiber-tr...](35-how-react-context-triggers-updates-down-the-fiber-tree.md) | ✅ | 145 | React Context updates do not rely on standard top-down prop passing. Instead, React u |
| 36 | [36-explain-how-react-fiber-bailouts-work-with-react-mem...](36-explain-how-react-fiber-bailouts-work-with-react-memo-and.md) | ✅ | 123 | Explain how React Fiber bailouts work with React.memo and bailoutOnAlreadyFinishedWor |
| 37 | [37-explain-how-subtreeflags-work-alongside-flags-in-fib...](37-explain-how-subtreeflags-work-alongside-flags-in-fiber.md) | ✅ | 135 | 1. The Problem: The Commit Phase Traversal Bottleneck |
| 38 | [38-explain-how-react-walks-the-fiber-tree-using-depth-f...](38-explain-how-react-walks-the-fiber-tree-using-depth-first.md) | ✅ | 146 | 1. The Core Traversal Rule (Child $\rightarrow$ Sibling $\rightarrow$ Parent) |
| 39 | [39-explain-the-internal-structure-and-key-properties-of...](39-explain-the-internal-structure-and-key-properties-of-a.md) | ✅ | 112 | 1. Identity & Type Identification |
| 40 | [40-what-is-react-fiber.md](40-what-is-react-fiber.md) | — | 88 | 1. The Problem Fiber Solved (The Old Stack Reconciler) |
| 41 | [41-how-does-react-fiber-maintain-deterministic-state-wh...](41-how-does-react-fiber-maintain-deterministic-state-when.md) | ✅ | 180 | To keep state deterministic when a high-priority update interrupts or skips a lower-p |
| 42 | [42-how-does-react-fiber-reconcile-react-element-trees-a...](42-how-does-react-fiber-reconcile-react-element-trees-and.md) | ✅ | 122 | React Fiber is React's core reconciliation engine. It breaks rendering down into an i |
| 43 | [43-react-fiber-architecture.md](43-react-fiber-architecture.md) | — | 100 | React Fiber Architecture |
| 44 | [44-explain-how-react-fiber-s-lane-model-prioritizes-upd...](44-explain-how-react-fiber-s-lane-model-prioritizes-updates.md) | ✅ | 133 | Architecture of the React Lane Model |
| 45 | [45-how-does-the-react-scheduler-coordinate-with-fiber-l...](45-how-does-the-react-scheduler-coordinate-with-fiber-lanes.md) | ✅ | 157 | The React Scheduler (scheduler package) is an independent, cooperative multitasking e |
| 46 | [46-react-fiber-work-tags-architecture.md](46-react-fiber-work-tags-architecture.md) | ✅ | 136 | React Fiber Work Tags Architecture |
| 47 | [47-explain-the-react-fiber-architecture-fiber-node-stru...](47-explain-the-react-fiber-architecture-fiber-node-structure.md) | ✅ | 173 | 1. What is a Fiber Node? (Structure) |
| 48 | [48-explain-how-react-fiber-uses-double-buffering-curren...](48-explain-how-react-fiber-uses-double-buffering-current-vs.md) | ✅ | 121 | Architecture of Fiber Double-Buffering |
| 49 | [49-react-fiber-core-architecture-end-to-end-reference-m...](49-react-fiber-core-architecture-end-to-end-reference-manual.md) | ✅ | 116 | React Fiber Core Architecture: End-to-End Reference Manual |
| 50 | [50-explain-react-fiber-architecture-and-how-it-enables.md](50-explain-react-fiber-architecture-and-how-it-enables.md) | ✅ | 515 | The Problem Fiber Solved: Stack Reconciler |
| 51 | [51-can-virtual-dom-reduce-performance.md](51-can-virtual-dom-reduce-performance.md) | ✅ | 2,432 | Why the Virtual DOM Can Reduce Performance |
