# The Synchronous Promise Executor

Here is a deep-dive batch focused specifically on the **Asynchronous JavaScript, Promises, `async/await`, and the Event Loop**. These are among the most frequently asked, yet most misunderstood, topics in modern JavaScript interviews.

---

## 1. The Synchronous Promise Executor

**Question:**

```javascript
console.log('A');

const promise = new Promise((resolve, reject) => {
  console.log('B');
  resolve();
  console.log('C');
});

promise.then(() => {
  console.log('D');
});

console.log('E');

```

<details><summary>Show Output</summary>


```text
A
B
C
E
D

```

**Explanation:**

1. `A` is logged synchronously.
2. The function passed into the `new Promise` constructor (the executor) runs **synchronously**. So `B` and `C` are logged immediately. Calling `resolve()` merely queues the `.then` callback in the Microtask Queue.
3. `E` is logged synchronously.
4. The synchronous execution finishes, so the Event Loop checks the Microtask Queue and executes the `.then` callback, logging `D`.


</details>

---

## 2. Combining `async/await` with `setTimeout`

**Question:**

```javascript
console.log('1');

async function processData() {
  console.log('2');
  await Promise.resolve();
  console.log('3');
}

processData();

setTimeout(() => console.log('4'), 0);

Promise.resolve().then(() => console.log('5'));

console.log('6');

```

<details><summary>Show Output</summary>


```text
1
2
6
3
5
4

```

**Explanation:**
This is the ultimate Event Loop test.

1. `1` logs synchronously.
2. `processData()` is called. `2` logs synchronously. The `await` keyword pauses the rest of the function, pushing `console.log('3')` into the **Microtask Queue**.
3. `setTimeout` goes to the **Macrotask Queue**.
4. The standalone `Promise.resolve().then` pushes `console.log('5')` into the **Microtask Queue**.
5. `6` logs synchronously.
6. The Call Stack is empty. The Event Loop processes the **Microtask Queue** (FIFO: First In, First Out). It logs `3` (from `processData`), then logs `5`.
7. Finally, it processes the **Macrotask Queue**, logging `4`.


</details>

---

## 3. The Rebounding Promise (`catch` returning a value)

**Question:**

```javascript
Promise.reject('Error 1')
  .catch(err => {
    console.log(err);
    return 'Success 2';
  })
  .then(res => {
    console.log(res);
    throw new Error('Error 3');
  })
  .catch(err => {
    console.log(err.message);
  });

```

<details><summary>Show Output</summary>


```text
Error 1
Success 2
Error 3

```

**Explanation:**

1. The promise is rejected with `'Error 1'`. It skips any `.then` and goes straight to the first `.catch`.
2. The first `.catch` logs `Error 1`. It then returns `'Success 2'`.
3. **Key insight:** Returning a normal value from a `.catch` block implicitly wraps it in a **resolved** Promise. It does *not* stay rejected.
4. The next `.then` receives `'Success 2'` and logs it. It then throws an error.
5. The thrown error triggers the final `.catch`, which logs `Error 3`.


</details>

---

## 4. `Promise.all` Fail-Fast Behavior

**Question:**

```javascript
const p1 = new Promise((resolve) => setTimeout(() => resolve('A'), 1000));
const p2 = Promise.reject('B');
const p3 = Promise.resolve('C');

Promise.all([p1, p2, p3])
  .then(results => console.log('Resolved:', results))
  .catch(error => console.log('Rejected:', error));

```

<details><summary>Show Output</summary>


```text
Rejected: B

```

**Explanation:**
`Promise.all` waits for all promises to resolve, **but** it fails fast. If even *one* promise rejects, the entire `Promise.all` immediately rejects with that error reason, regardless of the state of the other promises. Since `p2` rejects immediately, the `.catch` block executes right away.


</details>

---

## 5. Async Functions Always Return Promises

**Question:**

```javascript
async function greet() {
  return "Hello World";
}

const result = greet();
console.log(result);

```

<details><summary>Show Output</summary>


```text
Promise { 'Hello World' } 
// (or [object Promise] depending on the specific console environment)

```

**Explanation:**
Even though we are just returning a string, the `async` keyword forces the function to automatically wrap the return value in a resolved Promise. To get the actual string value, you must use `.then(res => console.log(res))` or `await greet()`.


</details>

---

## 6. Consecutive `await` vs `Promise.all`

**Question:**

```javascript
const delay = (ms) => new Promise(res => setTimeout(res, ms));

async function run() {
  console.time('timer');
  
  await delay(1000);
  await delay(1000);
  
  console.timeEnd('timer');
}

run();

```

<details><summary>Show Output</summary>


```text
timer: 2000ms (approximate)

```

**Explanation:**
When you use `await` sequentially, the second operation cannot start until the first one finishes. The first `delay` takes 1 second, and *then* the second `delay` takes 1 second, totaling ~2 seconds.
*(Bonus interview point: If the operations are independent, `await Promise.all([delay(1000), delay(1000)])` should be used instead, which would take only 1 second total).*

</details>

