# Setup & Initialization (lockdown() Before harden())

**`harden()`** from the **SES (Secure ECMAScript)** library (`ses`, developed by Agoric and standardized through TC39) deeply freezes an object and its entire reachable surface—including nested objects, methods, getters/setters, and prototype chains—to make an API surface tamper-proof against untrusted third-party code.

Unlike `Object.freeze()`, which is shallow and leaves nested objects, prototypes, and accessor-returned objects mutable, `harden()` transitively freezes every object reachable via own properties and `[[Prototype]]` links up to already-hardened intrinsics.

---

### 1. Setup & Initialization (`lockdown()` Before `harden()`)

In SES, `harden()` **must** be preceded by a call to `lockdown()`, which freezes all JavaScript built-in intrinsics (`Object.prototype`, `Array.prototype`, `Function.prototype`, etc.) so attackers cannot poison shared prototypes.

```bash
npm install ses

```

```javascript
// Import SES once at the application entry point before untrusted code runs
import "ses";

// 1. Freeze all built-in JavaScript primordials/intrinsics
lockdown();

// 2. Now globalThis.harden is available and safe to use
const api = harden({
  version: "1.0.0",
  config: {
    maxRetries: 3
  },
  getToken() {
    return "read-only-token";
  }
});

// Any attempt to mutate own properties, nested properties, or prototypes throws a TypeError:
api.version = "2.0.0";             // TypeError: Cannot assign to read only property 'version'
api.config.maxRetries = 99;        // TypeError: Cannot assign to read only property 'maxRetries'
api.newProp = "injected";          // TypeError: Cannot add property newProp, object is not extensible
delete api.getToken;               // TypeError: Cannot delete property 'getToken'

```

---

### 2. Why `harden()` Beats `Object.freeze()`

| Capability                               | `Object.freeze(obj)`                                                | `harden(obj)`                                                                  |
| ---------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| **Own Data Properties**                  | Freezes (`writable: false`, `configurable: false`).                 | Freezes (`writable: false`, `configurable: false`).                            |
| **Nested Objects & Arrays**              | **Vulnerable** — nested objects remain completely mutable.          | **Protected** — recursively walks and freezes all reachable own properties.    |
| **Custom Prototype Chain (`__proto__`)** | **Vulnerable** — methods on a custom prototype remain mutable.      | **Protected** — freezes the prototype chain up to locked-down intrinsics.      |
| **Getter / Setter Functions**            | Freezes the property descriptor, not functions attached to getters. | Freezes both the descriptor and the getter/setter function objects themselves. |
| **Prototype Pollution Defense**          | Fails if `Object.prototype` wasn't frozen first.                    | Requires `lockdown()`, ensuring shared primordials are already immutable.      |

#### Example: Prototype & Nested Tampering Blocked by `harden()`

```javascript
import "ses";
lockdown();

class Counter {
  constructor() {
    this.meta = { step: 1 };
  }
  increment(val) {
    return val + this.meta.step;
  }
}

// Shallow Object.freeze() leaves Counter.prototype and counter.meta exposed!
// harden() freezes the instance, counter.meta, Counter.prototype, AND Counter itself:
const safeCounter = harden(new Counter());

// All of these throw TypeError in strict mode:
safeCounter.meta.step = 100;
Counter.prototype.increment = () => 9999;
Object.setPrototypeOf(safeCounter, {});

```

---

### 3. Best Practices & Important Caveats

* **Private State via Closures (`#private` or Lexical Scope):** `harden()` freezes the *interface* (properties and methods) of an object, not lexical closure variables. Combine `harden()` with closures or `#private` class fields when an object needs mutable internal state behind an immutable public API:

```javascript
function makeSafeStore(initialValue) {
  let secretState = initialValue; // Mutable internal state hidden in closure

  return harden({
    get() {
      return secretState;
    },
    set(next) {
      if (typeof next !== "number") throw new TypeError("Expected number");
      secretState = next;
    }
  });
}

```

* **Do Not `harden()` Unbounded Graphs:** Because `harden()` traverses every reachable property and prototype, never pass `window`, `globalThis`, or massive cyclic graphs containing DOM nodes—only harden the specific API surfaces you expose across trust boundaries.
* **Run `lockdown()` First:** Calling `harden()` before `lockdown()` throws an error because SES refuses to give a false sense of security while `Object.prototype` is still mutable.

Prevent Global Prototype Mutability in JavaScript with SES lockdown

**`lockdown()`** from the **SES (Secure ECMAScript)** library (`ses`) eliminates global prototype mutability by transitively freezing every built-in JavaScript intrinsic (`Object.prototype`, `Array.prototype`, `Function.prototype`, `Promise.prototype`, `Map.prototype`, etc.) and neutering ambient authority capabilities on global constructors.

Once `lockdown()` executes at application startup, neither prototype pollution vulnerabilities (`obj.__proto__.isAdmin = true`) nor supply-chain monkey-patching (`Array.prototype.push = ...`) can alter shared language primitives.

---

### 1. Basic Setup & Startup Placement

Call `lockdown()` **as the very first module** in your application entry point—before importing third-party dependencies, frameworks, or untrusted plugins—so built-in prototypes are frozen while still in their clean, original state.

```bash
npm install ses

```

```javascript
// entry.js — Must run BEFORE any untrusted or third-party code loads
import "ses";

lockdown();

// Now all primordial prototypes are deeply frozen:
Object.prototype.isAdmin = true;
// -> TypeError: Cannot add property isAdmin, object is not extensible

Array.prototype.map = () => "hijacked";
// -> TypeError: Cannot assign to read only property 'map' of object '[object Array]'

// Even indirect prototype pollution via JSON payloads is blocked:
const payload = JSON.parse('{"__proto__": {"polluted": true}}');
Object.assign({}, payload);
console.log(({}).polluted); // undefined (and assigning directly throws TypeError)

```

---

### 2. What `lockdown()` Actually Locks Down

`lockdown()` secures four major attack surfaces across the JavaScript realm:

| Attack Surface                | What `lockdown()` Does                                                                                                                                                    | Why It Matters                                                                                                                 |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **Primordial Prototypes**     | Recursively runs `harden()` on every ECMAScript intrinsic (`Object`, `Array`, `String`, `Number`, `Promise`, `RegExp`, `Reflect`, etc.).                                  | Prevents prototype pollution and monkey-patching of built-in methods across modules.                                           |
| **Override Mistake Fix**      | Converts non-writable prototype data properties (like `Object.prototype.toString`) into accessor properties (`getter`/`setter`) that allow assignment on plain instances. | Without this fix, `const obj = {}; obj.toString = () => "custom"` would throw a `TypeError` once `Object.prototype` is frozen! |
| **Ambient Authority Removal** | Neutralizes non-deterministic or capability-leaking globals such as `Date.now()` / `new Date()` (unless configured), `Math.random()`, and `RegExp.$1` static state.       | Prevents covert side-channel communication between isolated modules sharing the same realm.                                    |
| **Evaluator Neutralization**  | Replaces global `eval` and `Function` constructor with safe, locked-down versions that reject direct code evaluation outside an explicit `Compartment`.                   | Blocks arbitrary code execution via global `Function("return this")()` escapes.                                                |

---

### 3. Configuring `lockdown()` Options for Real-World Apps

In production applications that use standard libraries, bundlers, or error reporters (like Sentry or Chrome DevTools), strict default `lockdown()` settings can occasionally clash with legacy code. Pass an options object to tune strictness without sacrificing prototype immutability:

```javascript
import "ses";

lockdown({
  // 1. Preserve stack traces in dev/error-tracking tools ("unsafe" shows full stacks; "safe" redacts them)
  errorTaming: "unsafe",

  // 2. Allow console.log / console.error formatting wrappers used by browser DevTools & Node
  consoleTaming: "unsafe",

  // 3. Control the "override mistake" mitigation ("severe" vs "min"; "min" is safest for legacy libs)
  overrideTaming: "min",

  // 4. Keep Date.now() and Math.random() working for standard app logic
  dateTaming: "unsafe",
  mathTaming: "unsafe"
});

```

---

### 4. Handling Third-Party Compatibility Issues

If an older npm package fails after `lockdown()` because it intentionally mutates a built-in prototype (for example, a polyfill or legacy utility like `core-js` or older `zone.js`):

1. **Load trusted polyfills *before* `lockdown()`:** Legitimate polyfills (`core-js`, `whatwg-fetch`) should run first so they patch missing features *before* `lockdown()` freezes the resulting prototypes.
2. **Use `overrideTaming: "min"`:** If a library defines methods on a subclass or instance that shadow `Object.prototype` properties (`toString`, `valueOf`, `constructor`), `overrideTaming: "min"` ensures plain instance assignments (`obj.toString = fn`) succeed cleanly while keeping `Object.prototype` itself immutable.
3. **Never call `lockdown()` twice:** Calling `lockdown()` more than once in the same realm throws a `TypeError` (`Cannot lock down: already locked down`). Ensure it runs once in your root entry file.
