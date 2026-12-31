# **Prototype in JavaScript**

A **prototype in JavaScript** is an object from which another object can inherit properties and methods.

JavaScript uses **prototypal inheritance**. When you access a property on an object, JavaScript first checks the object itself. If the property is not found, it looks at its prototype. This continues up the *prototype chain* until the property is found or the chain ends.

## **1. Simple example**

```javascript
const user = {
  name: "Sudhir",
  greet() {
    console.log(`Hello, ${this.name}`);
  }
};

const employee = {
  role: "Developer"
};

// Set user as employee's prototype
Object.setPrototypeOf(employee, user);

console.log(employee.role); // Developer
console.log(employee.name); // Sudhir (inherited)

employee.greet(); // Hello, Sudhir
```

**How it works:**

- JavaScript checks `employee` for `name`.
- It doesn't find `name`.
- It checks `employee`'s prototype (`user`).
- It finds `name` in `user` and returns `"Sudhir"`.

**Prototype chain**

**employee object**

`role: "Developer"`

[[Prototype]]

**user object**

`name: "Sudhir"` · `greet()`

[[Prototype]]

**Object.prototype**

null (end of chain)

## **2. Prototype using a constructor function**

Before ES6 classes, constructor functions were commonly used to create multiple objects that share methods.

```javascript
function Employee(name, salary) {
  this.name = name;
  this.salary = salary;
}

// Add shared method to prototype
Employee.prototype.getDetails = function () {
  return `${this.name} earns ${this.salary}`;
};

const emp1 = new Employee("John", 50000);
const emp2 = new Employee("David", 60000);

console.log(emp1.getDetails());
// John earns 50000

console.log(emp2.getDetails());
// David earns 60000
```

**Why use **`Employee.prototype`**?**

Instead of creating a separate `getDetails()` function for every employee, both objects share the same method through the prototype.

```javascript
console.log(emp1.getDetails === emp2.getDetails);
// true
```

## **3. Prototype with ES6 classes**

JavaScript classes also use prototypes internally.

```javascript
class BankAccount {
  constructor(accountHolder, balance) {
    this.accountHolder = accountHolder;
    this.balance = balance;
  }

  deposit(amount) {
    this.balance += amount;
    return this.balance;
  }
}

const account1 = new BankAccount("John", 10000);

console.log(account1.deposit(2000)); // 12000

console.log(
  Object.getPrototypeOf(account1) === BankAccount.prototype
); // true
```

The `deposit()` method is stored on `BankAccount.prototype`, not copied onto each account instance.

## **4. Important prototype-related properties and methods**

| Property / Method                   | Purpose                                                             |
| ----------------------------------- | ------------------------------------------------------------------- |
| `prototype`                         | Object used as the prototype for instances created by a constructor |
| `__proto__`                         | Legacy accessor for an object's internal prototype                  |
| `Object.getPrototypeOf()`           | Gets an object's prototype                                          |
| `Object.setPrototypeOf()`           | Changes an object's prototype                                       |
| `Object.create()`                   | Creates an object with a specified prototype                        |
| `Object.prototype.hasOwnProperty()` | Checks whether a property belongs directly to an object             |

Example:

```javascript
const parent = {
  company: "ABC Bank"
};

const child = Object.create(parent);

child.name = "John";

console.log(child.name);    // John
console.log(child.company); // ABC Bank

console.log(
  Object.hasOwn(child, "company")
); // false

console.log(
  Object.hasOwn(child, "name")
); // true
```

## **5. Prototype vs **`__proto__`

| `prototype`                             | `__proto__`                     |
| --------------------------------------- | ------------------------------- |
| Exists on constructor functions         | Accessor available on objects   |
| Used when creating instances with `new` | Refers to an object's prototype |
| Example: `Employee.prototype`           | Example: `emp1.__proto__`       |

Remember:

```javascript
function Employee() {}

const emp = new Employee();

console.log(emp.__proto__ === Employee.prototype);
// true
```

Prefer `Object.getPrototypeOf()` over directly using `__proto__`.

## **6. Real-world interview scenario**

**Scenario:** You are developing a banking application with 10,000 customer account objects. Every account needs a `getBalance()` method.

Which approach is better?

**Approach 1: Method inside constructor**

```javascript
function Account(balance) {
  this.balance = balance;

  this.getBalance = function () {
    return this.balance;
  };
}
```

Each account gets its own function instance.

**Approach 2: Method on prototype**

```javascript
function Account(balance) {
  this.balance = balance;
}

Account.prototype.getBalance = function () {
  return this.balance;
};
```

All account instances share the same method.

Preferred for shared methods

 Approach 2 generally uses less memory because the method is shared rather than recreated for every account.

## **7. Senior JavaScript interview questions**

1. What is prototypal inheritance?
2. What is the difference between `prototype` and `__proto__`?
3. What is the prototype chain?
4. How does JavaScript resolve properties?
5. What happens when a property exists on both an object and its prototype?
6. How do ES6 classes use prototypes internally?
7. What is the difference between `Object.create()` and `new`?
8. Can we modify an object's prototype at runtime?
9. What is prototype pollution, and how can you prevent it?
10. How do you check whether a property is an own property or inherited?

**Interview-ready answer:**

"Prototype in JavaScript is an object that allows other objects to inherit properties and methods. JavaScript follows prototypal inheritance. When a property is accessed, JavaScript first checks the object itself and then searches its prototype chain. We commonly use prototypes to share methods across multiple instances, improving memory efficiency."

# **JavaScript Prototype – 10 Senior Interview Questions and Answers**

## **1. What is prototypal inheritance?**

<details><summary>Show Answer</summary>


Prototypal inheritance is a JavaScript mechanism that allows one object to inherit properties and methods from another object.

Every JavaScript object has an internal prototype reference, which points to another object or `null`.

**Example:**

```javascript
const parent = {
  company: "ABC Bank",
  getCompany() {
    return this.company;
  }
};

const employee = Object.create(parent);

employee.name = "Sudhir";

console.log(employee.name);       // Sudhir
console.log(employee.company);   // ABC Bank
console.log(employee.getCompany()); // ABC Bank
```

Here:

- `employee` owns the `name` property.
- `employee` inherits `company` and `getCompany()` from `parent`.

**Real-world use case:** Multiple banking account objects can share common methods through a prototype instead of creating duplicate methods.


</details>

## **2. What is the difference between **`prototype`** and **`__proto__`**?**

<details><summary>Show Answer</summary>


Both are related to inheritance, but they serve different purposes.

| `prototype`                                             | `__proto__`                             |
| ------------------------------------------------------- | --------------------------------------- |
| Property of constructor functions                       | Legacy accessor on objects              |
| Used as the prototype for instances created using `new` | Accesses an object's internal prototype |
| Used to define shared methods                           | Used to inspect or change the prototype |
| Example: `Employee.prototype`                           | Example: `emp.__proto__`                |

**Example:**

```javascript
function Employee(name) {
  this.name = name;
}

Employee.prototype.greet = function () {
  return `Hello ${this.name}`;
};

const emp = new Employee("John");

console.log(emp.__proto__ === Employee.prototype);
// true

console.log(emp.greet());
// Hello John
```

**Interview tip:** Prefer `Object.getPrototypeOf()` instead of directly using `__proto__`.

```javascript
Object.getPrototypeOf(emp) === Employee.prototype;
// true
```


</details>

## **3. What is the prototype chain?**

<details><summary>Show Answer</summary>


The prototype chain is the sequence of objects JavaScript searches when a requested property is not found on the original object.

The chain continues until:

- The property is found, or
- JavaScript reaches `null`.

**Example:**

```javascript
const grandparent = {
  country: "India"
};

const parent = Object.create(grandparent);
parent.company = "ABC Bank";

const employee = Object.create(parent);
employee.name = "John";

console.log(employee.name);    // John
console.log(employee.company); // ABC Bank
console.log(employee.country); // India
```

Prototype chain:

```plaintext
employee
   |
   v
parent
   |
   v
grandparent
   |
   v
Object.prototype
   |
   v
null
```

**Real-world use case:** An employee object can inherit common company information from a parent object and global object methods from `Object.prototype`.


</details>

## **4. How does JavaScript resolve properties?**

<details><summary>Show Answer</summary>


When accessing a property, JavaScript follows these steps:

1. Checks whether the property exists directly on the object.
2. If not found, checks the object's prototype.
3. Continues searching up the prototype chain.
4. Returns the property value if found.
5. Returns `undefined` if the property is not found.

**Example:**

```javascript
const user = {
  role: "Admin"
};

const employee = Object.create(user);

employee.name = "John";

console.log(employee.name); // John
console.log(employee.role); // Admin
console.log(employee.age);  // undefined
```

JavaScript finds `role` on the prototype object.

**Senior-level point:** Property lookup and property assignment are different. Assigning a property generally creates or updates an own property rather than modifying the prototype's property.


</details>

## **5. What happens when a property exists on both an object and its prototype?**

<details><summary>Show Answer</summary>


The object's own property takes precedence over the inherited property. This is called **property shadowing**.

**Example:**

```javascript
const parent = {
  role: "Manager"
};

const employee = Object.create(parent);

employee.role = "Developer";

console.log(employee.role);
// Developer

console.log(parent.role);
// Manager
```

Explanation:

- Initially, `employee.role` resolves to `"Manager"` through inheritance.
- After assignment, `employee` gets its own `role` property.
- Its own property shadows the inherited property.

Check:

```javascript
console.log(Object.hasOwn(employee, "role"));
// true
```

**Real-world scenario:** A banking application has a default user permission inherited from a role configuration, but a particular user has an overridden permission.


</details>

## **6. How do ES6 classes use prototypes internally?**

<details><summary>Show Answer</summary>


ES6 classes are syntactic sugar over JavaScript's prototype-based inheritance.

Methods declared inside a class are stored on its prototype, rather than being recreated for every instance.

**Example:**

```javascript
class BankAccount {
  constructor(balance) {
    this.balance = balance;
  }

  deposit(amount) {
    this.balance += amount;
    return this.balance;
  }
}

const account1 = new BankAccount(10000);
const account2 = new BankAccount(20000);

console.log(account1.deposit(5000)); // 15000

console.log(
  account1.deposit === account2.deposit
); // true

console.log(
  Object.getPrototypeOf(account1) === BankAccount.prototype
); // true
```

**Inheritance using classes:**

```javascript
class SavingsAccount extends BankAccount {
  addInterest(rate) {
    this.balance += this.balance * rate / 100;
    return this.balance;
  }
}

const savings = new SavingsAccount(10000);

console.log(savings.addInterest(5)); // 10500
```

Here, `SavingsAccount.prototype` inherits from `BankAccount.prototype`.

**Important interview point:**

- Instance methods are stored on the class prototype.
- Static methods are stored on the class constructor itself.
- Class fields are generally created as own properties on each instance.


</details>

## **7. What is the difference between **`Object.create()`** and **`new`**?**

<details><summary>Show Answer</summary>


Both can create objects with a prototype, but their behavior is different.

| `Object.create()`                                  | `new`                                       |
| -------------------------------------------------- | ------------------------------------------- |
| Creates an object with a specified prototype       | Calls a constructor function                |
| Does not automatically execute a constructor       | Executes the constructor                    |
| Does not initialize constructor-defined properties | Constructor initializes instance properties |
| Prototype is explicitly provided                   | Uses the constructor's `prototype` property |

**Example using **`Object.create()`**:**

```javascript
const userPrototype = {
  greet() {
    return "Hello";
  }
};

const user = Object.create(userPrototype);

user.name = "John";

console.log(user.greet()); // Hello
```

**Example using **`new`**:**

```javascript
function User(name) {
  this.name = name;
}

User.prototype.greet = function () {
  return "Hello";
};

const user = new User("John");

console.log(user.name);    // John
console.log(user.greet()); // Hello
```

**When to use:**

- `Object.create()` when you want direct control over the prototype.
- `new` when you want to create instances using a constructor.


</details>

## **8. Can we modify an object's prototype at runtime?**

<details><summary>Show Answer</summary>


Yes. JavaScript allows changing an object's prototype at runtime using `Object.setPrototypeOf()`.

**Example:**

```javascript
const user = {
  name: "John"
};

const admin = {
  accessDashboard() {
    return "Dashboard access granted";
  }
};

Object.setPrototypeOf(user, admin);

console.log(user.accessDashboard());
// Dashboard access granted
```

We can also inspect the prototype:

```javascript
console.log(Object.getPrototypeOf(user) === admin);
// true
```

**Senior-level consideration:**

Although possible, changing prototypes of existing objects is generally discouraged in performance-sensitive applications because it can interfere with JavaScript engine optimizations.

Prefer creating objects with the correct prototype initially.

```javascript
const user = Object.create(admin);
user.name = "John";
```


</details>

## **9. What is prototype pollution, and how can you prevent it?**

<details><summary>Show Answer</summary>


Prototype pollution is a security vulnerability where an attacker manipulates an object's prototype, potentially adding or changing properties that affect other objects.

It commonly occurs when applications merge untrusted objects without properly validating property names.

**Example of vulnerable code:**

```javascript
function merge(target, source) {
  for (const key in source) {
    target[key] = source[key];
  }

  return target;
}
```

Unsafe merging of specially crafted input can affect object prototypes, depending on the merge implementation and how the input is parsed.

**Potential impact:**

- Unauthorized permission checks.
- Unexpected application behavior.
- Security validation bypasses.
- Denial of service.

**How to prevent it:**

1. Validate and sanitize user-controlled object keys.
2. Reject dangerous keys such as `__proto__`, `constructor` and `prototype` where appropriate.
3. Avoid unsafe recursive merge implementations.
4. Use `Object.create(null)` for dictionary-like objects.
5. Use `Map` for key-value storage when appropriate.
6. Keep dependencies updated.

**Safer example:**

```javascript
const allowedKeys = ["name", "email", "role"];

function safeMerge(target, source) {
  for (const key of Object.keys(source)) {
    if (!allowedKeys.includes(key)) {
      continue;
    }

    target[key] = source[key];
  }

  return target;
}

const user = {};

safeMerge(user, {
  name: "John",
  role: "Customer"
});

console.log(user);
```

**Senior interview scenario:**

An attacker submits a malicious JSON payload to your banking application's user profile API. How would you prevent prototype pollution?

A good answer should cover input validation, safe object merging, dangerous-key filtering, secure dependencies and backend validation.


</details>

## **10. How do you check whether a property is an own property or inherited?**

<details><summary>Show Answer</summary>


JavaScript provides multiple ways to check property ownership.

**Example:**

```javascript
const parent = {
  company: "ABC Bank"
};

const employee = Object.create(parent);

employee.name = "John";
```

**Method 1: Object.hasOwn()**

```javascript
console.log(Object.hasOwn(employee, "name"));
// true

console.log(Object.hasOwn(employee, "company"));
// false
```

**Method 2: hasOwnProperty()**

```javascript
console.log(employee.hasOwnProperty("name"));
// true

console.log(employee.hasOwnProperty("company"));
// false
```

**Method 3: **`in`** operator**

```javascript
console.log("name" in employee);
// true

console.log("company" in employee);
// true
```

Important difference:

| Method             | Checks own property | Checks inherited property |
| ------------------ | ------------------- | ------------------------- |
| `Object.hasOwn()`  | Yes                 | No                        |
| `hasOwnProperty()` | Yes                 | No                        |
| `in` operator      | Yes                 | Yes                       |

**Interview tip:** Prefer `Object.hasOwn()` because it also works when the object has no prototype or overrides `hasOwnProperty`.


</details>

# **Quick senior-level revision**

| Concept                   | Key point                                            |
| ------------------------- | ---------------------------------------------------- |
| Prototypal inheritance    | Objects inherit from other objects                   |
| `prototype`               | Constructor's property used for instance inheritance |
| `__proto__`               | Legacy accessor for an object's prototype            |
| Prototype chain           | Sequence of linked prototype objects                 |
| Property shadowing        | Own property overrides inherited property            |
| ES6 classes               | Use prototypes internally                            |
| `Object.create()`         | Creates an object with a specified prototype         |
| `Object.setPrototypeOf()` | Changes an object's prototype                        |
| Prototype pollution       | Unsafe prototype manipulation vulnerability          |
| `Object.hasOwn()`         | Checks direct property ownership                     |

## **Test your understanding**

**JavaScript prototype quiz**

0/5 answered

**1. Where is a method declared inside an ES6 class stored?**

On every instance separately

On the class prototype

On Object.prototype

On the global object

**2. What happens when an own property and an inherited property have the same name?**

The inherited property wins

Both values are returned

The own property wins

JavaScript throws an error

**3. Which operator checks both own and inherited properties?**

Object.hasOwn()

in

typeof

instanceof

**4. Which method creates an object with a specified prototype without calling a constructor?**

new

Object.assign()

Object.create()

Object.setPrototypeOf()

**5. What is prototype pollution?**

Excessive object creation

Malicious modification of object prototypes

A memory leak

A React rendering issue

Submit answers

**Senior developer tip:** Make sure you can explain not just what a prototype is, but how property lookup, inheritance, memory sharing and prototype pollution work in a real application.
