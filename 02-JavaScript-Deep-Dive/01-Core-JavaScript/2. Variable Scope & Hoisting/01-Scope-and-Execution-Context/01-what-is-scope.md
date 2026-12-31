# **JavaScript Scope – Senior React Developer Interview Preparation**

JavaScript scope determines **where variables, functions, and objects can be accessed in a program**.

Understanding scope is especially important in React because it affects closures, hooks, event handlers, callbacks, state management, and variable lifecycle.

One important clarification: JavaScript has several scope concepts, but they are not all mutually exclusive. Global, module, function, block, and lexical scope describe different aspects of variable accessibility.

## **1. Types of JavaScript scope**

### **1. Global scope**

Variables declared at the top level of a classic browser script are available throughout that script's global environment.

```
var globalVar = "Global variable";
let globalLet = "Global let";
const globalConst = "Global const";

function displayMessage() {
  console.log(globalVar);
  console.log(globalLet);
  console.log(globalConst);
}

displayMessage();
```

**Important difference:**

| Feature                                                | `var`                                            | `let` / `const`    |
| ------------------------------------------------------ | ------------------------------------------------ | ------------------ |
| Accessible throughout global script                    | Yes                                              | Yes                |
| Creates a `window` property in classic browser scripts | Yes                                              | No                 |
| Redeclaration in the same global lexical environment   | Possible for `var`, subject to declaration rules | Not allowed        |
| Hoisting                                               | Initialized to `undefined`                       | Temporal Dead Zone |

Example:

```
var name = "Sudhir";
let age = 30;

console.log(window.name); // "Sudhir"
console.log(window.age);  // undefined
```

This example assumes a classic browser script, not an ES module.

### **2. Function scope**

Variables declared with `var` inside a function are accessible only within that function.

```
function calculateSalary() {
  var salary = 50000;
  let bonus = 10000;

  console.log(salary);
  console.log(bonus);
}

calculateSalary();

// console.log(salary); // ReferenceError
```

**Real-world example:** In a React application, local variables inside a helper function should not unexpectedly become accessible outside that function.

### **3. Block scope**

A block is created using curly braces `{}`. Variables declared with `let` and `const` are restricted to that block.

```
if (true) {
  let status = "Active";
  const role = "Admin";
  var userName = "John";

  console.log(status);
  console.log(role);
}

console.log(userName); // John

// console.log(status); // ReferenceError
// console.log(role);   // ReferenceError
```

Notice that `var` is not block-scoped.

**Real-world scenario:** When using loops, block scope prevents variables from being shared unexpectedly across iterations.

```
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}

// Output: 0, 1, 2
```

With `var`, the output would be `3, 3, 3` because all callbacks share the same function-scoped variable.

### **4. Module scope**

Every ES module has its own top-level scope.

Variables declared in one module are not automatically available in another module. They must be exported and imported.

**user.js**

```
export const userName = "John";

export function getUser() {
  return userName;
}
```

**profile.js**

```
import { userName, getUser } from "./user.js";

console.log(userName);
console.log(getUser());
```

**React application example:**

```
// api.js
const API_BASE_URL = "/api";

export async function getUsers() {
  const response = await fetch(`${API_BASE_URL}/users`);
  return response.json();
}
```

The API constant remains private to the module, while the exported function can be reused across components.

### **5. Lexical scope (static scope)**

Lexical scope means variable accessibility is determined by where functions are written in the source code, not where they are called.

An inner function can access variables from its outer function.

```
function outerFunction() {
  const message = "Hello from outer function";

  function innerFunction() {
    console.log(message);
  }

  innerFunction();
}

outerFunction();
```

This is the foundation of closures.

## **2. Scope chain and closures**

JavaScript searches for variables in the following order:

1. Current local scope.
2. Parent lexical scope.
3. Outer parent scopes.
4. Global scope.

If the variable cannot be found, JavaScript throws a `ReferenceError`.

**Scope chain example**

**Global scope**

`globalValue = "Global"`

**Outer function scope**

`outerValue = "Outer"`

**Inner function scope**

`innerValue = "Inner"`

Can access inner, outer, and global variables.

### **Closure example**

```
function createCounter() {
  let count = 0;

  return function increment() {
    count++;
    return count;
  };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
```

Even after `createCounter()` finishes execution, the returned function retains access to `count`.

**Senior-level explanation:** A closure allows a function to retain access to its lexical environment even after the outer function has completed execution.

## **3. Global scope vs Script scope vs Module scope**

This is a particularly important interview distinction.

| Scope        | Description                                        | Example                           |
| ------------ | -------------------------------------------------- | --------------------------------- |
| Global scope | Shared global environment                          | Global object and global bindings |
| Script scope | Top-level lexical declarations in a classic script | Top-level `let` and `const`       |
| Module scope | Top-level declarations belonging to one ES module  | React component files             |

Example:

```
// classic-script.js

var user = "John";
let age = 30;

console.log(window.user); // John
console.log(window.age);  // undefined
```

In an ES module:

```
// user.js

var user = "John";
let age = 30;

console.log(globalThis.user); // Not created by this declaration
console.log(globalThis.age);  // Not created by this declaration
```

**Important:** `globalThis` provides access to the global object across JavaScript environments. Assigning `globalThis.appVersion = "1.0"` explicitly creates a global-object property. A top-level `let` or `const` declaration does not.

## **4. Senior React developer interview questions and answers**

### **Q1. What is the difference between function scope and block scope?**

<details><summary>Show Answer</summary>


Function scope restricts variables to the function in which they are declared. Block scope restricts variables to the nearest enclosing `{}` block.

`var` is function-scoped, whereas `let` and `const` are block-scoped.


</details>

### **Q2. Why should we prefer **`let`** and **`const`** over **`var`**?**

<details><summary>Show Answer</summary>


I prefer `let` and `const` because they provide predictable block-level scope, reduce accidental variable leakage, and help avoid issues commonly associated with `var` hoisting.

I use `const` by default and `let` when reassignment is required.


</details>

### **Q3. What is the difference between lexical scope and dynamic scope?**

<details><summary>Show Answer</summary>


Lexical scope is determined by where a function is defined in the source code. Dynamic scope would depend on the runtime calling sequence.

JavaScript uses lexical scope.


</details>

### **Q4. What is a closure, and how is it related to scope?**

<details><summary>Show Answer</summary>


A closure occurs when a function retains access to variables from its outer lexical environment, even after the outer function has finished execution.

It is useful for data privacy, callbacks, event handlers, and maintaining state without global variables.


</details>

### **Q5. What is the Temporal Dead Zone (TDZ)?**

<details><summary>Show Answer</summary>


The Temporal Dead Zone is the period between entering a scope and initializing a `let` or `const` variable.

Accessing the variable before initialization results in a `ReferenceError`.

```
console.log(userName); // ReferenceError

let userName = "John";
```


</details>

### **Q6. Are **`let`** and **`const`** hoisted?**

<details><summary>Show Answer</summary>


Yes. They are hoisted to their lexical scope, but they remain uninitialized until their declaration is evaluated. That is why accessing them before initialization causes a TDZ error.


</details>

### **Q7. What happens when a local variable and a global variable have the same name?**

<details><summary>Show Answer</summary>


The local variable shadows the global variable. JavaScript resolves the identifier using the nearest matching lexical binding.

```
const name = "Global";

function display() {
  const name = "Local";
  console.log(name); // Local
}

display();
console.log(name); // Global
```


</details>

### **Q8. Does a closure cause a memory leak?**

<details><summary>Show Answer</summary>


Not automatically. A closure retains references to its lexical environment. Memory issues can occur when long-lived references keep large objects or unnecessary resources alive.

In React, I pay attention to event listeners, timers, subscriptions, and callbacks that retain unnecessary data.


</details>

### **Q9. What is the difference between global scope and module scope?**

<details><summary>Show Answer</summary>


Global scope is shared across the JavaScript environment, while module scope is isolated to an individual ES module. Variables in modules must be explicitly exported to be shared.


</details>

### **Q10. Why should we avoid global variables in enterprise React applications?**

<details><summary>Show Answer</summary>


Global variables introduce hidden dependencies, naming collisions, unpredictable shared state, and testing difficulties.

I prefer component state, context, Redux Toolkit, or module-level constants depending on the requirement.


</details>

## **5. Real-world React scenarios**

### **Scenario 1: Why does **`var`** create an issue inside loops?**

**Problem:**

```
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
```

Output:

```
3
3
3
```

<details><summary>Show Solution</summary>


```
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
```

Output:

```
0
1
2
```

Each iteration gets its own block-scoped binding.


</details>

### **Scenario 2: How does closure help implement a private counter?**

```
function useCounterLogic() {
  let count = 0;

  return {
    increment() {
      count++;
      return count;
    },
    getCount() {
      return count;
    }
  };
}

const counter = useCounterLogic();

console.log(counter.increment()); // 1
console.log(counter.getCount());  // 1
```

The `count` variable cannot be accessed directly from outside the returned object.

### **Scenario 3: Why can React event handlers access old state?**

This is a common closure-related issue.

```
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setTimeout(() => {
      console.log(count);
    }, 2000);
  }

  return (
    <>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <button onClick={handleClick}>
        Log count
      </button>
    </>
  );
}
```

The callback captures the `count` value from the render in which `handleClick` was created.

If the state changes before the timeout executes, the callback still sees the captured value.

**Solution when the latest value is required:**

```
import { useRef, useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const countRef = useRef(count);

  function increment() {
    setCount((previous) => {
      const next = previous + 1;
      countRef.current = next;
      return next;
    });
  }

  function handleClick() {
    setTimeout(() => {
      console.log(countRef.current);
    }, 2000);
  }

  return (
    <>
      <p>{count}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={handleClick}>Log latest count</button>
    </>
  );
}
```

Here, the ref retains the latest value across renders without independently triggering a render.

## **6. Practical coding challenges**

Try answering these without running the code first.

**Test your understanding**

2/4 revealed

**Challenge 1. What is the output?**

var x = 10;\
function test() {\
  var x = 20;\
  console.log(x);\
}\
test();\
console.log(x);

Reveal answer

**Challenge 2. What is the output?**

for (let i = 0; i < 3; i++) {\
  setTimeout(() => console.log(i), 0);\
}

Reveal answer

**Challenge 3. What happens here?**

function test() {\
  console.log(value);\
  let value = 10;\
}\
test();

<details><summary>Show Answer</summary>


ReferenceError. The variable is in its Temporal Dead Zone before initialization.

Hide answer

**Challenge 4. What is the output?**

function outer() {\
  let value = 10;\
  return function inner() {\
    return value;\
  };\
}\
const fn = outer();\
console.log(fn());

**Answer**

10\. The inner function retains the outer lexical environment through a closure.

Hide answer


</details>

## **7. Quick revision**

| Concept        | Remember                                          |
| -------------- | ------------------------------------------------- |
| Global scope   | Environment-wide bindings                         |
| Script scope   | Top-level lexical declarations in classic scripts |
| Module scope   | Isolated declarations in each ES module           |
| Function scope | `var` and function-local declarations             |
| Block scope    | `let` and `const`                                 |
| Lexical scope  | Determined by source-code structure               |
| Closure        | Retains access to outer lexical variables         |
| Scope chain    | Searches from inner to outer scope                |
| Shadowing      | Inner declaration hides an outer declaration      |
| TDZ            | Access before `let`/`const` initialization        |

**Senior interview takeaway:** Understand scope beyond variable accessibility. In React, lexical scope and closures directly influence event handlers, asynchronous callbacks, custom hooks, state snapshots, and stale-state bugs.
