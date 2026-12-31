# Question 44: What is an IIFE in JavaScript, and why was it historically common?

### Question 44: What is an IIFE in JavaScript, and why was it historically common?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** An Immediately Invoked Function Expression (IIFE) is a function expression executed right after creation, historically used to isolate `var` variables and avoid polluting the global scope before `let`/`const` and ES modules existed.
- **Detailed Explanation:**
- Wrapping `function() {}` in parentheses forces the parser to treat it as an expression rather than a declaration, allowing immediate invocation with `()`.
- Enabled the **Revealing Module Pattern** by using closures to keep state private while returning a public API object.
- Today, block-scoped `let`/`const` and ES modules solve scope isolation natively, though async IIFEs remain handy when top-level `await` is unavailable.

- **Example:**

```javascript
const counterModule = (function () {
  let count = 0; // Private
  return {
    inc: () => ++count,
  };
})();
```

- **SEO Question, Modern Answer:** Explain both why interviewers ask it (legacy patterns and closures) and why modern ES modules and block scoping replaced it.

---

