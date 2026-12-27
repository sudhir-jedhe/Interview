***infiniteSumCurry.md***

```js
function sum(a) {
  let currentSum = a;

  function next(b) {
    currentSum += b;
    return next;
  }

  next.toString = () => currentSum;
  next.valueOf = () => currentSum;

  return next;
}

console.log(+sum(1)(2)(3)); // 6 (using + operator)
console.log(Number(sum(4)(5))); // 9
```

*****************************

# **Infinite Sum Currying in JavaScript —&#x20;**`valueOf()`**&#x20;and&#x20;**`toString()`

This is a compact implementation of **infinite currying using closures and type coercion**.

Unlike empty-call termination:

```javascript
sum(1)(2)(3)(); // 6
```

This approach does not require the final `()`.

Instead, JavaScript converts the returned function into a primitive value when a numeric conversion is requested.

## **1. Understand the implementation**

Your code:

```javascript
function sum(a) {
  let currentSum = a;

  function next(b) {
    currentSum += b;
    return next;
  }

  next.toString = () => currentSum;
  next.valueOf = () => currentSum;

  return next;
}

console.log(+sum(1)(2)(3));       // 6
console.log(Number(sum(4)(5)));  // 9
```

There are three important concepts:

- Closure
- Function chaining
- Primitive type conversion

## **2. Step-by-step execution**

Consider:

```javascript
sum(1)(2)(3)
```

1. **First call**

   ```javascript
   sum(1)
   ```

   `currentSum = 1`

   Returns the `next` function.
2. **Second call**

   ```javascript
   (2)
   ```

   `currentSum = 1 + 2 = 3`

   Returns the same `next` function.
3. **Third call**

   ```javascript
   (3)
   ```

   `currentSum = 3 + 3 = 6`

   Returns the same `next` function.
4. **Primitive conversion**

   ```javascript
   +sum(1)(2)(3)
   ```

   Unary `+` requests numeric conversion.

   `valueOf()` returns `6`.

Final result: 6

## **3. Why does the function return itself?**

This statement is responsible for function chaining:

```javascript
return next;
```

Every invocation returns the same function reference.

For example:

```javascript
const result = sum(1);

console.log(typeof result); // "function"

const anotherResult = result(2);

console.log(result === anotherResult); // true
```

Because both variables reference the same function, they share the same closure and accumulated value.

## **4. Understanding&#x20;**`valueOf()`**&#x20;and&#x20;**`toString()`

You attach two methods to the function object:

```javascript
next.toString = () => currentSum;

next.valueOf = () => currentSum;
```

These methods customize how JavaScript converts the function into a primitive value.

### `valueOf()`

Returns the accumulated numeric value.

```javascript
const result = sum(1)(2)(3);

console.log(result.valueOf()); // 6
console.log(+result);          // 6
console.log(Number(result));   // 6
```

### `toString()`

Normally, `toString()` on a function returns its source representation.

You override it to return the accumulated value as a string.

```javascript
const result = sum(1)(2)(3);

console.log(result.toString()); // 6
console.log(`${result}`);       // "6"
```

Note that your current `toString()` returns a number rather than a string. JavaScript converts it to a string in the template literal, but explicitly returning a string is clearer.

Improved version:

```javascript
next.toString = () => String(currentSum);
```

## **5. Modern implementation using&#x20;**`Symbol.toPrimitive`

A more explicit implementation uses `Symbol.toPrimitive`:

```javascript
function sum(a) {
  let currentSum = a;

  function next(b) {
    currentSum += b;
    return next;
  }

  next[Symbol.toPrimitive] = (hint) => {
    if (hint === "string") {
      return String(currentSum);
    }

    return currentSum;
  };

  return next;
}

console.log(+sum(1)(2)(3));         // 6
console.log(Number(sum(4)(5)));    // 9
console.log(`${sum(1)(2)(3)}`);    // "6"
console.log(sum(1)(2)(3) + 4);    // 10
```

`Symbol.toPrimitive` takes precedence over the ordinary `valueOf()` and `toString()` conversion process.

## **6. Important interview edge cases**

### **A.&#x20;**`console.log()`**&#x20;without conversion**

```javascript
console.log(sum(1)(2)(3));
```

This passes a function object to the console. Do not assume it will print the accumulated number.

Use:

```javascript
console.log(+sum(1)(2)(3));
```

### **B. Strict equality**

```javascript
console.log(sum(1)(2)(3) == 6);  // true
console.log(sum(1)(2)(3) === 6); // false
```

- `==` can perform primitive conversion.
- `===` does not perform type coercion.

### **C. Shared mutable state**

```javascript
const calculate = sum(1);

const first = calculate(2);
const second = calculate(3);

console.log(+first);  // 6
console.log(+second); // 6
```

Both variables reference the same function and closure.

### **D. Numeric input validation**

Your original implementation assumes numeric inputs. Otherwise, JavaScript's `+` operator may concatenate strings.

For example:

```javascript
sum(1)("2");
```

This can produce `"12"` rather than `3`.

For a numeric-only implementation, validate the arguments:

```javascript
function sum(a) {
  if (typeof a !== "number") {
    throw new TypeError("Expected a number");
  }

  let currentSum = a;

  function next(b) {
    if (typeof b !== "number") {
      throw new TypeError("Expected a number");
    }

    currentSum += b;
    return next;
  }

  next.valueOf = () => currentSum;
  next.toString = () => String(currentSum);

  return next;
}
```

## **7. Time and space complexity**

| Complexity      | Explanation               |
| --------------- | ------------------------- |
| Time            | O(1) per chained addition |
| Total time      | O(n) for n chained calls  |
| Auxiliary space | O(1)                      |
| Closure storage | O(1)                      |

The implementation stores only the running total. It does not maintain an array of all previously supplied arguments.

## **8. Senior JavaScript interview questions**

**Q1. Why is this called infinite currying?**

Because there is no predefined argument count. The function can continue accepting values through chained invocations until the result is converted.

**Q2. Why do we use closures?**

To preserve `currentSum` between invocations of the inner function.

**Q3. Why does&#x20;**`return next`**&#x20;matter?**

It returns the same function reference, enabling another chained invocation.

**Q4. Why do we override&#x20;**`valueOf()`**?**

To customize the primitive value returned when JavaScript performs ordinary primitive conversion.

**Q5. Is&#x20;**`Symbol.toPrimitive`**&#x20;better than&#x20;**`valueOf()`**?**

It offers more explicit control over conversion based on the hint (`number`, `string`, or `default`).

**Q6. Does this implementation require recursion?**

No. It returns the same inner function and updates a closure variable. It does not recursively invoke itself.

**Q7. Does this implementation support empty-call termination?**

No. It uses primitive conversion rather than `()` to retrieve the accumulated result.

## **9. Final revision**

**Remember these three statements:**

```javascript
let currentSum = a;
```

Closure maintains the accumulated value.

```javascript
return next;
```

Returns the same function for chaining.

```javascript
next.valueOf = () => currentSum;
```

Enables numeric primitive conversion.

**Interview takeaway:** This problem combines closures, function objects, function chaining, and JavaScript type coercion. The key distinction is that the function keeps returning itself, while `valueOf()` provides the accumulated numeric result when conversion is requested.
