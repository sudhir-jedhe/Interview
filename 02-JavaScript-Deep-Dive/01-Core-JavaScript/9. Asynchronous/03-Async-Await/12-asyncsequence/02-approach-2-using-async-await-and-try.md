# Approach 2: Using async/await and try/catch

### Approach 2: Using `async/await` and `try/catch`

This is a modern approach where we use `async` functions and `await` to simplify the chaining process. If an error occurs, we can handle it with `try/catch`.

```javascript
async function sequence(funcs) {
  return async function(callback, initialData) {
    let data = initialData;
    try {
      for (let func of funcs) {
        data = await promisify(func, data); // Wait for each function to complete
      }
      callback(undefined, data); // Success: Return the final data
    } catch (err) {
      callback(err, undefined); // Error: Call callback with error
    }
  };
}
```

### Explanation

1. **`promisify(func, input)`**: Same as in Approach 1.
2. **`sequence(funcs)`**: This approach uses `async/await` to make the code more readable. The `for` loop iterates over each function in the `funcs` array.
   - For each function, `await` waits for the function to finish before proceeding to the next.
   - If any function throws an error, the `catch` block is executed, and the error is passed to the callback.

### Example Usage

```javascript
const asyncTimes2 = (callback, num) => {
  setTimeout(() => callback(null, num * 2), 100);
};

const asyncTimes4 = sequence([
  asyncTimes2,
  asyncTimes2
]);

asyncTimes4((error, data) => {
  console.log(data); // Output: 4
}, 1);
```

