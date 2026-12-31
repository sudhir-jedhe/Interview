# Approach 1: Using Promises

### Approach 1: Using Promises

We will create a starter promise and chain subsequent promises with `then()`. If any function returns an error, we will stop the chain and return the error.

```javascript
/**
 * @param {AsyncFunc[]} funcs - Array of asynchronous functions
 * @return {(callback: Callback) => void} - Returns a function that takes a final callback
 */
function promisify(func, input) {
  return new Promise((resolve, reject) => {
    func((err, data) => {
      if (err) {
        reject(err); // Reject if error
      } else {
        resolve(data); // Resolve with data
      }
    }, input);
  });
}

function sequence(funcs) {
  return function(finalCallback, initialData) {
    // Start with a resolved promise with the initial data
    const starterPromise = Promise.resolve(initialData);

    // Reduce the functions to chain the promises
    const finalPromise = funcs.reduce((accumlatorPromise, currentFn) => {
      return accumlatorPromise.then(data => {
        return promisify(currentFn, data); // Chain each function
      }).catch(err => {
        return Promise.reject(err); // If any function errors out, reject
      });
    }, starterPromise);

    // Handle the final result or error
    finalPromise
      .then(data => finalCallback(undefined, data))
      .catch(err => finalCallback(err, undefined));
  };
}
```

### Explanation

1. **`promisify(func, input)`**: Converts an async function into a promise. This is necessary because async functions use the callback pattern (`(callback) => {...}`), and we need promises to chain them.
2. **`sequence(funcs)`**: This is the main function that chains the async functions together using promises.
   - We start with a resolved promise (`Promise.resolve(initialData)`) that holds the initial data.
   - We then use `.reduce()` to iterate over the functions in `funcs` and chain them. Each promise resolves the data and passes it to the next function.
   - If any function encounters an error, it will immediately reject the promise, and the final callback will be invoked with the error.
   - Once all promises are resolved, the final callback is invoked with the result.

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

### Explanation of Example

1. `asyncTimes2` multiplies the number by 2. The `sequence` function chains two `asyncTimes2` functions.
2. The input `1` is passed through the first `asyncTimes2`, resulting in `2`. This result is then passed to the second `asyncTimes2`, resulting in `4`.
3. The final callback is called with the result `4`.

