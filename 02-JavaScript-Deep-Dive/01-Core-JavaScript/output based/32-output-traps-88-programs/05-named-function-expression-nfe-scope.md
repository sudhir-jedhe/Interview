# Named Function Expression (NFE) Scope (4.14.27 AM.png)

### 5. Named Function Expression (NFE) Scope (`4.14.27 AM.png`)

```javascript
var foo = function test() {
  console.log('inside test');
};

test();

```

* **Explanation:** In a named function expression, the identifier `test` is **only available inside the function's own local scope** (e.g., for recursion). It is **not** added to the outer/enclosing scope.
* **Output:** `ReferenceError: test is not defined`
* *(To call it from the outside, use `foo()`)*.

---

