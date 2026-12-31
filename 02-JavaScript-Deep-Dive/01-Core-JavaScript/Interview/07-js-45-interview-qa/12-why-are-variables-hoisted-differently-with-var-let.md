# Why are variables hoisted differently with var, let, and const?

#### 12. Why are variables hoisted differently with `var`, `let`, and `const`?

* `var` is hoisted and **immediately initialized with `undefined**`.
* `let` and `const` are hoisted into the scope during compilation, but remain **uninitialized**.
* Accessing `let` or `const` before their declaration line throws a `ReferenceError` because they sit in the **Temporal Dead Zone**. `const` also enforces immediate assignment upon initialization.

```javascript
console.log(aVar); // Output: undefined
var aVar = 10;

try {
  console.log(aLet); // ReferenceError: Cannot access 'aLet' before initialization
  let aLet = 20;
} catch (e) {
  console.error(e.message);
}

```

---

