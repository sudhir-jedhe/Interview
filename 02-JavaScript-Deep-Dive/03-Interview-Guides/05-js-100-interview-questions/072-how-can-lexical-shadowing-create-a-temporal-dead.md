# Question 72: How can lexical shadowing create a Temporal Dead Zone even when an outer vari

### Question 72: How can lexical shadowing create a Temporal Dead Zone even when an outer variable has the same name?

- **Category:** Code Output | **Level:** Advanced
- **Direct Answer:** Because `let`, `const`, and `class` register their binding across the entire enclosing block upon entry, an inner declaration shadows an outer variable of the same name immediately—throwing a `ReferenceError` if accessed before its declaration line.
- **Detailed Explanation:**
- Scope resolution checks the innermost lexical environment first. Finding the uninitialized inner `value` binding stops the lookup from ever reaching the outer `value`.

- **Example:**

```javascript
let value = "outer";
{
  // Inner `value` already shadows outer `value` here, but is in TDZ
  console.log(value); // ReferenceError: Cannot access 'value' before initialization
  let value = "inner";
}
```

- **Common Trap:** Saying _"let is not hoisted"_ is inaccurate; `let` bindings are hoisted to the top of their block scope in an uninitialized TDZ state.

---

