# The Problem: Why forEach Ignores await

When using `async/await` inside `Array.prototype.forEach()`, the loop **does not wait for async operations to complete** before moving to the next element or continuing execution after the loop.

This happens because of how `.forEach()` is implemented under the hood.

---

### The Problem: Why `forEach` Ignores `await`

Here is a typical example of buggy code:

```javascript
async function processItems(items) {
  console.log('Start');

  items.forEach(async (item) => {
    const result = await fetchItemData(item); // ⚠️ await does NOT pause the loop!
    console.log(`Finished ${item}`);
  });

  console.log('Done'); // Runs immediately before any fetches complete!
}

processItems([1, 2, 3]);

// Output:
// Start
// Done           <-- Logged before item processing finishes!
// Finished 1
// Finished 2
// Finished 3

```

#### What is happening under the hood?

`Array.prototype.forEach()` is a synchronous higher-order function. Its internal implementation looks conceptually like this:

```javascript
// Conceptual implementation of Array.prototype.forEach
Array.prototype.myForEach = function(callback) {
  for (let i = 0; i < this.length; i++) {
    callback(this[i], i, this); // Simply invokes the callback function!
  }
};

```

When you pass an `async` function as a callback:

1. Every `async` function in JavaScript returns a **Promise** immediately upon execution.
2. `.forEach()` executes the callback for index 0. The callback returns a pending Promise.
3. `.forEach()` **completely ignores the returned Promise** and instantly invokes the callback for index 1, index 2, and so on.
4. `.forEach()` finishes executing synchronously, and execution continues past the loop while all your Promises are still pending in the background.

---

### Solutions: How to Fix It

Depending on whether you want your async operations to run **sequentially** (one after another) or **in parallel** (all at once), here are the correct patterns:

---

