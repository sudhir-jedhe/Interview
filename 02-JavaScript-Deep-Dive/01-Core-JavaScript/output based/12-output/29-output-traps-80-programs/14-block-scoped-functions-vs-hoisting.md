# Block-Scoped Functions vs. Hoisting (10.28.25 PM.png)

### 4. Block-Scoped Functions vs. Hoisting (`10.28.25 PM.png`)

```javascript
if (0) {
  function getData() {}
}
console.log(getData);

```

* **Concept (ES6 Block Scoping):** Function declarations inside blocks (`if`, `for`) are block-scoped.
* In sloppy (non-strict) mode in modern engines (V8), the function identifier is hoisted to the enclosing function/global scope initialized to `undefined`. Because `if (0)` is false, the block never executes to assign the function body.

* **Output:** `undefined` *(or `ReferenceError: getData is not defined` in strict mode)*.

---

