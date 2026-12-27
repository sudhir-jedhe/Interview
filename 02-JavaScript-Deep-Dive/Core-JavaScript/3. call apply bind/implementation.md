***implementation.md***

```js
// myCall implementation
Function.prototype.myCall = function(thisContext, ...args) {
    const fn = this;
    const key = Symbol(); // Creating a unique key to avoid property name collision
    thisContext[key] = fn;
    const result = thisContext[key](...args);
    delete thisContext[key]; // Clean up to avoid memory leaks
    return result;
};

// myApply implementation
Function.prototype.myApply = function(thisContext, args) {
    const fn = this;
    const key = Symbol(); // Creating a unique key to avoid property name collision
    thisContext[key] = fn;
    const result = thisContext[key](...args);
    delete thisContext[key]; // Clean up to avoid memory leaks
    return result;
};

// myBind implementation
Function.prototype.myBind = function(thisContext, ...args) {
    const fn = this;
    return function(...innerArgs) {
        return fn.myApply(thisContext, args.concat(innerArgs));
    };
};

/******************************** */

// Polyfill for Function.prototype.call
if (!Function.prototype.call) {
    Function.prototype.call = function(thisArg, ...args) {
        thisArg = thisArg || window;
        const uniqueID = 'call_' + Date.now();
        thisArg[uniqueID] = this;
        const result = thisArg[uniqueID](...args);
        delete thisArg[uniqueID];
        return result;
    };
}

// Polyfill for Function.prototype.apply
if (!Function.prototype.apply) {
    Function.prototype.apply = function(thisArg, argsArray) {
        thisArg = thisArg || window;
        const uniqueID = 'apply_' + Date.now();
        thisArg[uniqueID] = this;
        let result;
        if (Array.isArray(argsArray)) {
            result = thisArg[uniqueID](...argsArray);
        } else {
            result = thisArg[uniqueID]();
        }
        delete thisArg[uniqueID];
        return result;
    };
}

// Polyfill for Function.prototype.bind
if (!Function.prototype.bind) {
    Function.prototype.bind = function(thisArg, ...fixedArgs) {
        const originalFunc = this;
        return function(...args) {
            return originalFunc.apply(thisArg, [...fixedArgs, ...args]);
        };
    };
}

// Example usage of polyfilled methods
function greet(message) {
    console.log(`${message}, ${this.name}!`);
}

const person = { name: 'Alice' };

// Using polyfilled call
greet.call(person, 'Hello'); // Output: "Hello, Alice!"

// Using polyfilled apply
greet.apply(person, ['Hi']); // Output: "Hi, Alice!"

// Using polyfilled bind
const greetMorning = greet.bind(person, 'Good morning');
greetMorning(); // Output: "Good morning, Alice!"
```

******************

Implementing myCall(), myApply(), and myBind() — Code Review and Corrected Polyfills
Your implementations demonstrate the right basic approach: temporarily attach the function to the target object, invoke it as a method, and remove the temporary property.

However, there are several important edge cases that your current implementations do not handle.

For a senior JavaScript interview, I would improve them in the following areas:

1. null and undefined context handling.
2. Primitive this values.
3. Cleanup when the function throws an exception.
4. apply() with array-like arguments.
5. Arrow functions and lexical this.
6. Constructor-compatible bind().
7. Strict-mode behavior and non-enumerable temporary properties.
Let's review them one by one.
8. Review of your myCall() implementation
Your implementation:
Function.prototype.myCall = function(thisContext, ...args) {
  const fn = this;
  const key = Symbol();

  thisContext[key] = fn;

  const result = thisContext[key](...args);

  delete thisContext[key];

  return result;
};

Problems
Problem Explanation
null / undefined Cannot directly assign a property to null or undefined
Primitive context Strings and numbers cannot reliably receive temporary properties
Exception handling If the function throws, cleanup never happens
Arrow functions Temporary method invocation cannot change lexical this
Invalid receiver Should throw if myCall() is invoked on a non-callable receiver
Strict-mode semantics Must distinguish strict and non-strict target functions
Corrected educational implementation
Function.prototype.myCall = function (thisArg, ...args) {
  if (typeof this !== "function") {
    throw new TypeError("myCall must be called on a function");
  }

  const fn = this;

  // Convert null/undefined and primitive contexts.
  const context =
    thisArg == null ? globalThis : Object(thisArg);

  const key = Symbol("fn");

  Object.defineProperty(context, key, {
    value: fn,
    configurable: true
  });

  try {
    return context[key](...args);
  } finally {
    delete context[key];
  }
};

Important limitation: This is an educational implementation, not a fully specification-compatible polyfill. In particular, using globalThis for nullish contexts does not reproduce strict versus non-strict target-function behavior. We'll address that distinction below.
Example
function greet(city) {
  console.log(`${this.name} lives in ${city}`);
}

const user = {
  name: "Alex"
};

greet.myCall(user, "Pune");

// Alex lives in Pune

1. Review of your myApply() implementation
Your implementation:
Function.prototype.myApply = function(thisContext, args) {
  const fn = this;
  const key = Symbol();

  thisContext[key] = fn;

  const result = thisContext[key](...args);

  delete thisContext[key];

  return result;
};

Problems
Problem 1: apply() accepts array-like objects, not just arrays or iterables.

Native apply() accepts an array-like object containing length and indexed properties.
function display(a, b) {
  console.log(a, b);
}

const values = {
  0: "React",
  1: "JavaScript",
  length: 2
};

display.apply(null, values);
// React JavaScript

Your implementation uses spread syntax:
fn(...args);

Spread requires an iterable. The object above is array-like but not iterable.

Problem 2: null and undefined arguments

Native apply() treats a nullish argument list as an empty list.
function greet() {
  console.log("Hello");
}

greet.apply(null, null);
// Hello

Problem 3: Cleanup on errors

The same exception-cleanup problem exists in your myCall() implementation.
Corrected educational implementation
Function.prototype.myApply = function (thisArg, argsArray) {
  if (typeof this !== "function") {
    throw new TypeError("myApply must be called on a function");
  }

  const fn = this;

  const context =
    thisArg == null ? globalThis : Object(thisArg);

  const args =
    argsArray == null ? [] : Array.from(Object(argsArray));

  const key = Symbol("fn");

  Object.defineProperty(context, key, {
    value: fn,
    configurable: true
  });

  try {
    return context[key](...args);
  } finally {
    delete context[key];
  }
};

Test with an array-like object
function introduce(language, framework) {
  console.log(
    `${this.name} works with ${language} and ${framework}`
  );
}

const developer = {
  name: "Alex"
};

const skills = {
  0: "JavaScript",
  1: "React",
  length: 2
};

introduce.myApply(developer, skills);

// Alex works with JavaScript and React

Why Array.from()?
Array.from() supports both iterable and array-like values.
const arrayLike = {
  0: "A",
  1: "B",
  length: 2
};

console.log(Array.from(arrayLike));
// ["A", "B"]

For a fully specification-compatible implementation, argument-list conversion needs to follow the ECMAScript CreateListFromArrayLike algorithm, including its validation rules. Array.from() is a convenient educational approximation.
3. A crucial limitation of the temporary-property technique
There is an important interview-level issue in both implementations.

Consider:
"use strict";

function showThis() {
  console.log(this);
}

showThis.myCall(null);

Native behavior:
showThis.call(null);
// null

But our temporary-property implementation converts null to globalThis, so it cannot reproduce this result.

For a non-strict function:
function showThis() {
  console.log(this === globalThis);
}

showThis.call(null);
// true (in a typical browser or Node.js environment)

The native behavior differs depending on whether the target function is strict or non-strict.
Target function call(null) behavior
Strict regular function this === null
Non-strict regular function Global object
Arrow function Its lexical this
A temporary-property implementation cannot faithfully reproduce all three cases because invoking the function as context[key]() changes the receiver to the temporary context.

Senior interview insight: The temporary-property technique demonstrates how implicit binding works, but it is not a complete native call() polyfill.

A closer semantic implementation uses Reflect.apply():
function myCall(fn, thisArg, ...args) {
  if (typeof fn !== "function") {
    throw new TypeError("Target must be callable");
  }

  return Reflect.apply(fn, thisArg, args);
}

This delegates the actual invocation semantics to the JavaScript engine. It is useful in production code, but it does not demonstrate implementing the binding algorithm from scratch.
4. Review of your myBind() implementation
Your implementation:
Function.prototype.myBind = function(thisContext, ...args) {
  const fn = this;

  return function(...innerArgs) {
    return fn.myApply(thisContext, args.concat(innerArgs));
  };
};

This correctly demonstrates basic binding and partial application.

However, it has one major limitation:

Important interview issue
 It does not support constructor invocation using new.
Problem 1: Basic binding works
function greet(message) {
  console.log(`${message}, ${this.name}`);
}

const user = {
  name: "Alex"
};

const boundGreet = greet.myBind(user, "Hello");

boundGreet();

// Hello, Alex

Problem 2: Constructor invocation fails conceptually
function Employee(name) {
  this.name = name;
}

const user = {
  name: "Existing"
};

const BoundEmployee = Employee.myBind(user);

const employee = new BoundEmployee("Alex");

console.log(employee.name);

Native bind() supports this operation.

When a bound function is called using new:

- The bound thisArg is ignored.
- The constructor receives the newly created instance as this.
- Pre-filled arguments are still passed.
- The resulting object maintains the constructor's prototype relationship.
Your implementation always uses thisContext, even when invoked with new.

1. Constructor-compatible myBind() implementation
We can use new.target to determine whether the returned function was invoked as a constructor.
Function.prototype.myBind = function (thisArg, ...boundArgs) {
  if (typeof this !== "function") {
    throw new TypeError("myBind must be called on a function");
  }

  const targetFunction = this;

  function boundFunction(...innerArgs) {
    const finalArgs = [...boundArgs, ...innerArgs];

    // Constructor invocation
    if (new.target) {
      return Reflect.construct(
        targetFunction,
        finalArgs,
        new.target === boundFunction
          ? targetFunction
          : new.target
      );
    }

    // Normal function invocation
    return Reflect.apply(
      targetFunction,
      thisArg,
      finalArgs
    );
  }

  return boundFunction;
};

This is a much stronger educational implementation.
Example 1: Normal invocation
function Employee(name, role) {
  this.name = name;
  this.role = role;
}

const company = {
  name: "ABC"
};

const BoundEmployee = Employee.myBind(company, "Alex");

BoundEmployee("Developer");

console.log(company.name);
// ABC

console.log(company.role);
// Developer

In normal invocation, this is the bound context.
Example 2: Constructor invocation
function Employee(name, role) {
  this.name = name;
  this.role = role;
}

const company = {
  name: "ABC"
};

const BoundEmployee = Employee.myBind(company, "Alex");

const employee = new BoundEmployee("Developer");

console.log(employee.name);
// Alex

console.log(employee.role);
// Developer

console.log(company.name);
// ABC

The bound context is ignored because new creates a new instance.
Example 3: Prototype relationship
function Employee(name) {
  this.name = name;
}

Employee.prototype.getName = function () {
  return this.name;
};

const BoundEmployee = Employee.myBind(null, "Alex");

const employee = new BoundEmployee();

console.log(employee.getName());
// Alex

console.log(employee instanceof Employee);
// true

Example 4: Subclassing a bound constructor
function Employee(name) {
  this.name = name;
}

const BoundEmployee = Employee.myBind(null, "Alex");

class Manager extends BoundEmployee {
  constructor() {
    super();
    this.role = "Manager";
  }
}

const manager = new Manager();

console.log(manager.name);
// Alex

console.log(manager.role);
// Manager

console.log(manager instanceof Manager);
// true

The new.target handling allows the subclass's constructor target to be preserved.
Important limitations
This implementation is constructor-compatible for the main interview scenarios, but it is not a complete native bind() polyfill.

For example, native bound functions have additional behavior involving:

- The bound function's length and name properties.
- instanceof and custom Symbol.hasInstance behavior.
- Exotic callable objects and proxies.
- Exact constructor and prototype semantics.
- Property descriptors.

1. Why your original native polyfills need improvement
You also included fallback implementations for native call(), apply(), and bind().

Let's review the main issues.
Issue 1: Using window
Your implementation:
thisArg = thisArg || window;

Problems:

1. window does not exist in Node.js.
2. 0, false, and "" incorrectly become the global object.
3. Native methods distinguish nullish values from other primitives.
Better:
thisArg = thisArg == null ? globalThis : thisArg;

This is still not enough to reproduce strict-function behavior with the temporary-property technique.
Issue 2: Using Date.now() for temporary property names
Your implementation:
const uniqueID = "call_" + Date.now();

Two calls within the same millisecond can produce the same property name.

Use:
const uniqueID = Symbol("call");

Symbols avoid ordinary string-key collisions.
Issue 3: Missing try...finally
Your implementation:
const result = thisArg[uniqueID](...args);

delete thisArg[uniqueID];

return result;

If the target function throws, cleanup does not happen.

Correct pattern:
try {
  return thisArg[uniqueID](...args);
} finally {
  delete thisArg[uniqueID];
}

Issue 4: Array.isArray() is too restrictive
Your original apply() polyfill:
if (Array.isArray(argsArray)) {
  result = thisArg[uniqueID](...argsArray);
} else {
  result = thisArg[uniqueID]();
}

Native apply() accepts array-like objects, not just arrays.

For example:
const args = {
  0: 10,
  1: 20,
  length: 2
};

Native apply() accepts this argument list.
Issue 5: Arrow functions
Even if your implementation uses temporary object properties, it cannot change the lexical this of an arrow function.
const arrow = () => this.name;

arrow.myCall({ name: "Alex" });

The arrow still uses its surrounding lexical this.
7. Final implementation comparison
Feature Your original code Improved educational code
Basic myCall() Works Works
Basic myApply() Works Works
Basic myBind() Works Works
Unique temporary key Symbol Symbol
Exception cleanup Missing finally
Nullish context Fails Partial handling
Primitive context Fails Boxing approximation
Array-like arguments Not supported Supported approximately
Arrow lexical this Cannot override Cannot override
Constructor-compatible bind Missing Supported
Full native specification compatibility No No
8. Tricky interview test cases
Try predicting the output of these examples.
Test 1: call() with a primitive context
function show() {
  console.log(typeof this);
}

show.myCall(100);

With the temporary-property implementation, Object(100) is used as the context, so the result is:
object

Native behavior depends on strictness:

- Non-strict function: this is boxed.
- Strict function: this remains the primitive number.
Test 2: Function throws an exception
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

Expected:
Something went wrong
[]

The temporary property is removed by finally.
Test 3: apply() with array-like arguments
function add(a, b, c) {
  return a + b + c;
}

const values = {
  0: 10,
  1: 20,
  2: 30,
  length: 3
};

console.log(add.myApply(null, values));
// 60

Test 4: Partial application
function calculate(a, b, c) {
  return a + b + c;
}

const first = calculate.myBind(null, 10);

const second = first.myBind(null, 20);

console.log(second(30));
// 60

Test 5: Bound constructor
function User(name, age) {
  this.name = name;
  this.age = age;
}

const BoundUser = User.myBind(
  { name: "Ignored" },
  "Alex"
);

const user = new BoundUser(30);

console.log(user.name);
// Alex

console.log(user.age);
// 30

console.log(user instanceof User);
// true

Test 6: Arrow function
const user = {
  name: "Alex"
};

const arrow = () => this.name;

console.log(arrow.myCall(user));

The result is determined by the lexical environment where arrow was defined, not by user.
9. Recommended final interview answer
If an interviewer asks, "Can you implement call(), apply(), and bind() from scratch?", explain:
I can implement simplified versions using a unique Symbol property on the target context. For call(), I attach the function temporarily and invoke it with individual arguments. For apply(), I convert the array-like argument list and invoke the function. I use try...finally to guarantee cleanup.

For bind(), I return a new function that combines pre-filled arguments with invocation arguments. To support constructor invocation, I check new.target and use Reflect.construct(), ensuring the bound thisArg is ignored when called with new.

I also understand that these are educational implementations. A fully compatible native polyfill must reproduce strict-mode this conversion, array-like argument conversion, property descriptors, and constructor semantics.

  1. Suggested coding practice
Implement these three yourself without looking at the solutions:

- myCall() using Symbol and try...finally.
- myApply() supporting array-like objects.
- myBind() supporting partial application and new.
Then test them with strict functions, arrow functions, primitive contexts, exceptions, nested binds, and subclasses.

Next useful interview challenge: Implement Object.create(), Object.assign(), instanceof, and the new operator from scratch. These build directly on the same prototype and function-invocation concepts.
