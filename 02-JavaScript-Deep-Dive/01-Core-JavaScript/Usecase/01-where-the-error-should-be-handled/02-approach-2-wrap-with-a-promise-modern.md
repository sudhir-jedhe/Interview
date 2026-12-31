# Approach 2: Wrap with a Promise (Modern Standard)

#### Approach 2: Wrap with a Promise (Modern Standard)

Convert the timer into a Promise using `reject` to pass the error back into an `async/await` try/catch block.

```javascript
const delayWithError = (ms) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Pass errors to reject instead of throwing synchronously
      reject(new Error("Something went wrong!"));
    }, ms);
  });
};

async function run() {
  try {
    await delayWithError(1000);
  } catch (err) {
    console.log("Caught async error:", err.message); // ✅ Correctly caught
  }
}

run();
```

---

### Summary

| Execution Context | Why `try/catch` Failed                                   | Where to Fix                                                        |
| ----------------- | -------------------------------------------------------- | ------------------------------------------------------------------- |
| **Outer Scope**   | `try/catch` exits before `setTimeout` callback executes. | Cannot catch asynchronous errors.                                   |
| **Inner Scope**   | The callback runs on a fresh event loop tick.            | Place `try/catch` inside the callback or use Promises (`reject()`). |
