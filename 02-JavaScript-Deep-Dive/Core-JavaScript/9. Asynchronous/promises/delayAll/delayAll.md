***delayAll.md***

```js
function delayAll(functions: Function[], ms: number): Function[] {
    return functions.map(fn => {
        return async function () {
            await new Promise(resolve => setTimeout(resolve, ms));
            return fn();
        };
    });
}


// Given an array functions and a number ms, return a new array of functions.

// functions is an array of functions that return promises.
// ms represents the delay duration in milliseconds. It determines the amount of time to wait before resolving each promise in the new array.
// Each function in the new array should return a promise that resolves after a delay of ms milliseconds, preserving the order of the original functions array. The delayAll function should ensure that each promise from functions is executed with a delay, forming the new array of functions returning delayed promises.

 

// Example 1:

// Input: 
// functions = [
//    () => new Promise((resolve) => setTimeout(resolve, 30))
// ], 
// ms = 50
// Output: [80]
// Explanation: The promise from the array would have resolved after 30 ms, but it was delayed by 50 ms, thus 30 ms + 50 ms = 80 ms.
// Example 2:

// Input: 
// functions = [
//     () => new Promise((resolve) => setTimeout(resolve, 50)),
//     () => new Promise((resolve) => setTimeout(resolve, 80))
// ], 
// ms = 70
// Output: [120,150]
// Explanation: The promises from the array would have resolved after 50 ms and 80 ms, but they were delayed by 7





# `delayAll.md`**&#x20;– JavaScript Promise Interview Problem**

Your implementation is **almost correct**, but there is an important distinction: the delay should happen before executing the original function, not after its promise has already started.

Let's understand the requirement.

## **1. Correct implementation**

```typescript
function delayAll(
  functions: (() => Promise<any>)[],
  ms: number
): (() => Promise<any>)[] {
  return functions.map((fn) => {
    return async function () {
      await new Promise<void>((resolve) => {
        setTimeout(resolve, ms);
      });

      return fn();
    };
  });
}
```

Your original implementation already follows this approach.

**Important:** Calling `delayAll()` creates new functions. It does not execute the original functions immediately. Each returned function waits for `ms` milliseconds before invoking its original function.

## **2. Example execution**

```typescript
const functions = [
  () => new Promise((resolve) => setTimeout(resolve, 30)),
  () => new Promise((resolve) => setTimeout(resolve, 50)),
  () => new Promise((resolve) => setTimeout(resolve, 80)),
];

const delayedFunctions = delayAll(functions, 70);

const start = Date.now();

Promise.all(
  delayedFunctions.map((fn) => fn())
).then(() => {
  console.log(Date.now() - start);
});
```

Expected approximate resolution times

| Function | Original duration | Added delay | Total  |
| -------- | ----------------- | ----------- | ------ |
| 1        | 30 ms             | 70 ms       | 100 ms |
| 2        | 50 ms             | 70 ms       | 120 ms |
| 3        | 80 ms             | 70 ms       | 150 ms |

The functions execute concurrently when called through `Promise.all()`. Therefore, their completion order is determined by their individual durations.

## **3. Important distinction: Before vs. after execution**

**Your implementation: delay before execution**

```javascript
async function delayedFunction() {
  await new Promise((resolve) => setTimeout(resolve, ms));

  return fn();
}
```

Timeline:

```plaintext
Wait 70ms → Execute original function → Resolve
```

**Alternative: delay after execution**

```javascript
async function delayedFunction() {
  const result = await fn();

  await new Promise((resolve) => setTimeout(resolve, ms));

  return result;
}
```

Timeline:

```plaintext
Execute original function → Wait 70ms → Resolve
```

Both add a delay, but they have different behavior.

## **4. Important interview questions**

**Q1. Does&#x20;**`delayAll()`**&#x20;execute the original functions immediately?**

No. It only creates wrapper functions. Original functions execute when the returned wrappers are invoked.

**Q2. Does&#x20;**`Promise.all()`**&#x20;execute functions?**

No. `Promise.all()` accepts promises, not functions. The `.map(fn => fn())` invokes the functions and produces promises.

**Q3. What happens if one original function rejects?**

The corresponding wrapper promise rejects, and `Promise.all()` rejects when it observes that rejection.

**Q4. Does this implementation execute functions sequentially?**

No. If you invoke all returned functions together using `Promise.all()`, they wait concurrently.

**Q5. What happens if&#x20;**`ms`**&#x20;is zero?**

The `setTimeout` callback runs asynchronously on a later event-loop iteration.

**Q6. How can you preserve the original function arguments and&#x20;**`this`**&#x20;context?**

Use a regular function and `apply`:

```typescript
function delayAll(
  functions: Function[],
  ms: number
): Function[] {
  return functions.map((fn) => {
    return async function (this: any, ...args: any[]) {
      await new Promise((resolve) => setTimeout(resolve, ms));

      return fn.apply(this, args);
    };
  });
}
```

## **5. Complexity analysis**

Let `n` be the number of functions.

| Complexity | Value | Reason                                |
| ---------- | ----- | ------------------------------------- |
| Time       | O(n)  | Creates one wrapper per function      |
| Space      | O(n)  | Stores the returned wrapper functions |

The actual execution time also includes the specified delay and each original function's execution time.

**Senior interview takeaway:** Understand the difference between delaying function invocation and delaying promise resolution. Also remember that `Promise.all()` provides concurrent execution, whereas sequential execution requires `await` inside a loop.
