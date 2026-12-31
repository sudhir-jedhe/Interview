# Problem Statement

A "try/catch" block fails to catch an error thrown inside "setTimeout". Where should that error be handled, and why?

This happens because of how the **JavaScript Event Loop** and the **call stack** work.

When `setTimeout` executes, it schedules the callback function in the Web APIs timer queue and **immediately finishes executing**. The `try/catch` block exits right away. By the time the timer expires and the callback runs, the call stack—and the `try/catch` block surrounding the `setTimeout` call—are completely gone.

```javascript
try {
  setTimeout(() => {
    throw new Error("Something went wrong!"); // ❌ NOT caught by the outer try/catch
  }, 1000);
} catch (err) {
  console.log("Caught error:", err); // Never executes
}
```

---

### Where the Error Should Be Handled

To catch an error thrown inside an asynchronous callback, the error handling **must be placed inside the callback function itself** or managed using **Promises / async-await**.

