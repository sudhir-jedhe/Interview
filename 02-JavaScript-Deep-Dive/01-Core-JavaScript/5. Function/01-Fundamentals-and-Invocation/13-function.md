You've provided a wide range of JavaScript programming tasks and concepts. Let's break down each one into a concise explanation with code snippets, where applicable.

### 1. **Function Returning Another Function**

```javascript
function higherOrderFunction() {
  function displayHello() {
    console.log("Hello");
  }
  return displayHello;
}

// driver code
var func = higherOrderFunction();
func(); // Hello
```

- **Explanation**: This is an example of a **higher-order function** that returns another function, which is executed after the initial function is called.

---

### 2. **Function Executing Another Function (Callback)**

```javascript
function callbackExecutor(callback) {
  if (typeof callback === "function") {
    callback();
  }
}

// driver code
function callbackFunc() {
  console.log("Callback function executed");
}

callbackExecutor(callbackFunc); // Callback function executed
```

- **Explanation**: Here, a function (`callbackExecutor`) accepts another function (`callbackFunc`) as an argument and executes it.

---

### 3. **Function Printing All Arguments Passed**

```javascript
function func() {
  for (let value of arguments) {
    console.log(value);
  }
}

// driver code
func(1, "Hello", true); // 1, Hello, true
```

- **Explanation**: The `arguments` object allows functions to access all arguments passed to it, even if no parameters are defined. In ES6+, you can use the `...args` syntax to achieve the same.

---

### 4. **Function Checking Argument Length**

```javascript
function func(a, b, c) {
  if (func.length === arguments.length) {
    console.log("Number of arguments passed match the expected arguments");
  } else {
    throw new Error("Number of arguments passed do not match the expected arguments");
  }
}

// driver code
func(1, 2, 3); // Number of arguments passed match the expected arguments
```

- **Explanation**: You can compare the `arguments.length` to the function's `length` property to ensure the correct number of arguments are passed.

---

### 5. **Function Handling Variable Number of Arguments**

```javascript
function varArgsFunc(...params) {
  params.forEach((value, index) => {
    console.log(index, ": ", value);
  });
}

// driver code
varArgsFunc("Hello", ",", "World", "!!!");
```

- **Explanation**: Using **rest parameters** (`...params`), this function can accept any number of arguments and log each one with its index.

---

### 6. **Common Ways to Create Functions**

```javascript
// Function Declaration (Hoisted)
function functionName(params) {
  // code block
}

// Function Expression (Not hoisted)
const functionName = function (params) {
  // code block
};

// Arrow Function Expression
const arrowFunctionName = (params) => {
  // code block
};
```

- **Explanation**: The most common ways to define functions in JavaScript are:
  - **Function declaration**: Hoisted, so you can call the function before it's defined.
  - **Function expression**: Assigned to variables; **not hoisted**.
  - **Arrow functions**: Concise syntax and does not have its own `this`.

---

### 7. **Different Forms of Arrow Functions**

```javascript
const noArgsFunc = () => "No args passed";

const singleArgFunc = (arg1) => "Argument is " + arg1;

const twoArgsFunc = (arg1, arg2) => arg1 + arg2;

const threeArgsFunc = (arg1, arg2, arg3) => {
  console.log("Sum is " + (arg1 + arg2 + arg3));
  return true;
};
```

- **Explanation**: Arrow functions can have a concise syntax, with or without parentheses for a single parameter, and optionally omit curly braces and `return` for single expressions.

---

### 8. **Visualizing Hoisting**

```javascript
num1 = 10;
printHello();

var num1;
function printHello() {
  console.log("Hello");
}

var nonHoistedFunc = function () {
  console.log("Hello");
};
```

- **Explanation**: In JavaScript, **function declarations are hoisted**, so you can call `printHello()` before it is declared. However, **function expressions** (like `nonHoistedFunc`) are not hoisted and must be defined first.

---

### 9. **Immediately Invoked Function Expression (IIFE)**

```javascript
(function IIFE() {
  console.log("I am an Immediately invoked function");
})();

// Using a unary plus to invoke the IIFE
+(function IIFE() {
  console.log("I am an Immediately invoked function");
})();
```

- **Explanation**: **IIFE** allows a function to be executed immediately after being defined, which helps avoid polluting the global scope.

---

### 10. **IIFE Receiving Arguments**

```javascript
(function IIFE(param1, param2) {
  console.log("Parameter 1: " + param1);
  console.log("Parameter 2: " + typeof param2);
  console.log("Parameter 2 output: " + param2());
})("hello", function () {
  return "I am a string from a function passed to IIFE";
});
```

- **Explanation**: **IIFE** can accept arguments, including functions, and execute them as part of its body.

---

### 11. **IIFE for Setting Variable Values**

```javascript
var randomNumber = (function () {
  return Math.floor(Math.random() * 100);
})();
console.log(randomNumber);
```

- **Explanation**: This pattern allows creating values immediately without polluting the global scope.

---

### 12. **Returning Multiple Values from a Function**

```javascript
function multipleValueReturnFunc() {
  const a = 5, b = 10;
  return [a, b]; // Returning as array
}

// Destructuring
const [x, y] = multipleValueReturnFunc();
```

```javascript
function multipleValueReturnFunc() {
  const a = "Java", b = "Script";
  return { a, b }; // Returning as object
}

const { a: x, b: y } = multipleValueReturnFunc();
```

```javascript
function* multipleValueReturnFunc() {
  const a = 5, b = 10;
  yield a;
  yield b;
}

const iterator = multipleValueReturnFunc();
const x = iterator.next().value;
const y = iterator.next().value;
```

- **Explanation**: Functions can return multiple values in an **array**, **object**, or by using **generators** (`yield`).

---

### 13. **Default Parameters in Functions**

```javascript
function defaultValueFunc(num = 10, num2 = 20, bool = false, sum = num + num2) {
  console.log(num, num2, bool, sum);
}

// driver code
defaultValueFunc(); // 10, 20, false, 30
defaultValueFunc(4, 8); // 4, 8, false, 12
```

- **Explanation**: Default parameter values can be set for any missing or `undefined` arguments passed to a function.

---

### 14. **Usage of `call`, `apply`, and `bind`**

```javascript
function displayThisValue(param1, param2) {
  console.log(this.value, param1, param2);
}

const obj = { value: 10 };
const valueArr = [20, 30];

// Using call
displayThisValue.call(obj, ...valueArr); // 10, 20, 30

// Using apply
displayThisValue.apply(obj, valueArr); // 10, 20, 30

// Using bind
setTimeout(displayThisValue.bind(obj), 1000, ...valueArr); // 10, 20, 30
```

- **Explanation**:
  - **`call`**: Invokes the function with a specified `this` context and arguments.
  - **`apply`**: Similar to `call`, but arguments are passed as an array.
  - **`bind`**: Returns a new function with a specific `this` context, without immediately invoking it.

---

### 15. **Function Used as a Constructor**

```javascript
function Employee(id) {
  this.id = id;
}

Employee.prototype.setSalary = function (salary) {
  this.salary = salary;
};

Employee.prototype.getSalary = function () {
  return this.salary;
};

// driver code
const emp = new Employee(1);
emp.setSalary(10000);
console.log(emp.getSalary()); // 10000
```

- **Explanation**: Constructor functions (`Employee`) are used to create new objects, and properties/methods are attached to the `prototype`.

---

### 16. **Factory Function**

```javascript
function factoryFunc(username, password, isActive = false, isAdmin = false) {
  return {
    username,
    password,
    isActive,
    isAdmin,
    created: new Date(),
  };
}

// driver code
const user = factoryFunc("admin", "password");
```

- **Explanation**: Factory functions create and return objects without needing the `new` keyword.

---

### 17. **Prototypal Inheritance**

```javascript
function parent(name) {
  this.name = name;
}

parent.prototype.getName = function () {
  return this.name;
};

function child(name) {
  parent.call(this, name);
}

child.prototype = Object.create(parent.prototype);
child.prototype.getMyName = function () {
  return this.name;
};

// driver code
const fk = new

 child("FK");
console.log(fk.getName()); // FK
```

- **Explanation**: This shows how **prototypal inheritance** works in JavaScript using the `prototype` chain.

---

### 18. **Currying vs. Partial Application**

```javascript
// Currying
function multiply(num1) {
  return function (num2) {
    return function (num3) {
      return num1 * num2 * num3;
    };
  };
}

// Partial Application
function multiply(num1) {
  return function (num2, num3) {
    return num1 * num2 * num3;
  };
}
```

- **Explanation**:
  - **Currying** involves a series of functions each taking a single argument.
  - **Partial application** involves a function returning another function that can take multiple arguments.

---

### 19. **Mixin Example**

```javascript
function mixin(sourceObj, targetObj) {
  return Object.assign(targetObj, sourceObj);
}

// driver code
const obj1 = { task1() { console.log("Task1"); } };
const obj2 = { task2() { console.log("Task2"); } };
let mixinObj = mixin(obj1, {});
mixinObj = mixin(obj2, mixinObj);
mixinObj.task1(); // Task1
mixinObj.task2(); // Task2
```

- **Explanation**: A **mixin** allows copying properties or methods from one object to another.

---

### 20. **Proxy for Functions**

```javascript
const proxy = new Proxy(
  function () { console.log(arguments); },
  {
    apply(target, context, args) {
      console.log("Proxy apply invoked on target with arguments:", args);
      return target.apply(context, args);
    }
  }
);

proxy(1, 2, 3); // Proxy apply invoked on target with arguments: [1, 2, 3]
```

- **Explanation**: **Proxy** allows you to intercept function calls and manipulate their behavior using traps.

---

Let me know if you need further clarifications!

It looks like you're asking about common JavaScript **function terminology** often asked in interviews.

# 1. Function Declaration

A function definition that creates a named function.

```javascript
function add(a, b) {
  return a + b;
}
```

Here:

```javascript
function add(a, b)
```

is the **function declaration**.

***

# 2. Function Invocation (Function Call)

Executing a function.

```javascript
add(10, 20);
```

This is called:

```text
Function Invocation
Function Call
```

***

# 3. Parameters

Variables listed in the function definition.

```javascript
function add(a, b) {
  return a + b;
}
```

Parameters are:

```javascript
a
b
```

Parameters receive values when the function is called. Type definitions are often applied to function parameters in TypeScript projects. [\[Mitali Mul...282_1-71-1 \| PDF\]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/Mitali%20Mulgaonkar_PSL201282_1-71-1.pdf?web=1), [\[AI_Intevie...r_00003224 \| PDF\]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Mitali%20Mulgaonkar_00003224.pdf?web=1)

***

# 4. Arguments

Actual values passed during invocation.

```javascript
add(10, 20);
```

Arguments are:

```javascript
10
20
```

### Parameter vs Argument

```javascript
function greet(name) {
           // parameter
}

greet("Sudhir");
//    argument
```

***

# 5. Return Statement

Used to send a value back from a function.

```javascript
function add(a, b) {
  return a + b;
}
```

```javascript
const result =
  add(10, 20);
```

Output:

```javascript
30
```

***

# 6. Expression

Anything that produces a value.

### Examples

```javascript
10 + 20
```

```javascript
true && false
```

```javascript
add(1, 2)
```

All are expressions because they evaluate to a value.

***

# 7. Function Expression

A function assigned to a variable.

```javascript
const add = function(a, b) {
  return a + b;
};
```

Difference:

### Function Declaration

```javascript
function add() {}
```

### Function Expression

```javascript
const add =
  function() {};
```

***

# 8. Arrow Function Expression

```javascript
const add =
  (a, b) => a + b;
```

Equivalent to:

```javascript
function add(a, b) {
  return a + b;
}
```

Arrow functions are a common JavaScript interview topic. [\[UI_Intervi..._Questions \| Word\]](https://persistentsystems.sharepoint.com/sites/interviewquestions/_layouts/15/Doc.aspx?sourcedoc=%7B5A47BCB6-A3FC-4EAF-A505-7DD1A0BF3308%7D&file=UI_Interview_Questions.docx&action=default&mobileredirect=true&DefaultItemOpen=1)

***

# Complete Example

```javascript
function add(a, b) {

  return a + b;

}

const result =
  add(10, 20);

console.log(result);
```

### Breakdown

```javascript
function add(a, b)
```

→ Function Declaration

```javascript
a, b
```

→ Parameters

```javascript
add(10,20)
```

→ Function Invocation

```javascript
10,20
```

→ Arguments

```javascript
return a + b
```

→ Return Statement

```javascript
a + b
```

→ Expression

***

# Interview Quick Answer

```javascript
function multiply(a, b) {
  return a * b;
}

multiply(5, 10);
```

| Term                 | Example                    |
| -------------------- | -------------------------- |
| Function Declaration | `function multiply(a,b){}` |
| Parameters           | `a`, `b`                   |
| Arguments            | `5`, `10`                  |
| Invocation           | `multiply(5,10)`           |
| Return Value         | `50`                       |
| Expression           | `a * b`                    |

### Senior Interview One-Liner

> Parameters are variables declared in a function definition, arguments are the actual values passed during invocation, an invocation is the act of calling a function, a return statement sends a value back to the caller, and an expression is any piece of code that evaluates to a value.

These are the **4 common ways to create functions in JavaScript**, and they are frequently asked in JavaScript/React interviews. [\[Siddhi Ahi...Evaluation \| PDF\]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HiTech-SLF%20AI-interview%20reports/Siddhi%20Ahire_00002425_AI_Inteview_Evaluation.pdf?web=1)

# 1. Function Declaration

A named function declared using the `function` keyword.

```javascript
function greet(name) {
  return `Hello ${name}`;
}

console.log(greet("Sudhir"));
```

Output:

```text
Hello Sudhir
```

### Characteristics

✅ Hoisted

```javascript
sayHello();

function sayHello() {
  console.log("Hello");
}
```

Works because function declarations are hoisted.

### Interview Question

**Can function declarations be called before they are defined?**

✅ Yes, due to hoisting.

***

# 2. Function Expression

A function assigned to a variable.

```javascript
const greet = function(name) {
  return `Hello ${name}`;
};

console.log(greet("Sudhir"));
```

### Characteristics

❌ Not fully hoisted

```javascript
greet();

const greet = function() {
  console.log("Hello");
};
```

Output:

```text
ReferenceError
```

***

# Named Function Expression

```javascript
const greet = function sayHello(name) {
  return `Hello ${name}`;
};
```

Useful for:

```text
Debugging
Recursion
```

***

# 3. Arrow Functions (ES6)

Shorter syntax.

```javascript
const add = (a, b) => {
  return a + b;
};
```

Short form:

```javascript
const add = (a, b) => a + b;
```

### Example

```javascript
const square =
  num => num * num;

console.log(square(5));
```

Output:

```text
25
```

### Key Differences

Arrow functions:

❌ No own `this`

❌ No `arguments`

❌ Cannot be constructors

***

### React Example

```jsx
const Button = () => {
  return (
    <button>
      Click
    </button>
  );
};
```

Very common in React.

***

# 4. Function Constructor

Rarely used in modern applications.

```javascript
const add =
  new Function(
    "a",
    "b",
    "return a + b"
  );

console.log(
  add(10, 20)
);
```

Output:

```text
30
```

### Equivalent To

```javascript
function add(a, b) {
  return a + b;
}
```

***

### Why Is It Rare?

Problems:

```text
Slower Performance

Harder To Read

Security Risks

Code Generated At Runtime
```

Most teams avoid it.

***

# Comparison Table

| Feature         | Function Declaration | Function Expression | Arrow Function        | Function Constructor |
| --------------- | -------------------- | ------------------- | --------------------- | -------------------- |
| Hoisted         | ✅                    | ❌                   | ❌                     | ❌                    |
| Has Name        | ✅                    | Optional            | Usually Variable Name | ❌                    |
| Has own `this`  | ✅                    | ✅                   | ❌                     | ✅                    |
| Constructor     | ✅                    | ✅                   | ❌                     | ✅                    |
| Common in React | ⚠️                    | ✅                   | ✅✅                    | ❌                    |

***

# Most Asked Interview Questions

### Q1: Function Declaration vs Function Expression?

```javascript
function fn() {}
```

vs

```javascript
const fn = function() {};
```

Difference:

```text
Declaration → Hoisted

Expression → Not Hoisted
```

***

### Q2: Arrow Function vs Normal Function?

Arrow functions:

```text
No own this
No arguments object
Cannot use new
```

***

### Q3: Can Arrow Functions Be Constructors?

```javascript
const Person =
  (name) => {
    this.name = name;
  };

new Person("Sudhir");
```

❌ Error

Arrow functions cannot be used with `new`.

***

### Q4: Which Function Type Is Most Used in React?

```text
Arrow Functions ✅
Function Components ✅
```

Example:

```jsx
const UserCard = () => {
  return <div>User</div>;
};
```

# Senior Interview Answer

> JavaScript supports Function Declarations, Function Expressions, Arrow Functions, and Function Constructors. Function Declarations are hoisted, Function Expressions are assigned to variables, Arrow Functions provide concise syntax and lexical `this`, while Function Constructors create functions dynamically at runtime but are rarely used due to performance and maintainability concerns. In modern React applications, Arrow Functions and Function Components are the most commonly used patterns. [\[Siddhi Ahi...Evaluation \| PDF\]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HiTech-SLF%20AI-interview%20reports/Siddhi%20Ahire_00002425_AI_Inteview_Evaluation.pdf?web=1)

# Function Declaration vs Function Expression

This is one of the most commonly asked JavaScript interview questions.

***

# 1. Syntax Difference

## Function Declaration

```javascript
function add(a, b) {
  return a + b;
}
```

### Characteristics

✅ Named function

✅ Hoisted completely

✅ Can be called before definition

***

## Function Expression

```javascript
const add = function(a, b) {
  return a + b;
};
```

### Characteristics

✅ Assigned to variable

✅ Not fully hoisted

✅ Executed after assignment

***

# 2. Hoisting Difference (Most Asked)

## Function Declaration

```javascript
sayHello();

function sayHello() {
  console.log("Hello");
}
```

Output:

```text
Hello
```

Reason:

```text
Entire function is hoisted
```

***

## Function Expression

```javascript
sayHello();

const sayHello =
  function() {
    console.log("Hello");
  };
```

Output:

```text
ReferenceError
```

Reason:

```text
Variable exists

Function assignment doesn't
```

***

# 3. Readability

## Declaration

```javascript
function calculateTax() {
}
```

Easy to identify.

Good for:

```text
Utility functions

Reusable functions

Helper methods
```

***

## Expression

```javascript
const calculateTax =
  function() {
  };
```

Often used when:

```text
Functions passed around

Callbacks

Higher-order functions
```

***

# 4. Conditional Functions

Function declarations can behave unexpectedly inside conditions.

### Avoid

```javascript
if (true) {

  function test() {
  }

}
```

***

### Preferred

```javascript
const test =
  function() {
  };

if (condition) {

  test();

}
```

***

# 5. React Example

Most React code uses expressions.

```jsx
const UserCard = () => {

  return (
    <div>
      User
    </div>
  );

};
```

Instead of:

```jsx
function UserCard() {

  return (
    <div>
      User
    </div>
  );

}
```

Both work.

Many teams prefer:

```text
Arrow Function Expressions
```

for consistency.

***

# Declaration vs Expression Summary

| Feature                    | Function Declaration | Function Expression |
| -------------------------- | -------------------- | ------------------- |
| Hoisted                    | ✅ Yes                | ❌ No                |
| Can Call Before Definition | ✅ Yes                | ❌ No                |
| Assigned to Variable       | ❌ No                 | ✅ Yes               |
| Good for Utilities         | ✅                    | ✅                   |
| Common in React            | ⚠️                    | ✅                   |

***

# Function Constructors

## What Is a Function Constructor?

JavaScript allows creating functions dynamically.

```javascript
const add =
  new Function(
    "a",
    "b",
    "return a + b"
  );

console.log(
  add(10, 20)
);
```

Output:

```text
30
```

***

# Equivalent Normal Function

```javascript
function add(a, b) {
  return a + b;
}
```

***

# Pros of Function Constructors

## 1. Dynamic Function Creation

Useful when:

```text
Function logic known only at runtime
```

Example:

```javascript
const operation =
  "a * b";

const multiply =
  new Function(
    "a",
    "b",
    `return ${operation}`
  );
```

Output:

```javascript
multiply(2,3)
```

```text
6
```

***

## 2. Runtime Code Generation

Used by:

```text
Template Engines

Expression Evaluators

Code Generators
```

***

## 3. Flexible Configuration

Example:

```javascript
const formula =
  "salary * 0.10";

const calculateBonus =
  new Function(
    "salary",
    `return ${formula}`
  );
```

***

# Cons of Function Constructors (Very Important)

## 1. Performance Problem

Every call:

```text
Parse

Compile

Generate Function
```

at runtime.

Slower than:

```javascript
function add() {}
```

***

## 2. Security Risk

Huge interview point.

Example:

```javascript
const userInput =
  "alert('Hacked')";

new Function(userInput);
```

Danger:

```text
Code Injection
```

Similar risk to:

```javascript
eval()
```

***

## 3. Harder Debugging

```javascript
new Function(...)
```

creates anonymous runtime code.

Stack traces are harder to understand.

***

## 4. No Closure Access

Normal Function:

```javascript
const tax = 18;

function calc(price) {

  return price * tax;

}
```

Works.

***

Function Constructor:

```javascript
const tax = 18;

const calc =
  new Function(
    "price",
    "return price * tax"
  );
```

Output:

```text
ReferenceError
```

Reason:

```text
Function Constructor
does not capture local scope.
```

***

## 5. Not Recommended

Modern applications prefer:

```text
Function Declaration

Function Expression

Arrow Functions
```

***

# Interview Questions

### Why are Function Declarations hoisted?

Because JavaScript loads the entire function definition into memory during the creation phase.

***

### Why use Function Expressions?

Because they provide better control over execution order and are useful for callbacks and React components.

***

### Is Function Constructor Similar to eval()?

✅ Yes, in spirit.

Both:

```text
Generate executable code dynamically.
```

Both should generally be avoided.

***

### When Would You Use Function Constructor?

Only in specialised scenarios:

```text
Rule Engines

Formula Builders

Template Compilers

Dynamic Expression Parsers
```

Never for normal application code.

***

# Senior Interview Answer

> Function declarations are fully hoisted and can be invoked before their definition, while function expressions are assigned to variables and become available only after assignment. Function expressions are commonly used in React applications and callbacks because they offer better control and composability. Function constructors allow dynamic creation of functions at runtime but introduce performance overhead, debugging complexity, security risks similar to `eval`, and lack access to lexical scope. Therefore, function constructors are rarely used in modern production applications except for specialised runtime expression generation scenarios.

# Arrow Functions vs Function Expressions

This is a very common JavaScript interview question.

## 1. Syntax

### Function Expression

```javascript
const add = function(a, b) {
  return a + b;
};
```

### Arrow Function

```javascript
const add = (a, b) => {
  return a + b;
};
```

Short form:

```javascript
const add = (a, b) => a + b;
```

***

# 2. `this` Binding (Most Important Difference)

## Function Expression

Has its **own `this`**.

```javascript
const person = {

  name: "Sudhir",

  greet: function() {

    console.log(this.name);

  }

};

person.greet();
```

Output:

```text
Sudhir
```

***

## Arrow Function

Does **not** have its own `this`.

It inherits `this` from the surrounding scope.

```javascript
const person = {

  name: "Sudhir",

  greet: () => {

    console.log(this.name);

  }

};

person.greet();
```

Output:

```text
undefined
```

### Interview Answer

```text
Normal Function → Dynamic this

Arrow Function → Lexical this
```

Arrow functions are frequently discussed as a distinct JavaScript function type in front-end interview question sets. [\[Siddhi Ahi...Evaluation \| PDF\]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HiTech-SLF%20AI-interview%20reports/Siddhi%20Ahire_00002425_AI_Inteview_Evaluation.pdf?web=1)

***

# 3. arguments Object

## Function Expression

Supports `arguments`.

```javascript
const sum = function() {

  console.log(arguments);

};

sum(1, 2, 3);
```

Output:

```text
[1, 2, 3]
```

***

## Arrow Function

No `arguments` object.

```javascript
const sum = () => {

  console.log(arguments);

};
```

Output:

```text
ReferenceError
```

Use rest parameters instead:

```javascript
const sum = (...args) => {

  console.log(args);

};
```

***

# 4. Constructor Support

## Function Expression

Can be used with `new`.

```javascript
const Person = function(name) {

  this.name = name;

};

const p =
  new Person("Sudhir");

console.log(p.name);
```

Output:

```text
Sudhir
```

***

## Arrow Function

Cannot be used as constructor.

```javascript
const Person = (name) => {

  this.name = name;

};

new Person("Sudhir");
```

Output:

```text
TypeError
```

***

# 5. Hoisting

Both are assigned to variables:

```javascript
const fn = ...
```

Therefore neither can be used before initialization.

```javascript
sayHello();

const sayHello =
  () => {};
```

Output:

```text
ReferenceError
```

***

# 6. Implicit Return

## Function Expression

```javascript
const square =
  function(num) {

    return num * num;

  };
```

***

## Arrow Function

```javascript
const square =
  num => num * num;
```

Shorter and cleaner.

***

# 7. React Usage

### Function Expression

```jsx
const UserCard = function() {

  return <div>User</div>;

};
```

***

### Arrow Function

```jsx
const UserCard = () => {

  return <div>User</div>;

};
```

Arrow functions are more commonly used in modern React projects because of their concise syntax and lexical `this`.

***

# Comparison Table

| Feature             | Function Expression | Arrow Function |
| ------------------- | ------------------- | -------------- |
| Syntax              | Longer              | Shorter        |
| Own `this`          | ✅ Yes               | ❌ No           |
| Own `arguments`     | ✅ Yes               | ❌ No           |
| Constructor Support | ✅ Yes               | ❌ No           |
| Implicit Return     | ❌ No                | ✅ Yes          |
| React Usage         | ✅                   | ✅✅ Common      |
| Lexical `this`      | ❌ No                | ✅ Yes          |

***

# When to Use Function Expressions

✅ Object methods

```javascript
const user = {
  login: function() {}
};
```

✅ Constructors

```javascript
function Person() {}
```

✅ When you need `arguments`

***

# When to Use Arrow Functions

✅ Array methods

```javascript
arr.map(item => item.id);
```

✅ React components

```jsx
const Dashboard = () => {};
```

✅ Callbacks

```javascript
setTimeout(() => {
  console.log("Hello");
}, 1000);
```

✅ When you want lexical `this`

***

# Interview Question

### Why do React developers prefer arrow functions?

<details><summary>Show Answer</summary>


```text
Shorter syntax

Lexical this

Cleaner callbacks

Better readability
```


</details>

***

# Senior Interview Answer

> The biggest difference is that function expressions have their own `this`, `arguments`, and can be used as constructors, whereas arrow functions do not. Arrow functions inherit `this` from the surrounding scope (lexical `this`), support concise syntax with implicit returns, and are commonly used in React components, callbacks, and array operations. Function expressions are preferred when constructor behaviour, dynamic `this`, or the `arguments` object is required. [\[Siddhi Ahi...Evaluation \| PDF\]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HiTech-SLF%20AI-interview%20reports/Siddhi%20Ahire_00002425_AI_Inteview_Evaluation.pdf?web=1)

***********************

JavaScript Functions – Complete Senior Interview Preparation
Your notes cover many important JavaScript function concepts. They are a good foundation for senior JavaScript and React interviews.

However, there are a few inaccuracies and some advanced concepts worth adding. I'll organize them into a learning guide, correct the code, and highlight the questions interviewers commonly ask.

1. Higher-order functions
A higher-order function (HOF) is a function that does at least one of these:
1. Accepts another function as an argument.
1. Returns another function.
A. Function returning another function
function higherOrderFunction() {
  function displayHello() {
    console.log("Hello");
  }

  return displayHello;
}

const func = higherOrderFunction();

func(); // Hello

Notice:
return displayHello;

We return the function reference, not its execution result.

Compare:
return displayHello;   // Returns function
return displayHello(); // Executes function and returns its result

B. Function accepting another function
function callbackExecutor(callback) {
  if (typeof callback === "function") {
    callback();
  }
}

function callbackFunc() {
  console.log("Callback executed");
}

callbackExecutor(callbackFunc);

Output:
Callback executed

Real-world React example
const users = [
  { id: 1, name: "John", active: true },
  { id: 2, name: "David", active: false },
  { id: 3, name: "Smith", active: true }
];

const activeUsers = users.filter(user => user.active);

console.log(activeUsers);

Here, filter() is a higher-order function because it accepts a callback.

Interview takeaway: map(), filter(), reduce(), forEach(), setTimeout() and custom callback executors are common examples of higher-order function usage.
2. Arguments object vs Rest parameters
Your explanation is correct, but there are some important differences.
A. Arguments object
function printArguments() {
  console.log(arguments);
}

printArguments(10, "Hello", true);

Output:
[Arguments] { 0: 10, 1: "Hello", 2: true }

Important characteristics:

- Available inside regular functions.
- Array-like, but not a real array.
- Contains all arguments passed to the function.
- Not available as its own binding inside arrow functions.
Convert it into an array:
function printArguments() {
  const args = Array.from(arguments);

  args.forEach(value => console.log(value));
}

B. Rest parameters
function printArguments(...args) {
  console.log(args);
}

printArguments(10, "Hello", true);

Output:
[10, "Hello", true]

Rest parameters create a real array.
Feature Arguments Rest parameters
Type Array-like object Array
Available in regular functions Yes Yes
Own binding in arrow functions No Yes, if declared
Array methods Not directly Yes
Syntax arguments ...args
Recommendation: Prefer rest parameters in modern JavaScript.
3. Function length vs arguments.length
Your fourth example works for its specific case, but there is an important distinction.
function sum(a, b, c) {
  console.log(sum.length);
  console.log(arguments.length);
}

sum(10, 20, 30);

Output:
3
3

- sum.length gives the number of formal parameters before the first default parameter or rest parameter.
- arguments.length gives the actual number of arguments passed.
Example: Different number of arguments
function sum(a, b, c) {
  console.log(sum.length);
  console.log(arguments.length);
}

sum(10, 20);

Output:
3
2

Default parameter example
function calculate(a, b = 10, c) {
  console.log(calculate.length);
}

calculate(5);

Output:
1

Why? The function's length stops counting at the first default parameter.
Rest parameter example
function calculate(a, b, ...rest) {
  console.log(calculate.length);
}

calculate(1, 2, 3, 4);

Output:
2

Interview question: Does JavaScript enforce the number of function arguments?

No. JavaScript functions can receive fewer or more arguments than declared. Missing parameters become undefined unless defaults apply.
4. Four common ways to create functions
A. Function declaration
function add(a, b) {
  return a + b;
}

console.log(add(10, 20));

Characteristics:

- Named function.
- Hoisted with its function definition.
- Can be called before its declaration in the applicable scope.
sayHello();

function sayHello() {
  console.log("Hello");
}

Output:
Hello

B. Function expression
const add = function(a, b) {
  return a + b;
};

Characteristics:

- Function assigned to a variable.
- Can be anonymous or named.
- Cannot be invoked through that variable before initialization when declared with const or let.
C. Arrow function
const add = (a, b) => a + b;

Characteristics:

- Concise syntax.
- Lexical this.
- No own arguments.
- Cannot be used as a constructor.
- Supports implicit return for expression bodies.
D. Function constructor
const add = new Function(
  "a",
  "b",
  "return a + b"
);

console.log(add(10, 20)); // 30

Characteristics:

- Creates a function dynamically at runtime.
- Does not capture local lexical variables.
- Parses function source dynamically.
- Can introduce code-injection risks when constructed from untrusted input.
Avoid it in ordinary application code.
Comparison
Feature Declaration Expression Arrow Constructor
Function definition Yes Yes Yes Dynamic
Own this Yes Yes No Yes
Own arguments Yes Yes No Yes
Can use new Yes Usually yes No Yes
Lexical this No No Yes No
Captures lexical scope Yes Yes Yes No
Note: Function expressions can be anonymous or named. Generator and async functions are additional function forms, so these four are common forms rather than an exhaustive list.

5. Hoisting – Important interview concept
JavaScript creates execution contexts before executing code.

During this process, declarations are processed according to their type.
Function declaration
printHello();

function printHello() {
  console.log("Hello");
}

Output:
Hello

The function can be called before its declaration.
Function expression with var
console.log(printHello);

var printHello = function() {
  console.log("Hello");
};

printHello();

Output:
undefined
Hello

Why?

Conceptually, the var declaration is initialized to undefined before execution. The function assignment happens later.
Function expression with let or const
printHello();

const printHello = function() {
  console.log("Hello");
};

Output:
ReferenceError

The variable is in the temporal dead zone until initialization.
Important correction to your notes
Instead of saying:
Function expressions are not hoisted.

Say:
Function expressions themselves are not hoisted as callable function definitions. Their containing variable declarations follow their own hoisting rules.

1. Arrow functions vs normal functions
This is particularly important for React interviews.
A. this
Normal function:
const person = {
  name: "John",

  greet: function() {
    console.log(this.name);
  }
};

person.greet(); // John

Arrow function:
const person = {
  name: "John",

  greet: () => {
    console.log(this.name);
  }
};

person.greet(); // Does not refer to person.name

B. Arguments
Normal function:
function print() {
  console.log(arguments);
}

print(10, 20, 30);

Arrow function:
const print = (...args) => {
  console.log(args);
};

print(10, 20, 30);

C. Constructor
Normal function:
function Person(name) {
  this.name = name;
}

const person = new Person("John");

console.log(person.name); // John

Arrow function:
const Person = name => {
  this.name = name;
};

const person = new Person("John"); // TypeError

D. Prototype
function normalFunction() {}

const arrowFunction = () => {};

console.log(normalFunction.prototype); // Object
console.log(arrowFunction.prototype);  // undefined

Normal constructible functions generally have a prototype property. Arrow functions do not.
Comparison
Feature Normal function Arrow function
Own this Yes No
Own arguments Yes No
Constructor Yes, if constructible No
Own prototype property Usually yes if constructible No
call/apply/bind can change this Yes No
Implicit return No Yes
Generator form Possible with function* Not supported
One correction: Not every normal function is constructible. For example, generator functions and async functions cannot be used with new.
7. IIFE – Immediately Invoked Function Expression
IIFE executes immediately after being defined.
(function() {
  console.log("IIFE executed");
})();

Output:
IIFE executed

Why use IIFE?
Traditionally, IIFEs were used to create private scopes and avoid polluting the global namespace.
(function() {
  const secret = "private";

  console.log(secret);
})();

console.log(secret); // ReferenceError

IIFE with arguments
(function(name) {
  console.log(`Hello ${name}`);
})("John");

Output:
Hello John

IIFE returning a value
const randomNumber = (function() {
  return Math.floor(Math.random() * 100);
})();

console.log(randomNumber);

Async IIFE
Useful when you need to use await inside a non-async outer context.
(async function() {
  const response = await fetch("/api/users");
  const users = await response.json();

  console.log(users);
})();

Modern JavaScript modules already provide their own scope, so IIFEs are less necessary for basic scope isolation.
8. Returning multiple values
JavaScript functions return one value. But that value can contain multiple pieces of data.
A. Array
function getValues() {
  return [10, 20];
}

const [a, b] = getValues();

console.log(a, b); // 10 20

B. Object
function getUser() {
  return {
    name: "John",
    age: 30
  };
}

const { name, age } = getUser();

C. Generator
function* getValues() {
  yield 10;
  yield 20;
}

const iterator = getValues();

console.log(iterator.next()); // { value: 10, done: false }
console.log(iterator.next()); // { value: 20, done: false }
console.log(iterator.next()); // { value: undefined, done: true }

Important: yield produces values over time; it is not the same as returning an array of values.
9. Default parameters
function calculate(a = 10, b = 20) {
  return a + b;
}

console.log(calculate());          // 30
console.log(calculate(5));         // 25
console.log(calculate(5, 10));     // 15
console.log(calculate(undefined)); // 30
console.log(calculate(null));      // 20

Important distinction:

- undefined triggers the default parameter.
- null does not trigger the default parameter.
Default parameters can reference earlier parameters
function calculate(a, b = 10, total = a + b) {
  return total;
}

console.log(calculate(5)); // 15

 1. call(), apply() and bind()
All three are used to control the this value of regular functions.
function display(value1, value2) {
  console.log(this.name, value1, value2);
}

const user = {
  name: "John"
};

call():
display.call(user, 10, 20);

apply():
display.apply(user, [10, 20]);

bind():
const boundFunction = display.bind(user, 10);

boundFunction(20);

Output for all:
John 10 20

Method Execution Arguments
call Immediately Individual
apply Immediately Array-like
bind Returns new function Individual
Remember: call, apply and bind cannot change the lexical this of an arrow function.
11. Constructor functions and prototypal inheritance
Your example is correct. Let's understand the prototype relationship.
function Employee(id) {
  this.id = id;
}

Employee.prototype.setSalary = function(salary) {
  this.salary = salary;
};

Employee.prototype.getSalary = function() {
  return this.salary;
};

const emp = new Employee(1);

emp.setSalary(10000);

console.log(emp.getSalary()); // 10000

When we use new Employee(1), JavaScript:

1. Creates a new object.
2. Links the object's prototype to Employee.prototype.
3. Calls Employee with this referring to the new object.
4. Returns the new object, unless the constructor explicitly returns another object.
Check:
console.log(emp.**proto** === Employee.prototype); // true

Prefer:
console.log(Object.getPrototypeOf(emp) === Employee.prototype);

Why attach methods to prototype?
const emp1 = new Employee(1);
const emp2 = new Employee(2);

console.log(emp1.getSalary === emp2.getSalary); // true

Both instances share the same method instead of creating a separate method for every instance.
12. Factory functions
A factory function creates and returns objects without using new.
function createUser(username, isAdmin = false) {
  return {
    username,
    isAdmin,
    created: new Date()
  };
}

const user = createUser("admin", true);

Factory function with private data
function createBankAccount(initialBalance) {
  let balance = initialBalance;

  return {
    deposit(amount) {
      balance += amount;
    },

    getBalance() {
      return balance;
    }
  };
}

const account = createBankAccount(1000);

account.deposit(500);

console.log(account.getBalance()); // 1500
console.log(account.balance);      // undefined

Here, closure provides private state.

This is useful when you want controlled access to data without exposing internal variables.
13. Currying vs partial application
These two concepts are often confused.
Currying
Converts a function taking multiple arguments into a sequence of functions, each taking one argument.
function multiply(a) {
  return function(b) {
    return function(c) {
      return a *b* c;
    };
  };
}

console.log(multiply(2)(3)(4)); // 24

Partial application
Fixes some arguments of a function, returning another function that accepts the remaining arguments.
function multiply(a, b, c) {
  return a *b* c;
}

function partialMultiply(a) {
  return function(b, c) {
    return multiply(a, b, c);
  };
}

console.log(partialMultiply(2)(3, 4)); // 24

Difference:

- Currying transforms the function into nested single-argument functions.
- Partial application fixes some arguments and leaves the rest to be supplied later.
React example
const createApiUrl = baseUrl => endpoint => {
  return `${baseUrl}/${endpoint}`;
};

const createUserApi = createApiUrl("/api");

console.log(createUserApi("users"));
console.log(createUserApi("products"));

This is a practical use of currying to configure reusable functions.
14. Mixin
A mixin allows an object to receive functionality from another object.

Your example uses Object.assign(), which performs a shallow copy.
const canWalk = {
  walk() {
    console.log("Walking");
  }
};

const canEat = {
  eat() {
    console.log("Eating");
  }
};

const person = Object.assign({}, canWalk, canEat);

person.walk();
person.eat();

Output:
Walking
Eating

Important: Object.assign() copies enumerable own properties, not inherited properties, and does not perform a deep clone.
15. Proxy for functions
Your example demonstrates the apply trap.

A Proxy allows us to intercept function calls.
const originalFunction = function(...args) {
  console.log("Original function:", args);
  return args.reduce((sum, value) => sum + value, 0);
};

const proxy = new Proxy(originalFunction, {
  apply(target, thisArg, args) {
    console.log("Before function execution");

    const result = Reflect.apply(target, thisArg, args);

    console.log("After function execution");

    return result;
  }
});

console.log(proxy(10, 20, 30));

Output:
Before function execution
Original function: [10, 20, 30]
After function execution
60

Real-world use cases:

- Logging function calls.
- Performance measurement.
- Input validation.
- Access control.
- Instrumentation and debugging.
 1. Additional senior-level function concepts
These are important topics missing from your notes.
A. Pure function
A pure function:

- Returns the same output for the same input.
- Does not produce observable side effects.
function add(a, b) {
  return a + b;
}

An impure function:
let total = 0;

function addToTotal(value) {
  total += value;
  return total;
}

Why important in React?

Pure rendering and predictable state updates help prevent bugs and make components easier to test.
B. Recursive function
A recursive function calls itself.
function factorial(n) {
  if (n <= 1) return 1;

  return n * factorial(n - 1);
}

console.log(factorial(5)); // 120

Every recursive function needs a base case to stop recursion.
C. Generator function
A generator can pause and resume execution using yield.
function* generateNumbers() {
  yield 1;
  yield 2;
  yield 3;
}

for (const value of generateNumbers()) {
  console.log(value);
}

D. Async function
An async function always returns a Promise.
async function getUser() {
  return { id: 1, name: "John" };
}

getUser().then(console.log);

Even though we return an object, JavaScript wraps the result in a fulfilled Promise.
E. Debounce and throttle
These are common real-world frontend interview topics.

Debounce: Execute a function after the user stops triggering it for a specified duration.
function debounce(callback, delay) {
  let timer;

  return function(...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      callback.apply(this, args);
    }, delay);
  };
}

Use cases:

- Search input.
- API calls after typing.
- Form validation.
Throttle: Limit how frequently a function executes.
function throttle(callback, delay) {
  let lastExecution = 0;

  return function(...args) {
    const now = Date.now();

    if (now - lastExecution >= delay) {
      lastExecution = now;
      return callback.apply(this, args);
    }
  };
}

Use cases:

- Scroll events.
- Resize events.
- Mouse movement tracking.

17. Corrections to your original notes
These are the important corrections to retain.
Your note Correct understanding
Function expressions are not hoisted The variable declaration is hoisted according to var/let/const; the function assignment happens during execution.
func.length is expected arguments It counts formal parameters before the first default or rest parameter.
Arrow function is equivalent to normal function It differs in this, arguments, super, new.target and constructor support.
All normal functions can be constructors Some normal function forms, such as generators and async functions, cannot be constructors.
IIFE is needed to avoid global scope pollution ES modules already provide their own scope; IIFEs remain useful in certain situations.
Function constructor is always slower Dynamic parsing and creation have overhead; avoid making an absolute performance claim without benchmarking.
Function constructor always has security risk Risk depends on how the generated source is constructed; untrusted input can create code-injection vulnerabilities.
Partial application always returns a function taking multiple arguments It returns a function with some arguments already supplied; the remaining arguments can be one or more.
2. Senior JavaScript interview questions
Use these as your revision checklist.
Interview revision
15/15 revealed

3. What is a higher-order function?
Hide answerA function that accepts another function as an argument or returns another function.

4. What is the difference between arguments and rest parameters?
Hide answerarguments is an array-like object available in regular functions. Rest parameters create a real array and work in arrow functions too.

5. What is the difference between function.length and arguments.length?
Hide answerFunction.length counts formal parameters before the first default or rest parameter. arguments.length counts the actual arguments passed.

6. Why can't arrow functions be used as constructors?
Hide answerThey do not have the internal construct capability required by the new operator.

7. Can we override this using bind() on an arrow function?
Hide answerNo. Arrow functions capture this lexically, so bind cannot replace it.

8. What is the difference between call, apply and bind?
Hide answercall and apply invoke immediately; bind returns a new function with a bound this and optionally preset arguments.

9. What is an IIFE?
Hide answerAn Immediately Invoked Function Expression: a function expression that is invoked immediately after creation.

10. What is the difference between currying and partial application?
Hide answerCurrying transforms a multi-argument function into nested single-argument functions. Partial application fixes some arguments and returns a function for the remaining ones.

11. What is a closure?
Hide answerA function retains access to variables from its lexical scope even after the outer function has finished executing.

12. What is a pure function?
Hide answerA function that produces the same output for the same inputs and has no observable side effects.

13. What does an async function return?
Hide answerA Promise. A returned value becomes the fulfilled value of that Promise.

14. What is the difference between debounce and throttle?
Hide answerDebounce waits until triggering stops for a specified delay. Throttle limits execution frequency during repeated triggering.

15. What is the difference between a constructor and factory function?
Hide answerA constructor is generally invoked with new and initializes this. A factory function creates and returns an object directly.

16. Why are functions first-class citizens in JavaScript?
Hide answerThey can be assigned to variables, passed as arguments, returned from functions, and stored in data structures.

17. What is the difference between a function declaration and a named function expression?
Hide answerA declaration defines a function in its scope. A named function expression creates a function whose name is available inside its own function body, useful for recursion and debugging.

18. What I recommend prioritizing for a senior React developer interview
Priority Topics
High Closures, HOF, callbacks, this, hoisting
High Arrow functions, call/apply/bind, promises, async functions
High Currying, debounce, throttle, pure functions
Medium IIFE, generators, recursion, factory functions
Medium Proxies, mixins, constructor functions, prototype inheritance
Lower Function constructor and unusual IIFE invocation syntax
My suggestion: Don't just memorize the definitions. Practise implementing debounce, throttle, curry, once, memoize, compose, and pipe from scratch. These are particularly useful coding exercises for senior JavaScript and React interviews.
