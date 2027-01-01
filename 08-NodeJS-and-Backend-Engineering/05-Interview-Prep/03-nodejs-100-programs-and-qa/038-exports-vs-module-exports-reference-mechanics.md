# exports vs module.exports Reference Mechanics

### 38. `exports` vs `module.exports` Reference Mechanics

**Deep Dive:**
Inside Node's CommonJS module wrapper:

```javascript
function require(id) {
  const module = { exports: {} };
  wrapperFunction(module.exports, require, module, filename, dirname);
  return module.exports;
}

```

Initially, the parameter `exports` and `module.exports` point to the exact same empty object `{}` in heap memory. Mutating properties (`exports.fn = ...`) modifies that shared object. Reassigning `exports = ...` merely changes what the local parameter points to, leaving `module.exports` untouched as `{}`.

```javascript
// exports-reference-trap.cjs
// Starting state: exports === module.exports === {}

exports.helperA = () => "A"; // Mutates shared object: module.exports.helperA exists

// Trap: reassigning exports breaks the pointer link
exports = {
  helperB: () => "B",
};

// require() returns module.exports -> { helperA: [Function] } (helperB is lost!)

```

---

