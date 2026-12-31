# **2.6.3. Hoisting with Function Declarations, Function Expressions, Arrow Functions and Named Function Expressions**

This is an important senior JavaScript interview topic because all four function types behave differently depending on **how they are declared, initialized, and invoked**.

The most important rule:

> Function declarations are initialized during scope instantiation. Function expressions and arrow functions follow the hoisting behavior of the variable used to store them.

Let's understand each with execution examples.

## **1. Function Declaration**

A function declaration defines a function using the `function` keyword followed by a function name.

### **Example**

```js
greet();

function greet() {
  console.log("Hello JavaScript");
}
```

Output:

```text
Hello JavaScript
```

**Why does this work?**

During scope instantiation, JavaScript creates the function binding and initializes it with the function object.

Conceptually:

```js
// Function declaration is available from the beginning.

function greet() {
  console.log("Hello JavaScript");
}

greet();
```

You can also access the function before its declaration:

```js
console.log(greet);

function greet() {
  return "Hello";
}
```

Output:

```text
[Function: greet]
```

Interview rule

 Function declarations can generally be called before their textual declaration.

## **2. Function Expression**

A function expression creates a function and assigns it to a variable.

### **Example**

```js
greet();

var greet = function () {
  console.log("Hello JavaScript");
};
```

Output:

```text
TypeError: greet is not a function
```

**Why?**

1. `var greet` is initialized to `undefined`.
2. JavaScript executes `greet()`.
3. At this point, `greet` is still `undefined`.
4. Calling `undefined` produces a `TypeError`.

Conceptually:

```js
var greet;

greet(); // TypeError

greet = function () {
  console.log("Hello JavaScript");
};
```

### **Function expression with let**

```js
greet();

let greet = function () {
  console.log("Hello JavaScript");
};
```

Output:

```text
ReferenceError: Cannot access 'greet' before initialization
```

### **Function expression with const**

```js
greet();

const greet = function () {
  console.log("Hello JavaScript");
};
```

Output:

```text
ReferenceError: Cannot access 'greet' before initialization
```

### **Comparison**

| Declaration                  | Before initialization |
| ---------------------------- | --------------------- |
| `var greet = function(){}`   | `undefined`           |
| `let greet = function(){}`   | TDZ                   |
| `const greet = function(){}` | TDZ                   |

Remember: the function expression itself is not initialized early. Its containing variable binding follows the rules of `var`, `let`, or `const`.

## **3. Arrow Function**

Arrow functions are function expressions with shorter syntax.

### **Example**

```js
greet();

const greet = () => {
  console.log("Hello JavaScript");
};
```

Output:

```text
ReferenceError: Cannot access 'greet' before initialization
```

Why?

- `greet` is declared using `const`.
- Its binding exists but remains uninitialized.
- Calling it before initialization causes a TDZ error.

### **Arrow function with var**

```js
greet();

var greet = () => {
  console.log("Hello JavaScript");
};
```

Output:

```text
TypeError: greet is not a function
```

### **Arrow function with let**

```js
greet();

let greet = () => {
  console.log("Hello JavaScript");
};
```

Output:

```text
ReferenceError: Cannot access 'greet' before initialization
```

**Important:** Arrow functions are not a separate hoisting category. Their behavior here comes from the variable declaration used to hold them.

## **4. Named Function Expression**

A named function expression is a function expression that has its own internal name.

### **Example**

```js
const greet = function sayHello() {
  console.log("Hello JavaScript");
};

greet();
```

Output:

```text
Hello JavaScript
```

Here:

- `greet` is the outer variable.
- `sayHello` is the function's internal name.
- The function can be invoked externally through `greet`.
- `sayHello` is available inside the function's own scope, not as an outer variable.

### **Important interview example**

```js
const greet = function sayHello() {
  console.log("Hello");
};

greet();    // Hello
sayHello(); // ReferenceError
```

Why?

`sayHello` is the internal name of the function expression. It is not declared in the surrounding scope.

### **Named function expression with recursion**

One useful reason to use named function expressions is recursion.

```js
const factorial = function calculate(n) {
  if (n <= 1) {
    return 1;
  }

  return n * calculate(n - 1);
};

console.log(factorial(5));
```

Output:

```text
120
```

The function calls itself using its internal name, `calculate`.

**Practical benefit:** A named function expression can provide a stable self-reference for recursion and a meaningful function name in debugging tools.

## **5. Complete comparison of all four function types**

| Feature                                    | Function declaration | Function expression        | Arrow function         | Named function expression      |
| ------------------------------------------ | -------------------- | -------------------------- | ---------------------- | ------------------------------ |
| Syntax                                     | `function foo(){}`   | `const foo = function(){}` | `const foo = () => {}` | `const foo = function bar(){}` |
| Function initialized during instantiation? | Yes                  | No                         | No                     | No                             |
| Can call before textual declaration?       | Yes                  | No                         | No                     | No                             |
| Own `this`                                 | Yes                  | Yes                        | No                     | Yes                            |
| Own `arguments`                            | Yes                  | Yes                        | No                     | Yes                            |
| Can be used with `new`                     | Yes                  | Yes, if constructable      | No                     | Yes, if constructable          |
| Internal function name                     | Declared name        | Usually inferred name      | Usually inferred name  | Explicit name                  |

*Note:* A function expression stored in a `var` binding is accessible before assignment as `undefined`, but it cannot be called successfully. With `let` or `const`, accessing the binding before initialization throws `ReferenceError`.

## **6. Tricky interview examples**

### **Example 1: Function declaration vs var assignment**

```js
console.log(foo);

var foo = function () {
  return "Function Expression";
};

function foo() {
  return "Function Declaration";
}

console.log(foo());
```

Output:

```text
[Function: foo]
Function Expression
```

**Execution explanation:**

During instantiation:

- The function declaration initializes `foo` with its function object.
- The `var` declaration does not reset the binding to `undefined`.

During execution:

- First `console.log(foo)` displays the function.
- The assignment replaces the function with the function expression.
- `foo()` invokes the function expression.

This is a classic interview trap.

### **Example 2: Function declaration overrides another declaration**

```js
function foo() {
  return "First";
}

function foo() {
  return "Second";
}

console.log(foo());
```

Output:

```text
Second
```

The later function declaration takes precedence during instantiation in a scope where duplicate function declarations are permitted.

### **Example 3: Function declaration and const function expression**

```js
console.log(foo());

function foo() {
  return "Hello";
}

const bar = function () {
  return "World";
};

console.log(bar());
```

Output:

```text
Hello
World
```

The function declaration is available before its textual position. The function expression is invoked only after its assignment.

### **Example 4: Function expression inside a function**

```js
function outer() {
  console.log(typeof inner);

  var inner = function () {
    return "Inner function";
  };

  console.log(inner());
}

outer();
```

Output:

```text
undefined
Inner function
```

The local `var inner` binding is initialized to `undefined` before the function executes.

### **Example 5: Arrow function and closure**

```js
const value = 100;

const getValue = () => {
  const value = 200;
  return value;
};

console.log(getValue());
```

Output:

```text
200
```

The arrow function uses lexical scope. The local `value` shadows the outer `value`.

### **Example 6: Named function expression and scope**

```js
const test = function internal() {
  console.log(typeof internal);
};

test();

console.log(typeof internal);
```

Output:

```js
function
undefined
```

The function's internal name is accessible within its own function body, but not in the surrounding scope.

## **7. Important differences beyond hoisting: this, arguments and new**

Senior interviews often go beyond hoisting and ask how function types behave.

### **A. **`this`** behavior**

Regular functions receive `this` based on how they are called.

Arrow functions inherit `this` lexically from their surrounding environment.

```js
const user = {
  name: "John",

  regularFunction: function () {
    console.log(this.name);
  },

  arrowFunction: () => {
    console.log(this.name);
  },
};

user.regularFunction();
user.arrowFunction();
```

In a typical browser classic script where this object is declared at the top level:

```text
John
undefined
```

The arrow function does not receive `user` as its `this`.

### **B. arguments object**

Regular functions have their own `arguments` object.

```js
function regular(a, b) {
  console.log(arguments.length);
}

regular(10, 20);
```

Output:

```text
2
```

Arrow functions do not have their own `arguments` object:

```js
const arrow = () => {
  console.log(arguments);
};
```

In a typical module or strict context, this produces a `ReferenceError` if there is no enclosing `arguments` binding.

Use rest parameters instead:

```js
const arrow = (...args) => {
  console.log(args);
};

arrow(10, 20, 30);
```

Output:

```text
[10, 20, 30]
```

### **C. Constructor behavior**

Regular functions can generally be constructors:

```js
function User(name) {
  this.name = name;
}

const user = new User("John");

console.log(user.name);
```

Output:

```text
John
```

Arrow functions cannot be constructors:

```js
const User = (name) => {
  this.name = name;
};

const user = new User("John");
```

Output:

```text
TypeError: User is not a constructor
```

## **8. Real-world React interview scenarios**

### **Scenario 1: Why does this component work?**

```js
function App() {
  const user = getUser();

  function getUser() {
    return "John";
  }

  return <h1>{user}</h1>;
}
```

**Answer:** `getUser` is a function declaration and is initialized during scope instantiation.

### **Scenario 2: Why does this component fail?**

```js
function App() {
  const user = getUser();

  const getUser = () => "John";

  return <h1>{user}</h1>;
}
```

**Answer:** The component tries to access `getUser` while it is still in the TDZ.

### **Scenario 3: Should you use function declarations or arrow functions for React components?**

Both are valid.

Function declaration:

```js
function UserProfile() {
  return <h1>User Profile</h1>;
}

export default UserProfile;
```

Arrow function:

```js
const UserProfile = () => {
  return <h1>User Profile</h1>;
};

export default UserProfile;
```

The choice is generally a team convention and code-organization decision, not a React performance optimization.

### **Scenario 4: Why use a regular function instead of an arrow function in an event handler?**

Usually, either works:

```jsx
function Button() {
  function handleClick() {
    console.log("Clicked");
  }

  return <button onClick={handleClick}>Click</button>;
}
```

```jsx
function Button() {
  const handleClick = () => {
    console.log("Clicked");
  };

  return <button onClick={handleClick}>Click</button>;
}
```

Use an arrow function when lexical `this` is useful or when it fits the team's conventions. In function components, `this` is usually not relevant.

## **9. Senior-level interview questions and answers**

**Q1. Are arrow functions hoisted?**

Arrow functions are function expressions. The variable binding follows the declaration keyword. An arrow function assigned to a `const` variable cannot be accessed before initialization because of the TDZ.

**Q2. What is the difference between function declaration and function expression?**

A function declaration is initialized during scope instantiation and can be called before its textual declaration. A function expression is evaluated when execution reaches the expression and follows the initialization behavior of its containing variable.

**Q3. Why does calling a function expression declared with **`var`** produce TypeError rather than ReferenceError?**

Because its `var` binding already exists and is initialized to `undefined`. Calling `undefined` produces a TypeError.

**Q4. Can a named function expression access its own name?**

Yes. Its internal name is available inside its function body, which is useful for recursion.

**Q5. Can arrow functions be constructors?**

No. Arrow functions do not have the internal `[[Construct]]` capability required by `new`.

**Q6. Do arrow functions have their own **`this`**?**

No. They capture `this` lexically from the surrounding environment.

**Q7. Does function declaration hoisting mean the function executes before other statements?**

No. The function is initialized during instantiation. Its body executes only when it is called.

**Q8. Which function type would you choose for reusable utility functions in an enterprise React application?**

Either function declarations or arrow functions can work. I would prioritize consistent conventions, clear naming, predictable scope, and maintainability rather than choosing one for performance.

## **10. Interview-ready answer**

If the interviewer asks you to explain hoisting across function types:

> JavaScript handles function declarations differently from function expressions and arrow functions.
>
> Function declarations are initialized during scope instantiation, which means we can call them before their textual declaration.
>
> Function expressions and arrow functions are not initialized during that phase. Their behavior depends on the variable declaration used to store them. If we use `var`, the variable is initialized to undefined, so calling it before assignment results in a TypeError. If we use let or const, accessing it before initialization results in a ReferenceError because of the Temporal Dead Zone.
>
> A named function expression additionally has an internal function name that can be used within its own body, particularly for recursion.
>
> In React applications, both function declarations and arrow functions are commonly used for components and handlers. The decision should be based on readability, scope, lexical this requirements, and team conventions.

## **11. Quick revision sheet**

## **Function hoisting at a glance**

**Function declaration**

Initialized early

```js
greet();
function greet() {}
```

**Function expression with var**

undefined → TypeError when called

```js
greet();
var greet = function () {};
```

**Arrow function with const**

TDZ → ReferenceError

```js
greet();
const greet = () => {};
```

**Named function expression**

Internal name

```js
const greet = function sayHello() {};
```

**Recommended next topic:** 2.6.4 – Function Execution Context: how JavaScript creates the local environment, initializes parameters, handles local variables, manages the call stack, and executes nested functions.

