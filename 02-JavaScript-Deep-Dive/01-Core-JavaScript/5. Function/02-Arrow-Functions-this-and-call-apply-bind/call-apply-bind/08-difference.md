The `call()`, `apply()`, and `bind()` methods in JavaScript are all used to set the value of `this` in a function and control its behavior. Though they have a similar purpose, there are key differences in how they work, particularly in how they handle arguments and when the function is executed. Let's break down each method with examples:

### **1. `call()` Method**

- **Purpose:** The `call()` method invokes a function with a specified `this` value and arguments provided individually (not as an array).
- **Syntax:**

  ```javascript
  func.call(thisArg, arg1, arg2, ...);
  ```

- **When to use:** Use `call()` when you want to invoke a function immediately and pass the arguments one by one.

#### Example

```javascript
var employee1 = { firstName: "John", lastName: "Rodson" };
var employee2 = { firstName: "Jimmy", lastName: "Baily" };

function invite(greeting1, greeting2) {
  console.log(greeting1 + " " + this.firstName + " " + this.lastName + ", " + greeting2);
}

invite.call(employee1, "Hello", "How are you?");  // Hello John Rodson, How are you?
invite.call(employee2, "Hello", "How are you?");  // Hello Jimmy Baily, How are you?
```

- **Key Point:** The arguments are passed individually after the `this` context (i.e., `employee1` or `employee2`).

### **2. `apply()` Method**

- **Purpose:** The `apply()` method also invokes a function with a specified `this` value, but the arguments are passed as an array (or array-like object).
- **Syntax:**

  ```javascript
  func.apply(thisArg, [argsArray]);
  ```

- **When to use:** Use `apply()` when you have an array of arguments that need to be passed to the function.

#### Example

```javascript
var employee1 = { firstName: "John", lastName: "Rodson" };
var employee2 = { firstName: "Jimmy", lastName: "Baily" };

function invite(greeting1, greeting2) {
  console.log(greeting1 + " " + this.firstName + " " + this.lastName + ", " + greeting2);
}

invite.apply(employee1, ["Hello", "How are you?"]);  // Hello John Rodson, How are you?
invite.apply(employee2, ["Hello", "How are you?"]);  // Hello Jimmy Baily, How are you?
```

- **Key Point:** The arguments are passed as an array (or array-like object), i.e., `["Hello", "How are you?"]`.

### **3. `bind()` Method**

- **Purpose:** The `bind()` method returns a new function, allowing you to set `this` for that new function. The arguments can be provided at the time of binding (partial application) or when the new function is called later.
- **Syntax:**

  ```javascript
  let boundFunc = func.bind(thisArg, arg1, arg2, ...);
  ```

- **When to use:** Use `bind()` when you want to create a new function with a fixed `this` value and optionally pre-set arguments.

#### Example

```javascript
var employee1 = { firstName: "John", lastName: "Rodson" };
var employee2 = { firstName: "Jimmy", lastName: "Baily" };

function invite(greeting1, greeting2) {
  console.log(greeting1 + " " + this.firstName + " " + this.lastName + ", " + greeting2);
}

var inviteEmployee1 = invite.bind(employee1);  // Bound to employee1
var inviteEmployee2 = invite.bind(employee2);  // Bound to employee2

inviteEmployee1("Hello", "How are you?");  // Hello John Rodson, How are you?
inviteEmployee2("Hello", "How are you?");  // Hello Jimmy Baily, How are you?
```

- **Key Point:** `bind()` creates a new function, and the original function is not invoked immediately. You can invoke the bound function later, and it will always use the same `this` value.

### **Key Differences Between `call()`, `apply()`, and `bind()`**

| Feature               | `call()`                                                                            | `apply()`                                                                                       | `bind()`                                                                                                |
| --------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| **Invocation Timing** | Executes immediately.                                                               | Executes immediately.                                                                           | Returns a new function, does not execute immediately.                                                   |
| **Arguments**         | Arguments passed one by one.                                                        | Arguments passed as an array (or array-like object).                                            | Arguments passed as part of the binding process.                                                        |
| **Return Value**      | Executes the function and returns its result.                                       | Executes the function and returns its result.                                                   | Returns a new function that can be invoked later.                                                       |
| **Use Case**          | When you want to invoke a function immediately with specified `this` and arguments. | When you want to invoke a function immediately with specified `this` and arguments in an array. | When you want to create a function with a specific `this` and possibly pre-set arguments to call later. |

### **Summary:**

- **`call()`**: Executes the function immediately with a given `this` context and comma-separated arguments.
- **`apply()`**: Executes the function immediately with a given `this` context, but arguments must be passed as an array.
- **`bind()`**: Returns a new function that is permanently bound to a specific `this` context and optionally pre-set arguments, and it can be executed later.

### **Use Cases:**

- Use `call()` and `apply()` when you need to invoke the function immediately with a specific `this` context and arguments.
- Use `bind()` when you want to create a new function with a fixed `this` and pass arguments later, or when you need to use the function as a callback or event handler.

*************************

# **Difference Between **`call()`**, **`apply()`**, and **`bind()`** in JavaScript**

Your explanation is correct. These three methods control function invocation and the `this` context, but they differ in **when the function executes and how arguments are supplied**.

For a senior JavaScript interview, you should also understand partial application, strict mode, arrow functions, constructor behavior, and practical React use cases.

## **1. Understanding the three methods**

**call()**

Immediate

**apply()**

Immediate

**bind()**

Later

**Argument handling**

- `call()` → individual arguments.
- `apply()` → array or array-like object.
- `bind()` → preset arguments followed by invocation arguments.

## **2. call() — Immediate function invocation**

The `call()` method invokes a function immediately with a specified `this` value.

```js
const employee1 = {
  firstName: "John",
  lastName: "Rodson",
};

const employee2 = {
  firstName: "Jimmy",
  lastName: "Baily",
};

function invite(greeting, message) {
  return `${greeting} ${this.firstName} ${this.lastName}, ${message}`;
}

console.log(
  invite.call(employee1, "Hello", "How are you?")
);

console.log(
  invite.call(employee2, "Hi", "Welcome!")
);
```

Output:

```text
Hello John Rodson, How are you?
Hi Jimmy Baily, Welcome!
```

**Key point:** Arguments are passed individually.

## **3. apply() — Immediate invocation with array arguments**

The `apply()` method works similarly to `call()`, but arguments are provided as an array or array-like object.

```js
const employee = {
  firstName: "John",
  lastName: "Rodson",
};

function invite(greeting, message) {
  return `${greeting} ${this.firstName} ${this.lastName}, ${message}`;
}

const argumentsArray = ["Hello", "How are you?"];

console.log(
  invite.apply(employee, argumentsArray)
);
```

Output:

```text
Hello John Rodson, How are you?
```

**Practical example:**

```js
const numbers = [10, 20, 30, 40, 50];

const maximum = Math.max.apply(null, numbers);

console.log(maximum);
// 50
```

Modern alternative:

```js
const maximum = Math.max(...numbers);

console.log(maximum);
// 50
```

## **4. bind() — Create a new function**

Unlike `call()` and `apply()`, `bind()` does not immediately execute the original function.

It returns a new function with a bound `this` value and optional preset arguments.

```js
const employee = {
  firstName: "John",
  lastName: "Rodson",
};

function invite(greeting, message) {
  return `${greeting} ${this.firstName} ${this.lastName}, ${message}`;
}

const boundInvite = invite.bind(
  employee,
  "Hello"
);

console.log(boundInvite("How are you?"));
```

Output:

```text
Hello John Rodson, How are you?
```

### **How partial application works**

```js
function calculate(a, b, c) {
  return a + b + c;
}

const calculateWith10 = calculate.bind(null, 10);

console.log(calculateWith10(20, 30));
// 60

console.log(calculateWith10(5, 15));
// 30
```

The first argument is preset to `10`. Remaining arguments are supplied later.

## **5. Complete comparison table**

| Feature                 | call()               | apply()              | bind()                                    |
| ----------------------- | -------------------- | -------------------- | ----------------------------------------- |
| Execution               | Immediately          | Immediately          | Later                                     |
| Returns                 | Function result      | Function result      | New function                              |
| `this`                  | Set for invocation   | Set for invocation   | Bound for ordinary calls                  |
| Arguments               | Individual           | Array-like           | Preset + later arguments                  |
| Partial application     | No built-in support  | No built-in support  | Yes                                       |
| Reusable bound function | No                   | No                   | Yes                                       |
| Constructor behavior    | Normal function call | Normal function call | Supports `new` if target is constructible |

## **6. Important senior-level concepts**

### **A. Can call() override bind()?**

No. A bound function retains its bound `this` during ordinary function invocation.

```js
const employee1 = {
  name: "John",
};

const employee2 = {
  name: "Jimmy",
};

function showName() {
  return this.name;
}

const boundFunction = showName.bind(employee1);

console.log(boundFunction());
// John

console.log(boundFunction.call(employee2));
// John
```

The bound `this` takes precedence over the `thisArg` supplied to `call()`.

### **B. What happens when bind() is used with new?**

This is a frequently asked senior-level interview question.

```js
function Employee(name) {
  this.name = name;
}

const employeeContext = {
  department: "IT",
};

const BoundEmployee = Employee.bind(
  employeeContext,
  "Sudhir"
);

const employee = new BoundEmployee();

console.log(employee.name);
// Sudhir

console.log(employeeContext.name);
// undefined
```

When invoked with `new`, the bound `thisArg` is ignored. A new instance is created using the target constructor's construction behavior.

### **C. Does bind() work with arrow functions?**

Arrow functions have lexical `this`, so `call()`, `apply()`, and `bind()` cannot replace their `this` value.

```js
const employee = {
  name: "Sudhir",
};

const arrowFunction = () => {
  return this;
};

const boundArrow = arrowFunction.bind(employee);

console.log(boundArrow() === employee);
// false in this example
```

### **D. Strict mode and null/undefined**

```js
"use strict";

function showThis() {
  return this;
}

console.log(showThis.call(null));
// null

console.log(showThis.apply(undefined));
// undefined
```

In strict mode, `null` and `undefined` are preserved as the `this` value. In non-strict regular functions, they are substituted with the global object.

## **7. Real-world React use cases**

### **Scenario 1: Binding class component event handlers**

```jsx
import React from "react";

class Employee extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "Sudhir",
    };

    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    console.log(this.state.name);
  }

  render() {
    return (
      <button onClick={this.handleClick}>
        Show Employee
      </button>
    );
  }
}

export default Employee;
```

**Why bind()?**

It ensures that `this` inside `handleClick` refers to the component instance.

### **Scenario 2: Reusing a function with different contexts**

```js
function getFullName() {
  return `${this.firstName} ${this.lastName}`;
}

const employee1 = {
  firstName: "John",
  lastName: "Doe",
};

const employee2 = {
  firstName: "Jimmy",
  lastName: "Smith",
};

const getEmployee1Name = getFullName.bind(employee1);
const getEmployee2Name = getFullName.bind(employee2);

console.log(getEmployee1Name());
// John Doe

console.log(getEmployee2Name());
// Jimmy Smith
```

One function can be reused with different object contexts.

## **8. Interview scenario questions**

Try these carefully. These questions test actual execution behavior rather than definitions.

**JavaScript output-based quiz**

0/5 answered

**Question 1. What is the output?**

function greet() { return this.name; }\
const user = { name: 'John' };\
console.log(greet.call(user));

undefined

John

null

ReferenceError

**Question 2. What is the output?**

function add(a, b) { return a + b; }\
console.log(add.apply(null, [10, 20]));

1020

30

NaN

TypeError

**Question 3. What is the output?**

function show() { return this.name; }\
const a = { name: 'A' };\
const b = { name: 'B' };\
const fn = show\.bind(a);\
console.log(fn.call(b));

A

B

undefined

TypeError

**Question 4. What is the output?**

function add(a, b) { return a + b; }\
const fn = add.bind(null, 5);\
console.log(fn(10));

5

10

15

NaN

**Question 5. What happens here?**

function User(name) { this.name = name; }\
const obj = { name: 'Existing' };\
const BoundUser = User.bind(obj, 'New');\
const user = new BoundUser();\
console.log(obj.name, user.name);

New New

Existing New

Existing Existing

TypeError

Submit answers

## **9. Interview-ready answer**

"`call()`, `apply()`, and `bind()` are methods available on JavaScript functions to control invocation and `this`. Both call and apply invoke the function immediately. The difference is that call accepts individual arguments, whereas apply accepts an array or array-like object. Bind returns a new function with a bound `this` value and optionally preset arguments, which can be executed later. An important additional behavior is that when a bound function is called with `new`, its bound `thisArg` is ignored."

## **10. Quick revision**

- **call** → Execute now, arguments individually.
- **apply** → Execute now, arguments as an array-like object.
- **bind** → Create a function for later execution, optionally preset arguments.
- **Arrow functions** → Their lexical `this` cannot be overridden by these methods.
- **Bound functions + new** → Bound `thisArg` is ignored.

**Next recommended topic:** JavaScript function borrowing, method borrowing, partial application, currying, and practical differences between them in React and enterprise applications.

# **JavaScript Function Borrowing, Method Borrowing, Partial Application, and Currying**

These four concepts are closely related to `call()`, `apply()`, `bind()`, closures, and higher-order functions.

For senior JavaScript and React interviews, the important thing is understanding **when to reuse an existing function, when to change its execution context, and when to transform its arguments into smaller functions.**

## **1. Function borrowing**

Function borrowing means using an existing function with another object's data without copying the function or permanently attaching it to that object.

JavaScript makes this possible because functions are first-class objects and their `this` value can be controlled during invocation.

### **Example: Borrowing a method**

```js
const employee1 = {
  firstName: "John",
  lastName: "Doe",

  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  },
};

const employee2 = {
  firstName: "Sudhir",
  lastName: "Jedhe",
};

const result = employee1.getFullName.call(employee2);

console.log(result);

// Sudhir Jedhe
```

**Execution explanation:**

1. `getFullName()` belongs to `employee1`.
2. We do not copy the method to `employee2`.
3. `call(employee2)` invokes the function with `employee2` as `this`.
4. The function reads `firstName` and `lastName` from `employee2`.

**Function borrowing flow**

**employee1**

`getFullName()`

call(employee2)

**employee2**

`this.firstName` + `this.lastName`

Result: Sudhir Jedhe

## **2. Method borrowing**

Method borrowing is a specific application of function borrowing: one object's method is invoked using another object's context.

### **Example 1: Borrowing an array method**

JavaScript arrays provide methods such as `slice()`, `forEach()`, and `map()`.

An array-like object may not have those methods, but we can borrow them.

```js
const user = {
  0: "Sudhir",
  1: "React Developer",
  2: "Banking Domain",
  length: 3,
};

const result = Array.prototype.slice.call(user);

console.log(result);

// ["Sudhir", "React Developer", "Banking Domain"]
```

Why does this work?

- `slice()` operates on an array-like receiver.
- `call(user)` makes `user` the receiver.
- `slice()` reads its `length` and indexed properties.
- It returns a new array.

Modern alternative:

```js
const result = Array.from(user);
```

### **Example 2: Borrowing **`hasOwnProperty()`

```js
const account = Object.create(null);

account.accountId = 101;
account.balance = 50000;

const hasBalance = Object.prototype.hasOwnProperty.call(
  account,
  "balance"
);

console.log(hasBalance);

// true
```

Why use this approach?

An object created with `Object.create(null)` has no prototype, so it does not inherit `hasOwnProperty()`.

Using `Object.prototype.hasOwnProperty.call()` works safely for this case.

### **Example 3: Borrowing a method from another object**

```js
const customer = {
  name: "Sudhir",

  displayName() {
    return this.name;
  },
};

const admin = {
  name: "Admin User",
};

console.log(customer.displayName.call(admin));

// Admin User
```

**Important distinction:** Function borrowing and method borrowing are not separate JavaScript mechanisms. Method borrowing is simply a common form of function borrowing.

## **3. Partial application**

Partial application means creating a new function by fixing some of the arguments of an existing function.

The remaining arguments are supplied later.

You can implement partial application using closures or `bind()`.

### **Example 1: Basic partial application**

```js
function calculateTotal(price, tax, discount) {
  return price + (price * tax) - discount;
}

// Fix the tax rate and discount
const calculateWithTax = (price) => calculateTotal(price, 0.18, 100);

console.log(calculateWithTax(1000));
// 1080

console.log(calculateWithTax(2000));
// 2260
```

Here:

- `tax` is fixed at `0.18`.
- `discount` is fixed at `100`.
- `price` is supplied later.

### **Example 2: Using bind() for partial application**

```js
function multiply(a, b, c) {
  return a * b * c;
}

const multiplyByTwo = multiply.bind(null, 2);

console.log(multiplyByTwo(3, 4));
// 24

console.log(multiplyByTwo(5, 6));
// 60
```

`bind()` fixes the first argument to `2`.

### **Example 3: Creating a reusable partial function**

We can create our own utility.

```js
function partial(fn, ...presetArgs) {
  return function (...laterArgs) {
    return fn(...presetArgs, ...laterArgs);
  };
}

function createMessage(greeting, name, role) {
  return `${greeting}, ${name}. Your role is ${role}.`;
}

const createWelcomeMessage = partial(
  createMessage,
  "Welcome"
);

console.log(
  createWelcomeMessage("Sudhir", "Developer")
);

// Welcome, Sudhir. Your role is Developer.
```

This implementation demonstrates partial application using closures.

### **Practical enterprise example: Banking application**

Suppose an application has multiple transaction types, but all use the same audit logging function.

```js
function auditLog(module, action, userId, details) {
  return {
    module,
    action,
    userId,
    details,
    timestamp: new Date().toISOString(),
  };
}

// Fix the module and action
const logPayment = partial(
  auditLog,
  "Payments",
  "Payment Created"
);

const logTransfer = partial(
  auditLog,
  "Transfers",
  "Transfer Created"
);

console.log(
  logPayment(101, { amount: 5000 })
);

console.log(
  logTransfer(102, { amount: 10000 })
);
```

Benefits:

- Reuses common business logic.
- Avoids repeatedly passing fixed configuration.
- Makes function calls more expressive.
- Keeps the audit format consistent.

In production, audit logging should also be centralized and validated on the backend where appropriate; a frontend audit event is not a trusted security record.

## **4. Currying**

Currying is a technique that transforms a function accepting multiple arguments into a sequence of functions, each accepting one argument.

### **Normal function**

```js
function calculateTotal(price, tax, discount) {
  return price + (price * tax) - discount;
}

console.log(calculateTotal(1000, 0.18, 100));

// 1080
```

The function receives three arguments together.

### **Curried function**

```js
function calculateTotal(price) {
  return function (tax) {
    return function (discount) {
      return price + (price * tax) - discount;
    };
  };
}

console.log(
  calculateTotal(1000)(0.18)(100)
);

// 1080
```

Here, each function receives one argument and returns another function.

### **Execution flow**

**calculateTotal(1000)**

Captures price = 1000

**(0.18)**

Captures tax = 0.18

**(100)**

Captures discount = 100

# **1080**

Final result

### **Example 2: Currying with arrow functions**

```js
const add = a => b => c => a + b + c;

console.log(add(10)(20)(30));

// 60
```

Equivalent expanded form:

```js
const add = (a) => {
  return (b) => {
    return (c) => {
      return a + b + c;
    };
  };
};
```

### **Example 3: Generic curry utility**

A generic curry utility can transform a fixed-arity function into a curried function.

```js
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    }

    return (...nextArgs) => {
      return curried(...args, ...nextArgs);
    };
  };
}

function calculate(a, b, c) {
  return a + b + c;
}

const curriedCalculate = curry(calculate);

console.log(curriedCalculate(10)(20)(30));
// 60

console.log(curriedCalculate(10, 20)(30));
// 60

console.log(curriedCalculate(10)(20, 30));
// 60
```

**How does it work?**

1. `curry()` receives the original function.
2. `curried()` collects arguments.
3. It checks whether enough arguments have been collected.
4. If enough arguments exist, it executes the original function.
5. Otherwise, it returns another function to collect more arguments.

Important limitation: This simple implementation uses `fn.length` to determine arity. Default parameters, rest parameters, and functions with unusual signatures can make that approach unsuitable. It also does not handle placeholders or every possible invocation pattern.

## **5. Partial application vs currying**

This is one of the most important interview distinctions.

**Partial application**

`add(10, 20, 30)`

Fix some arguments and supply the remaining arguments together.

`partial(add, 10)(20, 30)`

**Currying**

`add(10)(20)(30)`

Transform the function into a sequence of single-argument functions.

| Feature               | Partial application       | Currying                     |
| --------------------- | ------------------------- | ---------------------------- |
| Main purpose          | Fix some arguments        | Transform function structure |
| Arguments             | Can be supplied in groups | Usually one at a time        |
| Output                | New function              | Sequence of functions        |
| Common implementation | `bind()`, closure         | Nested functions             |
| Example               | `add(10, 20)(30)`         | `add(10)(20)(30)`            |

Note: Partial application and currying are related but not identical. A curried function can also be partially applied by supplying only some of its arguments.

## **6. Function borrowing vs partial application vs currying**

| Concept             | Changes `this`?                     | Changes argument handling?               | Returns a function?          |
| ------------------- | ----------------------------------- | ---------------------------------------- | ---------------------------- |
| Function borrowing  | Usually, when using call/apply/bind | Not necessarily                          | Depends on invocation method |
| Method borrowing    | Usually, when using call/apply/bind | Not necessarily                          | Depends on invocation method |
| Partial application | Not necessarily                     | Fixes some arguments                     | Yes                          |
| Currying            | Not necessarily                     | Converts arguments into successive calls | Yes                          |

Remember:

- Borrowing focuses on **which object supplies the context**.
- Partial application focuses on **which arguments are already known**.
- Currying focuses on **how a function accepts its arguments**.

## **7. Practical differences in React applications**

Let's understand where these concepts are useful in a real enterprise React application.

### **Scenario 1: Function borrowing in a React utility**

Suppose you receive an array-like response from a legacy API and need to convert it into a normal array.

```js
const apiResponse = {
  0: { id: 1, name: "Savings Account" },
  1: { id: 2, name: "Current Account" },
  length: 2,
};

const accounts = Array.prototype.slice.call(apiResponse);

console.log(accounts);
```

In modern code, prefer:

```js
const accounts = Array.from(apiResponse);
```

**When useful:** Working with legacy APIs, array-like objects, generic utilities, and built-in methods that operate on a receiver.

### **Scenario 2: Partial application for reusable React event handlers**

Suppose you have a table with multiple transaction rows. Each row has its own transaction ID.

```jsx
function TransactionList({ transactions }) {
  const handleApprove = (transactionId, status) => {
    console.log(transactionId, status);
  };

  return (
    <div>
      {transactions.map((transaction) => (
        <button
          key={transaction.id}
          onClick={() => handleApprove(transaction.id, "APPROVED")}
        >
          Approve {transaction.id}
        </button>
      ))}
    </div>
  );
}
```

We can extract a reusable partial application utility:

```js
function partial(fn, ...presetArgs) {
  return (...laterArgs) => fn(...presetArgs, ...laterArgs);
}
```

Usage:

```jsx
function TransactionList({ transactions }) {
  const handleApprove = (transactionId, status) => {
    console.log(transactionId, status);
  };

  return transactions.map((transaction) => {
    const approveTransaction = partial(
      handleApprove,
      transaction.id
    );

    return (
      <button
        key={transaction.id}
        onClick={() => approveTransaction("APPROVED")}
      >
        Approve {transaction.id}
      </button>
    );
  });
}
```

Here, the transaction ID is preset, and the status is supplied later.

**Performance consideration:** This example creates new functions during rendering. That is not automatically a problem, but for large lists or memoized child components, consider whether stable callbacks are actually needed. `useCallback` can help when there is a measured or identifiable reason.

### **Scenario 3: Currying for reusable API configuration**

Suppose your application communicates with several banking APIs.

You have a common API request function:

```js
function apiRequest(baseUrl, endpoint, method, payload) {
  console.log({
    url: `${baseUrl}${endpoint}`,
    method,
    payload,
  });
}
```

You can curry this function:

```js
const apiRequest = baseUrl => endpoint => method => payload => {
  console.log({
    url: `${baseUrl}${endpoint}`,
    method,
    payload,
  });
};
```

Now create reusable API functions:

```js
const bankingApi = apiRequest("/api/banking");

const accountApi = bankingApi("/accounts");

const getAccounts = accountApi("GET");

const createAccount = accountApi("POST");

getAccounts(null);

createAccount({
  accountName: "Savings",
  initialBalance: 10000,
});
```

Benefits:

- Common API configuration is reused.
- Base URLs are not repeatedly supplied.
- Functions can be composed and tested independently.
- API-specific functions become easier to organize.

In production, this should be combined with authentication, response validation, error handling, cancellation, and appropriate request types.

### **Scenario 4: Currying for reusable validation**

Consider a banking application with multiple validation rules.

```js
const validateMinLength = minLength => value => {
  return value.length >= minLength;
};

const validateMaxLength = maxLength => value => {
  return value.length <= maxLength;
};

const validateRequired = value => {
  return value !== null &&
    value !== undefined &&
    value.trim() !== "";
};
```

Create reusable validators:

```js
const validateAccountNumberMin = validateMinLength(10);

const validateAccountNumberMax = validateMaxLength(16);

console.log(validateAccountNumberMin("1234567890"));
// true

console.log(validateAccountNumberMax("12345678901234567"));
// false
```

A reusable React validation component can consume these functions:

```js
function AccountNumberField({ value }) {
  const isValid =
    validateRequired(value) &&
    validateAccountNumberMin(value) &&
    validateAccountNumberMax(value);

  return (
    <div>
      <input value={value} readOnly />
      {!isValid && <p>Invalid account number</p>}
    </div>
  );
}
```

This separates validation rules from UI rendering.

## **8. Enterprise application use-case comparison**

| Enterprise requirement                  | Suitable concept               | Example                              |
| --------------------------------------- | ------------------------------ | ------------------------------------ |
| Reuse a method with another object      | Function borrowing             | Reuse a common object method         |
| Work with array-like API responses      | Method borrowing               | Borrow `slice()`                     |
| Reuse a configured logging function     | Partial application            | Fix module and action                |
| Reuse an API client configuration       | Currying / partial application | Fix base URL and headers             |
| Build reusable validation rules         | Currying                       | `minLength(10)`                      |
| Configure event callbacks               | Partial application            | Fix transaction ID                   |
| Handle legacy class component callbacks | `bind()`                       | Bind component instance              |
| Build reusable data transformations     | Currying / composition         | Configurable transformation pipeline |

## **9. Common mistakes and interview traps**

**1. Is function borrowing the same as inheritance?**

No. Borrowing invokes an existing function with another receiver. It does not establish a prototype relationship or inheritance.

**2. Is currying the same as closure?**

No. Currying is a function transformation technique. Closures are a JavaScript language feature that allow functions to access variables from their lexical environment. Currying is often implemented using closures.

**3. Is partial application the same as bind()?**

No. `bind()` provides a built-in way to preset arguments, but partial application is a broader programming technique that can be implemented using closures, wrappers, or libraries.

**4. Does currying always improve performance?**

No. It may create additional function objects and introduce extra calls. Its main benefits are composition, reuse, and clearer configuration—not guaranteed performance improvement.

**5. Should we use currying everywhere in React?**

No. Use it when it simplifies reusable logic. Ordinary functions are often easier to understand.

**6. Does useCallback implement currying?**

No. `useCallback` caches a function definition between renders when dependencies are unchanged. It does not automatically transform a multi-argument function into a curried function.

## **10. Senior-level interview questions**

Here are some realistic questions to practice.

**Senior JavaScript interview quiz**

0/6 answered

**1. What is the main purpose of function borrowing?**

Copying an object's properties

Using an existing function with another object's context

Creating a prototype chain

Converting a function into a Promise

**2. What is the difference between currying and partial application?**

They are exactly the same

Currying transforms argument handling into successive functions; partial application fixes some arguments

Currying changes this; partial application changes prototypes

Partial application only works with bind()

**3. Which expression demonstrates currying?**

add(10, 20, 30)

add.call(obj, 10)

add(10)(20)(30)

add.bind(obj)

**4. Does function borrowing create inheritance?**

Yes

No

Only with apply()

Only with bind()

**5. You need a reusable validator with a fixed minimum length. Which technique is a natural fit?**

Function borrowing

Currying or partial application

Prototype inheritance

Event delegation

**6. Does useCallback automatically curry a function?**

Yes

No

Only for event handlers

Only when dependencies are empty

Submit answers

## **11. Final interview revision**

| Concept             | Remember this                                                     |
| ------------------- | ----------------------------------------------------------------- |
| Function borrowing  | Reuse a function with a different `this` context                  |
| Method borrowing    | Invoke one object's method using another object's context         |
| Partial application | Fix some arguments and supply the rest later                      |
| Currying            | Convert a multi-argument function into successive function calls  |
| Closure             | Preserve access to lexical variables                              |
| call()              | Invoke immediately with individual arguments                      |
| apply()             | Invoke immediately with array-like arguments                      |
| bind()              | Return a function with bound `this` and optional preset arguments |

**My recommendation for your next JavaScript study topic:** Function composition and higher-order functions — including `map()`, `filter()`, `reduce()`, `compose()`, `pipe()`, pure functions, and how these patterns are used in enterprise React applications.
