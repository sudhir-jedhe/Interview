In the ECMAScript specification, every statement and expression evaluates to an internal **Completion Record**—a three-field tuple that tells the JavaScript engine whether execution should proceed normally or unwind control flow:

```text
CompletionRecord {
  [[Type]]:   normal | break | continue | return | throw
  [[Value]]:  <any ECMAScript value or ~empty~>
  [[Target]]: <label identifier string or ~empty~>
}

```

Any completion with `[[Type]] !== normal` is called an **abrupt completion**. Understanding how `try`, `catch`, and `finally` intercept, suspend, and overwrite Completion Records explains every non-intuitive jump or return override in JavaScript.

---

### 1. How `try / catch / finally` Processes Completion Records

When JavaScript evaluates `try { B } catch (e) { C } finally { F }`, it follows a strict three-step algorithm:

1. **Evaluate `try` block (`B`):** Produces completion record `B_comp`.
2. **Evaluate `catch` block (`C`) *only if* `B_comp.[[Type]] === throw`:**

* Binds `B_comp.[[Value]]` to the catch parameter `e` in a new `LexicalEnvironment`.
* Evaluates `C` to produce `C_comp` (which replaces `B_comp` as the current result).
* If `B_comp.[[Type]]` was `normal`, `return`, `break`, or `continue`, `catch` is **skipped completely** and `B_comp` is preserved as `pendingComp`.

1. **Evaluate `finally` block (`F`) unconditionally:**

* The engine **suspends** `pendingComp` (whether it was `normal`, `return 42`, `throw err`, `break label`, or `continue`) and runs `F` to produce `F_comp`.
* **The Override Rule:**
* If `F_comp.[[Type]] === normal`, the engine **discards `F_comp**` and resumes the suspended `pendingComp`!
* If `F_comp.[[Type]] !== normal` (i.e., `finally` executes its own `return`, `throw`, `break`, or `continue`), **`F_comp` completely overwrites `pendingComp**`—silently swallowing any pending return value or uncaught exception!

---

### 2. Concrete Scenarios & Completion Record Traces

#### Scenario A: `finally` Returns a Value (Overwrites `try`'s `return` AND `throw`!)

```javascript
function overrideReturn() {
  try {
    return 'from try';   // 1. Produces Completion { [[Type]]: return, [[Value]]: 'from try' }
  } finally {
    return 'from finally'; // 2. F_comp is abrupt (return) -> overwrites pendingComp!
  }
}

console.log(overrideReturn()); // "from finally"

```

Even more dangerously, an abrupt completion in `finally` **silently swallows an uncaught exception** from `try` or `catch`:

```javascript
function swallowError() {
  try {
    throw new Error('Critical DB failure'); // 1. pendingComp = { [[Type]]: throw, [[Value]]: Error }
  } finally {
    return 'recovered without catch!';      // 2. F_comp = { [[Type]]: return } -> overwrites throw!
  }
}

console.log(swallowError()); // "recovered without catch!" (No error is ever thrown!)

```

#### Scenario B: `finally` Mutates a Local Variable After `try` Evaluates `return`

Why does a `return x` in `try` return the *old* value of `x` even when `finally` increments `x`? Because `return x` evaluates `x` **before** `finally` runs, locking `[[Value]]` into the suspended Completion Record:

```javascript
function returnSnapshot() {
  let count = 1;
  try {
    return count; // 1. Evaluates `count` NOW -> pendingComp = { [[Type]]: return, [[Value]]: 1 }
  } finally {
    count += 99;  // 2. Mutates `count` to 100, then evaluates to { [[Type]]: normal, [[Value]]: ~empty~ }
  }               // 3. F_comp is `normal`, so engine resumes pendingComp -> returns 1!
}

console.log(returnSnapshot()); // 1 (NOT 100!)

```

*(Note: If `count` were an object `{ value: 1 }` and `finally` mutated `obj.value = 100`, `pendingComp.[[Value]]` holds the object reference, so the caller would see `{ value: 100 }`.)*

#### Scenario C: `break` / `continue` Inside `try` Intercepted by `finally`

When `break` or `continue` executes inside `try`, it generates `{ [[Type]]: break, [[Target]]: 'loop' }`. `finally` still runs before the loop actually exits or advances—and if `finally` executes a different jump (like `continue` or `return`), it hijacks the control-flow target:

```javascript
function loopJumpOverride() {
  for (let i = 0; i < 3; i++) {
    try {
      if (i === 1) {
        break; // 1. pendingComp = { [[Type]]: break, [[Target]]: ~empty~ }
      }
    } finally {
      if (i === 1) {
        continue; // 2. F_comp = { [[Type]]: continue } -> overrides `break`! Loop does NOT exit!
      }
    }
    console.log('Processed:', i);
  }
}

loopJumpOverride();
// Logs:
// Processed: 0
// (i === 1 skips console.log via `continue`, NOT `break`!)
// Processed: 2

```

---

### 3. Completion Record Precedence Matrix

| `try / catch` Outcome (`pendingComp`)  | `finally` Outcome (`F_comp`)          | Final Result of `try / catch / finally`            |
| -------------------------------------- | ------------------------------------- | -------------------------------------------------- |
| `{ [[Type]]: normal }`                 | `{ [[Type]]: normal }`                | `{ [[Type]]: normal }` (continues after `finally`) |
| `{ [[Type]]: return, [[Value]]: A }`   | `{ [[Type]]: normal }`                | Returns `A` (`pendingComp` preserved)              |
| `{ [[Type]]: return, [[Value]]: A }`   | `{ [[Type]]: return, [[Value]]: B }`  | Returns `B` (`F_comp` overwrites `A`)              |
| `{ [[Type]]: throw, [[Value]]: Err }`  | `{ [[Type]]: normal }`                | Re-throws `Err` (`pendingComp` preserved)          |
| `{ [[Type]]: throw, [[Value]]: Err }`  | `{ [[Type]]: return                   | break                                              | continue }` | **`Err` is silently swallowed**; `F_comp` executes |
| `{ [[Type]]: break, [[Target]]: 'L' }` | `{ [[Type]]: normal }`                | Jumps to end of label `'L'` after `finally`        |
| `{ [[Type]]: break, [[Target]]: 'L' }` | `{ [[Type]]: throw, [[Value]]: Err }` | Throws `Err` (`break` is canceled)                 |

---

### Practical Takeaway (ESLint `no-unsafe-finally`)

Because any `return`, `throw`, `break`, or `continue` inside a `finally` block silently destroys pending exceptions and return values from `try`/`catch`, ESLint's recommended **`no-unsafe-finally`** rule explicitly forbids abrupt completions inside `finally`. Keep `finally` strictly limited to cleanup side effects (`clearTimeout`, `releaseLock()`, closing streams) that complete normally.
