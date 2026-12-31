# Key Points

The goal is to implement a `sequence()` function that chains multiple async functions together. Each function in the chain should receive the data produced by the previous function, and they should be executed in order. If any function fails (i.e., calls its callback with an error), the entire sequence should stop, and the final callback should be invoked with the error.

### Key Points

1. **Chaining**: Each async function receives data from the previous one. If `async1` returns `5`, then `async2` will receive `5` as its input.
2. **Error Handling**: If any function produces an error, the sequence should stop immediately, and the error should be passed to the final callback.
3. **Final Callback**: The final callback should be invoked once all functions are executed successfully or if any function encounters an error.

### Solution Approach

- **Promisify the Async Functions**: Convert the async functions into promises so we can chain them together using `then()`.
- **Loop Over Functions**: We will loop over the functions and pass the result of each function to the next one.
- **Error Handling**: If an error occurs, it will immediately stop the sequence, and the callback will be invoked with the error.

### Step-by-Step Solution

We'll implement `sequence()` using several approaches to illustrate different styles of handling asynchronous flows. Here's the implementation:

