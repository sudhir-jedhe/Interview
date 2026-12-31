# **2.13 – Wrap Code in ES Modules, IIFEs, or Scoped Functions Instead of Declaring Variables Globally**

This is an important JavaScript best practice, especially in large applications where multiple developers, libraries, and scripts share the same runtime environment.

The main objective is to **avoid global namespace pollution and keep implementation details inside an appropriate scope.**

Let's understand the three approaches, their differences, and when to use each in real-world React applications.

## **1. Why should we avoid global variables?**

Consider this example:

```js
var userName = "Sudhir";

function calculateTotal(price, quantity) {
  return price * quantity;
}

function login() {
  console.log("Login successful");
}
```

These declarations can create global bindings. In a browser classic script, top-level `var` and applicable function declarations become properties of `window`.

Now imagine another JavaScript file:

```js
var userName = "Admin";

function login() {
  console.log("Admin login");
}
```

The second script can overwrite the first script's global declarations.

This can cause:

- Naming collisions.
- Unexpected variable overwrites.
- Difficult debugging.
- Unintended dependencies between scripts.
- Difficult testing and maintenance.
- Accidental exposure of implementation details.

**Global namespace pollution**

Without encapsulation

Shared global namespace

userName

login()

calculateTotal()

config

apiUrl

Unrelated scripts can accidentally reuse or overwrite global identifiers.

With encapsulation

Separate scopes and modules

**User module**

userName, login

**Payment module**

calculateTotal, config

## **2. Approach 1: ES Modules (Modern recommended approach)**

ES Modules provide file-level scope.

Variables declared inside a module are not automatically available in other modules or attached to the global object.

### **Example: mathUtils.js**

```js
// mathUtils.js

const privateMultiplier = 2;

export function double(num) {
  return num * privateMultiplier;
}

export function triple(num) {
  return num * 3;
}
```

### **Example: app.js**

```js
// app.js

import { double, triple } from "./mathUtils.js";

console.log(double(10)); // 20
console.log(triple(10)); // 30

console.log(typeof privateMultiplier); // "undefined"
```

The `privateMultiplier` variable cannot be imported because it is not exported.

**ES Module architecture**

**mathUtils.js**

Private implementation

- `privateMultiplier`
- `double()`
- `triple()`

Explicit exports and imports

**app.js**

Consumer module

- Imports `double`
- Imports `triple`
- Cannot directly access `privateMultiplier`

### **Important ES Module features**

1. Every module has its own module scope.
2. Modules execute in strict mode automatically.
3. Imports and exports are statically declared.
4. Imported bindings are live, read-only bindings.
5. Top-level declarations do not become `window` properties.
6. Modules can import and export functions, variables, classes, and other modules.

**Real-world use case:** In a React application, keep API services, utility functions, constants, and business logic in separate modules.

Example:

```text
src/
 ├── components/
 │    └── UserProfile.jsx
 ├── services/
 │    └── userService.js
 ├── utils/
 │    └── dateUtils.js
 ├── constants/
 │    └── appConstants.js
 └── App.jsx
```

## **3. Approach 2: IIFE (Immediately Invoked Function Expression)**

An IIFE is a function expression that is executed immediately after it is created.

It creates a function scope and allows variables to remain private.

### **Example**

```js
(function () {
  const secretKey = "INTERNAL_KEY";

  function initializeApp() {
    console.log("Application initialized");
  }

  initializeApp();
})();
```

Output:

```text
Application initialized
```

Outside the IIFE:

```js
console.log(typeof secretKey); // "undefined"
console.log(typeof initializeApp); // "undefined"
```

### **How does an IIFE work?**

Consider:

```js
(function () {
  var a = 10;
  let b = 20;
  const c = 30;

  console.log(a, b, c);
})();
```

The steps are:

1. JavaScript evaluates the function expression.
2. It creates a function object.
3. The trailing `()` immediately invokes the function.
4. A new function execution context is created.
5. Local declarations are established in that function's environment.
6. The function executes.
7. After execution, its execution context is removed from the call stack.

The lexical environment can remain reachable if a closure still references it.

### **Why use parentheses?**

Compare:

```js
function greet() {
  console.log("Hello");
}
```

This is a function declaration.

But:

```js
(function greet() {
  console.log("Hello");
})();
```

This is a function expression followed by an immediate invocation.

The parentheses force the function to be interpreted as an expression.

### **IIFE with return value**

```js
const calculator = (function () {
  const multiplier = 10;

  return {
    multiply(num) {
      return num * multiplier;
    }
  };
})();

console.log(calculator.multiply(5)); // 50
```

Here:

- `multiplier` is private.
- `multiply()` is publicly accessible through the returned object.
- The closure retains access to `multiplier`.

### **Real-world use case: Module Pattern**

```js
const bankAccount = (function () {
  let balance = 10000;

  return {
    deposit(amount) {
      balance += amount;
    },

    getBalance() {
      return balance;
    }
  };
})();

bankAccount.deposit(500);

console.log(bankAccount.getBalance()); // 10500
```

The balance cannot be directly accessed or reassigned through the returned object.

Note: Closure-based encapsulation is not a security boundary. Sensitive financial operations and authorization must still be enforced on the server.

## **4. Approach 3: Block Scope using **`let`** and **`const`

For simple localized operations, block scope is often enough.

```js
{
  const userName = "Sudhir";
  let isActive = true;

  console.log(userName); // Sudhir
}

console.log(typeof userName); // "undefined"
console.log(typeof isActive); // "undefined"
```

Variables declared with `let` and `const` are accessible only inside their lexical block.

### **Practical example: Loop variables**

```js
for (let i = 0; i < 3; i++) {
  console.log(i);
}

console.log(typeof i); // "undefined"
```

Here, `i` is limited to the loop scope.

### **Important correction about garbage collection**

Your original note says variables are garbage-collected once a block finishes.

That is not guaranteed.

A more accurate explanation:

- Variables become inaccessible outside their lexical scope.
- Their associated data can be garbage-collected when no longer reachable.
- Closures may retain access to variables even after the block or function finishes.

## **5. Approach 4: Scoped Functions**

Functions are useful when you want to isolate variables and control when code executes.

```js
function setupAnalytics() {
  const trackerId = "TRACKER_123";

  function trackEvent(eventName) {
    console.log(trackerId, eventName);
  }

  trackEvent("USER_LOGIN");
}

setupAnalytics();
```

Here:

- `trackerId` belongs to the function scope.
- `trackEvent` is local to `setupAnalytics`.
- Nothing needs to be exposed globally.

One important distinction: a function declaration at the top level of a browser classic script can itself create a global property. Defining a function is not automatically encapsulation; the function must be placed inside an appropriate scope.

## **6. Comparison: ES Modules vs IIFE vs Block Scope vs Functions**

| Feature                        | ES Modules        | IIFE                          | Block Scope                 | Scoped Functions            |
| ------------------------------ | ----------------- | ----------------------------- | --------------------------- | --------------------------- |
| Scope                          | Module            | Function                      | Block                       | Function                    |
| Executes immediately           | Module evaluation | Yes                           | Normal execution            | When called                 |
| Supports private variables     | Yes               | Yes                           | Yes                         | Yes                         |
| Supports exports               | Yes               | Return object/manual exposure | No direct export            | Return values               |
| Strict mode                    | Automatic         | Depends on surrounding code   | Depends on surrounding code | Depends on surrounding code |
| Modern application suitability | Excellent         | Usually unnecessary           | Excellent                   | Excellent                   |

**My recommendation:**

- Prefer ES Modules for application architecture.
- Prefer `const` and `let` for local variables.
- Use functions to isolate reusable logic.
- Use IIFEs when working with legacy scripts or when immediate one-time initialization is genuinely useful.

## **7. Senior React developer interview scenarios**

### **Scenario 1: How do you avoid global variables in a React application?**

> **Answer:**

I organize application code into ES modules and keep implementation details inside their respective files. I use explicit exports and imports for shared functionality, local constants for configuration, and functions for reusable business logic.

For shared application state, I use appropriate React mechanisms such as Context, reducers, or a state-management library instead of relying on global mutable variables.

### **Scenario 2: How would you create a private API configuration?**

```js
// apiConfig.js

const BASE_URL = "https://api.example.com";

export function getApiUrl(endpoint) {
  return `${BASE_URL}/${endpoint}`;
}
```

Usage:

```js
import { getApiUrl } from "./apiConfig.js";

console.log(getApiUrl("users"));
```

The consumer can use the exported function without directly accessing `BASE_URL`.

### **Scenario 3: Can React components use IIFEs?**

Yes. Sometimes an IIFE is useful for complex conditional rendering inside JSX.

```js
function PaymentStatus({ status }) {
  return (
    <div>
      {(() => {
        if (status === "SUCCESS") {
          return <h2>Payment successful</h2>;
        }

        if (status === "FAILED") {
          return <h2>Payment failed</h2>;
        }

        return <h2>Payment pending</h2>;
      })()}
    </div>
  );
}
```

However, for complex rendering logic, extracting a helper function or using a separate component is usually more readable.

### **Scenario 4: Should you store authentication tokens in global variables?**

Generally, avoid storing sensitive authentication tokens in globally accessible JavaScript variables.

For suitable browser authentication architectures, an `HttpOnly`, `Secure`, appropriately configured `SameSite` cookie can reduce exposure to JavaScript-based token theft. Cookie-based authentication still requires appropriate CSRF protection and server-side authorization.

## **8. Interview questions to practise**

1. Why are global variables considered bad practice in large JavaScript applications?
2. How does an ES module prevent global namespace pollution?
3. What is the difference between module scope and function scope?
4. Why were IIFEs commonly used before ES Modules?
5. How does an IIFE create private variables?
6. What is the Module Pattern in JavaScript?
7. Can a closure retain variables after an IIFE finishes execution?
8. Does block scope guarantee immediate garbage collection?
9. Can a top-level function declaration still pollute the global namespace?
10. How do you manage shared state in a React application without global mutable variables?

## **9. Final interview-ready answer**

> To prevent global namespace pollution, I prefer using ES Modules, lexical scoping, and appropriately scoped functions.
>
> ES Modules provide file-level encapsulation, strict mode, and explicit imports and exports. IIFEs are useful in legacy JavaScript applications because they create an isolated function scope and execute immediately. For localized operations, I use `let` and `const` to maintain block scope.
>
> In React applications, I organize services, utilities, components, and business logic into separate modules rather than attaching variables or functions to the global object.
>
> This improves maintainability, reduces naming collisions, and makes the application easier to test and scale.

**Next recommended topic:** 2.14 – JavaScript Module Pattern, Revealing Module Pattern, Closures, Private Variables, and ES Modules: How to design reusable and encapsulated JavaScript modules.

