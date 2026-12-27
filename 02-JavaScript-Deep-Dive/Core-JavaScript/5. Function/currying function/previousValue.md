***previousValue.md***

In this example, we are using a closure to create a function that "remembers" its previously passed values. The `sum` variable stores the accumulated sum of all values passed to the inner function, and each time we call the function, it adds the current number to that stored sum.

### How It Works

1. **Outer Function (`curry`)**: It initializes the `sum` variable to 0 and returns an inner function.
2. **Inner Function**: This function accepts a number (`num`), adds it to the `sum` stored in the outer function, and then returns the updated sum. If no argument is passed, the function assumes `num = 0` (default value).

### Example Breakdown

- The first call to `sum(5)` adds 5 to the initial `sum` of 0 and returns 5.
- The second call to `sum(3)` adds 3 to the previous result (5) and returns 8.
- The third call to `sum(4)` adds 4 to the result (8) and returns 12.
- The fourth call to `sum(0)` adds 0, so the result remains 12.
- The last call to `sum()` with no argument returns the current stored sum, which is 12.

### Code

```javascript
const curry = () => {
  // To store the previous values
  let sum = 0;

  // Return an inner function
  // Which will have access to its parent function's store
  return function (num = 0) {
    sum += num;
    return sum;
  };
};

// Returns and stores the inner function.
let sum = curry();

console.log(sum(5)); // 5
console.log(sum(3)); // 8
console.log(sum(4)); // 12
console.log(sum(0)); // 12
console.log(sum());  // 12
```

### **Output:**

```
5
8
12
12
12
```

This solution effectively demonstrates how a JavaScript function can "remember" its previous state using closures and maintain a running total. Each call to the `sum` function updates and returns the current total, maintaining an internal state across function calls.

***********

# **Previous Value Using Closures in JavaScript**

This example demonstrates how **closures maintain state between function calls**.

Unlike infinite currying, where we chain function calls like `sum(1)(2)(3)`, this approach uses the same returned function repeatedly:

```javascript
sum(5);
sum(3);
sum(4);
```

Each invocation remembers the previously accumulated value.

## **1. Understand the implementation**

```javascript
const curry = () => {
  // Store the previous values
  let sum = 0;

  // Return an inner function
  return function (num = 0) {
    sum += num;
    return sum;
  };
};

// Create and store the returned function
let sum = curry();

console.log(sum(5)); // 5
console.log(sum(3)); // 8
console.log(sum(4)); // 12
console.log(sum(0)); // 12
console.log(sum());  // 12
```

**Important terminology correction:** This is not technically currying. It is a closure-based stateful function that maintains a running total.

## **2. How does it work?**

There are two functions:

1. **Outer function (**`curry`**)** initializes the `sum` variable and returns an inner function.
2. **Inner function** accesses and updates the outer function's `sum` variable.

The inner function retains access to `sum` even after the outer function has finished executing.

This behavior is called a **closure**.

## **3. Step-by-step execution**

## **Running total execution**

Each invocation updates the same closure variable.

| **Call** | **Calculation** | **Result** |
| -------- | --------------- | ---------- |
| sum(5)   | 0 + 5           | 5          |
| sum(3)   | 5 + 3           | 8          |
| sum(4)   | 8 + 4           | 12         |
| sum(0)   | 12 + 0          | 12         |
| sum()    | 12 + 0          | 12         |

Notice this line:

```javascript
return function (num = 0) {
  sum += num;
  return sum;
};
```

The default parameter `num = 0` ensures that calling `sum()` adds zero to the existing total.

## **4. How does the closure remember the previous value?**

Conceptually, the execution looks like this:

```plaintext

curry()
  |
  |-- sum = 0
  |
  |-- returns inner function
          |
          |-- sum(5)  => sum = 5
          |
          |-- sum(3)  => sum = 8
          |
          |-- sum(4)  => sum = 12
          |
          |-- sum()   => sum = 12

```

The important point is that every call updates the same `sum` variable.

It does not recreate `sum` on every invocation.

## **5. Important difference:&#x20;**`sum()`**&#x20;vs&#x20;**`sum(undefined)`

Because you used a default parameter:

```javascript
function (num = 0)
```

Both calls behave identically:

```javascript
sum();          // Adds 0
sum(undefined); // Adds 0
```

However:

```javascript
sum(null);
```

Adds `null`, which JavaScript converts to zero during numeric addition.

For a numeric-only implementation, you may want explicit validation.

## **6. Multiple independent closures**

This is an important interview concept.

Every invocation of the outer function creates a separate closure with its own `sum` variable.

```javascript
const curry = () => {
  let sum = 0;

  return function (num = 0) {
    sum += num;
    return sum;
  };
};

const sum1 = curry();
const sum2 = curry();

console.log(sum1(5)); // 5
console.log(sum1(3)); // 8

console.log(sum2(10)); // 10
console.log(sum2(5));  // 15

console.log(sum1(2)); // 10
```

**Closure 1:&#x20;**`sum1`

# **10**

Independent accumulated total

**Closure 2:&#x20;**`sum2`

# **15**

Independent accumulated total

Even though both functions were created from the same outer function, their state is independent.

## **7. Real-world React use case**

Closures are useful when creating reusable functions that preserve private state.

For example, a counter factory:

```javascript
function createCounter(initialValue = 0) {
  let count = initialValue;

  return function increment() {
    count += 1;
    return count;
  };
}

const counter = createCounter(10);

console.log(counter()); // 11
console.log(counter()); // 12
console.log(counter()); // 13
```

In React, however, if the accumulated value must appear in the UI, use `useState` rather than a closure variable:

```javascript
import { useState } from "react";

function RunningTotal() {
  const [total, setTotal] = useState(0);

  const add = (num = 0) => {
    setTotal(previousTotal => previousTotal + num);
  };

  return (
    <div>
      <h2>Total: {total}</h2>

      <button onClick={() => add(5)}>Add 5</button>
      <button onClick={() => add(3)}>Add 3</button>
      <button onClick={() => add(4)}>Add 4</button>
    </div>
  );
}

export default RunningTotal;
```

The functional state updater ensures that each update uses the latest queued state.

## **8. Senior JavaScript interview questions**

| Interview question                                         | Answer                                                               |
| ---------------------------------------------------------- | -------------------------------------------------------------------- |
| What is a closure?                                         | A function bundled with references to its lexical environment.       |
| Why does `sum` retain its value?                           | The returned inner function maintains access to the outer variable.  |
| Does the outer function execute on every call to `sum(5)`? | No. It executes when `curry()` is called.                            |
| Does each `curry()` invocation create independent state?   | Yes. Each call creates a new lexical environment.                    |
| Is this currying?                                          | No. It is a stateful closure, not a curried function.                |
| Does the function mutate the outer variable?               | Yes. `sum += num` updates the captured variable.                     |
| What happens when `sum()` is called?                       | The default parameter supplies zero, so the total remains unchanged. |

## **9. Complexity analysis**

| Metric                 | Complexity           |
| ---------------------- | -------------------- |
| Time per invocation    | O(1)                 |
| Total time for n calls | O(n)                 |
| Auxiliary space        | O(1)                 |
| Stored state           | One numeric variable |

## **10. Final interview takeaway**

Remember the distinction between these three patterns:

| Pattern                 | Example           | How the result is retrieved |
| ----------------------- | ----------------- | --------------------------- |
| Stateful closure        | `sum(5); sum(3);` | Returned numeric value      |
| Infinite currying       | `sum(1)(2)(3)()`  | Empty invocation            |
| Coercion-based currying | `+sum(1)(2)(3)`   | Primitive conversion        |

**Key concept:** A closure allows an inner function to retain access to variables from its outer lexical scope, even after the outer function has completed execution.
