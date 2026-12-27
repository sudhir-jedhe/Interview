***simpleCurrySum.md***

```js
function sum(a) {
  return function(b) {
    return b !== undefined ? sum(a + b) : a;
  };
}

console.log(sum(1)(2)(3)()); // 6
console.log(sum(5)(-2)(10)()); // 13
```

# **Simple Currying Sum in JavaScript**

This example demonstrates **infinite currying using recursion and closures**, where each function call accumulates a value and an empty invocation `()` terminates the chain.

Unlike generic currying using `fn.length`, this implementation does not need to know how many arguments will be provided.

## **1. Understand the implementation**

```javascript
function sum(a) {
  return function(b) {
    return b !== undefined ? sum(a + b) : a;
  };
}

console.log(sum(1)(2)(3)());       // 6
console.log(sum(5)(-2)(10)());    // 13
```

There are three important concepts:

1. Closures
2. Recursion
3. Function chaining

## **2. How does it work?**

Let's understand this expression:

```javascript
sum(1)(2)(3)();
```

Each invocation returns another function until an empty call is received.

## **Execution flow**

1. **First call:&#x20;**`sum(1)`

   ```javascript
   sum(1)
   ```

   `a = 1`

   Returns an inner function.
2. **Second call:&#x20;**`(2)`

   ```javascript
   sum(1)(2)
   ```

   `b = 2`

   Since `b !== undefined`, calls `sum(1 + 2)`.

   New accumulated value: `3`.
3. **Third call:&#x20;**`(3)`

   ```javascript
   sum(1)(2)(3)
   ```

   `b = 3`

   Calls `sum(3 + 3)`.

   New accumulated value: `6`.
4. **Final call:&#x20;**`()`

   ```javascript
   sum(1)(2)(3)()
   ```

   `b = undefined`

   Returns `a`, which is `6`.

Final result: 6

## **3. Understanding the important condition**

```javascript
return b !== undefined ? sum(a + b) : a;
```

This is the core logic.

It contains two conditions:

| Condition         | Behavior                                      |
| ----------------- | --------------------------------------------- |
| `b !== undefined` | Add the new value and return another function |
| `b === undefined` | Return the accumulated result                 |

For example:

```javascript
sum(5)(-2)(10)();
```

Calculation:

\\[ 5 + (-2) + 10 = 13 \\]

Output:

```javascript
13
```

## **4. Why is recursion used?**

This statement:

```javascript
sum(a + b);
```

calls the same function again with the updated accumulated value.

For example:

```javascript
sum(1)(2)(3)();
```

Conceptually, the execution is:

```javascript
sum(1)
  -> sum(3)
      -> sum(6)
          -> return 6
```

Each recursive invocation creates a new inner function with its own captured value.

This allows the function to accumulate values without maintaining a shared mutable variable.

## **5. Important interview edge case:&#x20;**`undefined`

The current implementation uses:

```javascript
b !== undefined
```

This means an explicitly supplied `undefined` is treated as the termination signal.

```javascript
sum(1)(undefined); // 1
```

If you want only an empty function call `()` to terminate the chain, use `arguments.length`.

### **Improved implementation**

```javascript
function sum(a) {
  return function (b) {
    if (arguments.length === 0) {
      return a;
    }

    return sum(a + b);
  };
}

console.log(sum(1)(2)(3)());          // 6
console.log(sum(5)(-2)(10)());       // 13
console.log(sum(1)(undefined)());     // NaN
```

Now:

- `sum(1)()` returns `1`.
- `sum(1)(undefined)` adds `undefined`, producing `NaN`.
- An empty invocation is the only termination signal.

## **6. Difference between this and closure-based running sum**

Compare this implementation with the previous `previousValue.md` example.

| Feature         | Simple currying sum  | Previous-value closure       |
| --------------- | -------------------- | ---------------------------- |
| Calling style   | `sum(1)(2)(3)()`     | `sum(1); sum(2);`            |
| State handling  | Recursive calls      | Shared closure variable      |
| State mutation  | No explicit mutation | Mutates accumulated variable |
| Function return | Another function     | Numeric result               |
| Termination     | Empty invocation     | No termination required      |
| Main concept    | Recursion + closures | Stateful closure             |

**Important:** Both use closures, but their state-management approaches are different.

## **7. Real-world use case**

This pattern can be useful when building a chainable calculation utility.

For example:

```javascript
const calculateTax = rate => amount =>
  amount * rate;

const tax = calculateTax(0.18);

console.log(tax(1000)); // 180
```

The tax rate is configured once and reused for different amounts.

For a chainable sum, the same principle allows users to supply values incrementally.

## **8. Senior JavaScript interview questions**

**Q1. What is infinite currying?**

A technique that allows repeated function calls without knowing the total number of arguments in advance.

**Q2. Why does&#x20;**`sum(1)(2)(3)`**&#x20;work?**

Because each invocation returns another function that accepts the next value.

**Q3. Why is recursion used?**

To call `sum()` again with the newly accumulated value.

**Q4. What is the purpose of the empty&#x20;**`()`**?**

It signals that argument collection is complete and the final result should be returned.

**Q5. Does this implementation mutate the original variable?**

No. It passes the accumulated value into a new invocation of `sum()`.

**Q6. What happens if we call&#x20;**`sum(1)(2)(3)`**&#x20;without the final&#x20;**`()`**?**

It returns a function rather than the numeric result.

**Q7. What is the difference between&#x20;**`b === undefined`**&#x20;and&#x20;**`arguments.length === 0`**?**

The first checks the argument's value. The second checks whether an argument was supplied at all.

## **9. Final revision**

Remember these three lines:

```javascript
function sum(a) {
  return function(b) {
    return b !== undefined
      ? sum(a + b)
      : a;
  };
}
```

- `sum(a)` captures the current accumulated value.
- `sum(a + b)` recursively creates the next stage.
- `return a` terminates the chain and returns the final result.

**Interview takeaway:** This is a simple example of infinite currying using recursive function calls and closures. The empty invocation acts as a termination condition, allowing the function to return the accumulated result.
