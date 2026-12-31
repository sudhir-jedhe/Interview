Let's walk through the questions and answers:

---

### 1. What is the output?

```javascript
console.log(1);
setTimeout(function () {
  console.log(2);
}, 1000);
setTimeout(function () {
  console.log(3);
}, 0);
console.log(4);
```

<details><summary>Show Output</summary>


```
1
4
3
2
```


</details>

#### Explanation

1. `console.log(1)` runs immediately.
2. `setTimeout(function() { console.log(2); }, 1000)` is scheduled to log `2` after 1 second.
3. `setTimeout(function() { console.log(3); }, 0)` is scheduled to log `3` as soon as the event loop is free.
4. `console.log(4)` runs immediately after `console.log(1)`, before the timeouts.
5. After the main stack finishes, the event loop processes the `setTimeout` callbacks. `console.log(3)` runs first because it was scheduled with a `0` delay, followed by `console.log(2)` after 1 second.

---

### 2. What is the output?

```javascript
function say(a) {
  alert(a);
}
say(1);
setTimeout(say(2), 5000);
setTimeout(function () {
  say(3);
}, 1000);
setTimeout(say, 2000, 4);
```

<details><summary>Show Output</summary>


- First: `1` is alerted immediately.
- Then: `3` is alerted after 1 second.
- After 2 seconds: `4` is alerted due to the `setTimeout(say, 2000, 4)`.
- **The issue** is with `setTimeout(say(2), 5000)`. This will immediately call `say(2)` because of the parentheses, which is **not** the desired behavior. It should be `setTimeout(() => say(2), 5000)` to delay the call to `say(2)`.


</details>

#### Fixed Code

```javascript
function say(a) {
  alert(a);
}
say(1);
setTimeout(() => say(2), 5000); // Fix the issue here
setTimeout(function () {
  say(3);
}, 1000);
setTimeout(say, 2000, 4);
```

---

### 3. What's wrong? How fix?

```javascript
var done = false;
$.ajax(url, function () {
  done = true;
});
while (!done) {
  someWaitingStuff();
}
```

#### Problem

The problem is that this code creates a **blocking while loop** while waiting for the AJAX request to complete. This will lock up the browser thread, and no other tasks (like rendering UI or handling other events) will be processed.

#### Fix

Use asynchronous programming (e.g., a callback, promise, or event loop) to handle waiting instead of blocking with `while`. Here is a solution using the **callback** from the AJAX request:

```javascript
var done = false;
$.ajax(url, function () {
  done = true;
  someWaitingStuff(); // Continue once AJAX is done
});
```

Alternatively, using **Promises**:

```javascript
$.ajax(url).then(function () {
  done = true;
  someWaitingStuff();
});
```

---

### 4. Modify functions to get output `4,3,2,1,0,0,1,2,3,4`

```javascript
var a = function (i) {
  console.log(i);
};
var b = function (i) {
  console.log(i);
};
for (var i = 0; i < 5; i++) {
  a(i);
}
for (var i = 4; i >= 0; i--) {
  b(i);
}
```

<details><summary>Show Solution</summary>


We need to swap the functions `a` and `b` so that `b` starts with `4` and goes down to `0`, while `a` starts from `0` and goes up to `4`.

**Modified Code:**

```javascript
var a = function (i) {
  console.log(i);
};
var b = function (i) {
  console.log(i);
};
for (var i = 4; i >= 0; i--) {
  b(i);
}
for (var i = 0; i < 5; i++) {
  a(i);
}
```

---


</details>

### 5. Recursive Stack Overflow Fix

```javascript
var list = readHugeList();
var nextListItem = function () {
  var item = list.pop();
  if (item) {
    // process the list item...
    nextListItem();
  }
};
```

#### Problem

This recursive approach can cause a **stack overflow** if the list is too large, as each recursive call consumes stack space.

<details><summary>Show Solution</summary>


Use **tail recursion** or an **iterative approach** to avoid deep recursion. One possible fix is to use a **setTimeout** or **Promise** to defer each iteration:

```javascript
var list = readHugeList();
var nextListItem = function () {
  var item = list.pop();
  if (item) {
    // process the list item...
    setTimeout(nextListItem, 0); // Deferring the next iteration
  }
};
```

Alternatively, use an **iterative solution**:

```javascript
var list = readHugeList();
while (list.length > 0) {
  var item = list.pop();
  // process the list item...
}
```

---


</details>

### 6. Output of Code with `Promise` and `setTimeout`

```javascript
(function () {
  console.log(1);
  setTimeout(() => console.log(2), 1000);
  setTimeout(() => console.log(3), 0);
  Promise.resolve(true).then(() => console.log(4));
  console.log(5);
})();
```

<details><summary>Show Output</summary>


```
1
5
3
4
2
```


</details>

#### Explanation

1. `console.log(1)` runs immediately.
2. `setTimeout(() => console.log(3), 0)` runs next, as it is queued in the event loop with a delay of `0`.
3. `Promise.resolve(true).then(() => console.log(4))` is processed after the current stack, so `console.log(4)` runs.
4. `setTimeout(() => console.log(2), 1000)` is scheduled last and executes after 1 second.

---

### 7. Fetcher Function with Retries

**Using Recursion:**

```javascript
function fetchData(url, retries, delay = 1000) {
  return fetch(url)
    .then((response) => response.json())
    .catch((error) => {
      if (retries > 0) {
        return new Promise((resolve) =>
          setTimeout(() => resolve(fetchData(url, retries - 1, delay)), delay),
        );
      } else {
        throw error;
      }
    });
}
```

**Non-Recursion version using loops:**

```javascript
function fetchData(url, retries, delay = 1000) {
  let attempts = 0;
  function tryFetch() {
    attempts++;
    return fetch(url)
      .then((response) => response.json())
      .catch((error) => {
        if (attempts < retries) {
          return new Promise((resolve) =>
            setTimeout(() => resolve(tryFetch()), delay),
          );
        } else {
          throw error;
        }
      });
  }
  return tryFetch();
}
```

---

### 8. The following will not work because `throw` inside `setTimeout` is caught by the **setTimeout** itself and not by the surrounding `try/catch`

```javascript
try {
  setTimeout(function () {
    throw new Error();
  }, 1000);
} catch (e) {
  alert(e);
}
```

#### Fix

You need to handle the error inside the **callback** of `setTimeout`:

```javascript
setTimeout(function () {
  try {
    throw new Error();
  } catch (e) {
    alert(e);
  }
}, 1000);
```

---

### 9. `promisify` Function

```javascript
function promisify(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn(...args, (error, data) => {
        if (error) reject(error);
        else resolve(data);
      });
    });
  };
}
```

---

### 10. Serial List Processing

```javascript
function serialProcess(list, process, done) {
  let results = [];
  let index = 0;

  function next() {
    if (index < list.length) {
      process(list[index], index, list, function (result) {
        results.push(result);
        index++;
        next();
      });
    } else {
      done(results);
    }
  }

  next();
}
```

**Callback style:**

```javascript
serialProcess(
  [1, 2, 3, 4, 5],
  (el, index, list, done) => {
    console.log(`${el} start`);
    setTimeout(() => {
      console.log(`${el} end`);
      done(el * el);
    }, el * 100);
  },
  (list) => console.log(list),
); // [1, 4, 9, 16, 25]
```

*******************

# **JavaScript Flow Output — Event Loop, Timers, Recursion, Promises, and Callbacks**

This note contains 10 useful JavaScript interview questions covering execution flow, asynchronous programming, recursion, error handling, and callback patterns.

Most examples are useful for a senior JavaScript / React interview. However, some explanations need correction, especially questions **5, 6, and 7**.

Let's review each question with the correct output, explanation, and interview-level improvements.

## **1. setTimeout with different delays**

**Question: What is the output?**

```javascript
console.log(1);

setTimeout(function () {
  console.log(2);
}, 1000);

setTimeout(function () {
  console.log(3);
}, 0);

console.log(4);
```

Correct original answer

<details><summary>Show Output</summary>


```plaintext
1
4
3
2
```

**Explanation:**

1. `console.log(1)` executes synchronously.
2. First timer is registered with a 1000 ms delay.
3. Second timer is registered with a 0 ms delay.
4. `console.log(4)` executes synchronously.
5. After the current script completes, the eligible timer callback for `3` executes.
6. After approximately 1000 ms, the callback for `2` executes.

**Senior interview point:**

`setTimeout(callback, 0)` does not mean immediate execution. It means the callback becomes eligible after the minimum timer delay, subject to runtime scheduling and other work.


</details>

## **2. Function invocation inside setTimeout**

**Question: What is wrong with this code?**

```javascript
function say(a) {
  alert(a);
}

say(1);

setTimeout(say(2), 5000);

setTimeout(function () {
  say(3);
}, 1000);

setTimeout(say, 2000, 4);
```

**Actual behavior:**

- `say(1)` immediately displays `1`.
- `say(2)` immediately displays `2`.
- `setTimeout()` receives the return value of `say(2)`, which is `undefined`.
- After approximately 1 second, `3` is displayed.
- After approximately 2 seconds, `4` is displayed.

The problem is that `say(2)` is a function invocation, not a function reference.

Corrected code

```javascript
function say(a) {
  alert(a);
}

say(1);

setTimeout(() => say(2), 5000);

setTimeout(() => {
  say(3);
}, 1000);

setTimeout(say, 2000, 4);
```

**Alternative:**

```javascript
setTimeout(say.bind(null, 2), 5000);
```

**Interview point:**

Understand the difference:

| Expression          | Meaning                                           |
| ------------------- | ------------------------------------------------- |
| `say(2)`            | Executes the function immediately                 |
| `say`               | Passes a function reference                       |
| `() => say(2)`      | Passes a callback that invokes the function later |
| `say.bind(null, 2)` | Creates a new function with preset arguments      |

## **3. Blocking AJAX request using while loop**

**Question: What's wrong, and how would you fix it?**

```javascript
var done = false;

$.ajax(url, function () {
  done = true;
});

while (!done) {
  someWaitingStuff();
}
```

**Problem:**

This code creates a blocking loop while waiting for an asynchronous AJAX request.

The browser's main JavaScript thread cannot process the AJAX completion callback while the loop is running.

This creates a deadlock-like situation:

1. The AJAX operation starts.
2. The `while` loop starts executing.
3. The JavaScript thread remains busy.
4. The AJAX callback cannot execute on that thread.
5. `done` remains `false`.
6. The loop continues indefinitely.

Corrected callback approach

```javascript
$.ajax({
  url: url,
  method: "GET",
  success: function (response) {
    console.log("API completed");

    someWaitingStuff(response);
  },
  error: function (error) {
    console.error(error);
  },
});
```

**Promise approach:**

```javascript
$.ajax({
  url: url,
  method: "GET",
})
  .then((response) => {
    someWaitingStuff(response);
  })
  .catch((error) => {
    console.error(error);
  });
```

**Modern Fetch approach:**

```javascript
async function loadData() {
  try {
    const response = await fetch("/api/data");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    someWaitingStuff(data);
  } catch (error) {
    console.error(error);
  }
}

loadData();
```

**Senior interview point:** Never use a busy-wait loop to wait for asynchronous operations in browser JavaScript.

## **4. Modify functions to get the required output**

**Question: Modify the code to get this output:**

```plaintext
4
3
2
1
0
0
1
2
3
4
```

Original code:

```javascript
var a = function (i) {
  console.log(i);
};

var b = function (i) {
  console.log(i);
};

for (var i = 0; i < 5; i++) {
  a(i);
}

for (var i = 4; i >= 0; i--) {
  b(i);
}
```

Correct solution

```javascript
var a = function (i) {
  console.log(i);
};

var b = function (i) {
  console.log(i);
};

for (var i = 4; i >= 0; i--) {
  b(i);
}

for (var i = 0; i < 5; i++) {
  a(i);
}
```

<details><summary>Show Output</summary>


```plaintext
4
3
2
1
0
0
1
2
3
4
```

**Explanation:**

- First loop decrements from 4 to 0.
- Second loop increments from 0 to 4.
- Both loops execute synchronously.
- No asynchronous scheduling is involved.

**Interview point:** The function names do not control execution order. The order of function calls and loop execution determines the output.


</details>

## **5. Recursive stack overflow**

**Question: How can you avoid stack overflow when processing a huge list?**

Original code:

```javascript
var list = readHugeList();

var nextListItem = function () {
  var item = list.pop();

  if (item) {
    // process the list item...
    nextListItem();
  }
};
```

### **Problem**

Every recursive call creates another function invocation.

For a sufficiently large list, the Call Stack can exceed its available capacity, resulting in:

```plaintext
RangeError: Maximum call stack size exceeded
```

There is another issue in the original code:

```javascript
if (item)
```

This incorrectly stops processing if the item is `0`, `false`, `null`, or an empty string.

Use the list length instead.

### **Solution 1: Iterative approach**

```javascript
const list = readHugeList();

while (list.length > 0) {
  const item = list.pop();

  // Process the item
  console.log(item);
}
```

This avoids recursive stack growth.

**Limitation:** Processing a huge list synchronously can still block the browser UI.

### **Solution 2: setTimeout-based processing**

```javascript
const list = readHugeList();

function nextListItem() {
  if (list.length === 0) {
    console.log("Processing completed");
    return;
  }

  const item = list.pop();

  // Process the item
  console.log(item);

  setTimeout(nextListItem, 0);
}

nextListItem();
```

Each subsequent iteration is scheduled as a separate timer task. This avoids accumulating recursive calls on the Call Stack and gives the browser opportunities to process other work.

### **Solution 3: Process items in batches**

For production applications, batching is often more efficient than scheduling one timer per item.

```javascript
const list = readHugeList();

function processInChunks() {
  const batchSize = 100;

  for (
    let i = 0;
    i < batchSize && list.length > 0;
    i++
  ) {
    const item = list.pop();

    // Process the item
    console.log(item);
  }

  if (list.length > 0) {
    setTimeout(processInChunks, 0);
  } else {
    console.log("Processing completed");
  }
}

processInChunks();
```

**Important interview correction:** Tail recursion is not a reliable solution in JavaScript because proper tail-call optimization is not consistently available across JavaScript engines. An iterative approach or chunked processing is safer.

## **6. Promise and setTimeout execution order**

**Question: What is the output?**

```javascript
(function () {
  console.log(1);

  setTimeout(() => console.log(2), 1000);

  setTimeout(() => console.log(3), 0);

  Promise.resolve(true).then(() => console.log(4));

  console.log(5);
})();
```

Correction required in original answer

**Correct output:**

```plaintext
1
5
4
3
2
```

### **Explanation**

| Step | Operation                                   | Output |
| ---- | ------------------------------------------- | ------ |
| 1    | Synchronous `console.log(1)`                | 1      |
| 2    | Register 1000 ms timer                      | —      |
| 3    | Register 0 ms timer                         | —      |
| 4    | Register Promise callback                   | —      |
| 5    | Synchronous `console.log(5)`                | 5      |
| 6    | Microtask checkpoint                        | 4      |
| 7    | Eligible zero-delay timer                   | 3      |
| 8    | 1000 ms timer becomes eligible and executes | 2      |

**Why does **`4`** execute before **`3`**?**

Because the Promise `.then()` callback is a microtask, while the `setTimeout()` callback is a timer task.

After the current synchronous script finishes, the microtask checkpoint runs before the runtime selects another task.

The fact that the timer was registered before the Promise does not change this priority.

**Important:** This assumes the normal browser scheduling model and that the zero-delay timer is eligible when the runtime selects the next task. The 1000 ms timer executes later, subject to scheduling.

## **7. Fetcher function with retries**

**Question: How do you retry a failed API request?**

Your note provides two approaches: recursion and loops.

Both are valid patterns, but the implementations need some improvements.

### **Problem with the original implementation**

```javascript
function fetchData(url, retries, delay = 1000) {
  return fetch(url)
    .then((response) => response.json())
    .catch((error) => {
      if (retries > 0) {
        return new Promise((resolve) =>
          setTimeout(
            () => resolve(fetchData(url, retries - 1, delay)),
            delay
          )
        );
      } else {
        throw error;
      }
    });
}
```

Issues:

1. `fetch()` does not reject for HTTP 404 or 500 responses.
2. `response.ok` is not checked.
3. The code retries JSON parsing errors as well as network errors.
4. The meaning of `retries` should be clearly defined.

### **Solution 1: Recursive Promise approach**

```javascript
function fetchData(url, retries = 3, delay = 1000) {
  return fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      return response.json();
    })
    .catch((error) => {
      if (retries <= 0) {
        throw error;
      }

      console.log(`Retrying... Attempts remaining: ${retries}`);

      return new Promise((resolve) => {
        setTimeout(resolve, delay);
      }).then(() => {
        return fetchData(url, retries - 1, delay);
      });
    });
}
```

Usage:

```javascript
fetchData("/api/users", 3, 1000)
  .then((data) => console.log(data))
  .catch((error) => console.error(error));
```

Here, `retries = 3` means:

- One initial request.
- Up to three additional attempts.
- Four total attempts at most.

### **Solution 2: Async/await with a loop**

This is generally easier to maintain.

```javascript
async function fetchData(url, retries = 3, delay = 1000) {
  let lastError;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      lastError = error;

      if (attempt === retries) {
        break;
      }

      console.log(`Retrying attempt ${attempt + 1}`);

      await new Promise((resolve) => {
        setTimeout(resolve, delay);
      });
    }
  }

  throw lastError;
}
```

### **Solution 3: Retry with exponential backoff**

In real-world enterprise applications, retry delays often increase after each failure.

```javascript
async function fetchWithRetry(url, retries = 3) {
  let lastError;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      lastError = error;

      if (attempt === retries) {
        break;
      }

      const delay = 1000 * 2 ** attempt;

      await new Promise((resolve) => {
        setTimeout(resolve, delay);
      });
    }
  }

  throw lastError;
}
```

Delay sequence:

ILLUSTRATIVE RETRY SCHEDULE

**Attempt 1**

# **1 sec**

**Attempt 2**

# **2 sec**

**Attempt 3**

# **4 sec**

**Senior interview considerations:**

- Retry only errors that are appropriate to retry.
- Avoid retrying non-idempotent operations blindly, especially POST requests.
- Consider retrying network failures, HTTP 429, and selected 5xx responses.
- Respect `Retry-After` when appropriate.
- Use an `AbortSignal` to support cancellation.
- Add jitter to exponential backoff to avoid synchronized retry spikes.

One nuance: the examples above retry every thrown error, including JSON parsing errors. A production implementation should distinguish network errors, HTTP errors, and response parsing errors rather than retrying all of them indiscriminately.

## **8. Why does try/catch not catch setTimeout errors?**

**Question: What happens here?**

```javascript
try {
  setTimeout(function () {
    throw new Error("Something went wrong");
  }, 1000);
} catch (e) {
  alert(e);
}
```

**Answer:** The outer `catch` does not catch this error.

### **Explanation**

1. The `try` block registers a timer callback.
2. The `try` block finishes successfully.
3. After approximately one second, the timer callback executes.
4. The callback throws an error.
5. The error occurs in a separate asynchronous execution context, outside the original `try/catch`.

The error is reported as an uncaught exception unless handled inside the callback or by an appropriate global error handler.

### **Correct solution**

```javascript
setTimeout(function () {
  try {
    throw new Error("Something went wrong");
  } catch (error) {
    console.error("Caught error:", error.message);
  }
}, 1000);
```

### **What about Promises?**

Promise errors can be handled with `.catch()`:

```javascript
Promise.resolve()
  .then(() => {
    throw new Error("Promise failed");
  })
  .catch((error) => {
    console.error(error.message);
  });
```

Or with `async/await`:

```javascript
async function loadData() {
  try {
    await Promise.reject(new Error("API failed"));
  } catch (error) {
    console.error(error.message);
  }
}

loadData();
```

**Interview takeaway:** A synchronous `try/catch` catches errors thrown during its execution. It does not automatically catch errors thrown later by timers or unrelated asynchronous callbacks. Promise rejections must be handled through Promise chains or `await` inside `try/catch`.

## **9. Promisify function**

**Question: How do you convert a callback-based function into a Promise-based function?**

Original code:

```javascript
function promisify(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn(...args, (error, data) => {
        if (error) {
          reject(error);
        } else {
          resolve(data);
        }
      });
    });
  };
}
```

This is a basic implementation of `promisify`.

It converts a Node.js-style callback function into a function that returns a Promise.

### **Understanding callback-based functions**

Example:

```javascript
function getUser(callback) {
  setTimeout(() => {
    const user = {
      id: 1,
      name: "John",
    };

    callback(null, user);
  }, 1000);
}

getUser((error, data) => {
  if (error) {
    console.error(error);
  } else {
    console.log(data);
  }
});
```

The callback follows the Node.js error-first convention:

```javascript
callback(error, result);
```

### **Convert callback into Promise**

```javascript
function promisify(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn(...args, (error, data) => {
        if (error) {
          reject(error);
        } else {
          resolve(data);
        }
      });
    });
  };
}
```

Usage:

```javascript
const getUserPromise = promisify(getUser);

getUserPromise()
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.error(error);
  });
```

### **Modern async/await usage**

```javascript
async function displayUser() {
  try {
    const user = await getUserPromise();

    console.log(user);
  } catch (error) {
    console.error(error);
  }
}

displayUser();
```

### **Improved implementation preserving **`this`

If the original function uses its own `this` context, preserve it:

```javascript
function promisify(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn.call(this, ...args, (error, data) => {
        if (error) {
          reject(error);
        } else {
          resolve(data);
        }
      });
    });
  };
}
```

**Senior interview point:**

JavaScript also provides `util.promisify()` in Node.js:

```javascript
const { promisify } = require("node:util");
```

It is important to understand that a simple custom `promisify` implementation assumes a single-result, error-first callback. More complex callback APIs may need special handling.

## **10. Serial list processing**

**Question: How do you process an array sequentially using callbacks?**

Original code:

```javascript
function serialProcess(list, process, done) {
  let results = [];
  let index = 0;

  function next() {
    if (index < list.length) {
      process(list[index], index, list, function (result) {
        results.push(result);
        index++;
        next();
      });
    } else {
      done(results);
    }
  }

  next();
}
```

### **Explanation**

This function processes one array element at a time.

It does not start processing the next element until the previous element's callback is executed.

Example:

```javascript
serialProcess(
  [1, 2, 3, 4, 5],

  (el, index, list, done) => {
    console.log(`${el} start`);

    setTimeout(() => {
      console.log(`${el} end`);

      done(el * el);
    }, el * 100);
  },

  (results) => {
    console.log("Final results:", results);
  }
);
```

<details><summary>Show Output</summary>


```plaintext
1 start
1 end
2 start
2 end
3 start
3 end
4 start
4 end
5 start
5 end
Final results: [1, 4, 9, 16, 25]
```


</details>

### **How does serial processing work?**

| Step | Operation                       |
| ---- | ------------------------------- |
| 1    | Process item 1                  |
| 2    | Wait for item 1 callback        |
| 3    | Process item 2                  |
| 4    | Wait for item 2 callback        |
| 5    | Continue until all items finish |
| 6    | Call `done(results)`            |

### **Alternative: Promise-based serial processing**

A modern implementation can use `async/await`.

```javascript
async function serialProcess(list, process) {
  const results = [];

  for (let index = 0; index < list.length; index++) {
    const result = await process(list[index], index, list);

    results.push(result);
  }

  return results;
}
```

Usage:

```javascript
async function processItem(item) {
  console.log(`${item} start`);

  await new Promise((resolve) => {
    setTimeout(resolve, item * 100);
  });

  console.log(`${item} end`);

  return item * item;
}

serialProcess([1, 2, 3, 4, 5], processItem)
  .then((results) => {
    console.log("Final results:", results);
  });
```

### **Serial vs parallel processing**

This is an important interview distinction.

**Serial processing:**

```javascript
for (const item of items) {
  await processItem(item);
}
```

Each item waits for the previous item.

**Parallel processing:**

```javascript
const results = await Promise.all(
  items.map((item) => processItem(item))
);
```

All operations are started without waiting for previous ones to complete.

| Feature             | Serial               | Parallel                         |
| ------------------- | -------------------- | -------------------------------- |
| Execution           | One after another    | Concurrently initiated           |
| Waiting             | Waits for each item  | Waits for all at the end         |
| Performance         | May take longer      | Often faster for independent I/O |
| Order of completion | Sequential           | Not guaranteed                   |
| Use case            | Dependent operations | Independent API calls            |

**Senior interview point:** Use serial processing when operations depend on previous results, when order matters, or when you need to limit resource usage. Use parallel processing when operations are independent and concurrency is appropriate.

## **11. Additional output-based interview practice**

Try predicting the outputs before expanding the answers.

**Test your understanding**

3/3 revealed

**Question 1. What is the output?**

console.log("A");\
setTimeout(() => console.log("B"), 0);\
Promise.resolve().then(() => console.log("C"));\
console.log("D");

**Answer: A → D → C → B**

Synchronous logs execute first, followed by the Promise microtask, then the timer task.

**Question 2. What is the output?**

console.log(1);\
Promise.resolve().then(() => {\
  console.log(2);\
  Promise.resolve().then(() => console.log(3));\
});\
console.log(4);

**Answer: 1 → 4 → 2 → 3**

The nested Promise reaction is added to the same microtask checkpoint.

**Question 3. What is the output?**

setTimeout(() => console.log("Timer"), 0);\
queueMicrotask(() => console.log("Microtask"));\
queueMicrotask(() => console.log("Another microtask"));

**Answer: Microtask → Another microtask → Timer**

Both queued microtasks execute before the next eligible timer task.

Reset answers

## **12. Final revision summary**

| No. | Topic                | Important concept                                  |
| --- | -------------------- | -------------------------------------------------- |
| 1   | setTimeout           | Timer delay and execution order                    |
| 2   | Function invocation  | Function reference vs function call                |
| 3   | AJAX                 | Avoid blocking loops                               |
| 4   | Loops                | Synchronous execution order                        |
| 5   | Recursion            | Stack overflow and chunked processing              |
| 6   | Promise + setTimeout | Microtasks execute before eligible timer tasks     |
| 7   | Fetch retries        | Retry logic, Promise chaining, exponential backoff |
| 8   | try/catch            | Asynchronous errors need their own handling        |
| 9   | Promisify            | Convert callbacks into Promises                    |
| 10  | Serial processing    | Sequential vs parallel execution                   |

**My recommendation for senior React interviews:** Pay particular attention to questions 3, 5, 6, 7, and 10. They test more than syntax: they assess your understanding of the Event Loop, performance, asynchronous error handling, API reliability, and concurrency.
