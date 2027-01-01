# **1**

Private count = 1

increment()

decrement()

getCount()

Each function call creates independent private state.

**Interview point:** Closures do not capture a snapshot of a variable's value. They retain access to the variable binding, so changes made through one closure function are visible to other functions sharing that binding.

## **4. How are Private Variables Different from Public Variables?**

Consider the following example:

```js
const Employee = (function () {
  let salary = 80000; // Private

  const employeeName = "Sudhir"; // Private

  function calculateBonus() {
    return salary * 0.1;
  }

  return {
    getName() {
      return employeeName;
    },

    getSalary() {
      return salary;
    },

    getBonus() {
      return calculateBonus();
    },
  };
})();
```

| Member             | Accessibility |
| ------------------ | ------------- |
| `salary`           | Private       |
| `employeeName`     | Private       |
| `calculateBonus()` | Private       |
| `getName()`        | Public        |
| `getSalary()`      | Public        |
| `getBonus()`       | Public        |

Usage:

```js
console.log(Employee.getName()); // Sudhir
console.log(Employee.getSalary()); // 80000
console.log(Employee.getBonus()); // 8000

console.log(Employee.salary); // undefined
```

### **Can we modify private variables from outside?**

Not directly.

However, we can expose controlled methods that modify private variables.

```js
const Employee = (function () {
  let salary = 80000;

  return {
    updateSalary(newSalary) {
      if (newSalary > 0) {
        salary = newSalary;
      }
    },

    getSalary() {
      return salary;
    },
  };
})();

Employee.updateSalary(90000);

console.log(Employee.getSalary());
// 90000
```

This provides controlled access to internal state.

**Important:** Closure-based privacy is an encapsulation mechanism, not a security boundary. Sensitive information and authorization must be protected on the server.

## **5. What are ES Modules?**

ES Modules (ECMAScript Modules) are the standard JavaScript module system.

They allow us to split an application into multiple files and explicitly share functionality using:

- `export`
- `export default`
- `import`

Unlike the traditional Module Pattern, ES Modules provide native module-level scope.

### **Example folder structure**

```text
src/
│
├── utils/
│   └── calculation.js
│
├── services/
│   └── userService.js
│
├── components/
│   └── UserProfile.jsx
│
└── App.jsx
```

### **Step 1: Create a module**

`calculation.js`

```js
// Private to this module
const TAX_RATE = 0.18;

// Named exports
export function calculateTax(amount) {
  return amount * TAX_RATE;
}

export function calculateTotal(amount) {
  return amount + calculateTax(amount);
}
```

`TAX_RATE` is not exported, so another module cannot import it directly.

### **Step 2: Import the module**

`App.js`

```js
import { calculateTax, calculateTotal } from "./calculation.js";

console.log(calculateTax(1000));
// 180

console.log(calculateTotal(1000));
// 1180
```

### **Step 3: Default export**

`userService.js`

```js
function getUserDetails(userId) {
  return {
    id: userId,
    name: "Sudhir",
  };
}

export default getUserDetails;
```

Import:

```js
import getUserDetails from "./userService.js";

console.log(getUserDetails(101));
```

### **Named Export vs Default Export**

| Named Export                             | Default Export                 |
| ---------------------------------------- | ------------------------------ |
| Can export multiple members.             | One default export per module. |
| Import using the exported name.          | Import using any local name.   |
| Curly braces required for named imports. | No curly braces required.      |
| Supports selective imports.              | Imports the default export.    |

## **6. How are ES Modules different from the Module Pattern?**

This is an important senior-level interview question.

| Feature             | Module Pattern                          | ES Modules                |
| ------------------- | --------------------------------------- | ------------------------- |
| Scope               | Function scope created by IIFE          | Module-level scope        |
| Encapsulation       | Closures                                | Module scope              |
| Private variables   | Local variables                         | Non-exported declarations |
| Public API          | Returned object                         | Exported members          |
| Reusability         | Function invocation and returned object | Import/export             |
| Loading             | IIFE executes immediately               | Module loading system     |
| Dependency handling | Usually manual                          | Static imports            |
| Browser support     | Traditional JavaScript                  | Native module support     |
| Strict mode         | Depends on surrounding code             | Automatically enabled     |

### **Important ES Module concepts**

**1. Module scope**

Top-level declarations are not added to `window` in browser ES Modules.

```js
// module.js

var userName = "Sudhir";
let age = 30;

console.log(globalThis.userName);
// undefined
```

**2. Live bindings**

ES Module imports are live read-only bindings to exported values.

```js
// counter.js

export let count = 0;

export function increment() {
  count++;
}
```

```js
// app.js

import { count, increment } from "./counter.js";

console.log(count); // 0

increment();

console.log(count); // 1
```

The importer sees the updated value because the import refers to the exported binding, not a copied snapshot.

You cannot reassign the imported binding:

```text
count = 10; // TypeError
```

**3. Circular dependencies**

ES Modules can support circular imports, but initialization order and access to uninitialized bindings must be considered. Circular dependencies can introduce difficult-to-debug initialization problems.

**4. Static imports**

Imports and exports are statically analyzed.

```js
import { calculateTotal } from "./calculation.js";
```

For conditional loading, use dynamic imports:

```js
async function loadReports() {
  const reportModule = await import("./reports.js");

  reportModule.generateReport();
}
```

## **7. Module Pattern vs ES Module: A practical React application example**

Suppose you are building an enterprise banking application.

You need to maintain account-related business logic and avoid exposing internal implementation details.

### **Option A: Traditional Module Pattern**

```js
const AccountService = (function () {
  let accounts = [];

  function validateAccount(account) {
    return account && account.accountNumber;
  }

  function addAccount(account) {
    if (!validateAccount(account)) {
      throw new Error("Invalid account");
    }

    accounts.push(account);
  }

  function getAccounts() {
    return [...accounts];
  }

  return {
    addAccount,
    getAccounts,
  };
})();
```

### **Option B: Modern ES Module**

`accountService.js`

```js
const accounts = [];

function validateAccount(account) {
  return account && account.accountNumber;
}

export function addAccount(account) {
  if (!validateAccount(account)) {
    throw new Error("Invalid account");
  }

  accounts.push(account);
}

export function getAccounts() {
  return [...accounts];
}
```

`AccountList.jsx`

```js
import { useEffect, useState } from "react";
import { addAccount, getAccounts } from "./accountService.js";

function AccountList() {
  const [accounts, setAccounts] = useState([]);

  useEffect(() => {
    addAccount({
      accountNumber: "123456",
    });

    setAccounts(getAccounts());
  }, []);

  return (
    <div>
      <h2>Account List</h2>

      {accounts.map((account) => (
        <p key={account.accountNumber}>{account.accountNumber}</p>
      ))}
    </div>
  );
}

export default AccountList;
```

### **Which approach would you choose?**

For a modern React application, I would generally choose ES Modules because:

- They provide native module-level encapsulation.
- They make dependencies explicit.
- They support static analysis and tree shaking.
- They improve code organization and maintainability.
- They integrate naturally with React tooling.

However, the module-level `accounts` array is shared mutable state. In a real application, I would generally use React state, Context, Redux, or another state-management approach for UI state, and an API service for server-managed account data.

Also, hiding a client-side account array does not protect banking data. The backend must enforce authentication and authorization.

## **8. Can ES Modules provide private variables without closures?**

Yes.

ES Modules have their own module scope. Any declaration that is not exported is inaccessible to importing modules.

Example:

```js
// paymentService.js

const API_SECRET = "internal-value";

function validatePayment(amount) {
  return amount > 0;
}

export function processPayment(amount) {
  if (!validatePayment(amount)) {
    throw new Error("Invalid payment");
  }

  return {
    amount,
    status: "success",
  };
}
```

Another file can access `processPayment`, but cannot directly import `API_SECRET` or `validatePayment`.

**Important distinction:**

- Module Pattern uses closures to encapsulate private variables.
- ES Modules use module scope to encapsulate non-exported declarations.
- ES Modules can also use closures internally when implementing private state.

Never put actual production secrets in frontend JavaScript. Bundled client-side code can be inspected by users.

## **9. Real-world React interview scenarios**

### **Scenario 1: Prevent global variable pollution**

**Question:** You have multiple JavaScript files in a large application. Developers are declaring global variables and overwriting each other's functions. How would you solve this?

> **Answer:**

I would organize the application using ES Modules and separate responsibilities into components, services, utilities, and constants. I would use explicit named exports and imports instead of attaching application logic to the global object.

### **Scenario 2: Protect internal business logic**

**Question:** You have a payment module where the transaction amount should only be modified through approved methods. How would you implement it?

> **Answer:**

I can use closure-based encapsulation or module-private state. I would expose methods such as `deposit`, `withdraw`, and `getBalance`, while keeping internal variables private. I would also validate all operations on the server because client-side encapsulation does not provide security.

### **Scenario 3: Share functionality across React components**

**Question:** Multiple React components need the same calculation logic. Would you use the Module Pattern or ES Modules?

> **Answer:**

I would create a reusable utility module and export the calculation functions. Each component can import the same implementation. If the calculation depends on component-specific state or React lifecycle behavior, I would consider a custom hook instead.

### **Scenario 4: Manage shared mutable state**

**Question:** You have a module-level variable that is shared between several React components. What problems might occur?

> **Answer:**

The components can read shared data, but changing a normal module-level variable does not trigger React rendering. It can also introduce unpredictable behavior when multiple components modify the same data. I would use React state, Context, Redux, or an external store with a proper subscription mechanism.

### **Scenario 5: Difference between closure and module scope**

**Question:** Are closures and ES Modules the same thing?

> **Answer:**

No. A closure is a JavaScript language behavior where a function retains access to its outer lexical environment. ES Modules are a module system that provides file-level scope and explicit dependency management. ES Modules can use closures internally, but they solve different problems.

## **10. Common senior-level interview questions**

**Test your understanding**

12/12 revealed

1.What is the Module Pattern in JavaScript?

A design pattern that uses an IIFE and closures to encapsulate private data and expose selected public methods.

2.What is the Revealing Module Pattern?

A variation where functions are defined internally and selected functions are returned as the public API.

3.How do closures support data privacy?

Returned functions retain access to their outer lexical environment, allowing them to access variables that external code cannot directly access.

4.Can private variables be modified externally?

Not directly. They can only be modified through exposed methods, unless the module itself provides another access path.

5.Are closure-based private variables secure?

No. They provide encapsulation, not a security boundary. Sensitive operations and data require server-side protection.

6.What is the main difference between IIFE modules and ES Modules?

IIFE modules use function scope and closures; ES Modules use native module scope and explicit imports and exports.

7.Can an ES Module contain private functions?

Yes. Any function or variable that is not exported remains private to that module.

8.What are live bindings in ES Modules?

Imports refer to exported bindings, so changes to an exported binding are visible to importers.

9.Can imported ES Module variables be reassigned?

No. Imported bindings are read-only from the importing module, although the exporting module may update them.

10.Does changing a module-level variable trigger a React re-render?

No. React does not automatically subscribe to ordinary module variables. Use React state or a subscribed external store.

11.What is the purpose of dynamic import?

It loads a module on demand and returns a Promise, which can support code splitting and conditional loading.

12.Can two imports share the same module state?

Yes. Within the same module instance in a JavaScript realm, importers generally share the module's bindings and state.

Hide all answers

## **11. Interview-ready answer (2-minute explanation)**

If the interviewer asks, **"How do you design reusable and encapsulated JavaScript modules?"**, you can answer:

> In JavaScript, I use encapsulation to separate internal implementation details from the public API.
>
> Traditionally, we used the Module Pattern with IIFEs and closures. We declare private variables and functions inside an IIFE and return only the methods that need to be accessible externally.
>
> The Revealing Module Pattern is a variation where all functions are defined internally and only selected functions are exposed through the returned object.
>
> Closures make this possible because returned functions retain access to their outer lexical environment, even after the outer function has completed execution.
>
> In modern applications, I prefer ES Modules because they provide native module-level scope, explicit imports and exports, better dependency management, and support for tree shaking.
>
> In React applications, I organize reusable functionality into components, custom hooks, utility functions, and service modules. For shared UI state, I use React state or an appropriate state-management solution instead of relying on ordinary module-level variables.
>
> This approach improves maintainability, reusability, testability, and separation of concerns.

## **12. Key takeaways**

| Concept                  | Main purpose                                         |
| ------------------------ | ---------------------------------------------------- |
| Module Pattern           | Encapsulate data using IIFEs and closures            |
| Revealing Module Pattern | Expose a clearly defined public API                  |
| Closure                  | Retain access to outer lexical variables             |
| Private Variables        | Prevent direct external access to internal state     |
| ES Modules               | Organize modern JavaScript using imports and exports |
| React Custom Hooks       | Reuse stateful component logic                       |
| React State Management   | Manage shared UI state predictably                   |

**My recommendation for a senior React developer:** Be particularly comfortable explaining the difference between closure-based privacy, ES Module scope, and React state management. These concepts are related, but they solve different architectural problems.

**Next topic:** 2.15 – JavaScript Design Patterns: Singleton, Factory, Observer, Strategy, and Dependency Injection with practical React examples.
