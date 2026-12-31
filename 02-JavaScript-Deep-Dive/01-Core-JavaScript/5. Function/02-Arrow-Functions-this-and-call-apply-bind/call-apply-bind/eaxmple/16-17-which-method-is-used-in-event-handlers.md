# 17. Which method is used in event handlers?

Usually `bind()`.

```javascript
button.addEventListener(
    "click",
    obj.handleClick.bind(obj)
);
```

---

## Quick Interview Cheat Sheet

| Question                                | Answer                                  |
| --------------------------------------- | --------------------------------------- |
| Executes immediately?                   | `call()`, `apply()`                     |
| Returns new function?                   | `bind()`                                |
| Arguments individually?                 | `call()`, `bind()`                      |
| Arguments as array?                     | `apply()`                               |
| Can `bind()` be overridden by `call()`? | No                                      |
| Used for function borrowing?            | `call()`, `apply()`                     |
| Used for event handlers?                | `bind()`                                |
| Works with arrow functions?             | Cannot change `this` of arrow functions |
| Supports partial application?           | `bind()`                                |

These questions cover the majority of `call()`, `apply()`, and `bind()` topics commonly asked in JavaScript interviews, especially for front-end and full-stack roles.

Here are some **advanced (`call()`, `apply()`, `bind()`) interview questions** that are commonly asked in interviews at companies like Amazon, Microsoft, Adobe, Walmart, and product-based startups.

---

