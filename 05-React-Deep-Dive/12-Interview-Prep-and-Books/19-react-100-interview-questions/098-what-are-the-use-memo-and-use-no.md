# Question 98: What are the 'use memo' and 'use no memo' directives in React Compiler?

### Question 98: What are the `'use memo'` and `'use no memo'` directives in React Compiler?

- **Category:** Comparison | **Level:** Advanced
- **Direct Answer:** `'use memo'` explicitly opts a component or Hook into React Compiler optimization (when running in opt-in/annotation mode), while `'use no memo'` explicitly opts a function out as a targeted escape hatch for debugging or third-party incompatibilities.
- **Detailed Comparison:**

| Directive       | Purpose                                         | Typical Use Case                                              |
| --------------- | ----------------------------------------------- | ------------------------------------------------------------- |
| `"use memo"`    | Opts function into compiler memoization         | Incremental adoption in `annotation` compiler mode            |
| `"use no memo"` | Disables compiler memoization for that function | Temporary workaround for legacy code violating Rules of React |

- **Example:**

```js
function LegacyWidget() {
  "use no memo"; // Escape hatch: skip automatic compiler memoization
  return <ThirdPartyCanvas />;
}
```

- **Best Practice:** Keep `'use no memo'` rare and temporary—prefer refactoring code to obey the Rules of React instead.

---
