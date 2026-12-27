***call.md***

In the task you've provided, the goal is to implement a `callPolyfill` method for functions that will behave similarly to the built-in `Function.prototype.call()` method. It should allow you to call a function with a specific context (`this`) and any number of arguments, while avoiding the use of the built-in `call()` method.

Let's walk through the problem and then provide the solution:

### **Problem Breakdown**

You need to:

1. Set the context (`this`) of a function to a specific object (`obj`).
2. Pass any number of arguments to the function.
3. Ensure that the function is called correctly with the provided context and arguments.
4. After calling the function, clean up the temporary properties used to set the context.

### **Steps for Implementation**

1. **Create a temporary property** on the provided `obj` to hold the reference to the function (to avoid conflicts with existing properties).
2. **Invoke the function** using the newly created property.
3. **Delete the temporary property** to ensure no side effects on the `obj`.
4. Return the result of the function call.

### **Solution:**

```javascript
Function.prototype.callPolyfill = function (obj, ...args) {
  // Step 1: If the object is null or undefined, set it to the global context (`window` in browsers or `globalThis` in Node.js)
  obj = obj || globalThis;

  // Step 2: Create a unique property on the object to avoid overwriting existing properties
  const uniqueSymbol = Symbol('uniqueSymbol');
  
  // Step 3: Assign the function (that `callPolyfill` is called on) as a property of the object
  obj[uniqueSymbol] = this;

  // Step 4: Call the function with the correct context and arguments
  const result = obj[uniqueSymbol](...args);

  // Step 5: Clean up by deleting the temporary property
  delete obj[uniqueSymbol];

  // Step 6: Return the result of the function call
  return result;
};

// Example usage:
function tax(price, taxRate) {
  return `The cost of the ${this.item} is ${price * taxRate}`;
}

const result = tax.callPolyfill({ item: 'burger' }, 10, 1.1);
console.log(result); // "The cost of the burger is 11"
```

### **How It Works:**

- **Step 1:** If `obj` is not provided (i.e., `null` or `undefined`), it defaults to `globalThis`, ensuring compatibility across different environments (browser, Node.js, etc.).
- **Step 2:** A `uniqueSymbol` is created using `Symbol()`, ensuring that the temporary property added to `obj` is unique and won't collide with any existing properties.
- **Step 3:** The function (the one that `callPolyfill` is called on) is assigned to `obj[uniqueSymbol]`. This allows us to call it with the correct context (`this`).
- **Step 4:** The function is invoked with `obj` as its context and the provided arguments (`args`).
- **Step 5:** After the function call, the temporary property (`obj[uniqueSymbol]`) is deleted to avoid polluting the object.
- **Step 6:** The result of the function call is returned.

### **Example 1:**

```javascript
const fn = function add(b) {
  return this.a + b;
};

const result = fn.callPolyfill({ a: 5 }, 7);
console.log(result); // Output: 12
```

- **Explanation:** The function `add` uses the context `this.a`, and `callPolyfill` binds the context to `{ a: 5 }`. The result is `12` because `5 + 7 = 12`.

### **Example 2:**

```javascript
const fn = function tax(price, taxRate) {
  return `The cost of the ${this.item} is ${price * taxRate}`;
};

const result = fn.callPolyfill({ item: 'burger' }, 10, 1.1);
console.log(result); // Output: "The cost of the burger is 11"
```

- **Explanation:** The function `tax` uses the context `this.item`, and `callPolyfill` binds the context to `{ item: 'burger' }`. The result is `"The cost of the burger is 11"` because `10 * 1.1 = 11`.

### **Key Considerations:**

- The use of `Symbol()` ensures that the temporary property used to store the function reference does not interfere with any existing properties of `obj`.
- The solution works with both primitive values (like numbers or strings) and objects, as the context (`this`) is always properly set to `obj`.

This custom `callPolyfill` method effectively mimics the behavior of the native `Function.prototype.call()` method while adhering to the specified constraints.

***********************

# `call.md`**&#x20;– Implementing&#x20;**`Function.prototype.call()`**&#x20;Polyfill**

Your implementation uses a common JavaScript technique: **temporarily attaching a function to an object and invoking it as a method**. This makes the object's reference become `this` inside the function.

The approach is useful for interviews, but there are a few important corrections to make before treating it as a `call()` polyfill.

## **1. Understand native&#x20;**`call()`

The native `call()` method invokes a function immediately with a specified `this` value and individual arguments.

```javascript
function introduce(city, country) {
  return `${this.name} lives in ${city}, ${country}`;
}

const user = { name: "John" };

const result = introduce.call(user, "Pune", "India");

console.log(result);
// John lives in Pune, India
```

Here:

- `introduce` is the function being invoked.
- `user` becomes `this` inside `introduce`.
- `"Pune"` and `"India"` are passed as individual arguments.
- The function executes immediately and returns its result.

## **2. How your polyfill works**

Your implementation:

```javascript
Function.prototype.callPolyfill = function(obj, ...args) {
  obj = obj || globalThis;

  const uniqueSymbol = Symbol("uniqueSymbol");

  obj[uniqueSymbol] = this;

  const result = obj[uniqueSymbol](...args);

  delete obj[uniqueSymbol];

  return result;
};
```

Let's understand the execution.

1. **Receive the context and arguments**

   `obj` is the intended `this` value. `args` collects the remaining arguments using rest parameters.
2. **Create a unique property**

   `Symbol()` creates a unique property key to avoid overwriting an existing property.
3. **Attach the function**

   `this` refers to the original function on which `callPolyfill()` was invoked.
4. **Invoke the function**

   Calling `obj[uniqueSymbol](...args)` makes `obj` the function's `this` value.
5. **Clean up and return**

   Delete the temporary property and return the original function's result.

## **3. Important corrections in your implementation**

### **Issue 1:&#x20;**`obj = obj || globalThis`**&#x20;is incorrect**

This expression treats every falsy value as if no context was provided.

For example:

```javascript
obj = 0 || globalThis;
```

But native `call()` distinguishes `0`, `false`, and `""` from `null` and `undefined`.

Use:

```javascript
obj = obj ?? globalThis;
```

This only applies the fallback for `null` or `undefined`.

### **Issue 2: Primitive values**

Your explanation says primitive values work correctly, but your implementation does not handle them reliably.

For example:

```javascript
function showValue() {
  return this.valueOf();
}

showValue.callPolyfill(10);
```

In a non-strict environment, native `call()` generally boxes primitive `this` values into wrapper objects. Strict-mode functions preserve the primitive value.

An educational implementation can use `Object(obj)` to box primitives, but that alone does not reproduce all native `call()` semantics.

### **Issue 3: Cleanup if the function throws an error**

Consider:

```javascript
function test() {
  throw new Error("Something went wrong");
}
```

If the function throws, your `delete` statement never executes.

Use `try...finally` to guarantee cleanup.

## **4. Improved educational implementation**

```javascript
Function.prototype.callPolyfill = function(context, ...args) {
  if (typeof this !== "function") {
    throw new TypeError("callPolyfill must be called on a function");
  }

  // null and undefined use the global object in this simplified version.
  const target = context == null
    ? globalThis
    : Object(context);

  // Create a unique temporary property.
  const uniqueKey = Symbol("temporaryFunction");

  Object.defineProperty(target, uniqueKey, {
    value: this,
    configurable: true
  });

  try {
    // Calling as a method sets this to target.
    return target[uniqueKey](...args);
  } finally {
    // Cleanup even when the function throws.
    delete target[uniqueKey];
  }
};
```

Important limitation

This is an educational approximation, not a complete native polyfill. In particular, native `call()` has different `this` handling for strict and non-strict functions when passed `null` or `undefined`. This implementation also has limitations with frozen objects, non-extensible objects, proxies, and some global-context cases.

## **5. Practical examples**

**Example 1: Passing an object as context**

```javascript
function add(b) {
  return this.a + b;
}

const result = add.callPolyfill({ a: 5 }, 7);

console.log(result); // 12
```

**Example 2: Multiple arguments**

```javascript
function calculateTotal(price, taxRate) {
  return price + price * taxRate;
}

const result = calculateTotal.callPolyfill(
  { name: "Burger" },
  100,
  0.1
);

console.log(result); // 110
```

**Example 3: Verify cleanup**

```javascript
function getName() {
  return this.name;
}

const user = { name: "John" };

console.log(getName.callPolyfill(user)); // John
console.log(Reflect.ownKeys(user));      // ["name"]
```

The temporary Symbol property is removed after execution.

## **6. Difference between&#x20;**`call()`**,&#x20;**`apply()`**, and&#x20;**`bind()`

| Feature              | call()          | apply()         | bind()       |
| -------------------- | --------------- | --------------- | ------------ |
| Executes immediately | Yes             | Yes             | No           |
| Sets `this`          | Yes             | Yes             | Yes          |
| Arguments            | Individually    | Array-like      | Individually |
| Returns              | Function result | Function result | New function |

```javascript
function greet(city, country) {
  return `${this.name} from ${city}, ${country}`;
}

const user = { name: "John" };

// call
greet.call(user, "Pune", "India");

// apply
greet.apply(user, ["Pune", "India"]);

// bind
const boundGreet = greet.bind(user, "Pune");
boundGreet("India");
```

## **7. Senior JavaScript interview questions**

1. Why do we attach a function temporarily to an object to implement `call()`?
2. Why does `obj[Symbol()]()` make `obj` the value of `this`?
3. What is the difference between `obj || globalThis` and `obj ?? globalThis`?
4. Why is `try...finally` important in this implementation?
5. What happens when the target function is an arrow function?
6. Can this implementation work with a frozen object? Why or why not?
7. How does native `call()` handle primitive values?
8. Does `call()` change the original function permanently?
9. What happens if the function returns a Promise?
10. Why can't this implementation fully reproduce native `call()` semantics?

**Important interview takeaway:** The key concept is that `this` is determined by how a regular function is invoked. When a function is invoked as `object.method()`, the object becomes its `this` value. The temporary Symbol property uses that behavior to simulate `call()`.

A useful next exercise is to implement `applyPolyfill()` using the same technique, then compare both implementations.

# **Senior JavaScript Interview Answers –&#x20;**`call()`**&#x20;Polyfill**

## **1. Why do we attach a function temporarily to an object to implement&#x20;**`call()`**?**

We attach the function temporarily to the object because JavaScript determines `this` based on how a regular function is invoked.

When a function is called as an object method, the object becomes its `this` value.

```javascript
const user = {
  name: "John"
};

function greet() {
  return this.name;
}

user.greet = greet;

console.log(user.greet()); // John
```

In our polyfill, we do the same thing dynamically:

```javascript
const key = Symbol("fn");

user[key] = greet;

console.log(user[key]()); // John

delete user[key];
```

**Interview answer:** We temporarily attach the function to the target object so that invoking it as a method makes that object the function's `this` value.

## **2. Why does&#x20;**`obj[Symbol()]()`**&#x20;make&#x20;**`obj`**&#x20;the value of&#x20;**`this`**?**

Because of JavaScript's method invocation rules.

When a regular function is invoked using a member expression, the object before the property access becomes the `this` value.

```javascript
const user = {
  name: "John"
};

function getName() {
  console.log(this.name);
}

user.getName(); // John
```

The same applies to a Symbol property:

```javascript
const key = Symbol("getName");

user[key] = getName;

user[key](); // John
```

A Symbol is simply a unique property key. It does not have any special behavior regarding `this`.

**Important distinction:**

```javascript
const fn = user[key];

fn(); // this is undefined in strict mode
```

When we extract the function into a variable, the method invocation relationship is lost.

## **3. What is the difference between&#x20;**`obj || globalThis`**&#x20;and&#x20;**`obj ?? globalThis`**?**

Both provide a fallback value, but their conditions are different.

\| Value of `obj` | `obj || globalThis` | `obj ?? globalThis` |\
\|---|---|---|\
\| `null` | globalThis | globalThis |\
\| `undefined` | globalThis | globalThis |\
\| `0` | globalThis | 0 |\
\| `false` | globalThis | false |\
\| `""` | globalThis | "" |\
\| `{}` |  |  |

**Using OR (**`||`**):**

Returns the right-hand value whenever the left-hand value is falsy.

```javascript
console.log(0 || "default");      // default
console.log(false || "default"); // default
console.log("" || "default");    // default
```

**Using Nullish Coalescing (**`??`**):**

Returns the right-hand value only when the left-hand value is `null` or `undefined`.

```javascript
console.log(0 ?? "default");          // 0
console.log(false ?? "default");     // false
console.log("" ?? "default");       // ""
console.log(null ?? "default");     // default
```

**Interview answer:** `||` checks all falsy values, whereas `??` checks only `null` and `undefined`. For a `call()` implementation, `??` is more appropriate when preserving falsy context values.

## **4. Why is&#x20;**`try...finally`**&#x20;important in this implementation?**

It guarantees that the temporary property is removed even if the target function throws an error.

Without `finally`:

```javascript
function test() {
  throw new Error("Something went wrong");
}

const key = Symbol("fn");

const user = {};

user[key] = test;

user[key](); // Throws an error.

// This statement never executes.
delete user[key];
```

With `finally`:

```javascript
const key = Symbol("fn");

const user = {};

user[key] = test;

try {
  user[key]();
} finally {
  delete user[key];
}
```

Even when `test()` throws, the cleanup executes.

**Real-world scenario:** When temporarily modifying an object, resource, or state, cleanup should happen regardless of whether the operation succeeds or fails.

## **5. What happens when the target function is an arrow function?**

Arrow functions do not have their own `this`.

They inherit `this` lexically from their surrounding scope.

Therefore, attaching an arrow function to an object does not change its `this`.

```javascript
const user = {
  name: "John"
};

const arrowFunction = () => {
  return this.name;
};

user.fn = arrowFunction;

console.log(user.fn()); 
// Does not return "John".
```

Compare with a regular function:

```javascript
function regularFunction() {
  return this.name;
}

user.fn = regularFunction;

console.log(user.fn()); // John
```

**Interview answer:** `call()`, `apply()`, and `bind()` cannot change an arrow function's lexical `this`.

## **6. Can this implementation work with a frozen object? Why or why not?**

No. `Object.freeze()` prevents adding, deleting, or changing properties on an object.

```javascript
const user = Object.freeze({
  name: "John"
});

const key = Symbol("fn");

user[key] = function() {
  return this.name;
};
```

In non-strict mode, the assignment generally fails silently. In strict mode, it throws a `TypeError`.

Our polyfill requires adding and deleting a temporary property, so it cannot work with frozen objects.

**Alternative:** Native `call()` does not need to modify the target object.

```javascript
function greet() {
  return this.name;
}

const user = Object.freeze({
  name: "John"
});

console.log(greet.call(user)); // John
```

## **7. How does native&#x20;**`call()`**&#x20;handle primitive values?**

Native `call()` handles primitive `this` values differently depending on whether the target function is in strict mode.

### **Non-strict function**

Primitive values are converted into wrapper objects.

```javascript
function showThis() {
  return typeof this;
}

console.log(showThis.call(10));     // object
console.log(showThis.call("John")); // object
console.log(showThis.call(true));   // object
```

### **Strict-mode function**

Primitive values are preserved.

```javascript
"use strict";

function showThis() {
  return typeof this;
}

console.log(showThis.call(10));     // number
console.log(showThis.call("John")); // string
console.log(showThis.call(true));   // boolean
```

### **Null and undefined**

```javascript
function showThis() {
  return this;
}
```

- In strict mode, `null` remains `null` and `undefined` remains `undefined`.
- In non-strict mode, both are replaced with the global `this` value.

**Interview answer:** Native `call()` preserves primitive `this` values in strict mode and boxes them into objects in non-strict mode. Nullish values are also handled differently depending on strictness.

## **8. Does&#x20;**`call()`**&#x20;change the original function permanently?**

No. `call()` only controls the `this` value for that particular invocation.

```javascript
const user1 = { name: "John" };
const user2 = { name: "David" };

function greet() {
  return this.name;
}

console.log(greet.call(user1)); // John
console.log(greet.call(user2)); // David
```

The original function remains unchanged.

Each invocation can use a different context.

**Compare with&#x20;**`bind()`**:**

```javascript
const boundGreet = greet.bind(user1);

console.log(boundGreet()); // John
```

`bind()` returns a new function with a permanently bound `this` (for ordinary calls).

## **9. What happens if the function returns a Promise?**

`call()` immediately invokes the function and returns whatever the function returns.

If the function returns a Promise, `call()` returns that Promise.

```javascript
const user = {
  name: "John"
};

async function getUser() {
  return {
    name: this.name
  };
}

const result = getUser.call(user);

console.log(result instanceof Promise); // true

result.then(data => {
  console.log(data); // { name: "John" }
});
```

Using our polyfill:

```javascript
const result = getUser.callPolyfill(user);

result.then(data => {
  console.log(data); // { name: "John" }
});
```

The polyfill does not need special Promise handling.

**Important:** `call()` does not wait for the Promise to resolve. It simply returns it.

## **10. Why can't this implementation fully reproduce native&#x20;**`call()`**&#x20;semantics?**

Our implementation uses a temporary Symbol property, which is a useful learning technique, but it has limitations.

| Limitation             | Explanation                                                                         |
| ---------------------- | ----------------------------------------------------------------------------------- |
| Frozen objects         | Cannot add temporary properties.                                                    |
| Non-extensible objects | Cannot add new properties.                                                          |
| Strict mode            | Must preserve primitive and nullish `this` values correctly.                        |
| Arrow functions        | Cannot override lexical `this`.                                                     |
| Proxies                | Property operations can trigger traps or throw errors.                              |
| Global context         | `globalThis` is not an exact replacement for native nullish handling in every case. |
| Property operations    | Adding and deleting properties can have observable side effects.                    |

Native `call()` invokes the function using the language's internal function invocation semantics. It does not need to modify the target object.

**Senior interview answer:**

A temporary Symbol property is an educational way to simulate `call()` by exploiting JavaScript's method invocation rules. However, it is not a complete polyfill because native `call()` handles `this` binding internally and does not depend on adding properties to the target object. Therefore, native `call()` supports cases such as frozen objects and correctly handles strict-mode and non-strict-mode `this` semantics.

## **Quick revision – 10 concepts**

\| Concept | Remember |\
\|---|---|\
\| Temporary property | Makes function an object method |\
\| Symbol | Unique property key |\
\| Method invocation | Determines regular function's `this` |\
\| `||` | Checks all falsy values |\
\| `??` | Checks null and undefined |\
\| `try...finally` | Guarantees cleanup |\
\| Arrow function | Lexical `this` |\
\| Frozen object | Cannot add/delete properties |\
\| Strict mode | Preserves primitive `this` |\
\| Promise return | Returned directly by `call()` |

## **Practice: Test your understanding**

**Interview knowledge check**

5/5 answered

**1. What does a regular function receive as \`this\` when invoked as \`obj.fn()\`?**

globalThis always

obj

undefined always

Incorrect – The object used for the method invocation becomes this.

**2. Which operator preserves 0, false, and empty string?**

||

??

!

Correct – Nullish coalescing falls back only for null and undefined.

**3. Can call() change an arrow function's this?**

Yes

No

Only in strict mode

Correct – Arrow functions use lexical this.

**4. Why use finally in the polyfill?**

To retry the function

To guarantee cleanup

To convert errors to Promises

Correct – Finally executes whether the function succeeds or throws.

**5. What happens when native call() invokes a strict function with 10 as thisArg?**

this becomes a Number object

this remains the primitive number 10

this becomes globalThis

Correct – Strict functions preserve the supplied primitive this value.

# **4/5 correct**

Try again

# **Implementing&#x20;**`applyPolyfill()`**&#x20;in JavaScript**

Both `call()` and `apply()` are used to invoke a function with a specific `this` value.

The main difference is **how arguments are passed**:

- `call()` accepts arguments individually.
- `apply()` accepts arguments as an array or array-like object.

We will implement `applyPolyfill()` using the same temporary Symbol property technique.

## **1. Implement&#x20;**`applyPolyfill()`

```javascript
Function.prototype.applyPolyfill = function(context, args) {
  if (typeof this !== "function") {
    throw new TypeError("applyPolyfill must be called on a function");
  }

  // Handle null and undefined.
  const target = context == null
    ? globalThis
    : Object(context);

  // Create a unique property.
  const uniqueKey = Symbol("temporaryFunction");

  // Attach the function to the target object.
  Object.defineProperty(target, uniqueKey, {
    value: this,
    configurable: true
  });

  try {
    // Spread the arguments array-like object.
    return target[uniqueKey](
      ...(args == null ? [] : Array.from(args))
    );
  } finally {
    // Always remove the temporary property.
    delete target[uniqueKey];
  }
};
```

**Note:** This is an educational approximation, not a complete native `apply()` polyfill. It has the same strict-mode, global-context, and object-modification limitations discussed for `callPolyfill()`.

## **2. Understand the execution**

Consider this example:

```javascript
function calculateTotal(price, tax, discount) {
  return {
    product: this.name,
    total: price + price * tax - discount
  };
}

const product = {
  name: "Laptop"
};

const result = calculateTotal.applyPolyfill(
  product,
  [1000, 0.10, 50]
);

console.log(result);
```

Output:

```javascript
{
  product: "Laptop",
  total: 1050
}
```

Execution flow:

**calculateTotal.applyPolyfill(product, [1000, 0.10, 50])**

Create unique Symbol property

Attach calculateTotal to product

Invoke with product as `this` and spread arguments

Delete temporary Symbol property

Return result

## **3. Compare&#x20;**`callPolyfill()`**&#x20;and&#x20;**`applyPolyfill()`

### **Implementation comparison**

**callPolyfill**

```javascript
Function.prototype.callPolyfill = function(context, ...args) {
  const target = context == null
    ? globalThis
    : Object(context);

  const key = Symbol("fn");

  Object.defineProperty(target, key, {
    value: this,
    configurable: true
  });

  try {
    return target[key](...args);
  } finally {
    delete target[key];
  }
};
```

**applyPolyfill**

```javascript
Function.prototype.applyPolyfill = function(context, args) {
  const target = context == null
    ? globalThis
    : Object(context);

  const key = Symbol("fn");

  Object.defineProperty(target, key, {
    value: this,
    configurable: true
  });

  try {
    return target[key](
      ...(args == null ? [] : Array.from(args))
    );
  } finally {
    delete target[key];
  }
};
```

### **Feature comparison**

| Feature         | `call()`         | `apply()`       |
| --------------- | ---------------- | --------------- |
| Invocation      | Immediate        | Immediate       |
| Context         | First argument   | First argument  |
| Arguments       | Individual       | Array-like      |
| Rest parameters | Yes, in polyfill | No              |
| Spread operator | Used internally  | Used internally |
| Return value    | Function result  | Function result |
| Cleanup         | `finally`        | `finally`       |

## **4. Same function using all three methods**

```javascript
function introduce(city, country) {
  return `${this.name} lives in ${city}, ${country}`;
}

const user = {
  name: "John"
};

// Native call()
console.log(
  introduce.call(user, "Pune", "India")
);

// Native apply()
console.log(
  introduce.apply(user, ["Pune", "India"])
);

// Native bind()
const boundIntroduce = introduce.bind(user, "Pune");

console.log(
  boundIntroduce("India")
);
```

Output for all three:

```plaintext
John lives in Pune, India
```

The difference is how the function is invoked and whether a new function is returned.

## **5. Real-world use cases**

**Use case 1: Finding maximum value**

```javascript
const numbers = [10, 20, 30, 40, 50];

const maximum = Math.max.apply(null, numbers);

console.log(maximum); // 50
```

Modern alternative:

```javascript
const maximum = Math.max(...numbers);
```

**Use case 2: Borrowing array methods**

```javascript
const arrayLike = {
  0: "React",
  1: "JavaScript",
  2: "TypeScript",
  length: 3
};

const result = Array.prototype.join.apply(
  arrayLike,
  [" | "]
);

console.log(result);
// React | JavaScript | TypeScript
```

Here, `apply()` allows us to use an array method on an array-like object.

**Use case 3: Reusing a function with different contexts**

```javascript
function getFullName() {
  return `${this.firstName} ${this.lastName}`;
}

const employee = {
  firstName: "John",
  lastName: "Smith"
};

const manager = {
  firstName: "David",
  lastName: "Brown"
};

console.log(getFullName.apply(employee)); // John Smith
console.log(getFullName.apply(manager));  // David Brown
```

## **6. Important interview edge cases**

| Scenario                    | Expected behavior                 |
| --------------------------- | --------------------------------- |
| `args` is `null`            | No arguments passed               |
| `args` is `undefined`       | No arguments passed               |
| `args` is `[]`              | No arguments passed               |
| `args` is an array          | Elements passed individually      |
| `args` is array-like        | Elements passed individually      |
| Target is an arrow function | Lexical `this` remains unchanged  |
| Target object is frozen     | Temporary property approach fails |
| Function throws             | `finally` performs cleanup        |

One important distinction: native `apply()` accepts array-like values, not just arrays.

For example:

```javascript
function display(a, b) {
  return `${a} - ${b}`;
}

const values = {
  0: "React",
  1: "Node",
  length: 2
};

console.log(display.apply(null, values));
// React - Node
```

Our implementation supports this example through `Array.from()`.

## **7. Senior JavaScript interview questions**

1. What is the difference between `call()` and `apply()`?
2. Why does `apply()` accept array-like objects?
3. Why do we use `Array.from(args)` in our implementation?
4. What happens if `args` is `null` or `undefined`?
5. Can `apply()` invoke an arrow function with a different `this`?
6. Why does our temporary Symbol approach fail with frozen objects?
7. What happens if the target function throws an exception?
8. What is the difference between `apply()` and the spread operator?
9. Why would you use `Math.max.apply(null, numbers)`?
10. Does `apply()` modify the original function?

## **8. Test your understanding**

**Apply polyfill quiz**

5/5 answered

**1. Which method accepts arguments as an array-like object?**

call()

apply()

bind()

Correct — apply() accepts an array-like argument list.

**2. What does apply() return?**

Always a new function

The original function result

Always a Promise

Incorrect — apply() immediately invokes the function and returns its result.

**3. What happens when args is null in native apply()?**

Throws TypeError

No arguments are passed

Passes null as the first argument

Incorrect — Null and undefined are treated as an empty argument list.

**4. Can apply() change an arrow function's this?**

Yes

No

Only with Symbol

Incorrect — Arrow functions use lexical this.

**5. Why use finally in applyPolyfill()?**

To execute twice

To guarantee temporary property cleanup

To convert arguments to arrays

Correct — Finally executes even when the target function throws.

# **2/5 correct**

Try again

**Remember for interviews:**

- `call()` → arguments individually.
- `apply()` → arguments as an array-like object.
- `bind()` → returns a new function with preset context and optional arguments.

All three invoke or prepare a function with a specified `this`, but their invocation behavior is different.
