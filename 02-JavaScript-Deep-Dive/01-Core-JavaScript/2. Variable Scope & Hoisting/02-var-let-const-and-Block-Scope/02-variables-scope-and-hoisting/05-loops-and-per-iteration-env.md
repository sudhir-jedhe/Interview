# 05 — Loops & Per-Iteration Lexical Environments

> **One-Line Interview Answer:** In `for (let i = 0; i < 3; i++)`, ECMAScript executes `CreatePerIterationEnvironment` on every loop cycle — creating a fresh Lexical Environment with a new `i` binding copied from the previous iteration. Each closure captures its **own live `i` binding** (`0`, `1`, `2`), unlike `var` which shares a single binding (`3`, `3`, `3`).

---

## 1. Core Mental Model

```text
for (let i = 0; i < 3; i++)
  ├── Init Env:       i_init = 0
  ├── Iteration 0:    Env_0 { i = 0 } ◀── callback_0 closes over Env_0.i
  ├── Iteration 1:    Env_1 { i = 1 } ◀── callback_1 closes over Env_1.i
  └── Iteration 2:    Env_2 { i = 2 } ◀── callback_2 closes over Env_2.i

for (var i = 0; i < 3; i++)
  └── ONE Function Env { i = 0 → 1 → 2 → 3 } ◀── ALL callbacks share `3`!
```

## 2. Minimal Code Examples (Progression)

- **Basic (`var` bug vs. `let` fix):**
```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var:", i), 0); // 3, 3, 3
}
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let:", j), 0); // 0, 1, 2
}
```

- **Trap / Edge Case (closures capture LIVE bindings, not frozen snapshots!):**
```js
const readers = [];
const writers = [];
for (let i = 0; i < 3; i++) {
  readers.push(() => i);
  writers.push((v) => { i = v; });
}
writers[1](99);
console.log(readers.map((fn) => fn())); // [0, 99, 2] — proves live binding per iteration!
```

- **Fix / Modern Pattern (`const` in `for...of` vs. `for`):**
```js
// Standard `for` loop: CANNOT use `const` because `i++` reassigns!
// for (const i = 0; i < 3; i++) {} // TypeError: Assignment to constant variable

// `for...of` / `for...in`: CAN use `const` because each iteration creates a brand-new binding!
for (const item of ["a", "b", "c"]) {
  setTimeout(() => console.log(item), 0); // "a", "b", "c" ✅
}
```

## 3. Under the Hood (Senior Depth)

The 4-step `CreatePerIterationEnvironment` lifecycle:
1. Create a fresh **outer loop head environment** holding initial `let` bindings.
2. Before each iteration body runs, create a new **per-iteration Lexical Environment** copying the current values from the previous iteration.
3. Run the loop body inside that iteration's environment (any closure created here binds to **that iteration's** slot).
4. Copy updated values into the next iteration's fresh environment before running the increment expression (`i++`).

Desugared conceptual equivalent:
```js
let _i = 0;
while (_i < 3) {
  let i = _i; // fresh binding for this iteration!
  setTimeout(() => console.log(i), 0);
  i++;
  _i = i;
}
```

- **V8 Escape Analysis:** V8 **only** heap-allocates a `Context` object per iteration if a closure actually captures `i`. For plain loops with no closure, V8 keeps `i` in a CPU register / stack slot with **zero allocation overhead**!

## 4. Common Misconceptions & Fact Checks

- **Myth:** `let` in a `for` loop captures an immutable snapshot value. → **Reality:** It captures a **mutable live binding** unique to that iteration (mutating it via a setter updates what that iteration's reader sees!).
- **Myth:** `for (let i = ...)` always allocates objects on the heap and is slow. → **Reality:** V8's escape analysis optimizes non-captured loop counters to stack/registers.

## 5. Quick Revision Table

| Loop Header | Fresh Binding Per Iteration? | Async Callback Output | Works with `const`? |
| :--- | :---: | :---: | :---: |
| `for (var i = 0; i < 3; i++)` | ❌ No (shared) | `3, 3, 3` | N/A |
| `for (let i = 0; i < 3; i++)` | ✅ Yes | `0, 1, 2` | ❌ `TypeError` on `i++` |
| `for (const x of arr)` | ✅ Yes | `arr[0], arr[1], arr[2]` | ✅ Yes! |

## 6. Related Questions

- Drill Loop & Closure Traps → [06-interview-qa-and-output-traps.md](06-interview-qa-and-output-traps.md)
- Previous ← [04-global-environment-and-undeclared.md](04-global-environment-and-undeclared.md) · Next → [06-interview-qa-and-output-traps.md](06-interview-qa-and-output-traps.md)
