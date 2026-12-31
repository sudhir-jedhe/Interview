# **2.14 – JavaScript Module Pattern, Revealing Module Pattern, Closures, Private Variables, and ES Modules**

When developing a large JavaScript or React application, we need to organize code into reusable modules while protecting internal implementation details.

For example, consider an application with:

- Authentication and authorization
- API services
- Payment processing
- User management
- Shopping cart
- Form validation
- Business rules

If every variable and function is globally accessible, different parts of the application can accidentally modify or overwrite each other's data.

JavaScript provides several approaches to encapsulation:

1. Module Pattern
2. Revealing Module Pattern
3. Closures and Private Variables
4. ES Modules (`import` and `export`)

Let's understand each with practical examples.

## **1. What is the Module Pattern?**

The **Module Pattern** is a JavaScript design pattern that uses closures to create private variables and expose only selected public methods.

It helps us:

- Encapsulate related variables and functions.
- Protect internal data from direct access.
- Expose a controlled public API.
- Avoid global namespace pollution.
- Organize reusable business logic.

### **Example: Module Pattern**

```js
const BankAccount = (function () {
  // Private variable
  let balance = 10000;

  // Private function
  function validateAmount(amount) {
    return typeof amount === "number" && amount > 0;
  }

  // Public methods
  return {
    deposit(amount) {
      if (!validateAmount(amount)) {
        return "Invalid deposit amount";
      }

      balance += amount;
      return balance;
    },

    withdraw(amount) {
      if (!validateAmount(amount)) {
        return "Invalid withdrawal amount";
      }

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
})();
```

### **Usage**

```js
console.log(BankAccount.getBalance());
// 10000

console.log(BankAccount.deposit(5000));
// 15000

console.log(BankAccount.withdraw(2000));
// 13000

console.log(BankAccount.balance);
// undefined

console.log(BankAccount.validateAmount);
// undefined
```

### **How does it work internally?**

## **BankAccount module**

**Private scope (closure)**

- `balance`
- `validateAmount()`

  Not directly accessible through BankAccount.

Exposes selected methods

**Public API**

- `deposit()`
- `withdraw()`
- `getBalance()`

**External application**

`BankAccount.deposit(5000)`

**Important concept:** The returned methods retain access to the lexical environment in which they were created. This is closure-based encapsulation.

The variable `balance` remains accessible to the public methods, even after the IIFE has finished executing.

## **2. What is the Revealing Module Pattern?**

The **Revealing Module Pattern** is a variation of the Module Pattern.

Instead of defining public methods directly inside the returned object, we define all functions internally and explicitly reveal selected functions through the returned object.

This makes it easier to distinguish internal implementation from the public API.

### **Example**

```js
const UserModule = (function () {
  // Private variables
  let users = [];

  // Private function
  function validateUser(user) {
    return user && user.name && user.email;
  }

  // Internal functions
  function addUser(user) {
    if (!validateUser(user)) {
      return "Invalid user";
    }

    users.push(user);
    return "User added successfully";
  }

  function getUsers() {
    return [...users];
  }

  function getUserCount() {
    return users.length;
  }

  // Reveal selected functions
  return {
    addUser,
    getUsers,
    getUserCount
  };
})();
```

### **Usage**

```js
console.log(
  UserModule.addUser({
    name: "Sudhir",
    email: "sudhir@example.com"
  })
);

// User added successfully

console.log(UserModule.getUsers());
// [{ name: "Sudhir", email: "sudhir@example.com" }]

console.log(UserModule.getUserCount());
// 1

console.log(UserModule.validateUser);
// undefined

console.log(UserModule.users);
// undefined
```

### **Module Pattern vs Revealing Module Pattern**

| Module Pattern                                                 | Revealing Module Pattern                                   |
| -------------------------------------------------------------- | ---------------------------------------------------------- |
| Public methods can be defined directly in the returned object. | Functions are defined internally and selectively returned. |
| Public and private methods may be mixed in the implementation. | Public API is explicitly listed at the end.                |
| Encapsulation through closures.                                | Encapsulation through closures.                            |
| Useful for modularizing related functionality.                 | Useful when you want a clearly defined public interface.   |

**Senior-level point:** Both patterns rely on closures. The main difference is how the public interface is organized and exposed.

## **3. How do Closures help create Private Variables?**

A closure occurs when a function retains access to variables from its outer lexical scope, even after the outer function has completed execution.

This behavior makes closures useful for implementing private state.

### **Example: Private Counter**

```js
function createCounter() {
  let count = 0;

  return {
    increment() {
      count++;
      return count;
    },

    decrement() {
      count--;
      return count;
    },

    getCount() {
      return count;
    }
  };
}

const counter1 = createCounter();
const counter2 = createCounter();

console.log(counter1.increment()); // 1
console.log(counter1.increment()); // 2

console.log(counter2.increment()); // 1

console.log(counter1.getCount());  // 2
console.log(counter2.getCount());  // 1
```

### **What happens internally?**

Each time `createCounter()` executes, it creates a separate lexical environment.

## **Independent closure instances**

**counter1**

# **2**

Private count = 2

increment()

decrement()

getCount()

**counter2**

