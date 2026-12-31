# 01 — `var`, `let`, and `const` Fundamentals

> **One-Line Interview Answer:** `var` is function-scoped, hoisted as `undefined`, redeclarable, and attaches to `globalThis` in classic scripts. `let` and `const` are block-scoped, hoisted into the Temporal Dead Zone (TDZ), cannot be redeclared in the same scope, and live in the Declarative Record — with `const` preventing **reassignment** of the binding (not mutation of referenced objects).

---

## 1. Core Mental Model

| Feature | `var` | `let` | `const` |
| :--- | :---: | :---: | :---: |
| **Scope** | Function / Global | Block `{ }` | Block `{ }` |
| **Hoisted?** | Yes (initialized to `undefined`) | Yes *(uninitialized — TDZ)* | Yes *(uninitialized — TDZ)* |
| **TDZ?** | ❌ No | ✅ Yes | ✅ Yes |
| **Redeclaration (same scope)** | ✅ Allowed | ❌ `SyntaxError` | ❌ `SyntaxError` |
| **Reassignment** | ✅ Allowed | ✅ Allowed | ❌ `TypeError` |
| **Initializer required?** | ❌ No | ❌ No | ✅ Yes (`SyntaxError`) |
| **Added to `globalThis` (classic script)?** | ✅ Yes | ❌ No | ❌ No |
| **Per-iteration `for` binding?** | ❌ Shared | ✅ Fresh binding | ✅ Fresh in `for..of` / `for..in` |

```text
const obj = { count: 1 };
  binding (LOCKED) ──────▶  { count: 1 }  (MUTABLE unless frozen!)
```

## 2. Minimal Code Examples (Progression)

- **Basic (happy path & destructuring):**
```js
const user = { name: "Ada", role: "Staff" };
const { name, role = "Engineer" } = user; // clean const destructuring
let retries = 0;
retries += 1;
```

- **Trap / Edge Case (`const` ≠ deep immutability):**
```js
const config = { api: { timeout: 3000 } };
config.api.timeout = 5000; // ✅ mutates nested property!
// config = {};            // ❌ TypeError: Assignment to constant variable
```

- **Fix / Modern Pattern (shallow freeze vs. `deepFreeze` + React immutability):**
```js
function deepFreeze(obj) {
  Object.freeze(obj);
  for (const key of Object.keys(obj)) {
    const val = obj[key];
    if (val && typeof val === "object" && !Object.isFrozen(val)) {
      deepFreeze(val);
    }
  }
  return obj;
}

// React state update: ALWAYS replace with a new reference!
// ❌ items.push(newItem); setItems(items);
// ✅ setItems((prev) => [...prev, newItem]);
```

## 3. Under the Hood (Senior Depth)

- **Spec vs. engine:** `const` binds an immutable **binding** inside the Environment Record (`CreateImmutableBinding`). It does **not** freeze the heap object that the binding points to.
- **`Object.freeze()`** sets `writable: false` and `configurable: false` on own properties and makes the object non-extensible — **shallowly** only.

## 4. Common Misconceptions & Fact Checks

- **Myth:** `const` makes arrays and objects immutable. → **Reality:** Only the variable reference is locked.
- **Myth:** `let` and `const` are not hoisted. → **Reality:** They *are* hoisted as uninitialized bindings inside the TDZ (see [02-hoisting-and-tdz.md](02-hoisting-and-tdz.md)).
- **Myth:** `const` is always faster in V8. → **Reality:** Performance is essentially identical; prefer `const` for **intent & bug prevention**, not micro-optimization.

## 5. Quick Revision Table

| Scenario | Behavior | Error Type |
| :--- | :--- | :--- |
| `const x;` (no initializer) | Fails at parse time | `SyntaxError` |
| `const x = 1; x = 2;` | Fails at runtime | `TypeError` |
| `const o = { a: 1 }; o.a = 2;` | Succeeds (`o.a === 2`) | None |
| `let a = 1; let a = 2;` | Fails at parse time | `SyntaxError` |
| `var a = 1; var a = 2;` | Silently overwrites | None |

## 6. Related Questions

- Drill Conceptual Q&A & Output Traps → [06-interview-qa-and-output-traps.md](06-interview-qa-and-output-traps.md)
- Next → [02-hoisting-and-tdz.md](02-hoisting-and-tdz.md)
