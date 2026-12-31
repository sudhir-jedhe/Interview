## **31. Why is throttle useful for heavy events?**

Throttling limits how frequently a function executes.

Example:

```javascript
function throttle(fn, delay) {
  let lastExecution = 0;

  return function (...args) {
    const now = Date.now();

    if (now - lastExecution >= delay) {
      lastExecution = now;
      fn.apply(this, args);
    }
  };
}
```

Useful for:

- Scroll events.
- Mouse movement.
- Window resizing.
- Analytics.
- Frequent user interactions.

Difference:

| Debounce             | Throttle                                  |
| -------------------- | ----------------------------------------- |
| Waits for inactivity | Limits execution frequency                |
| Search               | Scroll tracking                           |
| Autosave             | Mouse movement                            |
| Executes after pause | Executes periodically according to policy |

There are multiple throttle variants, including leading, trailing, and leading-plus-trailing behavior.

# **6. Promises and Asynchronous JavaScript**

