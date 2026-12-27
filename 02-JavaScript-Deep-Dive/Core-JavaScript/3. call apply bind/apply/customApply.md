***customApply.md***

Creating a **custom `apply()` function** from scratch in JavaScript can help you understand how `apply()` works and gain insight into function invocation and the `this` context. Let's build it step by step.

### Custom `apply` Function Explanation

The `apply()` method is a built-in JavaScript function that allows you to invoke a function with a specific `this` context and pass an array (or array-like object) of arguments to that function.

A custom `apply()` function should:

1. Allow you to set the `this` context.
2. Accept arguments in the form of an array (or array-like object).
3. Call the provided function with the given context and arguments.

### Here's how to implement a custom `apply()`

#### Steps

1. **Check if the function is callable**: First, ensure that the first parameter passed is a function.
2. **Set the `this` context**: Use the `thisArg` to specify the context (`this` value) inside the function.
3. **Handle arguments**: Spread the `argsArray` into the function when calling it.
4. **Call the function**: Use JavaScript's `call()` method internally to invoke the function with the specified `this` context.

### Implementation

```javascript
function myApply(func, thisArg, argsArray) {
  // Step 1: Check if func is callable
  if (typeof func !== "function") {
    throw new TypeError("First argument must be a function");
  }

  // Step 2: Handle case where thisArg is not provided (default to the global object or null)
  if (thisArg === undefined || thisArg === null) {
    thisArg = globalThis; // For non-strict mode, globalThis is used.
  }

  // Step 3: Ensure argsArray is an array (or convert array-like objects to array)
  if (!Array.isArray(argsArray)) {
    throw new TypeError("Third argument must be an array");
  }

  // Step 4: Use `call` to invoke the function with the given `this` and arguments
  return func.apply(thisArg, argsArray);
}
```

### Example of Usage

#### 1. Calling a Function with `thisArg` and Arguments

```javascript
const person = {
  firstName: "Alice",
  lastName: "Doe",
  fullName: function() {
    return `${this.firstName} ${this.lastName}`;
  }
};

const result = myApply(person.fullName, person, []);
console.log(result); // Output: "Alice Doe"

const person = { name: "Alice" };

function greet(greeting) {
  console.log(`${greeting}, ${this.name}!`);
}

greet.apply(person, ["Hi"]); // Output: Hi, Alice!

```

In this example:

- `person.fullName` is called with `thisArg` set to the `person` object.
- `fullName` uses `this.firstName` and `this.lastName` to return `"Alice Doe"`.
- Since `fullName` does not take any arguments, an empty array `[]` is passed.

#### 2. Using `myApply` with a Built-in Function (`Math.max`)

```javascript
const result = myApply(Math.max, null, [1, 2, 3, 4]);
console.log(result); // Output: 4
```

In this example:

- `Math.max` is called with `null` as the `thisArg` (since `Math.max` doesn't require a specific `this` context).
- The array `[1, 2, 3, 4]` is passed as arguments to `Math.max`, which returns the highest value, `4`.

### Why Use `apply()`?

1. **Flexible function invocation**: `apply()` is often used when you want to call a function with a variable number of arguments, especially when the arguments are already in an array format.
2. **Custom `this` context**: `apply()` allows you to specify the value of `this` for the function being invoked. This is very useful when dealing with methods that belong to different objects or when working with JavaScript's event handlers.

### Key Points

- **Function Invocation**: `func.apply(thisArg, argsArray)` allows you to call a function with a specific context (`thisArg`) and an array of arguments (`argsArray`).
- **Error Handling**: In the custom implementation, we check if the function is callable and if the arguments are in the correct format (array).
- **Default `thisArg`**: In the case where `thisArg` is `null` or `undefined`, we default it to `globalThis`, which is the global object (in a non-strict mode environment).

### Advantages of Custom `apply()`

1. **Better understanding of `this`**: Writing your own implementation helps you better understand how the `this` context works in JavaScript.
2. **Control**: You can customize and add your own logic, validation, and error-handling mechanisms.
3. **Practical use**: Knowing how `apply()` works under the hood can help you in debugging or implementing custom utilities when working with JavaScript functions.

This is how you can implement a custom `apply()` function in JavaScript.

**************************

# **Custom&#x20;**`apply()`**&#x20;Function in JavaScript — Senior Developer Notes**

Your explanation covers the basic idea correctly, but there are a few important technical corrections. The biggest one is that **your&#x20;**`myApply()`**&#x20;implementation is not actually a custom implementation of&#x20;**`apply()`**&#x20;because it calls the native&#x20;**`func.apply()`**&#x20;internally.**

Let's build it properly and understand how `this`, strict mode, array-like arguments, and function invocation work.

## **1. What does&#x20;**`apply()`**&#x20;do?**

JavaScript's `Function.prototype.apply()` invokes a function with:

1. A specified `this` value.
2. Arguments supplied as an array or array-like object.

**Syntax:**

```
functionName.apply(thisArg, argsArray);
```

Example:

```
const employee = {
  name: "Sudhir",
};

function introduce(role, experience) {
  return `${this.name} is a ${role} with ${experience} years of experience.`;
}

const result = introduce.apply(employee, ["Developer", 9]);

console.log(result);
// Sudhir is a Developer with 9 years of experience.
```

Here:

- `employee` becomes the function's `this` value.
- `"Developer"` becomes the first parameter.
- `9` becomes the second parameter.

## **2. Implement custom apply without using native apply or call**

We can implement the behavior using a temporary property on the context object.

```
Function.prototype.myApply = function (thisArg, argsArray) {
  // Step 1: Validate the function
  if (typeof this !== "function") {
    throw new TypeError("myApply must be called on a function");
  }

  // Step 2: Validate arguments
  if (argsArray !== null && argsArray !== undefined) {
    if (typeof argsArray[Symbol.iterator] !== "function") {
      throw new TypeError("Arguments must be iterable");
    }
  }

  // Step 3: Convert arguments to an array
  const args = argsArray == null ? [] : Array.from(argsArray);

  // Step 4: Handle null and undefined context
  const context = thisArg == null ? globalThis : Object(thisArg);

  // Step 5: Create a unique temporary property
  const uniqueKey = Symbol("function");

  // Step 6: Attach the function to the context
  context[uniqueKey] = this;

  try {
    // Step 7: Invoke the function as a method
    return context[uniqueKey](...args);
  } finally {
    // Step 8: Clean up the temporary property
    delete context[uniqueKey];
  }
};
```

**Example usage:**

```
const employee = {
  name: "Sudhir",
};

function introduce(role, experience) {
  return `${this.name} is a ${role} with ${experience} years of experience.`;
}

const result = introduce.myApply(employee, ["Developer", 9]);

console.log(result);
// Sudhir is a Developer with 9 years of experience.
```

### **How does this implementation work?**

**Execution flow**

1. **Receive the function**

   `introduce.myApply(employee, ["Developer", 9])`
2. **Identify the context**

   `employee` becomes the context object.
3. **Attach the function**

   A temporary Symbol property is created on `employee`.
4. **Invoke the function**

   `employee[uniqueKey](...args)` invokes it as an object method.
5. **Remove the temporary property**

   `finally` ensures cleanup even if the function throws an error.

**Important limitation:** This is an educational approximation, not a fully specification-compliant replacement for native `apply()`. It can fail with frozen or non-extensible objects, and it cannot reproduce all native `this`-binding semantics.

## **3. Important corrections to your original implementation**

| Your implementation                     | Correction                                                                           |
| --------------------------------------- | ------------------------------------------------------------------------------------ |
| Uses `func.apply()` internally          | That delegates to the native implementation instead of recreating it.                |
| Checks `Array.isArray()`                | Native `apply()` accepts array-like objects, not just arrays.                        |
| Converts null/undefined to `globalThis` | This is not universally correct. Strict and non-strict functions behave differently. |
| Uses `typeof func === "function"`       | This is a useful basic check, but not a perfect test for every callable object.      |

### **Array-like objects**

Native `apply()` accepts array-like objects containing a `length` property and indexed values.

```
function display(a, b, c) {
  console.log(a, b, c);
}

const argumentsLike = {
  0: "React",
  1: "JavaScript",
  2: "TypeScript",
  length: 3,
};

display.apply(null, argumentsLike);

// React JavaScript TypeScript
```

Your original implementation rejects this because it uses `Array.isArray()`.

## **4. Understanding&#x20;**`this`**&#x20;in strict and non-strict mode**

This is a particularly important senior-level interview topic.

```
function normalFunction() {
  console.log(this);
}

normalFunction.apply(null);
```

| Function type               | `thisArg` passed to apply | Effective `this`           |
| --------------------------- | ------------------------- | -------------------------- |
| Non-strict regular function | `null`                    | Global object              |
| Non-strict regular function | `undefined`               | Global object              |
| Strict regular function     | `null`                    | `null`                     |
| Strict regular function     | `undefined`               | `undefined`                |
| Regular function            | Object                    | That object                |
| Arrow function              | Any value                 | Lexically inherited `this` |

An arrow function ignores the `thisArg` supplied to `apply()` because arrow functions do not have their own `this` binding.

```
const employee = {
  name: "Sudhir",
};

const arrowFunction = () => {
  console.log(this);
};

arrowFunction.apply(employee);
// Does not use employee as its this value.
```

## **5. Difference between call(), apply(), and bind()**

| Feature   | call()               | apply()                | bind()                       |
| --------- | -------------------- | ---------------------- | ---------------------------- |
| Execution | Immediately          | Immediately            | Returns a new function       |
| Arguments | Individual arguments | Array or array-like    | Individual arguments         |
| `this`    | Explicitly supplied  | Explicitly supplied    | Bound when creating function |
| Main use  | Direct invocation    | Array-based invocation | Reusable function            |

Example:

```
function calculate(a, b) {
  return `${this.name}: ${a + b}`;
}

const user = {
  name: "Sudhir",
};

// call()
console.log(calculate.call(user, 10, 20));

// apply()
console.log(calculate.apply(user, [10, 20]));

// bind()
const boundCalculate = calculate.bind(user, 10, 20);

console.log(boundCalculate());
```

Output:

```
Sudhir: 30
Sudhir: 30
Sudhir: 30
```

## **6. Practical React scenario**

Suppose you have a reusable function that calculates the total amount for a banking transaction.

```
const account = {
  balance: 10000,
};

function calculateBalance(deposit, withdrawal) {
  return this.balance + deposit - withdrawal;
}

const updatedBalance = calculateBalance.apply(account, [5000, 2000]);

console.log(updatedBalance);
// 13000
```

This demonstrates how a function can operate on a particular object's data without being permanently attached to that object.

In modern JavaScript, you would usually use ordinary function calls, object methods, or explicit parameters instead of relying heavily on `apply()`.

## **7. Senior React / JavaScript interview questions**

**Test your understanding**

5/5 answered

**1. What is the main difference between call() and apply()?**

call() executes later; apply() executes immediately

call() accepts individual arguments; apply() accepts an array or array-like object

Both return a new function

apply() permanently changes this

**Incorrect — call() accepts individual arguments; apply() accepts an array or array-like object**

Both invoke immediately. Their main difference is how arguments are supplied.

**2. Does apply() override this inside an arrow function?**

Yes, always

Only in strict mode

No, arrow functions inherit this lexically

Only when an object is passed

**Incorrect — No, arrow functions inherit this lexically**

Arrow functions do not have their own this binding.

**3. Does native apply() accept an array-like object?**

Yes

No, only real arrays

Only strings

Only arguments objects

**Incorrect — Yes**

Native apply() accepts array-like objects with a valid length and indexed properties.

**4. What happens when null is passed as thisArg to a strict regular function?**

It becomes globalThis

It becomes an empty object

It remains null

A TypeError is always thrown

**Incorrect — It remains null**

Strict functions preserve null and undefined as the this value.

**5. What does bind() return?**

The function's return value

A new bound function

An array of arguments

The original function's this value

**Correct**

bind() creates a new function with a bound this value and optionally prefilled arguments.

Submit answers

# **1/5 correct**

Try again

## **8. Interview-ready answer**

"If I need to implement custom apply, I can use a temporary property on the supplied context object to invoke the target function as a method. I pass the arguments using spread syntax and remove the temporary property in a finally block. I also need to understand array-like arguments, strict-mode behavior, null and undefined handling, and arrow functions. However, this is an educational implementation because native apply has more complex specification-level behavior."

**Recommended next topic:** Implement custom `call()` and `bind()` from scratch, including their differences, polyfill limitations, and real-world interview scenarios.
