# Core Execution Pipeline

A JavaScript engine is a specialized virtual machine and execution environment that converts human-readable JavaScript code into machine code that a device’s processor can execute.

---

### Core Execution Pipeline

Modern engines use **Just-In-Time (JIT) compilation**, combining the fast startup time of an interpreter with the execution speed of compiled machine code:

```text
JavaScript Code
      │
      ▼
┌───────────────┐
│ Parser / Lexer│  ──► Tokenizes syntax & constructs an Abstract Syntax Tree (AST)
└───────┬───────┘
        ▼
┌───────────────┐
│  Interpreter  │  ──► Quickly converts AST into bytecode to begin execution immediately
└───────┬───────┘
        ▼
┌───────────────┐
│    Profiler   │  ──► Monitors execution to find "hot code" (frequently called functions)
└───────┬───────┘
        ▼
┌───────────────┐
│  JIT Compiler │  ──► Optimizes hot bytecode into highly efficient native machine code
└───────────────┘

```

1. **Parser & Lexer:** Breaks the raw source string into tokens (keywords, operators, variables) and converts them into an **Abstract Syntax Tree (AST)** to validate syntax.
2. **Interpreter:** Generates unoptimized bytecode from the AST. This allows execution to begin instantly without waiting for ahead-of-time compilation.
3. **Profiler & Monitor:** Gathers runtime data (types of arguments passed, loop iterations) to detect performance-critical code paths ("hot paths").
4. **Optimizing Compiler (JIT):** Re-compiles hot bytecode into machine code using type feedback.
5. **Deoptimization ("Bailout"):** If assumptions made during optimization fail (for example, a function optimized for integers suddenly receives a string), the engine discards the optimized machine code and falls back to interpreted bytecode.

---

### Key Components

* **Memory Heap:** Unstructured memory pool where objects, arrays, and variables are allocated dynamically.
* **Call Stack:** Single-threaded execution stack tracking the current execution context and function frames (LIFO).
* **Garbage Collector (GC):** Periodically reclaims heap memory occupied by objects no longer reachable from the root scope, commonly using generational **mark-and-sweep** algorithms.

---

### Prominent JavaScript Engines

| Engine                     | Primary Implementations                | Optimizing Pipeline                                              |
| -------------------------- | -------------------------------------- | ---------------------------------------------------------------- |
| **V8**                     | Google Chrome, Chromium, Node.js, Deno | Ignition (Interpreter) + TurboFan (JIT Compiler)                 |
| **JavaScriptCore (Nitro)** | Apple Safari, WebKit, Bun              | LLInt → Baseline → DFG → FTL (multi-tier JIT)                    |
| **SpiderMonkey**           | Mozilla Firefox                        | WarpMonkey / CacheIR + IonMonkey                                 |
| **Hermes**                 | React Native (Mobile)                  | Ahead-of-Time (AOT) bytecode compiler optimized for fast startup |

A JavaScript engine is a specialized virtual machine and execution environment that converts human-readable JavaScript code into machine code that a device’s processor can execute.

---

### Core Execution Pipeline

Modern engines use **Just-In-Time (JIT) compilation**, combining the fast startup time of an interpreter with the execution speed of compiled machine code:

```text
JavaScript Code
      │
      ▼
┌───────────────┐
│ Parser / Lexer│  ──► Tokenizes syntax & constructs an Abstract Syntax Tree (AST)
└───────┬───────┘
        ▼
┌───────────────┐
│  Interpreter  │  ──► Quickly converts AST into bytecode to begin execution immediately
└───────┬───────┘
        ▼
┌───────────────┐
│    Profiler   │  ──► Monitors execution to find "hot code" (frequently called functions)
└───────┬───────┘
        ▼
┌───────────────┐
│  JIT Compiler │  ──► Optimizes hot bytecode into highly efficient native machine code
└───────────────┘

```

1. **Parser & Lexer:** Breaks the raw source string into tokens (keywords, operators, variables) and converts them into an **Abstract Syntax Tree (AST)** to validate syntax.
2. **Interpreter:** Generates unoptimized bytecode from the AST. This allows execution to begin instantly without waiting for ahead-of-time compilation.
3. **Profiler & Monitor:** Gathers runtime data (types of arguments passed, loop iterations) to detect performance-critical code paths ("hot paths").
4. **Optimizing Compiler (JIT):** Re-compiles hot bytecode into machine code using type feedback.
5. **Deoptimization ("Bailout"):** If assumptions made during optimization fail (for example, a function optimized for integers suddenly receives a string), the engine discards the optimized machine code and falls back to interpreted bytecode.

---

### Key Components

* **Memory Heap:** Unstructured memory pool where objects, arrays, and variables are allocated dynamically.
* **Call Stack:** Single-threaded execution stack tracking the current execution context and function frames (LIFO).
* **Garbage Collector (GC):** Periodically reclaims heap memory occupied by objects no longer reachable from the root scope, commonly using generational **mark-and-sweep** algorithms.

---

### Prominent JavaScript Engines

| Engine                     | Primary Implementations                | Optimizing Pipeline                                              |
| -------------------------- | -------------------------------------- | ---------------------------------------------------------------- |
| **V8**                     | Google Chrome, Chromium, Node.js, Deno | Ignition (Interpreter) + TurboFan (JIT Compiler)                 |
| **JavaScriptCore (Nitro)** | Apple Safari, WebKit, Bun              | LLInt → Baseline → DFG → FTL (multi-tier JIT)                    |
| **SpiderMonkey**           | Mozilla Firefox                        | WarpMonkey / CacheIR + IonMonkey                                 |
| **Hermes**                 | React Native (Mobile)                  | Ahead-of-Time (AOT) bytecode compiler optimized for fast startup |

JavaScript engines handle memory management through an automated Garbage Collector (GC) operating over the **Memory Heap**. Rather than relying on explicit developer deallocation, modern engines use **reachability analysis** (primarily Tri-color Mark-and-Sweep) augmented by the **Generational Hypothesis**.

---

### Reachability and the Tri-color Marking Paradigm

A value is memory-retained if and only if it is reachable from designated **GC Roots**:

* Global variables (`window` / `globalThis`)
* Active call stack frames (local variables and parameters)
* Internal engine registries (DOM wrappers, built-in prototypes)

Modern engines (such as V8’s *Orinoco* GC subsystem) implement **Tri-color Marking** to track reachability incrementally without freezing execution across the entire heap:

* **White:** Unvisited objects. At the end of the marking phase, any object remaining White is unreachable and marked for reclamation.
* **Grey:** Discovered objects that are reachable, but whose referenced child pointers have not yet been evaluated.
* **Black:** Fully processed objects. The object is reachable, and all its outgoing pointers have been traversed.

```text
       [ GC Roots ]
            │
            ▼
       ┌─────────┐
       │  Black  │  ──► Fully scanned & reachable
       └────┬────┘
            │
            ▼
       ┌─────────┐
       │  Grey   │  ──► Discovered, pending child traversal
       └────┬────┘
            │
            ▼
       ┌─────────┐
       │  White  │  ──► Unreached / Garbage candidates
       └─────────┘

```

#### The Write Barrier

Because modern JS runs mark steps concurrently with user code (mutator threads), user code might overwrite an object reference:

> If a **Black** object is updated to point to a new **White** object, and no Grey object references it, a naive sweeper would accidentally free live memory.

Engines insert a JIT-compiled **Write Barrier** on every reference assignment (`obj.field = value`). When a Black object links to a White object, the barrier intercepts the write and turns the target object **Grey**, pushing it back onto the marking worklist.

---

### The Three Phases: Mark, Sweep, and Compact

1. **Marking:** Starting from roots, traverses pointer graphs. Live objects transition from White to Grey to Black.
2. **Sweeping:** Sequentially scans heap page allocation bitmaps. Memory occupied by objects that remained White is added back to page **Free-lists** for future allocation.
3. **Compacting (Defragmentation):** Over time, alternating allocations and frees lead to external memory fragmentation. The compactor moves surviving live objects to contiguous memory addresses on new pages and rewires all referencing pointers.

---

### Generational Garbage Collection

Marking the entire heap is too expensive to run frequently. Engines exploit the **Weak Generational Hypothesis**: *most objects die young* (short-lived function closures, intermediate promise wrappers, temporary array iterations).

The heap is physically segmented into two primary spaces:

```text
┌─────────────────────────────────────────────────────────────┐
│                         HEAP MEMORY                         │
├──────────────────────────────┬──────────────────────────────┤
│       NEW SPACE (Nursery)    │      OLD SPACE (Tenured)     │
│   ┌───────────┬───────────┐  │  ┌────────────────────────┐  │
│   │ From-Space│  To-Space │  │  │ Old Pointer / Old Data │  │
│   └───────────┴───────────┘  │  └────────────────────────┘  │
│      Scavenger (Fast Copy)   │    Full Mark-Sweep-Compact   │
└──────────────────────────────┴──────────────────────────────┘

```

#### 1. New Space (The Nursery / Scavenger)

* Typically small (1 MB – 64 MB) and split into two semi-spaces: **From-Space** and **To-Space** (Cheney's Copying Algorithm).
* New allocations always land in From-Space.
* **Minor GC (Scavenge):**

1. Traverses live objects in From-Space.
2. Copies surviving objects sequentially into To-Space (compacting on write).
3. Swaps the roles of From-Space and To-Space. Dead objects left in the old From-Space are discarded en masse in a single pointer reset ($O(\text{survivors})$ cost rather than $O(\text{allocated})$).

* **Tenuring (Promotion):** If an object survives two consecutive Scavenge cycles, it is evacuated out of New Space into **Old Space**.

#### 2. The Remembered Set & Store Buffers

If a minor GC only inspects the New Space, how does it know if an Old Space object references a young object without scanning the entire Old Space?

* The engine maintains a **Remembered Set** via a specialized Write Barrier.
* Whenever an Old Space pointer is updated to reference an object in New Space, that address is logged into a dedicated **Store Buffer**.
* Minor GC treats the Store Buffer as an additional ephemeral set of GC Roots.

#### 3. Old Space (Major GC)

* Houses long-lived objects: closures, cached state, singletons, promoted objects, and large object pages.
* Uses **Major GC (Full Mark-Sweep-Compact)**.
* Because Old Space can grow to gigabytes, modern engines do not run this in a single monolithic Stop-The-World (STW) pause.

---

### Low-Latency Techniques in Modern Engines

| Technique               | Mechanism                                                                                                   | Latency Impact                                              |
| ----------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| **Incremental Marking** | Breaks marking into tiny 1–2 ms slices interspersed between JS task execution slices.                       | Eliminates multi-hundred-millisecond UI freezes.            |
| **Concurrent Marking**  | Background helper threads scan and color the heap graph while the main thread continues running JavaScript. | Moves 70–80% of marking work entirely off the main thread.  |
| **Parallel Compaction** | Helper threads move memory pages and rewrite pointers simultaneously during the remaining STW phase.        | Drastically reduces physical sweep and compaction duration. |
