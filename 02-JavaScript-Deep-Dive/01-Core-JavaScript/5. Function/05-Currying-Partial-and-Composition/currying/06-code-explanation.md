The code you have provided is an implementation of currying in JavaScript that allows the summing of numbers passed through multiple invocations. Here's a breakdown of how this code works:

### Code Explanation

1. **The `sum` function**:
   - It accepts a variable number of arguments using the rest operator (`...args`).
   - It stores these arguments in the `storage` array, which is used to accumulate all the arguments passed.

2. **Base Case**:
   - If `sum` is invoked without arguments, the function returns `0`. This acts as the base case.

3. **Closure and Inner Function**:
   - The function creates an inner function `temp` which accepts more arguments.
   - It pushes new arguments (`args2`) into the `storage` array.
   - If `args2` is empty (i.e., `()` is called), it computes the sum using `reduce` on the `storage` array.
   - If arguments are still provided, the inner function (`temp`) is returned, allowing for further invocations.

4. **The Final Result**:
   - Once the function is called with no arguments (i.e., `()`), it computes the sum of all accumulated arguments in `storage`.

### Code Example

```javascript
const sum = (...args) => {
  // Spread the initial arguments in storage array
  const storage = [...args];

  // Base case: If invoked without any arguments, return 0
  if (storage.length === 0) {
    return 0;
  }

  // Closure: Create an inner function to accumulate arguments
  else {
    const temp = function (...args2) {
      // Merge new arguments into the storage array
      storage.push(...args2);

      // If no arguments are passed, compute and return the sum
      if (args2.length === 0) {
        return storage.reduce((a, b) => a + b, 0);
      } else {
        // Otherwise, return the same function to accept more arguments
        return temp;
      }
    };

    // Return the inner function
    return temp;
  }
};

// Test cases
const res = sum(1, 2, 3, 4)();          // 10
const res2 = sum(1)(2)(3)(4)();         // 10
const res3 = sum(1, 2)(3, 4)();         // 10
const res4 = sum(1, 2, 3)(4)();         // 10
const res5 = sum(1)(2, 3, 4)();         // 10
const res6 = sum();                     // 0

console.log(res, res2, res3, res4, res5, res6);
```

<details><summary>Show Output</summary>


```javascript
10 10 10 10 10 0
```


</details>

### How it works

1. The first argument list is accumulated in `storage`.
2. Each subsequent invocation of `sum` returns a new function (`temp`) that collects arguments.
3. When no arguments are passed (`()`), it calculates the sum using `reduce`.

This solution allows for flexible argument passing using currying and closure, making it possible to accumulate values over multiple function calls.

********************

# **2.md – Infinite Currying in JavaScript Using Closures and a Termination Condition**

This implementation demonstrates **infinite currying**, where a function keeps accepting arguments across multiple invocations and calculates the final result when the caller invokes it with an empty argument list `()`.

Unlike the previous fixed-arity currying implementation, this version does not depend on `fn.length`. It uses an explicit termination condition.

## **1. Code implementation**

```javascript
const sum = (...args) => {
  const storage = [...args];

  // Base case: no initial arguments
  if (storage.length === 0) {
    return 0;
  }

  // Inner function captures storage through closure
  const temp = function (...args2) {
    // Accumulate newly received arguments
    storage.push(...args2);

    // Termination condition
    if (args2.length === 0) {
      return storage.reduce((a, b) => a + b, 0);
    }

    // Continue accepting arguments
    return temp;
  };

  return temp;
};
```

## **2. What is different from normal currying?**

| Fixed-arity currying                          | This implementation                        |
| --------------------------------------------- | ------------------------------------------ |
| Uses `fn.length` to determine when to execute | Uses an empty invocation `()` to terminate |
| Has a known number of required arguments      | Can accept any number of arguments         |
| Executes after collecting enough arguments    | Executes when explicitly terminated        |
| Example: `sum(1)(2)(3)`                       | Example: `sum(1)(2)(3)()`                  |

The important distinction is that this implementation supports an unlimited number of argument groups.

## **3. How closure works**

Consider:

```javascript
const result = sum(1, 2);
```

Execution:

1. `sum(1, 2)` receives `[1, 2]`.
2. A new array is created: `storage = [1, 2]`.
3. The function creates `temp`.
4. `temp` retains access to `storage` through its closure.
5. `sum()` returns `temp`.

The returned function can continue accessing and modifying the same `storage` array.

**Closure relationship**

**Outer function: **`sum()`

Creates and owns the storage array

# **storage = [1, 2]**

Lexical scope / closure

**Inner function: **`temp()`

Can access and update the outer storage array

# **storage.push(...args2)**

## **4. Step-by-step execution**

Let's understand this expression:

```javascript
const result = sum(1)(2, 3)(4)();
```

| Step | Function call | `args2`  | Storage        | Return value |
| ---- | ------------- | -------- | -------------- | ------------ |
| 1    | `sum(1)`      | `[1]`    | `[1]`          | `temp`       |
| 2    | `temp(2, 3)`  | `[2, 3]` | `[1, 2, 3]`    | `temp`       |
| 3    | `temp(4)`     | `[4]`    | `[1, 2, 3, 4]` | `temp`       |
| 4    | `temp()`      | `[]`     | `[1, 2, 3, 4]` | `10`         |

At the final invocation:

```javascript
if (args2.length === 0) {
  return storage.reduce((a, b) => a + b, 0);
}
```

Since `args2` is empty, the function calculates the sum and returns `10`.

## **5. Why does **`return temp`** matter?**

This is the key statement:

```javascript
return temp;
```

It allows the caller to invoke the same inner function repeatedly.

For example:

```javascript
sum(1)(2)(3)(4)();
```

Conceptually, JavaScript evaluates this as:

```javascript
const first = sum(1);
const second = first(2);
const third = second(3);
const fourth = third(4);
const result = fourth();

console.log(result); // 10
```

Every intermediate call returns the same `temp` function, which continues accumulating arguments in the same closure.

## **6. Why is **`storage.push(...args2)`** used?**

```javascript
storage.push(...args2);
```

Suppose:

```javascript
const result = sum(10, 20);
```

Initially:

```javascript
storage = [10, 20];
```

Then:

```javascript
result(30, 40);
```

The `args2` array contains:

```javascript
args2 = [30, 40];
```

The spread operator passes each element individually to `push()`:

```javascript
storage.push(30, 40);
```

The resulting storage becomes:

```javascript
storage = [10, 20, 30, 40];
```

The original storage array is mutated rather than replaced.

## **7. Important edge cases and limitations**

**1. Calling without initial arguments**

```javascript
console.log(sum()); // 0
```

The outer function immediately returns `0`, because the initial storage is empty.

**2. Calling with an empty invocation**

```javascript
console.log(sum(5)(10)()); // 15
```

The empty invocation signals that argument collection is complete.

**3. Calling after termination**

```javascript
const result = sum(1)(2)();

console.log(result); // 3
```

Here `result` is a number, not a function. Therefore:

```javascript
result(3); // TypeError
```

**4. Reusing the same chain**

```javascript
const calculate = sum(1, 2);

console.log(calculate(3)()); // 6
console.log(calculate(4)()); // 10
```

This works because `calculate` still references the same `temp` function and the same mutable `storage` array. The second calculation includes the previous `3`.

This is an important side effect of the implementation.

## **8. Improved implementation – avoid shared-state surprises**

If you want independent calculation branches, create a new storage array for every continuation instead of mutating the existing one.

```javascript
function sum(...initialArgs) {
  function helper(storage) {
    return function (...nextArgs) {
      if (nextArgs.length === 0) {
        return storage.reduce((total, value) => total + value, 0);
      }

      return helper([...storage, ...nextArgs]);
    };
  }

  if (initialArgs.length === 0) {
    return 0;
  }

  return helper(initialArgs);
}
```

Now:

```javascript
const calculate = sum(1, 2);

console.log(calculate(3)()); // 6
console.log(calculate(4)()); // 7
```

Each call creates a new array, so the original chain is not modified.

## **9. Real-world React use case**

Currying can be used to create reusable event handlers with preconfigured arguments.

```javascript
function handleFieldChange(fieldName) {
  return function (event) {
    console.log({
      field: fieldName,
      value: event.target.value
    });
  };
}

function UserForm() {
  return (
    <>
      <input
        onChange={handleFieldChange("firstName")}
        placeholder="First name"
      />

      <input
        onChange={handleFieldChange("email")}
        placeholder="Email"
      />
    </>
  );
}
```

Here, `handleFieldChange("firstName")` returns a function that already knows which field it should update.

This is a practical application of closures and partial application in React.

## **10. Senior React / JavaScript interview questions**

**Q1. Is this normal currying or infinite currying?**

It is infinite-style currying because the function can accept any number of arguments across multiple calls. It uses `()` as the termination condition.

**Q2. Why doesn't this implementation use **`fn.length`**?**

Because it does not have a predefined function signature or required argument count. It collects arguments until an empty invocation is received.

**Q3. What is the role of closure?**

Closure allows the inner `temp` function to retain access to the outer `storage` array even after the outer `sum` function has completed execution.

**Q4. Does **`return temp`** create a new function every time?**

No. In the original implementation, it returns the same `temp` function reference.

**Q5. What is the disadvantage of using **`storage.push()`**?**

It mutates shared state. Reusing the same returned function can include arguments from earlier calculations, potentially causing unexpected results.

**Q6. Can this pattern work with multiplication?**

Yes. Change the final calculation:

```javascript
return storage.reduce((total, value) => total * value, 1);
```

For example:

```javascript
multiply(2)(3)(4)(); // 24
```

## **Quick revision**

- **Rest operator (**`...args`**)** collects arguments into an array.
- **Closure** retains access to the `storage` array.
- `push()` adds newly received arguments to existing storage.
- `return temp` allows repeated function invocation.
- `args2.length === 0` identifies the termination condition.
- `reduce()` calculates the final result.
- **Important distinction:** this implementation uses mutable shared state; an immutable implementation creates a new storage array for each continuation.

The most important senior-level concept here is understanding how **closures, function references, mutable state, and termination conditions** work together to implement infinite currying.
