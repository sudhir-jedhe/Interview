# Top 100 Must-Know Frontend & Fullstack Interview Q&A

> **100% Pure Markdown** — Answers stay visible for ultra-fast pre-interview scanning (cover the answer mentally first!).  
> **Back to:** [Interview Hub](00-INTERVIEW-HUB.md) · [30-Day Sprint](02-30-DAY-INTERVIEW-SPRINT-PLAN.md) · [System Design Playbook](03-STAFF-SYSTEM-DESIGN-AND-BEHAVIORAL-PLAYBOOK.md) · [All 15,734 Questions](00-ALL-QUESTIONS-BY-TOPIC.md)

---

## Round 1 — JavaScript Core & Execution Model (Q1–Q18)

1. **`var` vs `let` vs `const`?**
   > **Answer:** `var` is function-scoped, hoisted as `undefined`, redeclarable, and attaches to `globalThis` in classic scripts. `let`/`const` are block-scoped, hoisted into the TDZ, cannot be redeclared, and live in the Declarative Record (`const` locks the binding, not object contents).
   Deep dive: [02-variables-scope-and-hoisting](../02-JavaScript-Deep-Dive/01-Core-JavaScript/2.%20Variable%20Scope%20%26%20Hoisting/02-var-let-const-and-Block-Scope/02-variables-scope-and-hoisting/README.md)

2. **Are `let` and `const` hoisted?**
   > **Answer:** Yes — all declarations are registered during Declaration Instantiation, but `let`/`const`/`class` remain uninitialized inside the **Temporal Dead Zone (TDZ)** until their declaration line executes, throwing `ReferenceError` on early access.

3. **Why does `typeof x` throw inside a TDZ when it's safe on undeclared variables?**
   > **Answer:** The engine knows `x` exists in the current block's Environment Record as uninitialized; reading an uninitialized lexical binding always throws `ReferenceError` with no exception for `typeof`.

4. **What is Lexical Scope vs. Dynamic Scope?**
   > **Answer:** Lexical scope (JS identifiers) resolves variables by where the function was **written** (definition site). Dynamic scope resolves by where it was **called** (call site — similar to regular functions' `this`).

5. **What is a Closure and where do its variables live after `outer()` returns?**
   > **Answer:** A closure is a function bundled with live references to its outer lexical environment. After `outer()` pops off the Call Stack, referenced bindings stay alive in a heap-allocated Lexical Environment / V8 `Context` until the closure is unreachable.
   Deep dive: [10. Closures](../02-JavaScript-Deep-Dive/01-Core-JavaScript/10.%20Closures/00-CHEAT-SHEET.md)

6. **`LexicalEnvironment` vs `VariableEnvironment`?**
   > **Answer:** At function entry both point to the same Function Environment Record. Inside a nested block with `let`/`const`, `LexicalEnvironment` temporarily switches to the new Block Record while `VariableEnvironment` remains at function scope for `var`.

7. **Why do top-level `let`/`const` not appear on `window`?**
   > **Answer:** In classic scripts, the Global Environment Record separates the Object Record (`window`/`globalThis`, storing `var`/function declarations) from the Declarative Record (storing `let`/`const`/`class`) to prevent collisions and preserve TDZ semantics.

8. **Why does `for (let i = 0; i < 3; i++)` log `0, 1, 2` with `setTimeout` while `var` logs `3, 3, 3`?**
   > **Answer:** `let` triggers `CreatePerIterationEnvironment`, giving each loop iteration a fresh lexical binding captured independently by its callback. `var` shares a single binding across all iterations.

9. **`const` vs `Object.freeze()` vs deep immutability?**
   > **Answer:** `const` prevents reassigning the variable reference; `Object.freeze()` makes own properties non-writable and non-configurable **shallowly**. Deep immutability requires recursive freezing or immutable update patterns.

10. **Explain `==` vs `===` vs `Object.is()`.**
    > **Answer:** `==` performs type coercion (`null == undefined` is `true`); `===` checks type + value (`NaN === NaN` is `false`, `+0 === -0` is `true`); `Object.is()` matches `===` except `Object.is(NaN, NaN)` is `true` and `Object.is(+0, -0)` is `false`.

11. **`null` vs `undefined` vs `undeclared`?**
    > **Answer:** `undeclared` has no binding (reading throws `ReferenceError`); `undefined` is a declared variable without a value yet; `null` is an intentionally empty value assigned by the developer.

12. **Explain the 5 `this` binding rules in precedence order.**
    > **Answer:** (1) `new` binding → (2) explicit (`call`/`apply`/`bind`) → (3) implicit (`obj.fn()`) → (4) default (`undefined` in strict mode / `globalThis` sloppy). Arrow functions ignore all four and inherit lexical outer `this`.

13. **`call` vs `apply` vs `bind`?**
    > **Answer:** `call(ctx, a, b)` invokes immediately with comma-separated args; `apply(ctx, [a, b])` invokes immediately with an arg array; `bind(ctx, a)` returns a new partially applied function without invoking yet.

14. **Prototype chain lookup & `Object.hasOwn()`?**
    > **Answer:** Property reads walk `instance → Class.prototype → Parent.prototype → Object.prototype → null`. Use `Object.hasOwn(obj, key)` (ES2022) instead of `obj.hasOwnProperty(key)` so null-prototype objects don't crash.

15. **Shallow copy vs Deep copy?**
    > **Answer:** `{ ...obj }` / `Object.assign` copy top-level references only. `structuredClone()` deeply clones objects, arrays, `Date`, `Map`, `Set`, and circular references (throws on functions).

16. **Why does `0.1 + 0.2 === 0.3` return `false`?**
    > **Answer:** IEEE 754 binary64 floats cannot represent `1/10` and `1/5` exactly in base 2. Compare with `Math.abs(a - b) < Number.EPSILON`, or store money as integer cents.
    Deep dive: [IEEE 754 Guide](../02-JavaScript-Deep-Dive/01-Core-JavaScript/Memory-Performance-and-Engine/02-Memory-and-GC/01-bit-floating-point-numbers.md)

17. **`WeakMap` vs `Map` vs `WeakRef` + `FinalizationRegistry`?**
    > **Answer:** `Map` holds strong refs to any key type with O(1) `.size`. `WeakMap` holds weak object keys so GC reclaims metadata automatically. `WeakRef`/`FinalizationRegistry` track GC for string-keyed caches, though callback timing is non-deterministic.

18. **ESM (`import`) vs CommonJS (`require`)?**
    > **Answer:** ESM is static/async, tree-shakeable, strict by default, uses live read-only bindings, and supports top-level `await`. CJS is dynamic/synchronous and copies exported values at require time.

---

## Round 2 — Async, Event Loop & Performance (Q19–Q30)

19. **Browser Event Loop execution order?**
    > **Answer:** Synchronous Call Stack runs to completion → ALL Microtasks drain (`Promise.then`, `queueMicrotask`, `MutationObserver`) → Render step (`rAF`, Layout, Paint) → ONE Macrotask (`setTimeout`, I/O) → repeat from Microtasks.
    Deep dive: [4. EventLoop Cheat Sheet](../02-JavaScript-Deep-Dive/01-Core-JavaScript/4.%20EventLoop/00-CHEAT-SHEET.md)

20. **Does `new Promise(executor)` run synchronously?**
    > **Answer:** Yes! The executor function runs **synchronously** during construction. Only `.then` / `.catch` / `.finally` reactions are queued as microtasks.

21. **`Promise.all` vs `allSettled` vs `race` vs `any`?**
    > **Answer:** `all` rejects on first failure; `allSettled` waits for all and never rejects; `race` settles with the first settled promise (fulfill or reject); `any` fulfills with the first success or rejects with `AggregateError`.

22. **How do you run two independent `await` calls in parallel?**
    > **Answer:** Wrap them in `const [a, b] = await Promise.all([fetchA(), fetchB()]);` instead of awaiting sequentially back-to-back.

23. **Why doesn't `fetch()` reject on HTTP 404 or 500?**
    > **Answer:** `fetch()` only rejects on network errors or aborts. Always check `if (!res.ok) throw new Error(res.status)` before parsing JSON.

24. **How do you cancel an in-flight `fetch` request?**
    > **Answer:** Pass `signal: controller.signal` from an `AbortController`, and call `controller.abort()` on unmount or new search keystroke.

25. **Debounce vs Throttle?**
    > **Answer:** Debounce waits until calls pause for `delay` ms (autocomplete, resize end). Throttle guarantees execution at most once per `interval` ms (scroll handler, button spam).

26. **Event Bubbling vs Capturing vs Delegation?**
    > **Answer:** Events travel `window → target` (capture), target phase, then `target → window` (bubble). Delegation attaches one listener on a parent and inspects `e.target.closest(...)`.

27. **`e.target` vs `e.currentTarget`?**
    > **Answer:** `target` is the deepest element that originated the event; `currentTarget` is the element holding the listener.

28. **Name 4 common JS memory leaks.**
    > **Answer:** Unremoved event listeners / intervals, detached DOM nodes kept in arrays/closures, accidental globals in sloppy mode, and unbounded in-memory caches.

29. **`ResizeObserver` vs `IntersectionObserver` vs `MutationObserver`?**
    > **Answer:** `ResizeObserver` watches element box size changes; `IntersectionObserver` watches viewport visibility (lazy-load, infinite scroll); `MutationObserver` watches DOM tree mutations via microtasks.
    Deep dive: [ResizeObserver Guide](../02-JavaScript-Deep-Dive/01-Core-JavaScript/DOM-and-Browser-APIs/01-resize-observer-api.md)

30. **What enables `SharedArrayBuffer` in browsers?**
    > **Answer:** Cross-origin isolation via `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp`, paired with `Atomics` for thread-safe operations.

---

## Round 3 — Polyfills & Practical Coding (Q31–Q40)

31. **Core polyfills to code from memory:** `Array.myMap`, `myFilter`, `myReduce`, `myFlat`, `Function.myCall`, `myApply`, `myBind`.
    > **Answer:** Practice preserving sparse holes (`i in arr`), honoring `thisArg`, throwing `TypeError` on empty `reduce` without initial value, and handling `null`/`undefined` context.
    Runnable tests: [polyfills.test.mjs](../02-JavaScript-Deep-Dive/01-Core-JavaScript/Polyfills/polyfills.test.mjs)

32. **Implement `Promise.myAll` edge cases?**
    > **Answer:** Return `[]` immediately for empty input, wrap non-promises with `Promise.resolve(item)`, store results by original index `i` (not resolution order!), and reject immediately on first failure.

33. **Implement `deepClone` with circular references?**
    > **Answer:** Pass a `WeakMap` (`seen`) mapping original object → cloned shell before recursing, and handle `Date`, `RegExp`, `Map`, `Set`, and arrays explicitly.

34. **Implement `curry(fn)`?**
    > **Answer:** Return a wrapper that accumulates `args`; once `args.length >= fn.length`, invoke `fn.apply(this, args)`, otherwise return a function collecting remaining arguments.

35. **Implement `memoize(fn)` safely?**
    > **Answer:** Cache results in a `Map` keyed by a deterministic resolver (default `JSON.stringify(args)`), optionally bounded as an LRU cache to avoid unbounded memory growth.

36. **Why is `arr.shift()` risky in a BFS loop?**
    > **Answer:** `shift()` is `O(n)` because it re-indexes every remaining element. Use a head pointer index (`const node = q[head++]`) for `O(1)` dequeue.

37. **Two Pointers vs Sliding Window?**
    > **Answer:** Two pointers scan sorted arrays or opposite ends; Sliding Window tracks a contiguous subarray/substring expanding right and shrinking left when constraints break.

38. **Memoization vs Tabulation in DP?**
    > **Answer:** Memoization is top-down recursion + cache (computes needed states only); Tabulation is bottom-up iteration (no stack overflow, easier space optimization).

39. **QuickSort worst case vs MergeSort?**
    > **Answer:** QuickSort degrades to `O(n^2)` with poor pivot choice on sorted inputs; MergeSort guarantees `O(n log n)` worst-case and stability using `O(n)` extra memory.

40. **How do you implement an LRU cache in `O(1)`?**
    > **Answer:** Use a JavaScript `Map` (preserves insertion order!). On `get(k)`: delete & re-insert at the end. On `put(k, v)` at capacity: evict `map.keys().next().value`.

---

## Round 4 — TypeScript (Q41–Q50)

41. **`any` vs `unknown` vs `never`?**
    > **Answer:** `any` disables type checking. `unknown` accepts anything but requires narrowing before use. `never` represents impossible values (ideal for exhaustive `switch` checks).

42. **`interface` vs `type`?**
    > **Answer:** `type` handles unions, tuples, intersections, mapped and conditional types. `interface` supports declaration merging and scales nicely for large object contracts.

43. **What does the `satisfies` operator do?**
    > **Answer:** It validates a value matches a type **without widening** its inferred literal keys/values.

44. **What are distributive conditional types?**
    > **Answer:** `T extends U ? X : Y` distributes over union members when `T` is a naked type parameter. Wrap in `[T] extends [U]` to disable distribution.

45. **`Partial`, `Required`, `Pick`, `Omit`, `Record`, `Awaited`?**
    > **Answer:** Core built-in utility types for shaping DTOs, props, dictionaries, and unwrapping nested Promise return types.
    Deep dive: [Track 03 Cheat Sheet](../03-TypeScript-Mastery/00-CHEAT-SHEET.md)

46. **How do you type a generic React list component?**
    > **Answer:** `interface ListProps<T> { items: T[]; renderItem: (item: T) => React.ReactNode; }` with `function List<T>({ items, renderItem }: ListProps<T>)`.

47. **What is a type guard (`x is Foo`)?**
    > **Answer:** A predicate function returning boolean that tells the compiler to narrow `x` to `Foo` inside the truthy branch.

48. **Discriminated unions in React state?**
    > **Answer:** Model mutually exclusive states (`{ status: 'loading' } | { status: 'error'; error: string } | { status: 'success'; data: T }`) instead of error-prone boolean soup.

49. **`Readonly<T>` vs `as const`?**
    > **Answer:** `Readonly<T>` is a shallow type-level modifier; `as const` recursively locks nested literals, arrays (to readonly tuples), and properties.

50. **What does `infer` do in conditional types?**
    > **Answer:** Extracts a nested type parameter inside `extends` (e.g., `type Unwrap<T> = T extends Promise<infer U> ? U : T`).

---

## Round 5 — React Core, Hooks & Performance (Q51–Q70)

51. **Explain React Fiber & the two phases of rendering.**
    > **Answer:** Fiber turns reconciliation into an interruptible linked-list unit-of-work tree. The **Render phase** is pure and interruptible; the **Commit phase** is synchronous (DOM mutations → `useLayoutEffect` → paint → `useEffect`).
    Deep dive: [01-Core Cheat Sheet](../05-React-Deep-Dive/01-Core-and-Reconciliation/00-CHEAT-SHEET.md)

52. **Why must Hooks never be called inside conditions or loops?**
    > **Answer:** React stores hooks as a linked list on the Fiber node indexed strictly by **call order**. Conditional hooks shift positions across renders and corrupt state.

53. **Why is array `index` as `key` buggy?**
    > **Answer:** Reordering, inserting, or deleting shifts identities while keeping positional keys, so React attaches wrong DOM/input state to the wrong item.

54. **How do you reset a component's state cleanly without `useEffect`?**
    > **Answer:** Pass a new `key` (e.g. `<ProfileForm key={userId} />`) so React unmounts the old instance and mounts fresh state.

55. **How do you fix stale closures in `useEffect` / `setInterval`?**
    > **Answer:** Use functional state updates (`setCount(c => c + 1)`), include real dependencies, or read the latest mutable value/callback via a `useRef`.

56. **`useEffect` vs `useLayoutEffect`?**
    > **Answer:** `useEffect` runs asynchronously **after** browser paint (API calls, subscriptions). `useLayoutEffect` runs synchronously **before** paint (measure DOM / prevent layout flicker).

57. **`useMemo` vs `useCallback` — when do they actually help?**
    > **Answer:** `useMemo` caches a computed value; `useCallback` caches a function identity. They only prevent child re-renders when the child is wrapped in `React.memo` or uses the value as an effect dependency.

58. **Cheapest ways to fix slow React re-renders before memoizing?**
    > **Answer:** (1) Colocate state closer to leaves, (2) lift JSX via `children` prop, (3) split read/write Contexts, (4) profile with React DevTools before adding `memo`.
    Deep dive: [04-Performance Cheat Sheet](../05-React-Deep-Dive/04-Performance-and-Optimization/00-CHEAT-SHEET.md)

59. **What is Automatic Batching in React 18+?**
    > **Answer:** Multiple `setState` calls inside promises, timeouts, and native event listeners are batched into a single re-render (opt out only with `flushSync`).

60. **`useTransition` vs `useDeferredValue`?**
    > **Answer:** `useTransition` wraps a state **setter** to mark it non-urgent (when you own the setter). `useDeferredValue` defers a **prop/value** coming from outside.

61. **Controlled vs Uncontrolled form inputs?**
    > **Answer:** Controlled inputs store value in React state (re-renders per keystroke); uncontrolled inputs read from the DOM/ref (React Hook Form minimizes re-renders on large forms).

62. **What do Error Boundaries NOT catch?**
    > **Answer:** Event handler errors, async callbacks (`setTimeout`/promises), SSR errors, and errors thrown inside the Error Boundary itself.

63. **Why use `createPortal`?**
    > **Answer:** Renders modals, tooltips, and toasts outside parent `overflow: hidden` / `z-index` stacking contexts while preserving React event bubbling & Context.

64. **React 19 headline features?**
    > **Answer:** Actions + `useActionState`, `useOptimistic`, `use(promise | Context)`, `ref` as a regular prop (no `forwardRef`), and the React Compiler for automatic memoization.
    Deep dive: [10-React-19 Cheat Sheet](../05-React-Deep-Dive/10-React-19-and-Modern-Features/00-CHEAT-SHEET.md)

65. **How do you prevent double form submissions?**
    > **Answer:** Track pending state (`isPending` / `useActionState`), disable submit button, and enforce an **idempotency key** on the backend for mutations like payments.

66. **Why does putting API data in React Context hurt performance?**
    > **Answer:** Every context value change forces **all** consumers to re-render, even if they read an unrelated slice. Use TanStack Query / Zustand with fine-grained selectors.

67. **In TanStack Query, `staleTime` vs `gcTime`?**
    > **Answer:** `staleTime` controls how long cached data stays fresh (no background refetch). `gcTime` controls how long inactive cache entries remain in memory before garbage collection.

68. **When to pick Redux Toolkit vs Zustand vs Context?**
    > **Answer:** Context for low-churn UI (theme/locale/auth user); Zustand for lightweight global client state with selectors; RTK when strict conventions, middleware, DevTools, or RTK Query matter.

69. **How do you preserve 18 valid fields when 2 fail validation in a 20-field form?**
    > **Answer:** Validate per-field against a schema (Zod + React Hook Form), update only the field-level error map, and never clear or reset controlled values on failed submit.

70. **How do you debug why `React.lazy` didn't shrink your initial bundle?**
    > **Answer:** Inspect bundle analyzer output — common culprits are static barrel-file re-exports (`index.ts`), importing a module directly in the entry chunk, or forgetting to split vendor chunks.

---

## Round 6 — Next.js, HTML/CSS & Web Security (Q71–Q82)

71. **Server Component (RSC) vs Client Component?**
    > **Answer:** RSCs run only on the server, access DB/secrets directly, and ship **0 KB** JS to the browser. Client Components (`"use client"`) support hooks, events, and browser APIs.

72. **How do you put a Server Component inside a Client Component?**
    > **Answer:** Pass it as **`children`** (or a JSX prop) from a parent Server Component — never directly `import` an RSC inside a `"use client"` file.

73. **SSG vs SSR vs ISR vs Streaming SSR?**
    > **Answer:** SSG builds once at build time; ISR rebuilds on interval or on-demand; SSR renders per request; Streaming SSR flushes the fast shell via `<Suspense>` while slow data resolves.

74. **Security rule for every Server Action (`"use server"`)?**
    > **Answer:** Treat it like a public HTTP endpoint — always re-verify auth, authorization, and Zod input schema inside the action.

75. **Critical Rendering Path stages & GPU-friendly properties?**
    > **Answer:** `DOM + CSSOM → Render Tree → Layout (Reflow) → Paint → Composite`. Animate only **`transform`**, **`opacity`**, and **`filter`** to stay on the compositor thread at 60 FPS.

76. **`<script>` vs `defer` vs `async`?**
    > **Answer:** Plain `<script>` blocks HTML parsing. `async` downloads in parallel and executes ASAP (order random). `defer` downloads in parallel and executes **in order** right before `DOMContentLoaded`.

77. **Core Web Vitals targets?**
    > **Answer:** **LCP ≤ 2.5s** (loading), **INP ≤ 200ms** (interactivity), **CLS ≤ 0.1** (visual stability).

78. **XSS vs CSRF vs Clickjacking defenses?**
    > **Answer:** XSS → escape output + strict CSP. CSRF → `SameSite=Lax/Strict` cookies + CSRF token + Origin check. Clickjacking → `CSP: frame-ancestors 'none'`.

79. **Why are `HttpOnly` cookies safer than `localStorage` for refresh tokens?**
    > **Answer:** Any XSS script can steal `localStorage` values instantly. `HttpOnly; Secure; SameSite` cookies are invisible to JavaScript.

80. **What triggers a CORS `OPTIONS` preflight?**
    > **Answer:** Non-simple requests (`PUT`/`PATCH`/`DELETE`), custom headers like `Authorization`, or `Content-Type: application/json`.

81. **How do you handle accessible modal focus?**
    > **Answer:** Use `role="dialog" aria-modal="true"`, trap `Tab` focus inside while open, close on `Escape`, and restore focus to the trigger button on close.

82. **Why `box-sizing: border-box` and Flexbox vs Grid?**
    > **Answer:** `border-box` keeps padding/border inside declared width/height. Flexbox excels at 1D alignment; CSS Grid excels at 2D page/card layouts (`repeat(auto-fit, minmax(...))`).

---

## Round 7 — Node.js, Backend & Databases (Q83–Q92)

83. **Node.js Event Loop phases?**
    > **Answer:** `timers → pending callbacks → poll (I/O) → check (setImmediate) → close`. Between phases, `process.nextTick` drains first, then Promise microtasks.

84. **Inside `fs.readFile`, which runs first: `setTimeout(fn, 0)` or `setImmediate(fn)`?**
    > **Answer:** **`setImmediate` always runs first**, because the `check` phase immediately follows the `poll` phase where I/O callbacks execute.

85. **How do you handle a CPU-intensive task freezing a Node.js API?**
    > **Answer:** Never block the event loop — offload to `worker_threads`, child processes, or an async background queue (BullMQ/SQS) and return a job status endpoint.

86. **What is stream backpressure?**
    > **Answer:** When a readable stream produces faster than the writable consumes. Use `stream.pipeline()` so Node automatically pauses reads until `'drain'`, preventing OOM crashes.

87. **REST vs GraphQL vs SSE vs WebSockets?**
    > **Answer:** REST for cacheable CRUD; GraphQL for flexible nested queries; SSE for server→client streams (notifications, AI tokens); WebSockets for full-duplex realtime (chat, collab).

88. **How do you eliminate N+1 queries?**
    > **Answer:** Batch with SQL `JOIN`s, `WHERE id IN (...)`, or GraphQL `DataLoader` (per-request batching & caching).

89. **Why does cursor pagination beat `OFFSET / LIMIT` on large feeds?**
    > **Answer:** Deep `OFFSET` scans and discards thousands of rows and drifts under live inserts. Cursor pagination jumps directly to the indexed key in `O(log n)` without duplicates/skips.

90. **How do you prevent double-charging on retried `POST /pay`?**
    > **Answer:** Require an **`Idempotency-Key`** header stored with a unique DB constraint so retries return the original outcome instead of executing twice.

91. **SQL vs NoSQL vs Redis vs Kafka?**
    > **Answer:** PostgreSQL for ACID transactions & joins; MongoDB for flexible documents; Redis for sub-ms caching/rate-limiting/sessions; Kafka for high-throughput durable event logs.

92. **Composite index leftmost-prefix rule?**
    > **Answer:** An index on `(user_id, created_at)` accelerates queries filtering by `user_id` or `(user_id, created_at)`, **not** queries filtering solely by `created_at`.

---

## Round 8 — System Design, Testing, DevOps & Behavioral (Q93–Q100)

93. **Walk through the RADIO Frontend System Design framework.**
    > **Answer:** **R**equirements (5m) → **A**rchitecture (10m) → **D**ata Model (10m) → **I**nterface/API (10m) → **O**ptimizations (10m: virtualization, caching, a11y, security).

94. **How do you render 50,000 rows smoothly at 60 FPS?**
    > **Answer:** DOM virtualization (windowing) — render only ~20–30 visible rows plus a small overscan buffer, positioned via transforms/spacers.

95. **How do you prevent stale API responses in autocomplete search?**
    > **Answer:** Debounce (250–300ms), cancel superseded requests with `AbortController`, and track a monotonic request ID (plus prefix cache for repeat typing).

96. **Testing Trophy & RTL query priority?**
    > **Answer:** Focus most tests on integration (user behavior) over brittle implementation details. Query by `getByRole` → `getByLabelText` → `getByText` → `getByTestId` (last resort). Use `queryBy*` for absence assertions.

97. **Docker multi-stage builds & K8s Liveness vs Readiness probes?**
    > **Answer:** Multi-stage builds keep compilers/devDeps out of the final slim runtime image. Liveness restarts deadlocked containers; Readiness stops routing traffic to pods still warming up.

98. **Blue/Green vs Canary deployments?**
    > **Answer:** Blue/Green switches 100% traffic between two identical environments (instant rollback, 2× cost). Canary shifts 1% → 10% → 100% while monitoring error/INP metrics.

99. **Modular Monolith vs Microservices vs Micro-Frontends?**
    > **Answer:** Start with a modular monolith until team size and stable domain boundaries justify distributed latency, tracing, and Module Federation runtime complexity.

100. **How do you structure a Behavioral answer?**
     > **Answer:** **STAR**: **S**ituation (brief stakes) → **T**ask (your ownership) → **A**ction (60%: decisions, trade-offs, use "I") → **R**esult (quantified metric + lesson learned).
