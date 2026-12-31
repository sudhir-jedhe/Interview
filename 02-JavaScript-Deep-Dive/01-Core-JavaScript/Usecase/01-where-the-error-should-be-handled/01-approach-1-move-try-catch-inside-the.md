# Approach 1: Move try/catch Inside the Callback

#### Approach 1: Move `try/catch` Inside the Callback

Place the `try/catch` block inside the callback where the asynchronous error actually occurs.

```javascript
setTimeout(() => {
  try {
    throw new Error("Something went wrong!");
  } catch (err) {
    console.log("Caught error inside timer:", err.message); // ✅ Correctly caught
  }
}, 1000);
```

