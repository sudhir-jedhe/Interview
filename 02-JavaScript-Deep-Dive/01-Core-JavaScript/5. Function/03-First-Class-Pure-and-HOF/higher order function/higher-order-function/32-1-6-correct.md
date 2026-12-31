# **1/6 correct**

## **10. Final senior developer revision**

Remember these eight principles:

1. **Closures:** Retain state between function calls.
2. **Execution timing:** Understand synchronous execution, timers, microtasks and the event loop.
3. `this`** preservation:** Use `call`, `apply` or `bind` appropriately.
4. **Cancellation:** Clear timers and abort supported in-flight operations separately.
5. **Memory management:** Control cache growth and release unnecessary references.
6. **Async behavior:** Cache Promises to deduplicate concurrent work.
7. **Error handling:** Do not permanently cache failed operations unless explicitly intended.
8. **Edge cases:** Validate inputs, handle repeated calls, and define behavior for empty or invalid inputs.

**Senior interview takeaway:** A good HOF implementation is not just one that works for the happy path. It must also behave predictably under repeated calls, concurrent requests, failures, cancellation, and long-running application usage.

