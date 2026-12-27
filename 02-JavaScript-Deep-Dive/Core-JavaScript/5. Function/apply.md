***apply.md***

The code you've provided demonstrates different implementations of `apply`, including creating custom versions of `myapply` and `myOwnApply`. Let's break down each part and analyze how they work.

### 1. **Custom `myapply` Implementation**

```javascript
Function.prototype.myapply = function (obj = {}, args = []) {
  let fn = this;
  if (typeof fn !== "function") {
    throw new Error("Invalid function provided for binding.");
  }
  
  let randomProp = Math.random();
  while (obj[randomProp] !== undefined) {
    randomProp = Math.random();
  }

  obj[randomProp] = this;
  let result = obj[randomProp](...args);
  delete obj[randomProp];
  return result;
};
```

- This is a custom implementation of `apply`.
- The `myapply` method assigns a temporary property (`randomProp`) to the `obj` to avoid overwriting any existing properties.
- It calls the function (`this` in the context of `myapply`) with the provided context (`obj`) and arguments (`args`), then removes the temporary property.

#### Example Usage

```javascript
let getName = function (city, age) {
  let res = {
    fullname: `${this.firstname} ${this.lastname}`,
    city: city,
    age: age,
  };
  console.log(res);
};

let name = {
  firstname: "shubham",
  lastname: "gupta",
};

getName.myapply(name, ["Delhi", 26]);
// Output: { fullname: 'shubham gupta', city: 'Delhi', age: 26 }
```

This example creates a `getName` function that expects a `city` and `age` as arguments. The custom `myapply` correctly sets the `this` context to `name` and prints the result.

---

### 2. **Using `apply` with Arrays**

```javascript
const array = ["a", "b"];
const elements = [0, 1, 2];

// Using the built-in apply
array.push.apply(array, elements);  // ["a", "b", 0, 1, 2"]
console.info(array);

// Using spread operator (modern alternative)
array.push(...elements);  // ["a", "b", 0, 1, 2"]
console.info(array);
```

Both of these methods are used to append elements of one array (`elements`) to another array (`array`).

- The first example uses `apply` to invoke the `push` method with the arguments spread into it.
- The second example uses the ES6 spread syntax (`...`), which is cleaner and more readable. The result is the same in both cases.

---

### 3. **Custom `myApply` Implementation**

```javascript
Function.prototype.myApply = function (context, args) {
  if (typeof this !== "function") {
    throw new Error(this, "invalid call");
  }
  if (!Array.isArray(args)) {
    throw new TypeError("arguments are not in array");
  }
  context.fnc = this;
  context.fnc(...args);
};
```

- This implementation creates a temporary `fnc` property on the `context` and calls it with the arguments provided in `args`.
- After calling the function, it does not delete the temporary `fnc` property, which is something that is usually done in the standard `apply` function.

#### Example Usage

```javascript
const objIntro = {
  name: "rahul",
  city: "gwalior",
};

function sayIntro(company, place) {
  console.log(
    `name is ${this.name}, place is ${this.city} and company is ${company} and work place is ${place}`
  );
}

sayIntro.myApply(objIntro, ["cognizant", "gurgaon"]);
// Output: name is rahul, place is gwalior and company is cognizant and work place is gurgaon
```

Here, we use the custom `myApply` to change the context (`this`) inside `sayIntro`. The `this` inside `sayIntro` now refers to `objIntro`, and it outputs the expected values.

---

### 4. **Alternative Custom `myOwnApply` Implementation**

```javascript
function myOwnApply(context, args) {
  if (typeof context !== "object") {
    throw new TypeError("Context must be an object");
  }

  if (!Array.isArray(args)) {
    throw new TypeError("Args must be an array");
  }

  context.fn = this;
  context.fn(...args);
  delete context.fn;
}
```

- This implementation is very similar to the first custom `myApply`, but here, the function is executed on `context.fn`, and after the execution, the temporary `fn` property is deleted from `context`.
- It first ensures that `context` is an object and `args` is an array, throwing appropriate errors if not.

#### Example Usage

```javascript
const myFunction = function (a, b) {
  console.log(this.name, a, b);
};

const context = { name: "My Context" };
const args = [1, 2];

myOwnApply.call(myFunction, context, args);
// Output: "My Context 1 2"
```

Here, the `myOwnApply` function successfully calls `myFunction` with the provided `context` and `args`, resulting in the expected output.

---

### Conclusion

- The code implements custom versions of the `apply` method in multiple ways, such as `myapply`, `myApply`, and `myOwnApply`. These implementations ensure that the function can be executed in a different context while passing arguments dynamically.
- The `apply` method is essential for invoking a function with a specific `this` context and an array of arguments.
- The difference in these custom implementations is mostly in how temporary properties are handled (like `fn` or `randomProp`), but the core functionality remains the same—allowing the function to execute with a different context and arguments.

Let me know if you'd like more details on any part of the implementation!

**********************

# **JavaScript&#x20;**`apply()`**&#x20;– Complete Explanation and Custom Implementation**

The `apply()` method is an important JavaScript interview topic. It tests your understanding of:

1. `this` keyword and execution context.
2. `call()`, `apply()`, and `bind()`.
3. Function prototype methods.
4. Function invocation and argument handling.
5. Object references and temporary properties.
6. Higher-order functions and method borrowing.

Let's understand the built-in method first, then implement our own version.

## **1. What is&#x20;**`apply()`**?**

JavaScript's `apply()` method allows us to invoke a function with a specific `this` value and arguments supplied as an array or array-like object.

**Syntax:**

```javascript
functionName.apply(thisArg, argsArray);
```

- `thisArg`: Object to be used as `this` inside the function.
- `argsArray`: Array or array-like object containing arguments.

Example:

```javascript
function getUserDetails(city, age) {
  console.log(
    `${this.name} lives in ${city} and is ${age} years old.`
  );
}

const user = {
  name: "Sudhir"
};

getUserDetails.apply(user, ["Pune", 30]);
```

Output:

```plaintext
Sudhir lives in Pune and is 30 years old.
```

Here, `this` inside `getUserDetails()` refers to `user`.

Without `apply()`, the value of `this` would depend on how the function is invoked.

## **2. Difference between&#x20;**`call()`**,&#x20;**`apply()`**&#x20;and&#x20;**`bind()`

These three methods allow you to control the `this` context of a regular function.

```javascript
function introduce(city, country) {
  console.log(
    `${this.name} lives in ${city}, ${country}`
  );
}

const user = {
  name: "Sudhir"
};
```

### **Using call()**

Arguments are passed individually.

```javascript
introduce.call(user, "Pune", "India");
```

### **Using apply()**

Arguments are passed as an array or array-like object.

```javascript
introduce.apply(user, ["Pune", "India"]);
```

### **Using bind()**

Returns a new function without immediately executing the original function.

```javascript
const introduceUser = introduce.bind(user, "Pune", "India");

introduceUser();
```

Comparison:

| Feature              | call()          | apply()         | bind()       |
| -------------------- | --------------- | --------------- | ------------ |
| Executes immediately | Yes             | Yes             | No           |
| Sets `this`          | Yes             | Yes             | Yes          |
| Arguments            | Individual      | Array-like      | Individual   |
| Returns              | Function result | Function result | New function |

## **3. Understanding your first custom&#x20;**`myapply()`**&#x20;implementation**

Your implementation:

```javascript
Function.prototype.myapply = function(obj = {}, args = []) {
  let fn = this;

  if (typeof fn !== "function") {
    throw new Error("Invalid function provided for binding.");
  }

  let randomProp = Math.random();

  while (obj[randomProp] !== undefined) {
    randomProp = Math.random();
  }

  obj[randomProp] = this;

  let result = obj[randomProp](...args);

  delete obj[randomProp];

  return result;
};
```

Let's understand the important logic.

### **Step 1: Why use Function.prototype?**

```javascript
Function.prototype.myapply = function(obj = {}, args = []) {
```

All ordinary JavaScript functions inherit from `Function.prototype`.

Therefore, adding `myapply()` to `Function.prototype` makes it available to functions.

```javascript
function greet() {
  console.log("Hello");
}

greet.myapply();
```

### **Step 2: Understand&#x20;**`this`

```javascript
let fn = this;
```

Inside `myapply()`, `this` refers to the function on which the method was called.

For example:

```javascript
function greet() {
  console.log("Hello");
}

greet.myapply({});
```

Here:

```javascript
this === greet;
```

### **Step 3: Create a temporary property**

```javascript
obj[randomProp] = this;
```

Suppose:

```javascript
const user = {
  name: "Sudhir"
};
```

The temporary object becomes conceptually:

```javascript
{
  name: "Sudhir",
  temporaryFunction: greet
}
```

### **Step 4: Execute the function using the object**

```javascript
let result = obj[randomProp](...args);
```

This is the most important line.

When a regular function is called as an object method:

```javascript
obj.someFunction();
```

`this` inside `someFunction` refers to `obj`.

Therefore, calling the function through a temporary property changes its `this` context.

### **Step 5: Remove the temporary property**

```javascript
delete obj[randomProp];
```

After execution, the temporary property is removed.

### **Important problems with this implementation**

Although the concept is useful for interviews, this implementation has some issues:

- `Math.random()` is not a reliable collision-proof property key generator.
- If the original function throws an error, the temporary property is never deleted.
- It does not correctly normalize `null` or primitive contexts.
- It does not support all built-in `apply()` argument semantics.
- Adding custom methods to `Function.prototype` can cause naming conflicts.

We can improve it using `try...finally`.

## **4. Improved custom implementation of apply()**

```javascript
Function.prototype.myApply = function(context, args) {
  if (typeof this !== "function") {
    throw new TypeError("Target must be a function");
  }

  if (args != null && typeof args !== "object") {
    throw new TypeError("Arguments must be array-like");
  }

  const target = context == null
    ? globalThis
    : Object(context);

  const fnKey = Symbol("fn");

  Object.defineProperty(target, fnKey, {
    value: this,
    configurable: true
  });

  try {
    return target[fnKey](...(args == null ? [] : Array.from(args)));
  } finally {
    delete target[fnKey];
  }
};
```

Recommended interview implementation

This is a simplified educational implementation for ordinary callable functions. It is not a complete replacement for native `apply()` in every JavaScript environment.

### **Why use Symbol()?**

```javascript
const fnKey = Symbol("fn");
```

Symbols create unique property keys.

For example:

```javascript
const key1 = Symbol("fn");
const key2 = Symbol("fn");

console.log(key1 === key2); // false
```

This avoids accidental collisions with normal string property names.

### **Why use Object(context)?**

```javascript
const target = context == null
  ? globalThis
  : Object(context);
```

JavaScript's native `apply()` handles contexts differently depending on strict mode.

For ordinary functions:

- `null` and `undefined` become the global object in non-strict mode.
- `null` and `undefined` remain unchanged in strict mode.
- Primitive values are boxed in non-strict mode but remain primitive values in strict mode.

Our educational implementation approximates non-strict context behavior.

### **Why use try...finally?**

```javascript
try {
  return target[fnKey](...args);
} finally {
  delete target[fnKey];
}
```

Suppose the original function throws an error.

Without `finally`, the temporary property might remain on the object.

With `finally`, cleanup happens whether the function succeeds or throws.

## **5. Understanding your array example**

Your original code:

```javascript
const array = ["a", "b"];
const elements = [0, 1, 2];

array.push.apply(array, elements);

console.log(array);
```

Output:

```javascript
["a", "b", 0, 1, 2]
```

Let's understand the execution.

Normally:

```javascript
array.push(0, 1, 2);
```

But `apply()` lets us provide the arguments as an array:

```javascript
array.push.apply(array, [0, 1, 2]);
```

The equivalent modern JavaScript syntax is:

```javascript
array.push(...elements);
```

Both append the elements to the existing array.

**Important:** `push()` modifies the original array and returns its new length.

```javascript
const result = array.push(10);

console.log(result); // 6
```

## **6. Understanding your second&#x20;**`myApply()`**&#x20;implementation**

Your implementation:

```javascript
Function.prototype.myApply = function(context, args) {
  if (typeof this !== "function") {
    throw new Error(this, "invalid call");
  }

  if (!Array.isArray(args)) {
    throw new TypeError("arguments are not in array");
  }

  context.fnc = this;
  context.fnc(...args);
};
```

There are several issues.

**Issue 1: Missing return statement**

```javascript
context.fnc(...args);
```

This executes the function but does not return its result.

**Issue 2: Temporary property is not deleted**

```javascript
context.fnc = this;
```

This permanently modifies the original context object.

**Issue 3: Null context**

```javascript
context.fnc = this;
```

This fails when `context` is `null` or `undefined`.

**Issue 4: Array-only validation**

Native `apply()` also accepts array-like objects.

For example:

```javascript
function display(a, b) {
  console.log(a, b);
}

display.apply(null, {
  0: "Hello",
  1: "World",
  length: 2
});
```

Output:

```plaintext
Hello World
```

Therefore, `Array.isArray(args)` is stricter than native `apply()`.

## **7. Understanding your&#x20;**`myOwnApply()`**&#x20;implementation**

Your implementation:

```javascript
function myOwnApply(context, args) {
  if (typeof context !== "object") {
    throw new TypeError("Context must be an object");
  }

  if (!Array.isArray(args)) {
    throw new TypeError("Args must be an array");
  }

  context.fn = this;
  context.fn(...args);
  delete context.fn;
}
```

Example:

```javascript
const myFunction = function(a, b) {
  console.log(this.name, a, b);
};

const context = {
  name: "My Context"
};

myFunction.myOwnApply = myOwnApply;

myFunction.myOwnApply(context, [1, 2]);
```

However, there is a distinction in how your example invokes `myOwnApply`.

Your original example:

```javascript
myOwnApply.call(myFunction, context, args);
```

Here, `.call()` sets `this` inside `myOwnApply` to `myFunction`.

That is why this works:

```javascript
context.fn = this;
```

But the implementation still needs `try...finally` and a return statement to behave more reliably.

## **8. Real-world use cases**

### **A. Borrowing array methods**

You can use an array method on an array-like object.

```javascript
const arrayLike = {
  0: "React",
  1: "JavaScript",
  length: 2
};

const result = Array.prototype.join.apply(
  arrayLike,
  [" - "]
);

console.log(result); // React - JavaScript
```

### **B. Finding the maximum number**

```javascript
const numbers = [10, 50, 30, 90, 20];

const maximum = Math.max.apply(null, numbers);

console.log(maximum); // 90
```

Modern alternative:

```javascript
const maximum = Math.max(...numbers);
```

For very large arrays, avoid spreading all elements into a function call because argument-count limits can be reached.

### **C. Reusing a function with a different context**

```javascript
function getDetails(city, country) {
  return `${this.name} - ${city} - ${country}`;
}

const employee = {
  name: "Sudhir"
};

console.log(
  getDetails.apply(employee, ["Pune", "India"])
);
```

Output:

```plaintext
Sudhir - Pune - India
```

## **9. Senior-level interview questions**

**Interview practice**

0/8 reviewed

**1. Why is apply() different from calling a function normally?**

Show answer

**2. Why does obj.fn() change the value of this?**

Show answer

**3. Why use Symbol() in a custom apply implementation?**

Show answer

**4. Why is try...finally important?**

Show answer

**5. Does apply() modify the original context object?**

Show answer

**6. Can apply() accept an array-like object?**

Show answer

**7. Can apply() change this for an arrow function?**

Show answer

**8. What happens when apply() is called with null as context?**

Show answer

## **10. Final interview summary**

| Method    | Main purpose                                                      |
| --------- | ----------------------------------------------------------------- |
| `call()`  | Invoke function with specified `this` and individual arguments    |
| `apply()` | Invoke function with specified `this` and array-like arguments    |
| `bind()`  | Return a new function with a preset `this` and optional arguments |

**Remember these five important points:**

1. `apply()` executes a function immediately.
2. `this` depends on how a regular function is invoked.
3. Arguments are supplied as an array or array-like object.
4. Arrow functions do not accept dynamically assigned `this`.
5. Modern spread syntax often replaces `apply()` when working with arrays.

**Senior interview takeaway:** Be able to explain not just how to implement `apply()`, but why temporary properties change `this`, why cleanup is necessary, and why a hand-written polyfill cannot perfectly reproduce all native JavaScript semantics.
