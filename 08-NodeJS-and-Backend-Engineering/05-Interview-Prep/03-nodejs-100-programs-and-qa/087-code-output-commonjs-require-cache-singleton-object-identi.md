# Code Output: CommonJS require.cache Singleton & Object Identity

### 87. Code Output: CommonJS `require.cache` Singleton & Object Identity

**Code:**

```javascript
// counter.cjs
console.log("module run");
let count = 0;
module.exports = {
  inc() { return ++count; },
};

// main.cjs
const a = require("./counter.cjs");
const b = require("./counter.cjs");
console.log(a.inc());
console.log(b.inc());
console.log(a === b);

```

**Exact Output:**

```text
module run
1
2
true

```

**Execution Trace:**

1. First `require("./counter.cjs")` resolves the canonical file path, executes `counter.cjs` once (printing **`module run`**), and stores `module.exports` in `require.cache[resolvedPath]`.
2. Second `require("./counter.cjs")` hits `require.cache` directly without re-evaluating `counter.cjs`, returning the identical object reference (`a === b` is **`true`**).
3. Both `a.inc()` and `b.inc()` close over the same lexical `count` variable in `counter.cjs`, mutating it from `0 -> 1 -> 2`.

---

