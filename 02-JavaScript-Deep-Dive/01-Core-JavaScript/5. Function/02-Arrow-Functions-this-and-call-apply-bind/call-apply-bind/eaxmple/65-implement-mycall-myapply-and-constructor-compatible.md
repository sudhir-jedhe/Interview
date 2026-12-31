# **Implement **`myCall()`**, **`myApply()`**, and constructor-compatible **`myBind()`** from scratch**

These are common senior JavaScript interview questions because they test your understanding of:

1. `this` binding rules.
2. Function invocation and `this` context.
3. Rest parameters and spread syntax.
4. Closures and prototype inheritance.
5. Constructor behavior and `new.target`.

We'll implement all three methods, test edge cases, and discuss where simplified polyfills differ from native JavaScript.

## **1. Understand the native methods**

| Method    | Executes immediately? | Arguments                               | Returns         |
| --------- | --------------------- | --------------------------------------- | --------------- |
| `call()`  | Yes                   | Individual arguments                    | Function result |
| `apply()` | Yes                   | Array-like arguments                    | Function result |
| `bind()`  | No                    | Individual arguments, partially applied | New function    |

Example:

```js
function introduce(city, country) {
  return `${this.name} lives in ${city}, ${country}`;
}

const user = { name: "Alex" };

introduce.call(user, "Pune", "India");

introduce.apply(user, ["Pune", "India"]);

const boundIntroduce = introduce.bind(user, "Pune");

boundIntroduce("India");
```

## **2. Implement **`myCall()`

### **Approach**

JavaScript determines `this` from how a regular function is invoked.

If we temporarily attach the target function to the supplied object and invoke it as a method, that object becomes `this`.

For example:

```js
const user = {
  name: "Alex"
};

user.introduce = introduce;

user.introduce("Pune", "India");
```

Here, `this` refers to `user`.

We can use this behavior to implement `myCall()`.

### **Implementation**

```js
Function.prototype.myCall = function (context, ...args) {
  // Ensure this is a callable function.
  if (typeof this !== "function") {
    throw new TypeError("myCall must be called on a function");
  }

  // Simplified thisArg conversion.
  const receiver =
    context === null || context === undefined
      ? globalThis
      : Object(context);

  // Use a unique key to avoid overwriting an existing property.
  const fnKey = Symbol("temporaryFunction");

  receiver[fnKey] = this;

  try {
    return receiver[fnKey](...args);
  } finally {
    delete receiver[fnKey];
  }
};
```

### **Test it**

```js
function greet(city, country) {
  return `Hello, I am ${this.name} from ${city}, ${country}`;
}

const person = {
  name: "Sudhir"
};

const result = greet.myCall(person, "Pune", "India");

console.log(result);
// Hello, I am Sudhir from Pune, India
```

**Execution flow:**

1. `greet.myCall(person, ...)` makes `this` inside `myCall` refer to `greet`.
2. We create a unique temporary property on `person`.
3. We assign `greet` to that property.
4. Calling `person[fnKey](...)` makes `person` the invocation receiver.
5. We return the function result.
6. `finally` removes the temporary property, even if the function throws.

**Important limitation:** This is the classic property-based polyfill, not a perfect replacement for native `call()`. It boxes primitive receivers and uses `globalThis` for nullish receivers. Native `call()` preserves the supplied `thisArg` for strict functions, including primitives, `null`, and `undefined`. It also works with non-extensible objects without adding a temporary property. Exact native semantics require an intrinsic such as `Reflect.apply()`.

## **3. Implement **`myApply()`

The main difference from `myCall()` is how arguments are supplied.

- `myCall(context, arg1, arg2)`
- `myApply(context, [arg1, arg2])`

The second argument to native `apply()` can be any array-like object. It does not have to be an actual array.

```js
Function.prototype.myApply = function (context, args) {
  if (typeof this !== "function") {
    throw new TypeError("myApply must be called on a function");
  }

  const receiver =
    context === null || context === undefined
      ? globalThis
      : Object(context);

  const fnKey = Symbol("temporaryFunction");

  // null or undefined means no arguments.
  const actualArgs =
    args === null || args === undefined
      ? []
      : Array.from(
          { length: args.length },
          (_, index) => args[index]
        );

  receiver[fnKey] = this;

  try {
    return receiver[fnKey](...actualArgs);
  } finally {
    delete receiver[fnKey];
  }
};
```

### **Test with an array**

```js
function calculateTotal(price, tax, discount) {
  return price + tax - discount + this.extraCharge;
}

const order = {
  extraCharge: 10
};

const result = calculateTotal.myApply(order, [100, 18, 5]);

console.log(result);
// 123
```

### **Test with an array-like object**

```js
function displayDetails(name, age) {
  return `${this.company}: ${name}, ${age}`;
}

const employee = {
  company: "ABC Technologies"
};

const args = {
  0: "Alex",
  1: 30,
  length: 2
};

console.log(displayDetails.myApply(employee, args));
// ABC Technologies: Alex, 30
```

The `length` property makes `args` array-like.

**Interview point:** `apply()` accepts array-like arguments, not just arrays. For example, an object with numeric properties and a `length` property can be used.

## **4. Implement constructor-compatible **`myBind()`

This is the most important implementation because it tests closures, partial application, `this`, and constructor behavior.

### **First understand normal **`bind()`

```js
function Employee(name, role) {
  this.name = name;
  this.role = role;
}

const employee = {
  company: "ABC Technologies"
};

const BoundEmployee = Employee.bind(employee, "Alex");

const result = BoundEmployee("Developer");

console.log(employee);
// { company: "ABC Technologies", name: "Alex", role: "Developer" }
```

`bind()` returns a new function. It does not execute the original function immediately.

### **Constructor behavior**

Now consider:

```js
function Employee(name, role) {
  this.name = name;
  this.role = role;
}

const employee = {
  company: "ABC Technologies"
};

const BoundEmployee = Employee.bind(employee, "Alex");

const person = new BoundEmployee("Developer");

console.log(person.name); // Alex
console.log(person.role); // Developer
console.log(employee.name); // undefined
```

Why?

When a bound function is invoked using `new`:

- The bound `thisArg` is ignored.
- The constructor creates a new instance.
- Previously bound arguments are still applied.
- The new instance uses the original constructor's prototype.

We can use `new.target` and `Reflect.construct()` to reproduce this behavior.

### **Constructor-compatible implementation**

```js
Function.prototype.myBind = function (context, ...boundArgs) {
  if (typeof this !== "function") {
    throw new TypeError("myBind must be called on a function");
  }

  const originalFunction = this;

  function boundFunction(...laterArgs) {
    const allArgs = [...boundArgs, ...laterArgs];

    // Called with new: constructor invocation.
    if (new.target) {
      return Reflect.construct(
        originalFunction,
        allArgs,
        new.target === boundFunction
          ? originalFunction
          : new.target
      );
    }

    // Normal invocation: use the bound thisArg.
    return Reflect.apply(
      originalFunction,
      context,
      allArgs
    );
  }

  return boundFunction;
};
```

### **Test 1: Normal function invocation**

```js
function greet(city, country) {
  return `${this.name} lives in ${city}, ${country}`;
}

const user = {
  name: "Alex"
};

const boundGreet = greet.myBind(user, "Pune");

console.log(boundGreet("India"));
// Alex lives in Pune, India
```

### **Test 2: Partial application**

```js
function calculate(price, tax, discount) {
  return price + tax - discount;
}

const calculateWithTax = calculate.myBind(null, 1000, 180);

console.log(calculateWithTax(50));
// 1130
```

The first two arguments are pre-filled. The remaining argument is supplied when the bound function is called.

### **Test 3: Constructor invocation**

```js
function Employee(name, role) {
  this.name = name;
  this.role = role;
}

Employee.prototype.getDetails = function () {
  return `${this.name} - ${this.role}`;
};

const company = {
  name: "ABC Technologies"
};

const BoundEmployee = Employee.myBind(company, "Alex");

const employee = new BoundEmployee("Developer");

console.log(employee.name);
// Alex

console.log(employee.role);
// Developer

console.log(employee.getDetails());
// Alex - Developer

console.log(employee instanceof Employee);
// true

console.log(company.name);
// ABC Technologies
```

Notice that the original `company` object was not modified.

### **Test 4: Subclassing a bound constructor**

```js
function Employee(name) {
  this.name = name;
}

const BoundEmployee = Employee.myBind(null, "Alex");

class Manager extends BoundEmployee {
  constructor(department) {
    super();
    this.department = department;
  }
}

const manager = new Manager("Engineering");

console.log(manager.name);
// Alex

console.log(manager.department);
// Engineering

console.log(manager instanceof Manager);
// true

console.log(manager instanceof Employee);
// true
```

When a subclass invokes the bound constructor through `super()`, `new.target` is the subclass. Passing that `new.target` to `Reflect.construct()` preserves the subclass prototype.

One additional detail is needed to make the constructor behavior more complete: native bound constructors also support `instanceof` checks against the bound function.

Add this before `return boundFunction` in the implementation:

```text
Object.defineProperty(boundFunction, Symbol.hasInstance, {
  value(instance) {
    return instance instanceof originalFunction;
  }
});
```

Now test:

```js
function Employee(name) {
  this.name = name;
}

const BoundEmployee = Employee.myBind(null, "Alex");

const employee = new BoundEmployee();

console.log(employee instanceof Employee);
// true

console.log(employee instanceof BoundEmployee);
// true
```

## **5. Tricky interview test cases**

These cases are particularly useful for understanding the differences between the three implementations and native JavaScript.

### **Case 1: Repeated binding**

```js
function show() {
  return this.name;
}

const first = {
  name: "First"
};

const second = {
  name: "Second"
};

const bound1 = show.myBind(first);
const bound2 = bound1.myBind(second);

console.log(bound2());
// First
```

**Why?** Once a function is bound, another `bind()` cannot change its bound `this`.

### **Case 2: Bound arguments accumulate**

```js
function add(a, b, c) {
  return a + b + c;
}

const first = add.myBind(null, 10);
const second = first.myBind(null, 20);

console.log(second(30));
// 60
```

The first bound argument remains, and the second bind adds another argument.

### **Case 3: Arrow functions ignore **`this`** binding**

```js
const user = {
  name: "Alex"
};

const greet = () => {
  return this.name;
};

console.log(greet.myCall(user));
```

The result depends on the lexical environment where the arrow was created. In an ES module, top-level `this` is `undefined`, so accessing `this.name` throws a `TypeError`.

`call()`, `apply()`, and `bind()` cannot change an arrow function's lexical `this`.

### **Case 4: Strict versus non-strict functions**

```js
function strictFunction() {
  "use strict";
  return this;
}

console.log(strictFunction.call(null));
// null

console.log(strictFunction.call(100));
// 100
```

For a non-strict ordinary function, JavaScript converts a nullish `thisArg` to the global object and boxes primitive values.

Our property-based `myCall()` and `myApply()` implementations do not perfectly reproduce these strict-mode semantics.

### **Case 5: **`new`** overrides the bound **`this`

```js
function User(name) {
  this.name = name;
}

const existingUser = {
  name: "Existing"
};

const BoundUser = User.myBind(existingUser, "New User");

const result = new BoundUser();

console.log(result.name);
// New User

console.log(existingUser.name);
// Existing
```

Constructor invocation creates a new instance rather than using the bound object as `this`.

### **Case 6: Passing an array-like object to **`myApply()`

```js
function display(a, b) {
  return `${this.name}: ${a}, ${b}`;
}

const user = {
  name: "Alex"
};

const args = {
  0: "React",
  1: "JavaScript",
  length: 2
};

console.log(display.myApply(user, args));
// Alex: React, JavaScript
```

### **Case 7: Function throws an error**

```js
function test() {
  throw new Error("Something went wrong");
}

const user = {};

try {
  test.myCall(user);
} catch (error) {
  console.log(error.message);
}

console.log(Reflect.ownKeys(user));
// []
```

Our `finally` block removes the temporary function property even when the invoked function throws.

### **Case 8: Non-extensible object**

```js
const user = Object.freeze({
  name: "Alex"
});

function greet() {
  return this.name;
}

console.log(greet.call(user));
// Alex
```

Native `call()` works here. The property-based `myCall()` implementation will fail because it cannot add a temporary property to the frozen object.

## **6. Comparison of all three implementations**

| Feature                      | `myCall()`           | `myApply()`          | `myBind()`              |
| ---------------------------- | -------------------- | -------------------- | ----------------------- |
| Immediate execution          | Yes                  | Yes                  | No                      |
| Argument handling            | Rest parameters      | Array-like           | Bound + later arguments |
| Returns function result      | Yes                  | Yes                  | No, returns function    |
| Supports partial application | No                   | No                   | Yes                     |
| Constructor behavior         | Normal function call | Normal function call | Yes, using `new`        |
| Uses temporary property      | Yes                  | Yes                  | No                      |
| Uses `Reflect.construct`     | No                   | No                   | Yes                     |

## **7. Production-quality considerations**

There are some important differences between an interview polyfill and a fully native-compatible implementation.

| Concern                      | Our implementation                                         | Native behavior                            |
| ---------------------------- | ---------------------------------------------------------- | ------------------------------------------ |
| Strict `this` semantics      | Not fully supported by property-based call/apply           | Fully supported                            |
| Frozen objects               | Temporary property fails                                   | Works                                      |
| Existing property collisions | Symbol reduces collision risk                              | No temporary property                      |
| Arrow function binding       | Cannot change lexical `this`                               | Cannot change lexical `this`               |
| Bound constructor            | Supported                                                  | Supported                                  |
| Bound function `instanceof`  | Supported with `Symbol.hasInstance`                        | Supported                                  |
| Non-constructible target     | `new` ultimately throws, but wrapper remains constructible | Bound function itself is non-constructible |

Also, native `bind()` preserves important function metadata and has special internal behavior. A complete native polyfill is more complicated than these educational implementations.

**A useful implementation rule:** use `Object.defineProperty()` when installing your custom methods on `Function.prototype`, so they are non-enumerable rather than adding enumerable properties to every function.

```text
Object.defineProperty(Function.prototype, "myCall", {
  value: function (context, ...args) {
    // Implementation
  },
  writable: true,
  configurable: true
});
```

For production application code, use native `call()`, `apply()`, `bind()`, or `Reflect.apply()` rather than custom prototype modifications.

## **8. Senior JavaScript interview questions**

**Test your understanding**

5/5 answered

**1. What is the main difference between call() and apply()?**

They use different this-binding rules

They differ in how arguments are passed

apply() returns a new function

call() supports constructors only

**Correct**

Both invoke immediately. call() accepts individual arguments; apply() accepts an array-like argument list.

**2. What happens when a bound function is invoked using new?**

The bound thisArg is used

The bound arguments are discarded

The bound thisArg is ignored, but bound arguments remain

The constructor always throws

**Incorrect — The bound thisArg is ignored, but bound arguments remain**

Constructor invocation creates a new instance. The bound thisArg is ignored, while pre-filled arguments are retained.

**3. Can bind() change the this value of an arrow function?**

Yes, always

Only when called with new

No, arrow functions use lexical this

Only in strict mode

**Incorrect — No, arrow functions use lexical this**

Arrow functions do not have their own this binding.

**4. Why use finally in the property-based myCall() implementation?**

To initialize this

To clean up the temporary property even if the function throws

To make the function asynchronous

To preserve the prototype

**Incorrect — To clean up the temporary property even if the function throws**

The temporary property must be removed on both successful and exceptional execution.

**5. What does Reflect.construct() help implement in myBind()?**

Argument validation

Prototype-safe constructor invocation

Array-like conversion

Lexical this

**Incorrect — Prototype-safe constructor invocation**

Reflect.construct() invokes the target as a constructor and allows control over newTarget.

Check answers

**Score: 1 / 5**

Retry quiz

## **9. Interview-ready explanation**

You can explain your implementation like this:

> `call()`, `apply()`, and `bind()` are used to control the `this` value of a regular function. I can implement simplified versions of `call()` and `apply()` by temporarily attaching the target function to the supplied object and invoking it as a method. I use a unique Symbol to avoid property collisions and a finally block to clean up.
>
> For `bind()`, I return a new function that closes over the original function, bound `this`, and pre-filled arguments. To support constructor invocation, I check `new.target` and use `Reflect.construct()`. This ensures that the bound `this` is ignored during construction while preserving the bound arguments and prototype behavior.

**Recommended next topic:** Implement `Array.prototype.map()`, `filter()`, `reduce()`, and `flat()` from scratch, including polyfill edge cases and tricky interview tests.

