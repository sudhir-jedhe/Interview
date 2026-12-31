***promise_then_callbacks II.md***

// This is a JavaScript Quiz from BFE.dev

```js
Promise.resolve(1) // 1 promise fullfilled 1 pass to then
  .then((val) => {
    console.log(val); // 1
    return val + 1; // 2  (1 + 1)
  })
  .then((val) => {
    //
    console.log(val); // 2. but not return. so next then will received undefined
  })
  .then((val) => {
    console.log(val); // undefined
    return Promise.resolve(3).then((val) => {
      // returning 3 to next then as promise returning
      console.log(val); // 3
    });
    // but not return. so next then will received undefined
  })
  .then((val) => {
    // undefined
    console.log(val);
    return Promise.reject(4); // reject promises return 4 then go to catch
  })
  .catch((val) => {
    // 4
    console.log(val);
    // not return undefined next then will received undefined
  })
  .finally((val) => {
    // finally never accept parameter
    // undefined
    console.log(val);
    return 10; // finally never return
  })
  // .then((val) => {
  //   // it will check value receive before finally
  //   console.log(val, "38"); // undefined
  // });

  console.log('Sudhir')

// 1 2 undefined 3 undefined 4 undefined undefined




Let's break down the Promise chain execution step by step:

1. First, `console.log('Sudhir')` will execute immediately because it's synchronous code.


Then the Promise chain executes in this order:

2. `Promise.resolve(1)`

1. Creates a fulfilled promise with value 1
2. Value 1 is passed to first `.then()`
3. First `.then()` logs `1`
4. Returns `val + 1` (which is 2)



3. Second `.then()`

1. Receives 2 from previous `.then()`
2. Logs `2`
3. No return statement, so implicitly returns `undefined`



4. Third `.then()`

1. Receives `undefined` from previous `.then()`
2. Logs `undefined`
3. Creates a new promise `Promise.resolve(3)`
4. Inside that promise, logs `3`
5. No return after the nested promise logs, so returns `undefined`



5. Fourth `.then()`

1. Receives `undefined` from previous `.then()`
2. Logs `undefined`
3. Returns `Promise.reject(4)`



6. `.catch()`

1. Receives rejected value `4`
2. Logs `4`
3. No return statement, so implicitly returns `undefined`



7. `.finally()`

1. Receives no value (that's how finally works)
2. Logs `undefined`
3. Return value of 10 is ignored (finally's return is always ignored)





So the final output order will be:

```plaintext
"Sudhir"
1
2
undefined
3
undefined
4
undefined
```

Key points:

1. Synchronous code (`console.log('Sudhir')`) runs before any promises
2. When no value is returned from a `.then()`, the next `.then()` receives `undefined`
3. `.finally()` never receives any parameters
4. Return values from `.finally()` are ignored
5. Nested promises (like `Promise.resolve(3)`) are resolved before continuing the chain
6. `.catch()` handles any rejections in the chain
7. If you don't return a value from `.catch()`, it returns `undefined` to the next `.then()`

This is a common interview question that tests understanding of:

- Promise chaining
- Value propagation in promises
- The behavior of `finally`
- Implicit returns in JavaScript
- Synchronous vs asynchronous execution order

# `promise_then_callbacks II.md`**&#x20;– BFE.dev Promise Chain Quiz**

Your understanding is mostly correct. There is one important concept to remember: `.finally()`**&#x20;preserves the previous Promise's value or rejection unless its callback throws an error or returns a rejected Promise.**

Also, `console.log("Sudhir")` executes before all Promise callbacks because it is synchronous.

## **1. Correct output**

Output

```plaintext
Sudhir
1
2
undefined
3
undefined
4
undefined
undefined
```

Your output was missing the first synchronous log, `"Sudhir"`.

## **2. Step-by-step execution**

### **Step 1: Initial Promise**

```javascript
Promise.resolve(1)
  .then((val) => {
    console.log(val);
    return val + 1;
  })
```

- Initial value: `1`
- Prints `1`.
- Returns `2`.

Next Promise fulfills with `2`.

### **Step 2: No return statement**

```javascript
.then((val) => {
  console.log(val);
})
```

- Receives `2`.
- Prints `2`.
- No explicit return means `undefined`.

Next Promise fulfills with `undefined`.

### **Step 3: Nested Promise**

```javascript
.then((val) => {
  console.log(val);

  return Promise.resolve(3).then((val) => {
    console.log(val);
  });
})
```

Execution:

1. Receives `undefined`.
2. Prints `undefined`.
3. Nested Promise fulfills with `3`.
4. Nested `.then()` prints `3`.
5. Nested callback has no return statement, so it fulfills with `undefined`.

The outer Promise adopts that result.

Next value: `undefined`.

### **Step 4: Return a rejected Promise**

```javascript
.then((val) => {
  console.log(val);
  return Promise.reject(4);
})
```

- Receives `undefined`.
- Prints `undefined`.
- Returns a rejected Promise with reason `4`.

The next fulfillment handler is skipped.

### **Step 5: Catch the rejection**

```javascript
.catch((val) => {
  console.log(val);
})
```

- Receives rejection reason `4`.
- Prints `4`.
- Does not return anything.
- Recovers the chain with `undefined`.

### **Step 6: Finally**

```javascript
.finally((val) => {
  console.log(val);
  return 10;
});
```

- `.finally()` does not receive the previous fulfillment value or rejection reason.
- Prints `undefined`.
- Its normal return value `10` is ignored.
- The previous fulfilled value `undefined` is preserved.

## **3. Promise execution flow**

**Promise.resolve(1)**

Value: 1

**First&#x20;**`.then()`

Prints `1`, returns `2`.

**Second&#x20;**`.then()`

Prints `2`, returns `undefined`.

**Third&#x20;**`.then()`

Prints `undefined`, nested Promise prints `3`, returns `undefined`.

**Fourth&#x20;**`.then()`

Prints `undefined`, rejects with `4`.

`.catch()`

Prints `4`, recovers with `undefined`.

`.finally()`

Prints `undefined`, preserves previous result.

Final state: Fulfilled with undefined

## **4. Important correction: How does finally() work?**

This is a very common senior JavaScript interview question.

Consider:

```javascript
Promise.resolve(100)
  .finally(() => {
    console.log("Cleanup");
    return 200;
  })
  .then(console.log);
```

Output:

```plaintext
Cleanup
100
```

Why? A normal return from `.finally()` does not replace the previous value.

But consider:

```javascript
Promise.reject("Failed")
  .finally(() => {
    console.log("Cleanup");
    return 200;
  })
  .catch(console.log);
```

Output:

```plaintext
Cleanup
Failed
```

The original rejection is preserved.

**Important exception:** If `.finally()` throws or returns a rejected Promise, the resulting chain becomes rejected with that new error or rejection reason.

```javascript
Promise.resolve(100)
  .finally(() => {
    throw new Error("Cleanup failed");
  })
  .catch((err) => console.log(err.message));
```

Output:

```plaintext
Cleanup failed
```

## **5. Important interview variations**

| Code                                | Behavior                   |
| ----------------------------------- | -------------------------- |
| `.then(() => {})`                   | Next value is `undefined`  |
| `.then(() => 10)`                   | Next value is `10`         |
| `.then(() => Promise.resolve(10))`  | Next value is `10`         |
| `.then(() => Promise.reject(10))`   | Rejection with `10`        |
| `.catch(() => 10)`                  | Recovers with `10`         |
| `.finally(() => 10)`                | Preserves previous result  |
| `.finally(() => { throw Error() })` | Rejects with the new error |

## **6. Senior interview questions**

1. Why does `.finally()` not receive the previous Promise value?
2. Does `.finally()` execute when a Promise is rejected?
3. Can `.finally()` change a fulfilled Promise into a rejected Promise?
4. What happens if `.finally()` returns a rejected Promise?
5. What is the difference between `.then(success, error)` and `.then(success).catch(error)`?
6. Does `.catch()` recover the Promise chain?
7. What happens when a nested Promise is returned from `.then()`?
8. Why does synchronous code execute before Promise callbacks?

**Senior interview takeaway:** Understand three important rules:

- `.then()` propagates the callback's return value.
- `.catch()` handles rejection and can recover the chain.
- `.finally()` performs cleanup and preserves the previous result unless cleanup itself fails.

## **Promise Interview Questions – Answers**

### **1. Why does&#x20;**`.finally()`**&#x20;not receive the previous Promise value?**

`.finally()` is designed for cleanup operations, not for processing the Promise result.

It does not receive the fulfillment value or rejection reason.

```javascript
Promise.resolve(100)
  .finally((value) => {
    console.log(value);
  })
  .then((value) => {
    console.log(value);
  });
```

**Output:**

```plaintext
undefined
100
```

The `.finally()` callback receives no arguments, but the original value `100` is preserved.

### **2. Does&#x20;**`.finally()`**&#x20;execute when a Promise is rejected?**

**Yes.** `.finally()` executes whether the Promise is fulfilled or rejected.

```javascript
Promise.reject("Failed")
  .finally(() => {
    console.log("Cleanup executed");
  })
  .catch((error) => {
    console.log(error);
  });
```

**Output:**

```plaintext
Cleanup executed
Failed
```

### **3. Can&#x20;**`.finally()`**&#x20;change a fulfilled Promise into a rejected Promise?**

**Yes**, if its callback throws an error or returns a rejected Promise.

```javascript
Promise.resolve(100)
  .finally(() => {
    throw new Error("Cleanup failed");
  })
  .then(console.log)
  .catch(error => console.log(error.message));
```

**Output:**

```plaintext
Cleanup failed
```

The error from `.finally()` overrides the original fulfilled result.

### **4. What happens if&#x20;**`.finally()`**&#x20;returns a rejected Promise?**

The Promise returned by `.finally()` becomes rejected with the new rejection reason.

```javascript
Promise.resolve(100)
  .finally(() => {
    return Promise.reject("Cleanup failed");
  })
  .then(console.log)
  .catch(console.log);
```

**Output:**

```plaintext
Cleanup failed
```

Important rules:

- Returning a normal value from `.finally()` preserves the previous result.
- Returning a fulfilled Promise preserves the previous result after waiting for it.
- Throwing an error overrides the previous result.
- Returning a rejected Promise overrides the previous result.

### **5. Difference between&#x20;**`.then(success, error)`**&#x20;and&#x20;**`.then(success).catch(error)`**?**

Both can handle rejection, but their error-handling behavior differs.

**Example A:&#x20;**`.then(success, error)`

```javascript
Promise.resolve(10)
  .then(
    value => {
      throw new Error("Success handler failed");
    },
    error => {
      console.log("Error:", error);
    }
  )
  .catch(error => console.log("Catch:", error.message));
```

**Output:**

```plaintext
Catch: Success handler failed
```

The second argument handles rejection from the Promise before this `.then()`. It does not catch errors thrown by the success callback in the same `.then()`.

**Example B:&#x20;**`.then(success).catch(error)`

```javascript
Promise.resolve(10)
  .then(value => {
    throw new Error("Success handler failed");
  })
  .catch(error => {
    console.log("Catch:", error.message);
  });
```

**Output:**

```plaintext
Catch: Success handler failed
```

Here, `.catch()` can handle errors from the preceding success callback as well as earlier rejections.

**Interview tip:** `.then(success).catch(error)` is often preferred for centralized error handling in a Promise chain.

### **6. Does&#x20;**`.catch()`**&#x20;recover the Promise chain?**

**Yes**, if its callback returns normally.

```javascript
Promise.reject("API failed")
  .catch(error => {
    console.log(error);
    return "Default data";
  })
  .then(value => {
    console.log(value);
  });
```

**Output:**

```plaintext
API failed
Default data
```

The `.catch()` handler converts the rejected chain into a fulfilled chain by returning a normal value.

However, if `.catch()` throws an error or returns a rejected Promise, the chain remains rejected.

### **7. What happens when a nested Promise is returned from&#x20;**`.then()`**?**

The outer Promise waits for the nested Promise to settle and adopts its result.

```javascript
Promise.resolve(10)
  .then(value => {
    console.log(value);

    return Promise.resolve(value + 5);
  })
  .then(value => {
    console.log(value);
  });
```

**Output:**

```plaintext
10
15
```

Explanation:

1. Initial Promise fulfills with `10`.
2. First `.then()` receives `10`.
3. It returns another Promise fulfilled with `15`.
4. The outer chain waits for that Promise.
5. The next `.then()` receives `15`.

If the nested Promise rejects, the outer chain also becomes rejected.

### **8. Why does synchronous code execute before Promise callbacks?**

Promise callbacks (`.then()`, `.catch()`, `.finally()`) execute as **microtasks**.

JavaScript first completes the current synchronous call stack. Then it processes queued microtasks.

```javascript
console.log("Start");

Promise.resolve().then(() => {
  console.log("Promise callback");
});

console.log("End");
```

**Output:**

```plaintext
Start
End
Promise callback
```

Execution order:

1. Execute synchronous `console.log("Start")`.
2. Register the Promise callback as a microtask.
3. Execute synchronous `console.log("End")`.
4. Finish the current call stack.
5. Execute the Promise microtask.

**Interview tip:** Microtasks are processed before the next task (such as a `setTimeout` callback), once the current synchronous execution finishes.
