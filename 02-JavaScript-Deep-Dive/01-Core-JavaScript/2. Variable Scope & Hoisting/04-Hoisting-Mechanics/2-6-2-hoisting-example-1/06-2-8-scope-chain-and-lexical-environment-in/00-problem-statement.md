# **2.8 Scope Chain and Lexical Environment in JavaScript – Senior JavaScript / React Interview Preparation**

**Scope Chain** and **Lexical Environment** are fundamental JavaScript concepts that explain how JavaScript identifies variables, accesses outer variables, handles shadowing, and implements closures.

These concepts are especially important in senior React interviews because they help explain:

- How nested functions access variables.
- Why closures retain old values.
- Why event handlers sometimes use stale state.
- How JavaScript handles variable shadowing.
- How custom hooks and callbacks retain access to variables.
- How module-level and component-level variables behave.

Let's understand them with practical examples.

## **1. What is Scope in JavaScript?**

Scope determines **where a variable or function can be accessed in JavaScript code**.

JavaScript primarily supports three kinds of scope:

| Scope          | Description                                                    | Example                 |
| -------------- | -------------------------------------------------------------- | ----------------------- |
| Global scope   | Accessible throughout the applicable global script environment | Global variables        |
| Function scope | Accessible within the function where declared                  | `var` inside a function |
| Block scope    | Accessible only within the block `{}` where declared           | `let` and `const`       |

### **Example 1: Global scope**

```js
const company = "ABC";

function displayCompany() {
  console.log(company);
}

displayCompany();

console.log(company);
```

Output:

```text
ABC
ABC
```

The function can access `company` because it is defined in the outer global environment.

### **Example 2: Function scope**

```js
function employeeDetails() {
  const employee = "Sudhir";

  console.log(employee);
}

employeeDetails();

console.log(employee);
```

Output:

```text
Sudhir
ReferenceError: employee is not defined
```

The variable `employee` is accessible only inside `employeeDetails`.

### **Example 3: Block scope**

```js
function example() {
  if (true) {
    let a = 10;
    const b = 20;
    var c = 30;
  }

  console.log(c);
  console.log(a);
  console.log(b);
}

example();
```

Output:

```text
30
ReferenceError: a is not defined
```

Execution stops at the first ReferenceError, so the `b` log is not reached.

Why?

- `var c` belongs to the function scope.
- `let a` belongs to the `if` block.
- `const b` belongs to the `if` block.

## **2. What is a Lexical Environment?**

A **Lexical Environment** is a specification mechanism JavaScript uses to manage identifier bindings and the relationship between nested scopes.

It contains two important parts:

1. **Environment Record:** Stores bindings for identifiers such as variables, parameters, and functions.
2. **Outer Environment Reference:** Points to the enclosing lexical environment, allowing JavaScript to search for variables outside the current environment.

Conceptually:

**Lexical Environment**

**Environment Record**

Variable and function bindings

name = "Sudhir"

age = 30

**Outer Environment Reference**

Reference to enclosing lexical environment

### **Example**

```js
const company = "ABC";

function outer() {
  const department = "Engineering";

  function inner() {
    const employee = "Sudhir";

    console.log(employee);
    console.log(department);
    console.log(company);
  }

  inner();
}

outer();
```

Output:

```text
Sudhir
Engineering
ABC
```

JavaScript creates nested lexical environments conceptually:

**inner() environment**

`employee = "Sudhir"`

Outer reference → outer() environment

**outer() environment**

`department = "Engineering"`

Outer reference → global environment

**Global environment**

`company = "ABC"`

When `inner()` accesses `company`, JavaScript searches its own environment, then the outer function environment, and finally the global environment.

This brings us to the Scope Chain.

## **3. What is the Scope Chain?**

The **Scope Chain** is the sequence of lexical environments JavaScript searches when resolving an identifier.

The lookup process works as follows:

1. Search the current lexical environment.
2. If the variable is not found, search the outer environment.
3. Continue searching enclosing environments.
4. If no binding is found, throw a `ReferenceError` when the unresolved identifier is evaluated.

### **Example**

```js
const a = 100;

function outer() {
  const b = 200;

  function inner() {
    const c = 300;

    console.log(c);
    console.log(b);
    console.log(a);
  }

  inner();
}

outer();
```

Output:

```text
300
200
100
```

Lookup:

| Variable | Where JavaScript finds it |
| -------- | ------------------------- |
| `c`      | `inner()`                 |
| `b`      | `outer()`                 |
| `a`      | Global environment        |

### **What happens if the variable doesn't exist?**

```js
function example() {
  console.log(userName);
}

example();
```

Output:

```text
ReferenceError: userName is not defined
```

JavaScript searches the complete applicable scope chain and cannot find the binding.

**Senior-level point:** Scope-chain lookup is based on the lexical structure in which a function was defined, not the function that called it.

This distinction is essential for understanding lexical scope.

## **4. Lexical Scope vs Dynamic Scope**

This is a common senior JavaScript interview question.

### **Lexical Scope**

Lexical scope means variable accessibility is determined by where a function is written or defined in the source code.

JavaScript uses lexical scoping.

### **Dynamic Scope**

Dynamic scope means variable accessibility is determined by the runtime call sequence: which function called which other function.

JavaScript does not use dynamic scoping for ordinary variable lookup.

### **Practical comparison**

```js
const message = "Global Message";

function printMessage() {
  console.log(message);
}

function execute() {
  const message = "Local Message";

  printMessage();
}

execute();
```

Output:

```text
Global Message
```

Why?

`printMessage()` was defined in the global lexical environment.

Even though `execute()` calls it, the local `message` inside `execute()` is not part of `printMessage()`'s lexical scope chain.

**Lexical scope: actual JavaScript behavior**

Global environment

`message = "Global Message"`

`printMessage()` is defined here.

printMessage looks here

`execute()` environment

`message = "Local Message"`

This is the caller's environment, not printMessage's outer environment.

If JavaScript used dynamic scoping, the `message` inside `execute()` could be found while `printMessage()` was running. But JavaScript uses lexical scoping, so the output is `"Global Message"`.

### **Interview comparison**

| Feature                    | Lexical scope             | Dynamic scope                    |
| -------------------------- | ------------------------- | -------------------------------- |
| Variable lookup depends on | Where function is defined | Runtime call sequence            |
| Determined at              | Code structure            | Function call execution          |
| JavaScript                 | Yes                       | No, for ordinary variable lookup |
| Predictability             | Easier to reason about    | Depends on caller chain          |
| Closures                   | Naturally supported       | Not the defining mechanism       |

**Interview answer:**

"JavaScript follows lexical scoping. A function remembers the environment in which it was created, not the environment from which it is called. This is why a nested function can access outer variables, but a function called by another function cannot automatically access the caller's local variables."

## **5. What is Variable Shadowing?**

Variable shadowing occurs when an inner scope declares a variable with the same name as a variable in an outer scope.

The inner variable takes precedence when the identifier is accessed from inside that scope.

### **Example 1: Basic shadowing**

```js
const user = "Global User";

function displayUser() {
  const user = "Local User";

  console.log(user);
}

displayUser();

console.log(user);
```

Output:

```text
Local User
Global User
```

Inside the function, JavaScript finds the local `user` first.

Outside the function, it finds the global `user`.

### **Example 2: Nested shadowing**

```js
const value = "Global";

function outer() {
  const value = "Outer";

  function inner() {
    const value = "Inner";

    console.log(value);
  }

  inner();
  console.log(value);
}

outer();
console.log(value);
```

Output:

```text
Inner
Outer
Global
```

Each scope has its own binding.

### **Example 3: **`var`** and **`let`** shadowing**

```js
var a = 100;

function example() {
  let a = 200;

  console.log(a);
}

example();

console.log(a);
```

Output:

```text
200
100
```

The inner `let a` shadows the outer `var a`.

### **Example 4: Illegal shadowing**

An important interview trap:

```js
let value = 100;

{
  var value = 200;
}
```

Output:

```text
SyntaxError: Identifier 'value' has already been declared
```

Why?

- `let` is block-scoped.
- `var` is function/global-scoped.
- The `var` declaration attempts to declare a binding in the same enclosing scope as the existing `let`.

However, this is valid:

```js
var value = 100;

{
  let value = 200;
  console.log(value);
}

console.log(value);
```

Output:

```text
200
100
```

### **Example 5: Shadowing and the Temporal Dead Zone**

```js
let name = "Global";

function example() {
  console.log(name);

  let name = "Local";
}

example();
```

Output:

```text
ReferenceError: Cannot access 'name' before initialization
```

Why?

Even though the outer `name` exists, the inner `name` shadows it throughout its lexical scope.

JavaScript does not fall back to the outer variable while the inner binding is in the TDZ.

## **6. What is a Closure?**

A **Closure** is created when a function retains access to variables from its lexical environment, even after the outer function has finished executing.

Closures are one of the most important JavaScript concepts for senior developers.

### **Example 1: Basic closure**

```js
function outer() {
  const message = "Hello JavaScript";

  function inner() {
    console.log(message);
  }

  return inner;
}

const result = outer();

result();
```

Output:

```text
Hello JavaScript
```

What happens?

1. `outer()` is invoked.
2. Its lexical environment contains `message`.
3. `inner()` is created inside `outer()`.
4. `outer()` returns the `inner` function.
5. The `outer()` execution context is removed from the Call Stack.
6. `result()` invokes `inner()`.
7. `inner()` accesses `message` through its retained lexical environment.

The important distinction is that the execution context has completed, but the lexical environment remains reachable through the closure.

### **Example 2: Closure with a counter**

```js
function createCounter() {
  let count = 0;

  return function increment() {
    count++;

    return count;
  };
}

const counter = createCounter();

console.log(counter());
console.log(counter());
console.log(counter());
```

Output:

```text
1
2
3
```

Every call to `createCounter()` creates a separate counter environment.

```js
const counter1 = createCounter();
const counter2 = createCounter();

console.log(counter1()); // 1
console.log(counter1()); // 2

console.log(counter2()); // 1
console.log(counter2()); // 2
```

Output:

```text
1
2
1
2
```

Each returned function has access to its own `count` binding.

### **Example 3: Data privacy using closures**

Closures can provide controlled access to private data.

```js
function createBankAccount(initialBalance) {
  let balance = initialBalance;

  return {
    deposit(amount) {
      balance += amount;
      return balance;
    },

    withdraw(amount) {
      if (amount > balance) {
        return "Insufficient balance";
      }

      balance -= amount;
      return balance;
    },

    getBalance() {
      return balance;
    }
  };
}

const account = createBankAccount(1000);

console.log(account.deposit(500));
console.log(account.withdraw(200));
console.log(account.getBalance());

console.log(account.balance);
```

Output:

```text
1500
1300
1300
undefined
```

The `balance` variable is not directly accessible through the returned object.

This is a practical use of closures for encapsulation.

## **7. Tricky Closure Scenario: **`var`** vs **`let`** in Loops**

This is frequently asked in senior JavaScript interviews.

### **Example 1: Using **`var`

```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 1000);
}
```

Output after approximately one second:

```text
3
3
3
```

Why?

- `var` creates one function-scoped binding for `i` (in this script, effectively the surrounding global/script scope).
- All three callbacks close over the same binding.
- The loop finishes before the callbacks execute.
- The final value of `i` is `3`.

### **Example 2: Using **`let`

```js
for (let i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 1000);
}
```

Output:

```text
0
1
2
```

Why?

With `let` in a `for` loop, JavaScript creates a fresh per-iteration lexical binding for the loop variable.

Each callback closes over its own iteration's binding.

### **Example 3: Fixing the **`var`** problem with an IIFE**

```js
for (var i = 0; i < 3; i++) {
  (function (value) {
    setTimeout(() => {
      console.log(value);
    }, 1000);
  })(i);
}
```

Output:

```text
0
1
2
```

The IIFE creates a separate function invocation and parameter binding for each iteration.

### **Comparison**

| Technique    | Output  |
| ------------ | ------- |
| `var`        | 3, 3, 3 |
| `let`        | 0, 1, 2 |
| `var` + IIFE | 0, 1, 2 |

## **8. Practical React Example: Stale Closures**

One of the most important applications of closures in React is understanding stale state.

Consider:

```jsx
import { useEffect, useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      console.log(count);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

### **What is the problem?**

The effect runs only once because its dependency array is empty.

The interval callback closes over the `count` value from the initial render.

Even after clicking the button, the callback continues logging:

```text
0
0
0
0
```

This is commonly called a **stale closure**.

