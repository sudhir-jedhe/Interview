***promise.order.md***

// This is a JavaScript Quiz from BFE.dev

```js
console.log(1);
const promise = new Promise((resolve) => {
  console.log(2);
  resolve();
  console.log(3);
});

console.log(4);

promise
  .then(() => {
    console.log(5);
  })
  .then(() => {
    console.log(6);
  });

console.log(7);

setTimeout(() => {
  console.log(8);
}, 10);

setTimeout(() => {
  console.log(9);
}, 0);

// 1 2 3 4 7 5 6 9 8
// 1
// 2 promise declare then its sysnchronous , but when call with then start execute start async and
// 3 resolve() doesnt make synchronous only change state to full fill. net lime console synchronous
// 4
// 7 fetch and Promise.then Aysnchrous and move entire part in Micro task que
// 5 both setTimeout part of callback queue macro queue. event loop  monitor microtasj and call back queue
// if event loop move call back queue to global execution context stack if it empty
// microtask gets higher priority over call back queue
// microtask queue push first in global context stack execute
// 6
// 9 // lower timeour delay
// 8

/****************************************************************************** */
const createPromise = () => Promise.resolve(1);

function func1() {
  createPromise().then(console.log);
  console.log(2);
}

async function func2() {
  await createPromise();
  console.log(3);
}

console.log(4);
func1();
func2();

/******************************************************* */
// This is a JavaScript Quiz from BFE.dev

console.log(1);

setTimeout(() => {
  console.log(2);
}, 10);

setTimeout(() => {
  console.log(3);
}, 0);

new Promise((_, reject) => {
  console.log(4);
  reject(5);
  console.log(6);
})
  .then(() => console.log(7))
  .catch(() => console.log(8))
  .then(() => console.log(9))
  .catch(() => console.log(10))
  .then(() => console.log(11))
  .then(console.log)
  .finally(() => console.log(12));

console.log(13);




# `promise.order.md`**&#x20;– JavaScript Promise Execution Order**

This is a very important senior JavaScript interview topic. It tests your understanding of:

1. Synchronous execution.
2. Promise executor functions.
3. Promise resolution and rejection.
4. Microtask queue.
5. Macrotask (task) queue.
6. `async` / `await`.
7. Promise chaining with `then`, `catch`, and `finally`.

Let's solve all three examples step by step.

## **1. Promise, then, and setTimeout execution order**

### **Code**

```javascript
console.log(1);

const promise = new Promise((resolve) => {
  console.log(2);
  resolve();
  console.log(3);
});

console.log(4);

promise
  .then(() => {
    console.log(5);
  })
  .then(() => {
    console.log(6);
  });

console.log(7);

setTimeout(() => {
  console.log(8);
}, 10);

setTimeout(() => {
  console.log(9);
}, 0);
```

Correct output

```plaintext
1
2
3
4
7
5
6
9
8
```

### **Step-by-step explanation**

| Statement        | Execution type | Explanation                                        |
| ---------------- | -------------- | -------------------------------------------------- |
| `console.log(1)` | Synchronous    | Prints 1                                           |
| `new Promise()`  | Synchronous    | Promise executor runs immediately                  |
| `console.log(2)` | Synchronous    | Prints 2                                           |
| `resolve()`      | Promise state  | Fulfills the promise; does not interrupt executor  |
| `console.log(3)` | Synchronous    | Prints 3                                           |
| `console.log(4)` | Synchronous    | Prints 4                                           |
| `.then()`        | Microtask      | Callback is scheduled because promise is fulfilled |
| `console.log(7)` | Synchronous    | Prints 7                                           |
| `setTimeout(10)` | Task           | Schedules timer callback                           |
| `setTimeout(0)`  | Task           | Schedules timer callback                           |

After synchronous execution finishes:

1. Microtask for `console.log(5)` runs.
2. Its returned promise fulfills, scheduling the next `.then()` callback.
3. Microtask for `console.log(6)` runs.
4. Timer callbacks run, with the zero-delay timer normally becoming eligible first.

**Important correction to your notes:** `.then()` does not move the entire promise chain into the microtask queue at once. Each `.then()` callback is scheduled when its preceding promise fulfills.

Also, `resolve()` changes the promise's state; it doesn't stop the remaining synchronous statements inside the executor.

## **2. Promise.resolve() with async/await**

### **Code**

```javascript
const createPromise = () => Promise.resolve(1);

function func1() {
  createPromise().then(console.log);
  console.log(2);
}

async function func2() {
  await createPromise();
  console.log(3);
}

console.log(4);
func1();
func2();
```

Correct output

```plaintext
4
2
1
3
```

### **Step-by-step execution**

**Step 1:**

```javascript
console.log(4);
```

Prints `4` synchronously.

**Step 2:**

```javascript
func1();
```

Inside `func1`:

```javascript
createPromise().then(console.log);
console.log(2);
```

- `Promise.resolve(1)` creates an already-fulfilled promise.
- `.then(console.log)` schedules a microtask.
- `console.log(2)` executes immediately.

Output so far:

```plaintext
4
2
```

**Step 3:**

```javascript
func2();
```

Inside `func2`:

```javascript
await createPromise();
console.log(3);
```

- `await` pauses the async function.
- The remaining code is scheduled to resume asynchronously.
- The main thread continues.

**Step 4: Microtask execution**

The microtasks execute in scheduling order:

- `console.log(1)` from `func1`.
- Resume `func2` and execute `console.log(3)`.

Final output:

```plaintext
4
2
1
3
```

**Interview concept:** An `async` function always returns a promise. Even when the awaited promise is already fulfilled, execution after `await` resumes asynchronously.

## **3. Promise rejection with then, catch, and finally**

### **Code**

```javascript
console.log(1);

setTimeout(() => {
  console.log(2);
}, 10);

setTimeout(() => {
  console.log(3);
}, 0);

new Promise((_, reject) => {
  console.log(4);
  reject(5);
  console.log(6);
})
  .then(() => console.log(7))
  .catch(() => console.log(8))
  .then(() => console.log(9))
  .catch(() => console.log(10))
  .then(() => console.log(11))
  .then(console.log)
  .finally(() => console.log(12));

console.log(13);
```

Expected output

```plaintext
1
4
6
13
8
9
11
undefined
12
3
2
```

### **Step-by-step explanation**

**Step 1: Synchronous execution**

```javascript
console.log(1);
```

Prints `1`.

**Step 2: setTimeout callbacks**

```javascript
setTimeout(() => console.log(2), 10);
setTimeout(() => console.log(3), 0);
```

Both callbacks are scheduled as timer tasks. They don't execute immediately.

**Step 3: Promise executor**

```javascript
new Promise((_, reject) => {
  console.log(4);
  reject(5);
  console.log(6);
});
```

- Prints `4`.
- `reject(5)` changes the promise state to rejected.
- Execution continues.
- Prints `6`.

Remember: `reject()` does not stop synchronous execution.

**Step 4: Promise chain**

The promise is already rejected when the handlers are attached.

```javascript
.then(() => console.log(7))
.catch(() => console.log(8))
```

- First `then()` skips its fulfillment callback.
- `catch()` handles the rejection and prints `8`.
- The promise returned by `catch()` fulfills because the handler doesn't throw or return a rejected promise.

Next:

```javascript
.then(() => console.log(9))
```

Prints `9`.

Next:

```javascript
.catch(() => console.log(10))
```

Skipped because the previous promise fulfilled.

Next:

```javascript
.then(() => console.log(11))
```

Prints `11`.

Next:

```javascript
.then(console.log)
```

The previous callback returns `undefined`, so this is equivalent to:

```javascript
.then(() => console.log(undefined))
```

Prints:

```plaintext
undefined
```

Finally:

```javascript
.finally(() => console.log(12))
```

Prints `12`.

`finally()` executes regardless of whether the promise fulfilled or rejected. It normally preserves the previous promise's outcome unless its callback throws or returns a rejected promise.

**Step 5: Remaining synchronous execution**

```javascript
console.log(13);
```

Prints `13` before any promise microtasks execute.

### **Execution order table**

| Output    | Reason                                  |
| --------- | --------------------------------------- |
| 1         | Synchronous                             |
| 4         | Promise executor                        |
| 6         | Promise executor continues after reject |
| 13        | Synchronous                             |
| 8         | Catch handles rejection                 |
| 9         | Next then                               |
| 11        | Next then                               |
| undefined | `then(console.log)` receives undefined  |
| 12        | Finally callback                        |
| 3         | Zero-delay timer                        |
| 2         | 10ms timer                              |

The timer ordering shown is the expected result in normal browser and Node.js quiz execution. Timer delays are minimum scheduling thresholds, not exact execution guarantees.

## **4. Important concepts to remember**

### **Promise execution priority**

## **JavaScript event loop**

**1. Call Stack**

Synchronous JavaScript execution

**2. Microtask Queue**

Promise callbacks, await continuations, queueMicrotask

**3. Task Queue**

setTimeout, setInterval and other task sources

After the current synchronous task finishes, the event loop drains microtasks before moving to another task. Newly scheduled microtasks are also processed during that drain.

### **Common interview traps**

| Question                                                | Answer                                     |
| ------------------------------------------------------- | ------------------------------------------ |
| Does Promise executor execute synchronously?            | Yes                                        |
| Does `.then()` execute synchronously?                   | No                                         |
| Does `resolve()` stop execution?                        | No                                         |
| Does `reject()` stop execution?                         | No                                         |
| Is `await` synchronous for fulfilled promises?          | No, continuation is asynchronous           |
| Does `catch()` return a fulfilled promise?              | Usually, if its handler completes normally |
| Does `finally()` receive the resolved value?            | No                                         |
| Does `finally()` change the promise result?             | Normally no, unless it throws or rejects   |
| Does `Promise.resolve()` execute `.then()` immediately? | No                                         |

## **5. Test your understanding**

Try predicting the output before expanding each answer.

**Question 1**

Predict the output:

console.log(1);\
Promise.resolve().then(() => console.log(2));\
console.log(3);

Hide answer

1 → 3 → 2

Synchronous statements execute before promise microtasks.

**Question 2**

Predict the output:

Promise.resolve().then(() => {\
&#x20; console.log(1);\
&#x20; return Promise.resolve();\
}).then(() => console.log(2));\
console.log(3);

Hide answer

3 → 1 → 2

Both then callbacks execute as microtasks, with the second waiting for the first promise chain to fulfill.

**Question 3**

Predict the output:

setTimeout(() => console.log(1), 0);\
Promise.resolve().then(() => console.log(2));\
console.log(3);

Hide answer

3 → 2 → 1

Synchronous code runs first, then microtasks, then the timer task.

**Senior interview tip:** Don't memorize output sequences. Trace the call stack first, then identify when each promise settles, then follow microtask scheduling, and finally consider timer tasks. This method works for much more complicated promise-chain questions.
