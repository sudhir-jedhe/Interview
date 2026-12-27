***arrow-regular-function-differences.md***

### **Arrow Functions vs Normal Functions in JavaScript**

Arrow functions and normal functions (also known as traditional functions) are two ways to define functions in JavaScript. While both have similarities, they differ in several important aspects, including syntax, behavior of this, and other features.

Here is a comparison between arrow functions and normal functions in table format (Markdown):

| **Feature**              | **Arrow Function**                                | **Normal Function**                                        |
| ------------------------ | ------------------------------------------------- | ---------------------------------------------------------- |
| **Syntax**               | `const myFunction = (a, b) => a + b;`             | `function myFunction(a, b) { return a + b; }`              |
| **`this` Binding**       | Lexical `this` (inherited from the outer context) | Dynamic `this` (depends on how the function is called)     |
| **Constructor**          | Cannot be used as a constructor (throws error)    | Can be used as a constructor with `new` keyword            |
| **`arguments` Object**   | Does not have its own `arguments` object          | Has its own `arguments` object                             |
| **Method Definitions**   | Cannot be used as object methods (in some cases)  | Can be used as object methods                              |
| **Return Behavior**      | Implicit return for single expressions            | Requires explicit `return` statement for returning a value |
| **Hoisting**             | Not hoisted (must be defined before use)          | Hoisted (can be used before its definition)                |
| **Usage in Callbacks**   | Ideal for anonymous functions and callbacks       | Can be used in callbacks, but often requires more code     |
| **Readable and Concise** | More concise, especially for single expressions   | More verbose, requires curly braces and return keyword     |

**Detailed Comparison:**
**1. Syntax**
Arrow Functions:
Arrow functions provide a shorter syntax compared to normal functions, especially when used for simple expressions.
Example:

```javascript
const add = (a, b) => a + b;
```

Normal Functions:
Normal functions require the function keyword and curly braces for the body if the function has multiple statements.
Example:

```javascript
function add(a, b) {
  return a + b;
}
```

**2. this Binding**
`Arrow Functions:`

Arrow functions do not have their own this. Instead, they inherit this from the surrounding context (lexical scoping).
Example:

```javascript
const obj = {
  value: 5,
  arrowFunc: () => {
    console.log(this.value); // `this` refers to the outer scope, not `obj`
  }
};
obj.arrowFunc(); // `this` refers to the global context, not `obj`
```

`Normal Functions:`

Normal functions have their own this, which is dynamically set depending on how the function is called.
Example:

```javascript
const obj = {
  value: 5,
  normalFunc: function() {
    console.log(this.value); // `this` refers to `obj`
  }
};
obj.normalFunc(); // `this` refers to `obj`
```

**3. Constructor Behavior**
`Arrow Functions:`

Arrow functions cannot be used as constructors. Attempting to use them with new will throw an error.
Example:

```javascript
const Person = (name) => {
  this.name = name;
};
const john = new Person('John'); // Error: Person is not a constructor
```

`Normal Functions:`

Normal functions can be used as constructors, allowing the creation of new objects using the new keyword.

```javascript
Copy code
function Person(name) {
  this.name = name;
}
const john = new Person('John'); // Works fine
```

**4. arguments Object**
`Arrow Functions:`

Arrow functions do not have their own arguments object. If you need to access arguments in an arrow function, you must rely on the rest parameter (...args).
Example:

```javascript
const func = () => {
  console.log(arguments); // Error: arguments is not defined
};
```

`Normal Functions`:

Normal functions have their own arguments object, which contains an array-like collection of all arguments passed to the function.
Example:

```javascript
function func() {
  console.log(arguments); // [1, 2, 3]
}
func(1, 2, 3);
```

**5. Return Behavior**
`Arrow Functions:`

Arrow functions have implicit return for single expressions, meaning you don't need to use the return keyword for a one-liner.
Example:

```javascript
const multiply = (a, b) => a * b; // Implicit return
```

`Normal Functions:`

Normal functions require an explicit return statement if you want to return a value.
Example:

```javascript
function multiply(a, b) {
  return a * b; // Explicit return
}
```

**6. Hoisting**
`Arrow Functions:`

Arrow functions are not hoisted, meaning they must be defined before they are called.
Example:

```javascript
console.log(add(2, 3)); // Error: add is not a function
const add = (a, b) => a + b;
```

`Normal Functions:`

Normal functions are hoisted, meaning they can be called before their definition in the code.
Example:

```javascript
console.log(add(2, 3)); // Works fine
function add(a, b) {
  return a + b;
}
```

**7. Method Definitions in Objects**
`Arrow Functions:`

Arrow functions are not ideal for object methods. This is because they inherit this from the outer context, which can lead to unexpected behavior when trying to access object properties inside the method.
Example:

```javascript
const obj = {
  value: 10,
  method: () => {
    console.log(this.value); // `this` refers to the global object, not `obj`
  }
};
obj.method(); // `this` is not bound to `obj`
```

**Normal Functions:**

Normal functions are ideal for object methods, as this is bound to the object when the method is invoked.
Example:

```javascript
const obj = {
  value: 10,
  method: function() {
    console.log(this.value); // `this` refers to `obj`
  }
};
obj.method(); // 10
```

| **Aspect**             | **Arrow Function**                         | **Normal Function**                                    |
| ---------------------- | ------------------------------------------ | ------------------------------------------------------ |
| **Syntax**             | Concise (e.g., `() => {}`)                 | More verbose (e.g., `function() {}`)                   |
| **`this` Binding**     | Lexical `this` (inherits from outer scope) | Dynamic `this` (depends on how the function is called) |
| **Constructor**        | Cannot be used as a constructor            | Can be used as a constructor                           |
| **`arguments` Object** | No own `arguments` object                  | Has its own `arguments` object                         |
| **Method Definitions** | Not ideal for methods in objects           | Ideal for methods in objects                           |
| **Return Behavior**    | Implicit return for single expressions     | Requires explicit `return`                             |
| **Hoisting**           | Not hoisted                                | Hoisted                                                |

`super`, `new`, and `new.target` are important **ES6 OOP concepts** and are frequently asked in JavaScript/React interviews along with classes and inheritance. The internal training material also notes that **`super` should be used in subclasses** and discusses ES6 class inheritance. [\[persistent...epoint.com\]](https://persistentsystems.sharepoint.com/sites/RBT-Javascript-Training-19th-21stApril/Shared%20Documents/General/Daywise%20session%20demo/Day2.zip?web=1)

# 1. `new` Keyword

The `new` keyword creates an object from a constructor function or class.

```javascript
class Employee {
  constructor(name) {
    this.name = name;
  }
}

const emp = new Employee("Sudhir");

console.log(emp.name);
```

Output:

```text
Sudhir
```

### What `new` Does Internally

```javascript
const user = new User();
```

JavaScript performs:

```text
1. Creates empty object {}
2. Sets prototype
3. Binds this to object
4. Executes constructor
5. Returns object
```

***

# 2. `super`

`super` is used in inheritance.

It refers to:

```text
Parent Class Constructor
Parent Class Methods
```

***

## Calling Parent Constructor

```javascript
class Person {

  constructor(name) {
    this.name = name;
  }
}

class Employee extends Person {

  constructor(name, role) {

    super(name);

    this.role = role;
  }
}

const emp =
  new Employee(
    "Sudhir",
    "Project Lead"
  );

console.log(emp);
```

Output:

```javascript
{
  name: "Sudhir",
  role: "Project Lead"
}
```

***

## Why `super()`?

Without it:

```javascript
class Employee extends Person {

  constructor(name) {

    this.name = name;
  }
}
```

Error:

```text
Must call super constructor
before accessing 'this'
```

***

## Calling Parent Method

```javascript
class Person {

  greet() {
    return "Hello";
  }
}

class Employee extends Person {

  greet() {

    return (
      super.greet() +
      " Sudhir"
    );
  }
}

const emp =
  new Employee();

console.log(
  emp.greet()
);
```

Output:

```text
Hello Sudhir
```

***

# 3. `new.target`

One of the most asked senior JavaScript interview questions.

`new.target` tells you:

```text
Which constructor
was called with new
```

***

## Example

```javascript
function Person() {

  console.log(
    new.target
  );
}

new Person();
```

Output:

```text
[Function: Person]
```

***

## Called Without `new`

```javascript
function Person() {

  console.log(
    new.target
  );
}

Person();
```

Output:

```text
undefined
```

***

# Enforce Object Creation

```javascript
function User(name) {

  if (!new.target) {

    throw new Error(
      "Use new keyword"
    );
  }

  this.name = name;
}
```

***

### Correct

```javascript
new User("Sudhir");
```

Output:

```text
Success
```

***

### Incorrect

```javascript
User("Sudhir");
```

Output:

```text
Error: Use new keyword
```

***

# `new.target` with Inheritance

```javascript
class Person {

  constructor() {

    console.log(
      new.target.name
    );
  }
}

class Employee
  extends Person {}

new Employee();
```

Output:

```text
Employee
```

Even though the parent constructor runs.

Reason:

```text
new.target refers
to the actual class
being instantiated
```

***

# Real Interview Example

### Abstract Class Simulation

JavaScript doesn't have true abstract classes.

Use:

```javascript
class Shape {

  constructor() {

    if (
      new.target === Shape
    ) {

      throw new Error(
        "Cannot instantiate Shape"
      );
    }
  }
}

class Circle
  extends Shape {}

new Circle(); // ✅

new Shape();  // ❌
```

***

# React Connection

In modern React:

```jsx
function App() {}
```

you usually don't use:

```text
new
super
new.target
```

because React primarily uses:

```text
Functional Components
Hooks
```

But these concepts are still important for:

```text
JavaScript Interviews
Class Components
Inheritance
OOP Design
```

***

# Interview Comparison

| Concept          | Purpose                                        |
| ---------------- | ---------------------------------------------- |
| `new`            | Create object instance                         |
| `super()`        | Call parent constructor                        |
| `super.method()` | Call parent method                             |
| `new.target`     | Detect constructor actually invoked with `new` |

***

# Senior Interview Answer

```javascript
class Employee extends Person {

  constructor(name) {

    super(name);
  }
}
```

* `new` creates an object instance and binds `this`.
* `super()` invokes the parent constructor and must be called before using `this` in derived classes.
* `super.method()` allows access to parent methods.
* `new.target` returns the constructor that was directly instantiated and is commonly used to enforce constructor invocation rules or simulate abstract classes.

Arrow functions are a very common React interview topic, especially when discussing `this`, event handlers, and array methods. They are also explicitly referenced in the JavaScript and React interview preparation material found in your environment.

# Arrow Function vs Normal Function in React

## 1. Syntax

### Normal Function

```javascript
function add(a, b) {
  return a + b;
}
```

### Arrow Function

```javascript
const add = (a, b) => {
  return a + b;
};
```

### Short Form

```javascript
const add = (a, b) => a + b;
```

***

# 2. `this` Binding (Most Important Difference)

## Normal Function

Normal functions create their own `this`.

```javascript
const user = {
  name: "Sudhir",

  greet: function () {
    console.log(this.name);
  }
};

user.greet();
```

Output:

```text
Sudhir
```

***

## Arrow Function

Arrow functions do **not** create their own `this`.

They inherit `this` from their surrounding scope.

```javascript
const user = {
  name: "Sudhir",

  greet: () => {
    console.log(this.name);
  }
};

user.greet();
```

Output:

```text
undefined
```

***

# 3. React Class Components

Before arrow functions, React developers often used `bind(this)`. React training materials in your environment discuss class components and component methods.

### Normal Function

```jsx
class App extends React.Component {

  constructor(props) {
    super(props);

    this.handleClick =
      this.handleClick.bind(this);
  }

  handleClick() {
    console.log(this);
  }

  render() {
    return (
      <button
        onClick={this.handleClick}
      >
        Click
      </button>
    );
  }
}
```

***

### Arrow Function

```jsx
class App extends React.Component {

  handleClick = () => {
    console.log(this);
  };

  render() {
    return (
      <button
        onClick={this.handleClick}
      >
        Click
      </button>
    );
  }
}
```

Benefit:

```text
✅ No bind(this)
✅ Cleaner code
✅ Lexical this
```

***

# 4. Constructor Support

### Normal Function

```javascript
function Person(name) {
  this.name = name;
}

const p =
  new Person("Sudhir");
```

Works ✅

***

### Arrow Function

```javascript
const Person = (name) => {
  this.name = name;
};

new Person("Sudhir");
```

Error ❌

```text
TypeError: Person is not a constructor
```

***

# 5. Arguments Object

### Normal Function

```javascript
function test() {
  console.log(arguments);
}

test(1, 2, 3);
```

Output:

```text
[1,2,3]
```

***

### Arrow Function

```javascript
const test = () => {
  console.log(arguments);
};
```

Error ❌

Use rest operator:

```javascript
const test = (...args) => {
  console.log(args);
};
```

***

# 6. Arrow Functions in Array Methods

React applications heavily use array methods such as `map()` and `filter()` for rendering data and transforming state.

## `map()`

```javascript
const nums =
  [1, 2, 3];

const doubled =
  nums.map(
    num => num * 2
  );

console.log(doubled);
```

Output:

```javascript
[2,4,6]
```

***

## React List Rendering

```jsx
const users = [
  "Sudhir",
  "John",
  "Apoorva"
];

function Users() {

  return (
    <ul>
      {users.map(user => (
        <li key={user}>
          {user}
        </li>
      ))}
    </ul>
  );
}
```

***

## `filter()`

```javascript
const numbers =
  [1,2,3,4,5];

const even =
  numbers.filter(
    num => num % 2 === 0
  );

console.log(even);
```

Output:

```javascript
[2,4]
```

***

## `reduce()`

```javascript
const nums =
  [1,2,3,4];

const sum =
  nums.reduce(
    (acc, curr) =>
      acc + curr,
    0
  );

console.log(sum);
```

Output:

```text
10
```

***

# Interview Comparison Table

| Feature                       | Arrow Function | Normal Function |
| ----------------------------- | -------------- | --------------- |
| Short Syntax                  | ✅              | ❌               |
| Own `this`                    | ❌              | ✅               |
| Needs `bind(this)`            | ❌              | ✅               |
| Constructor (`new`)           | ❌              | ✅               |
| `arguments` Object            | ❌              | ✅               |
| Great for `map/filter/reduce` | ✅              | ✅               |
| Most Common in Modern React   | ✅              | ❌               |

# Senior React Interview Answer

> Arrow functions use **lexical `this`**, meaning they inherit `this` from the surrounding scope instead of creating their own. This makes them ideal for React event handlers because they eliminate the need for manual `bind(this)` calls in class components. They are also widely used with array methods such as `map()`, `filter()`, and `reduce()` to render lists, transform data, and perform immutable state updates in React applications.

*****************

# **Arrow Functions vs Normal Functions in JavaScript**

Your notes cover several important interview topics: arrow functions, normal functions, `this`, constructors, `arguments`, hoisting, `new`, `super`, `new.target`, and React class-component event handlers.

The fundamentals are mostly correct. However, some statements need technical refinement, particularly around hoisting, object methods, `this`, and constructor behavior.

I'll organize the material into a corrected senior-level interview guide.

## **1. Arrow Functions vs Normal Functions**

An arrow function is a shorter function syntax introduced in ES6. Its most important distinction is that it does not create its own `this`, `arguments`, `super`, or `new.target` bindings.

A normal function has its own function-specific bindings, depending on its execution context.

### **Comparison table**

| Feature              | Arrow function                             | Normal function                          |
| -------------------- | ------------------------------------------ | ---------------------------------------- |
| Syntax               | Concise                                    | Traditional syntax                       |
| `this`               | Lexical                                    | Determined by invocation                 |
| Own `arguments`      | No                                         | Yes, for ordinary functions              |
| Constructor          | Cannot use `new`                           | Can, if constructible                    |
| `new.target`         | No own binding                             | Available in constructor calls           |
| `super`              | Inherited lexically where available        | Available in appropriate method contexts |
| Hoisting             | Depends on variable declaration            | Function declarations are hoisted        |
| `call()` / `apply()` | Cannot change lexical `this`               | Can determine `this`                     |
| `bind()`             | Cannot change lexical `this`               | Can bind `this`                          |
| Generator            | Cannot use `yield` as a generator function | Can use `function*`                      |
| Implicit return      | Supported                                  | Not supported                            |

## **2. Syntax differences**

**Normal function**

```javascript
function add(a, b) {
  return a + b;
}

console.log(add(10, 20));
```

**Arrow function**

```javascript
const add = (a, b) => a + b;

console.log(add(10, 20));
```

Output:

```plaintext
30
```

Arrow function syntax variations:

```javascript
// No parameters
const greet = () => "Hello";

// One parameter
const square = number => number * number;

// Multiple parameters
const add = (a, b) => a + b;

// Multiple statements
const calculate = (a, b) => {
  const result = a + b;
  return result;
};

// Returning an object
const getUser = () => ({
  name: "John",
  age: 30
});
```

**Interview trap:** Returning an object implicitly requires parentheses.

```javascript
const getUser = () => ({ name: "John" });
```

Without parentheses, the braces are interpreted as a function body.

## **3.&#x20;**`this`**&#x20;binding — most important difference**

### **Normal function: Dynamic&#x20;**`this`

A normal function's `this` depends on how the function is invoked.

```javascript
const user = {
  name: "Sudhir",

  greet: function () {
    console.log(this.name);
  }
};

user.greet();
```

Output:

```plaintext
Sudhir
```

Here, `this` refers to the object before the dot: `user`.

### **Arrow function: Lexical&#x20;**`this`

An arrow function inherits `this` from its surrounding execution context.

```javascript
const user = {
  name: "Sudhir",

  greet: () => {
    console.log(this.name);
  }
};

user.greet();
```

In a typical browser script or Node.js module, this does not print `"Sudhir"`. The surrounding `this` is not the `user` object; the exact value depends on the surrounding environment.

**Important correction:** An arrow function does not automatically refer to the global object. Its `this` is inherited from its lexical environment.

### **Real-world example: Normal function callback problem**

```javascript
const user = {
  name: "Sudhir",

  greet: function () {
    setTimeout(function () {
      console.log(this.name);
    }, 1000);
  }
};

user.greet();
```

The callback's `this` is not `user`.

### **Solution 1: Arrow function**

```javascript
const user = {
  name: "Sudhir",

  greet: function () {
    setTimeout(() => {
      console.log(this.name);
    }, 1000);
  }
};

user.greet();
```

Output:

```plaintext
Sudhir
```

The arrow function inherits `this` from `greet()`.

### **Solution 2: Using&#x20;**`bind()`

```javascript
const user = {
  name: "Sudhir",

  greet: function () {
    setTimeout(function () {
      console.log(this.name);
    }.bind(this), 1000);
  }
};

user.greet();
```

Both solutions preserve the intended `this` value.

## **4.&#x20;**`call()`**,&#x20;**`apply()`**, and&#x20;**`bind()`**&#x20;with arrow and normal functions**

These methods are frequently asked in senior JavaScript interviews.

### **Normal function**

```javascript
const user1 = {
  name: "Sudhir"
};

const user2 = {
  name: "John"
};

function greet() {
  console.log(this.name);
}

greet.call(user1);
greet.call(user2);
```

Output:

```plaintext
Sudhir
John
```

A normal function allows its `this` value to be supplied using `call()`, `apply()`, or `bind()`.

### **Arrow function**

```javascript
const user = {
  name: "Sudhir"
};

const greet = () => {
  console.log(this.name);
};

greet.call(user);
greet.apply(user);
greet.bind(user)();
```

These methods do not change the arrow function's lexical `this`.

**Interview takeaway:** `call()`, `apply()`, and `bind()` can control a normal function's `this`, but cannot override an arrow function's lexical `this`.

## **5. Constructor behavior —&#x20;**`new`

### **Normal function as a constructor**

```javascript
function Person(name) {
  this.name = name;
}

const person = new Person("Sudhir");

console.log(person.name);
```

Output:

```plaintext
Sudhir
```

### **Arrow function as a constructor**

```javascript
const Person = (name) => {
  this.name = name;
};

const person = new Person("Sudhir");
```

Output:

```plaintext
TypeError: Person is not a constructor
```

Arrow functions are not constructible. They cannot be invoked using `new`.

### **What happens internally when using&#x20;**`new`**?**

Consider:

```javascript
function Employee(name) {
  this.name = name;
}

const employee = new Employee("Sudhir");
```

Conceptually, JavaScript:

1. Creates a new object.
2. Links its prototype to `Employee.prototype`.
3. Calls `Employee` with the new object as `this`.
4. Executes the constructor.
5. Returns the new object, unless the constructor explicitly returns another object.

The last point is important.

```javascript
function Employee() {
  this.name = "Sudhir";

  return {
    name: "John"
  };
}

const employee = new Employee();

console.log(employee.name);
```

Output:

```plaintext
John
```

An explicitly returned object replaces the automatically created instance.

If a constructor returns a primitive value, that primitive is ignored and the new instance is returned.

## **6.&#x20;**`arguments`**&#x20;object vs rest parameters**

### **Normal function**

An ordinary function has its own array-like `arguments` object.

```javascript
function calculate() {
  console.log(arguments);
}

calculate(10, 20, 30);
```

It contains:

```plaintext
[10, 20, 30]
```

The `arguments` object is array-like, not a real Array.

For example:

```javascript
function calculate() {
  console.log(Array.isArray(arguments));
}

calculate(10, 20);
```

Output:

```plaintext
false
```

### **Arrow function**

Arrow functions do not have their own `arguments`.

```javascript
const calculate = () => {
  console.log(arguments);
};

calculate(10, 20);
```

This may produce a `ReferenceError` if there is no outer `arguments` binding. Otherwise, it resolves to the outer binding, not the arrow function's arguments.

### **Recommended approach: Rest parameters**

```javascript
const calculate = (...args) => {
  console.log(args);
  console.log(Array.isArray(args));
};

calculate(10, 20, 30);
```

Output:

```plaintext
[10, 20, 30]
true
```

Rest parameters provide an actual array and are generally preferable to `arguments`.

## **7. Hoisting differences**

Your original comparison needs one important correction:

**Arrow functions are not inherently non-hoisted. Their behavior depends on how they are declared.**

### **Function declaration**

```javascript
console.log(add(10, 20));

function add(a, b) {
  return a + b;
}
```

Output:

```plaintext
30
```

Function declarations are available before their declaration in their scope because of function declaration instantiation.

### **Arrow function with&#x20;**`const`

```javascript
console.log(add(10, 20));

const add = (a, b) => a + b;
```

Output:

```plaintext
ReferenceError: Cannot access 'add' before initialization
```

The variable is in the temporal dead zone (TDZ) until its declaration is initialized.

### **Normal function expression with&#x20;**`var`

```javascript
console.log(add);

var add = function (a, b) {
  return a + b;
};
```

Output:

```plaintext
undefined
```

The `var` declaration is hoisted and initialized with `undefined`, but its assigned function expression is not available yet.

### **Comparison**

| Declaration               | Hoisting behavior                                 |
| ------------------------- | ------------------------------------------------- |
| `function add() {}`       | Function declaration available before declaration |
| `var add = function() {}` | Variable initialized to `undefined`               |
| `const add = () => {}`    | TDZ before initialization                         |
| `let add = () => {}`      | TDZ before initialization                         |

## **8. Arrow functions as object methods**

Your notes correctly identify that arrow functions are generally unsuitable for object methods when the method needs the object as `this`.

```javascript
const employee = {
  name: "Sudhir",

  getName: () => {
    return this.name;
  }
};

console.log(employee.getName());
```

This does not return `"Sudhir"`.

Prefer:

```javascript
const employee = {
  name: "Sudhir",

  getName() {
    return this.name;
  }
};

console.log(employee.getName());
```

Output:

```plaintext
Sudhir
```

However, arrow functions can be useful inside normal methods.

```javascript
const employee = {
  name: "Sudhir",

  getName() {
    const getNameArrow = () => this.name;

    return getNameArrow();
  }
};

console.log(employee.getName());
```

Output:

```plaintext
Sudhir
```

The arrow function inherits `this` from `getName()`.

# **9.&#x20;**`new`**,&#x20;**`super`**, and&#x20;**`new.target`

These concepts belong to JavaScript constructor functions, classes, and inheritance.

## **9.1&#x20;**`new`**&#x20;keyword**

The `new` operator creates an instance of a constructor or class.

```javascript
class Employee {
  constructor(name) {
    this.name = name;
  }
}

const employee = new Employee("Sudhir");

console.log(employee.name);
```

Output:

```plaintext
Sudhir
```

You can also inspect the prototype relationship:

```javascript
console.log(
  Object.getPrototypeOf(employee) === Employee.prototype
);
```

Output:

```plaintext
true
```

## **9.2&#x20;**`super()`**&#x20;— calling the parent constructor**

When a derived class defines its own constructor, it must call `super()` before accessing `this`.

```javascript
class Person {
  constructor(name) {
    this.name = name;
  }
}

class Employee extends Person {
  constructor(name, role) {
    super(name);

    this.role = role;
  }
}

const employee = new Employee(
  "Sudhir",
  "Project Lead"
);

console.log(employee.name);
console.log(employee.role);
```

Output:

```plaintext
Sudhir
Project Lead
```

### **What happens without&#x20;**`super()`**?**

```javascript
class Person {
  constructor(name) {
    this.name = name;
  }
}

class Employee extends Person {
  constructor(name) {
    this.name = name;
  }
}

new Employee("Sudhir");
```

Error:

```plaintext
ReferenceError: Must call super constructor
before accessing 'this' or returning from derived constructor
```

A derived constructor must initialize its `this` binding through `super()` before using `this`.

## **9.3&#x20;**`super.method()`**&#x20;— calling parent methods**

```javascript
class Person {
  greet() {
    return "Hello";
  }
}

class Employee extends Person {
  greet() {
    return super.greet() + " Sudhir";
  }
}

const employee = new Employee();

console.log(employee.greet());
```

Output:

```plaintext
Hello Sudhir
```

`super.method()` looks up the method on the parent prototype for an instance method.

## **9.4&#x20;**`new.target`

`new.target` identifies the constructor or class that was directly instantiated.

### **Called with&#x20;**`new`

```javascript
function Person() {
  console.log(new.target);
}

new Person();
```

Output:

```plaintext
[Function: Person]
```

### **Called without&#x20;**`new`

```javascript
function Person() {
  console.log(new.target);
}

Person();
```

Output:

```plaintext
undefined
```

### **Using&#x20;**`new.target`**&#x20;to enforce constructor invocation**

```javascript
function User(name) {
  if (!new.target) {
    throw new Error("Use new keyword");
  }

  this.name = name;
}

const user = new User("Sudhir");

console.log(user.name);
```

Calling `User("Sudhir")` without `new` throws an error.

### `new.target`**&#x20;with inheritance**

```javascript
class Person {
  constructor() {
    console.log(new.target.name);
  }
}

class Employee extends Person {}

new Employee();
```

Output:

```plaintext
Employee
```

Although the parent constructor executes, `new.target` identifies the actual class being instantiated.

### **Simulating an abstract class**

```javascript
class Shape {
  constructor() {
    if (new.target === Shape) {
      throw new Error("Cannot instantiate Shape directly");
    }
  }
}

class Circle extends Shape {}

const circle = new Circle(); // Works

// const shape = new Shape(); // Throws Error
```

JavaScript does not have a dedicated `abstract class` keyword, but this pattern can enforce a similar restriction.

**Important:** `new.target` is not available as an independent binding inside arrow functions. An arrow function inherits it lexically from its enclosing function or constructor, where applicable.

# **10. Arrow Functions vs Normal Functions in React**

This is especially important for React interviews.

## **10.1 Class components — normal function and&#x20;**`bind(this)`

In older React class components, normal methods do not automatically bind `this`.

```javascript
class App extends React.Component {
  constructor(props) {
    super(props);

    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    console.log(this);
  }

  render() {
    return (
      <button onClick={this.handleClick}>
        Click
      </button>
    );
  }
}
```

Why is `bind(this)` required?

React receives the method as a callback. It does not invoke it as `this.handleClick()`, so the original object receiver is not automatically preserved.

## **10.2 Class components — arrow class fields**

```javascript
class App extends React.Component {
  handleClick = () => {
    console.log(this);
  };

  render() {
    return (
      <button onClick={this.handleClick}>
        Click
      </button>
    );
  }
}
```

Benefits:

* No manual `bind(this)`.
* Arrow function captures the instance's `this`.
* Convenient for event handlers.

Note: Class fields are JavaScript syntax, not a special React feature. Each instance gets its own function property.

## **10.3 Functional components**

Modern React functional components commonly use arrow functions or normal functions.

```javascript
function UserProfile() {
  const handleClick = () => {
    console.log("Profile clicked");
  };

  return (
    <button onClick={handleClick}>
      View Profile
    </button>
  );
}
```

The same component can be written using a normal function:

```javascript
function UserProfile() {
  function handleClick() {
    console.log("Profile clicked");
  }

  return (
    <button onClick={handleClick}>
      View Profile
    </button>
  );
}
```

Both are valid.

**Important senior-level point:** Arrow functions are not inherently faster than normal functions in React. Choosing one does not automatically improve rendering performance.

## **10.4 Arrow function inside&#x20;**`map()`

A very common React use case is rendering lists.

```javascript
const users = [
  { id: 1, name: "Sudhir" },
  { id: 2, name: "John" },
  { id: 3, name: "Apoorva" }
];

function Users() {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.name}
        </li>
      ))}
    </ul>
  );
}
```

Here, the arrow function provides concise callback syntax.

## **10.5 Arrow function with&#x20;**`filter()`**&#x20;and&#x20;**`reduce()`

```javascript
const numbers = [1, 2, 3, 4, 5];

const evenNumbers = numbers.filter(
  (number) => number % 2 === 0
);

const total = numbers.reduce(
  (accumulator, current) => accumulator + current,
  0
);

console.log(evenNumbers);
console.log(total);
```

Output:

```plaintext
[2, 4]
15
```

## **10.6 React performance interview trap**

Consider:

```javascript
function UserList({ users }) {
  return (
    <>
      {users.map((user) => (
        <User
          key={user.id}
          user={user}
          onClick={() => console.log(user.id)}
        />
      ))}
    </>
  );
}
```

A new callback function is created for each rendered list item whenever `UserList` renders.

Is this automatically a performance problem?

**No.** It matters when function identity affects optimizations such as `React.memo`, or when profiling shows unnecessary work.

You can use `useCallback()` where stable callback identity is beneficial.

```javascript
import { memo, useCallback } from "react";

const User = memo(function User({ user, onSelect }) {
  return (
    <button onClick={() => onSelect(user.id)}>
      {user.name}
    </button>
  );
});

function UserList({ users }) {
  const handleSelect = useCallback((id) => {
    console.log("Selected:", id);
  }, []);

  return (
    <>
      {users.map((user) => (
        <User
          key={user.id}
          user={user}
          onSelect={handleSelect}
        />
      ))}
    </>
  );
}
```

The callback passed to each `User` is now stable across renders, assuming its dependencies remain unchanged.

# **11. Important advanced differences**

| Concept                  | Arrow function                | Normal function                           |
| ------------------------ | ----------------------------- | ----------------------------------------- |
| Own `this`               | No                            | Yes                                       |
| Own `arguments`          | No                            | Yes, ordinary functions                   |
| Own `super` binding      | No                            | Depends on method context                 |
| Own `new.target`         | No                            | Yes, in applicable function contexts      |
| Constructible            | No                            | Depends on function type                  |
| Own `prototype` property | No                            | Ordinary constructible functions have one |
| Generator function       | No                            | Yes, with `function*`                     |
| `call` / `apply`         | Cannot replace lexical `this` | Can supply `this`                         |
| `bind`                   | Cannot replace lexical `this` | Can bind `this`                           |

One additional clarification: not every normal function is constructible. For example, generator functions and async functions cannot be called with `new`.

## **12. Senior interview output-based questions**

### **Question 1: Arrow function and&#x20;**`this`

```javascript
const user = {
  name: "Sudhir",

  getName() {
    const arrow = () => this.name;
    return arrow();
  }
};

console.log(user.getName());
```

Answer

```plaintext
Sudhir
```

Reason: The arrow function inherits `this` from `getName()`.

### **Question 2:&#x20;**`call()`**&#x20;with arrow function**

```javascript
const user = {
  name: "Sudhir"
};

const getName = () => this.name;

console.log(getName.call(user));
```

Answer

It does not print `"Sudhir"`. `call()` cannot change the arrow function's lexical `this`.

### **Question 3: Constructor**

```javascript
const User = (name) => {
  this.name = name;
};

const user = new User("John");
```

Answer

```plaintext
TypeError: User is not a constructor
```

### **Question 4: Function hoisting**

```javascript
console.log(add(2, 3));

function add(a, b) {
  return a + b;
}
```

Answer

```plaintext
5
```

### **Question 5: Temporal Dead Zone**

```javascript
console.log(add(2, 3));

const add = (a, b) => a + b;
```

Answer

```plaintext
ReferenceError
```

### **Question 6:&#x20;**`arguments`**&#x20;and arrow function**

```javascript
function parent() {
  const child = () => {
    console.log(arguments[0]);
  };

  child(100);
}

parent(200);
```

Answer

```plaintext
200
```

Reason: The arrow function inherits the `arguments` binding from `parent()`.

### **Question 7: Constructor return behavior**

```javascript
function Person() {
  this.name = "John";
  return 100;
}

const person = new Person();

console.log(person.name);
```

Answer

```plaintext
John
```

Reason: Primitive constructor return values are ignored.

### **Question 8: Parent constructor**

```javascript
class A {
  constructor() {
    this.value = 10;
  }
}

class B extends A {
  constructor() {
    super();
    this.value += 20;
  }
}

console.log(new B().value);
```

Answer

```plaintext
30
```

## **13. Final interview comparison**

| Concept                     | Main takeaway                                              |
| --------------------------- | ---------------------------------------------------------- |
| Arrow function              | Lexical `this`                                             |
| Normal function             | Dynamic `this`                                             |
| `new`                       | Creates a new instance                                     |
| `super()`                   | Initializes the parent class portion of a derived instance |
| `super.method()`            | Calls an inherited method                                  |
| `new.target`                | Identifies the actual constructor invoked with `new`       |
| `arguments`                 | Available in ordinary functions                            |
| Rest parameters             | Preferred way to collect arguments                         |
| Hoisting                    | Depends on declaration type                                |
| React class methods         | Normal methods may require binding                         |
| React functional components | Either function syntax works                               |
| `useCallback`               | Can preserve callback identity between renders             |

## **14. Final senior-level interview answer**

If the interviewer asks, **"What is the difference between arrow functions and normal functions in JavaScript?"**, you can answer:

> Arrow functions are introduced in ES6 and provide concise function syntax. Their most important difference is lexical `this`: they inherit `this` from the surrounding scope, whereas normal functions determine `this` based on how they are invoked.
>
> Arrow functions cannot be used as constructors, do not have their own `arguments`, and cannot define generator functions. Normal functions can support constructor invocation, have their own `arguments` binding, and can be used as object methods with dynamic `this`.
>
> In React, arrow functions are commonly used for callbacks, array methods, and class-component event handlers because they avoid manual `bind(this)`. However, both arrow and normal functions are valid for functional components, and arrow functions do not automatically provide better performance.

**My recommendation for interview preparation:** Prioritize lexical `this`, `call/apply/bind`, constructor behavior, hoisting, `arguments`, and React event-handler binding. These are the areas most likely to generate deeper follow-up questions in a senior JavaScript interview.
