These code snippets you provided revolve around several important concepts in JavaScript, including **hoisting**, **variable declaration**, **scoping**, and **function behavior**. Let’s break down some of the key principles demonstrated by each of these examples:

### 1. **Hoisting and Variable Declarations**

**Hoisting** refers to the behavior in JavaScript where **variable declarations** (`var`, `let`, `const`) and **function declarations** are moved to the top of their scope during the **creation phase**.

However, the behavior varies based on how variables or functions are declared:

#### Example: `var` vs `let` and `const`

```javascript
// Hoisted with `undefined`
console.log(y); // undefined  creation phase
var y = 10; // execution phase line by line
```

- Variables declared with `var` are hoisted and initialized with `undefined` in the creation phase.
- `let` and `const` are **hoisted** too but **not initialized** (they remain in the "temporal dead zone").

#### Example: `let` with Temporal Dead Zone

```javascript
console.log(x); // ReferenceError: Cannot access 'x' before initialization
let x = 10;
```

- Accessing variables declared with `let` or `const` before initialization will result in a **ReferenceError**.

### 2. **Function Hoisting**

Function declarations are hoisted in their entirety, meaning both the **function name** and **body** are available at the top of the scope.

#### Example: Function hoisting

```javascript
function abc() {
  console.log("localScope", a); // 10
}
console.log("globalScope", a); // undefined
var a = 10;
abc(); // localScope: 10
```

- Here, `var a = 10;` is hoisted to the top and initialized with `undefined`. When `abc()` is called, the value of `a` inside the function is `10`.

### 3. **Redeclaration and Overriding Functions**

If functions or variables are redeclared, the latter one **overrides** the former.

#### Example: Redeclaring Functions

```javascript
function foo() {
  console.log(1);
}
var foo = 2;
function foo() {
  console.log(3);
}
foo(); // Output: 3
```

- When `foo` is redeclared, the second function declaration overrides the first one.

### 4. **Global vs Function Scope**

A variable declared inside a function is local to that function. If a variable is assigned without `var`, `let`, or `const`, it **becomes global**.

#### Example: Assigning without `var`, `let`, or `const`

```javascript
function abc() {
  a = 10; // global variable (no declaration keyword)
}
abc();
console.log(a); // 10
```

- `a` becomes a global variable since it wasn’t declared with `var`, `let`, or `const`.

### 5. **Function Expressions and Function Declarations**

Function expressions are **not hoisted** while function declarations are.

#### Example: Function Expression vs Declaration

```javascript
var foo = 1;

function func1() {
  console.log(foo);
  var foo = 2;
}

func1(); // undefined
```

- Since `foo` is redeclared within the function, JavaScript hoists the declaration (`var foo`) but **not the assignment**. So `foo` is `undefined` when logged.

### 6. **The `this` Keyword**

The value of `this` depends on how a function is called, whether it’s in the global context, or inside an object or class.

#### Example: `this` in a function

```javascript
var a = "BFE"; // global object Window.a; in Node this is undefined
let b = "bigfrontend"; // local script scope so this.b is undefined.
console.log(this.a); // Output depends on the environment, Window.a in browser
console.log(this.b); // undefined
```

- In browsers, `this` refers to the global `Window` object, so `this.a` will output the global variable `a`.

### 7. **JavaScript Scope & Closures**

JavaScript has **lexical scoping**, meaning inner functions can access variables from their outer (enclosing) scopes.

#### Example: Closures

```javascript
let a = 1;
(function () {
  let foo = () => a; // arrow function closure
  let a = 2;
  console.log(foo()); // 2 (lexically, `a` is from the outer scope)
})();
```

- The `foo` function **closes over** the outer variable `a`, but because of JavaScript's scoping rules, it logs `2`, the value of `a` from the outer scope.

### 8. **Accessing Variables Inside Functions**

Variables inside functions have their own scope, so they can't access variables declared outside them unless they are explicitly passed.

#### Example: Function Scope

```javascript
function func() {
  const a = 1;
  console.log(a); // 1
}
func();
console.log(a); // ReferenceError: a is not defined
```

- `a` is accessible within the `func` function, but once the function finishes execution, the variable `a` is destroyed in its scope.

### 9. **`var` Hoisting Inside Functions**

Variables declared with `var` inside functions are hoisted to the top of their function scope.

#### Example: `var` Hoisting Inside a Function

```javascript
function foo() {
  console.log(i); // undefined (hoisted)
  for (var i = 0; i < 3; i++) {
    console.log(i); // 0, 1, 2
  }
}

foo();
```

- The `var i` is hoisted to the top of the function, but the `console.log(i)` before the loop prints `undefined`.

### 10. **Strict Mode**

In strict mode, JavaScript catches more common errors, such as using undeclared variables or assigning to `this`.

#### Example: Strict Mode Error

```javascript
"use strict";
function abc() {
  a = 10; // ReferenceError: a is not defined
}
abc();
```

- Using strict mode ensures that variables must be declared before use, which prevents accidental global variable creation.

---

### Summary

- **Hoisting**: Variable declarations (`var`, `let`, `const`) and function declarations are hoisted to the top, but `var` is initialized with `undefined`, while `let` and `const` stay in the **temporal dead zone**.
- **Redeclaration**: You can redeclare a function declared with `var`, but the latest declaration will overwrite the previous one.
- **Scope**: Variables declared inside a function are local to that function. If you don't declare a variable with `var`, `let`, or `const`, it becomes a global variable.
- **Function Expressions**: These are **not hoisted**, unlike function declarations.
- **`this` Keyword**: The value of `this` depends on the context in which the function is invoked.

Let me know if you need more explanations or any particular concept in detail!

### Detailed Explanation with Code and Output for Hoisting

Below, I'll walk through various scenarios involving **hoisting**, including variables, function declarations, and `let`/`const`.

---

### **Scenario 1: Variable Hoisting with `var`**

#### Code

```javascript
console.log(y); // Output?
var y = 10;
console.log(y); // Output?
```

#### Compilation Phase

- The declaration `var y` is hoisted to the top and initialized to `undefined`.
- The assignment `y = 10` remains in place for execution.

#### Execution Phase

1. `console.log(y);` logs `undefined` because the variable `y` is declared but not yet assigned a value.
2. `y = 10;` assigns `10` to `y`.
3. `console.log(y);` logs `10`.

<details><summary>Show Output</summary>


```
undefined
10
```

---


</details>

### **Scenario 2: Function Hoisting**

#### Code

```javascript
greet(); // Output?

function greet() {
  console.log("Hello, World!");
}
```

#### Compilation Phase

- The entire function declaration `function greet() { ... }` is hoisted to the top of its scope.

#### Execution Phase

1. `greet();` is executed, and since the function is fully hoisted, it logs `"Hello, World!"`.

<details><summary>Show Output</summary>


```
Hello, World!
```

---


</details>

### **Scenario 3: Variables vs Function Hoisting**

#### Code

```javascript
console.log(greet); // Output?
console.log(greet()); // Output?

var greet = function() {
  return "Hello, World!";
};
```

#### Compilation Phase

- The variable `greet` is hoisted to the top and initialized to `undefined`.
- The function expression `greet = function() { ... }` remains in place for execution.

#### Execution Phase

1. `console.log(greet);` logs `undefined` because the variable is hoisted but not yet assigned.
2. `console.log(greet());` throws a `TypeError: greet is not a function` because `greet` is still `undefined` at this point.

<details><summary>Show Output</summary>


```
undefined
TypeError: greet is not a function
```

---


</details>

### **Scenario 4: `let` and `const` Hoisting**

#### Code

```javascript
console.log(x); // Output?

let x = 5;
```

#### Compilation Phase

- `let x` is hoisted but not initialized. It resides in the **temporal dead zone (TDZ)** until the declaration is executed.

#### Execution Phase

1. `console.log(x);` throws a `ReferenceError` because `x` is in the TDZ.
2. Once `let x = 5;` is reached, `x` is initialized to `5`.

<details><summary>Show Output</summary>


```
ReferenceError: Cannot access 'x' before initialization
```

---


</details>

### **Scenario 5: Function and Variable Interaction**

#### Code

```javascript
console.log(foo()); // Output?
console.log(bar);   // Output?

function foo() {
  return "I'm a function!";
}

var bar = "I'm a variable!";
```

#### Compilation Phase

- The function `foo` is hoisted with its full definition.
- The variable `bar` is hoisted and initialized to `undefined`.

#### Execution Phase

1. `console.log(foo());` logs `"I'm a function!"` because `foo` is fully hoisted.
2. `console.log(bar);` logs `undefined` because `bar` is hoisted but not yet assigned.

<details><summary>Show Output</summary>


```
I'm a function!
undefined
```

---


</details>

### **Scenario 6: Function Overriding in Hoisting**

#### Code

```javascript
console.log(greet()); // Output?

function greet() {
  return "Hello!";
}

function greet() {
  return "Hi!";
}
```

#### Compilation Phase

- Both function declarations are hoisted.
- The second declaration overrides the first.

#### Execution Phase

1. `console.log(greet());` calls the overridden function, which returns `"Hi!"`.

<details><summary>Show Output</summary>


```
Hi!
```

---


</details>

### **Scenario 7: Mixing Function Declarations and Expressions**

#### Code

```javascript
foo(); // Output?
bar(); // Output?

function foo() {
  console.log("I'm foo!");
}

var bar = function() {
  console.log("I'm bar!");
};
```

#### Compilation Phase

- `foo` is hoisted with its full definition.
- `bar` is hoisted as a variable and initialized to `undefined`.

#### Execution Phase

1. `foo();` logs `"I'm foo!"` because `foo` is fully hoisted.
2. `bar();` throws a `TypeError: bar is not a function` because `bar` is still `undefined`.

<details><summary>Show Output</summary>


```
I'm foo!
TypeError: bar is not a function
```

---


</details>

### **Scenario 8: Advanced Variable and Function Interaction**

#### Code

```javascript
console.log(a); // Output?
console.log(b); // Output?

var a = 1;
function b() {
  return 2;
}
```

#### Compilation Phase

- `var a` is hoisted and initialized to `undefined`.
- `b` is hoisted with its full definition.

#### Execution Phase

1. `console.log(a);` logs `undefined` because `a` is hoisted but not yet assigned.
2. `console.log(b);` logs `[Function: b]` because `b` is a fully hoisted function.

<details><summary>Show Output</summary>


```
undefined
[Function: b]
```

---


</details>

### **Scenario 9: Combining `let`, `const`, and `var`**

#### Code

```javascript
console.log(a); // Output?
console.log(b); // Output?
console.log(c); // Output?

var a = 1;
let b = 2;
const c = 3;
```

#### Compilation Phase

- `var a` is hoisted and initialized to `undefined`.
- `let b` and `const c` are hoisted but uninitialized (in the TDZ).

#### Execution Phase

1. `console.log(a);` logs `undefined` because `a` is hoisted.
2. `console.log(b);` throws a `ReferenceError` because `b` is in the TDZ.
3. `console.log(c);` is not executed because the code halts after the error on `b`.

<details><summary>Show Output</summary>


```
undefined
ReferenceError: Cannot access 'b' before initialization
```

---


</details>

### **Summary of Outputs**

| Scenario   | Output                                                                 |
| ---------- | ---------------------------------------------------------------------- |
| Scenario 1 | `undefined`, `10`                                                      |
| Scenario 2 | `"Hello, World!"`                                                      |
| Scenario 3 | `undefined`, `TypeError: greet is not a function`                      |
| Scenario 4 | `ReferenceError: Cannot access 'x' before initialization`              |
| Scenario 5 | `"I'm a function!"`, `undefined`                                       |
| Scenario 6 | `"Hi!"`                                                                |
| Scenario 7 | `"I'm foo!"`, `TypeError: bar is not a function`                       |
| Scenario 8 | `undefined`, `[Function: b]`                                           |
| Scenario 9 | `undefined`, `ReferenceError: Cannot access 'b' before initialization` |

---

### Closing Notes

- Hoisting applies to **variable declarations (`var`)** and **function declarations**.
- Variables declared with `let` and `const` are hoisted but uninitialized, causing a **ReferenceError** when accessed before their declaration.
- Function expressions and arrow functions are not hoisted.

*****************************

# **2.6. What Is Hoisting? – Senior JavaScript / React Interview Preparation**

Your notes cover the main hoisting concepts correctly, but a few explanations need refinement. In particular:

1. Hoisting does not literally move declarations to the top of the source code.
2. Function declarations, `var`, `let`, and `const` have different initialization behavior.
3. Function expressions are not hoisted as functions, but their variable declarations are hoisted according to `var`, `let`, or `const`.
4. Undeclared variable assignment does not always create a global variable.
5. The closure example demonstrates lexical scope and shadowing, not access to the outer variable.

Let's understand these concepts from a senior developer's perspective.

## **1. What is hoisting?**

**Hoisting is JavaScript's behavior of creating bindings for declarations before executing the code in their scope.**

During execution-context setup, JavaScript establishes the necessary bindings. Their initial states depend on the declaration type.

Think of it as two conceptual stages:

- **Creation / instantiation:** JavaScript establishes scope bindings and prepares declarations.
- **Execution:** JavaScript executes statements and evaluates initializers in order.

This is a conceptual model. JavaScript engines are not required to physically move declarations.

### **Example**

```
console.log(a);

var a = 10;

console.log(a);
```

Output:

```
undefined
10
```

Conceptually, the code behaves like:

```
var a;

console.log(a); // undefined

a = 10;

console.log(a); // 10
```

Notice that only the declaration is established early. The assignment remains at its original execution point.

## **2. Hoisting behavior: var, let, const and functions**

| Declaration                    | Binding created early?   | Initial state        | Access before declaration  |
| ------------------------------ | ------------------------ | -------------------- | -------------------------- |
| `var`                          | Yes                      | `undefined`          | Returns `undefined`        |
| `let`                          | Yes                      | Uninitialized        | `ReferenceError`           |
| `const`                        | Yes                      | Uninitialized        | `ReferenceError`           |
| Function declaration           | Yes                      | Function initialized | Can call it                |
| Function expression with `var` | Variable binding created | `undefined`          | Calling causes `TypeError` |
| Arrow function with `const`    | Variable binding created | Uninitialized        | `ReferenceError`           |
| Class declaration              | Yes                      | Uninitialized        | `ReferenceError`           |

**Important:** `let`, `const`, and class declarations are also hoisted in the sense that their bindings exist when the scope is established. Their bindings remain uninitialized during the Temporal Dead Zone (TDZ).

This connects directly to your previous topic on TDZ.

## **3. Variable hoisting with var**

```
console.log(a);

var a = 10;

console.log(a);
```

Output:

```
undefined
10
```

Why?

1. JavaScript creates the `a` binding and initializes it to `undefined`.
2. The first `console.log()` reads `undefined`.
3. Execution reaches `a = 10`.
4. The second `console.log()` reads `10`.

### **Interview question**

**Does JavaScript hoist the variable assignment?**

No. The declaration is established early, but the assignment executes in its original position.

## **4. let and const hoisting**

```
console.log(a);

let a = 10;
```

Output:

```
ReferenceError: Cannot access 'a' before initialization
```

The binding exists, but it has not been initialized.

The same behavior applies to `const`:

```
console.log(user);

const user = "Sudhir";
```

Output:

```
ReferenceError: Cannot access 'user' before initialization
```

### **Important distinction**

```
var a = 10;

console.log(a); // 10
```

Compared with:

```
let a = 10;

console.log(a); // 10
```

Both work because the declaration has already been evaluated before the `console.log()` executes.

## **5. Function declaration hoisting**

Function declarations are initialized during scope instantiation, so they can generally be called before their textual declaration.

```
greet();

function greet() {
  console.log("Hello JavaScript");
}
```

Output:

```
Hello JavaScript
```

You can also access the function itself:

```
console.log(greet);

function greet() {
  return "Hello";
}
```

Output:

```
[Function: greet]
```

The exact representation displayed by the console depends on the environment.

### **Interview question**

**Why can we call a function declaration before its definition?**

Because the function declaration is instantiated with its function object before normal execution reaches the declaration's textual position.

## **6. Function declaration vs function expression vs arrow function**

This is one of the most important interview topics.

### **A. Function declaration**

```
foo();

function foo() {
  console.log("Function declaration");
}
```

Output:

```
Function declaration
```

### **B. Function expression using var**

```
foo();

var foo = function () {
  console.log("Function expression");
};
```

Output:

```
TypeError: foo is not a function
```

Why?

- `foo` is initialized to `undefined`.
- The function expression has not executed yet.
- Calling `undefined` produces a `TypeError`.

### **C. Arrow function using const**

```
foo();

const foo = () => {
  console.log("Arrow function");
};
```

Output:

```
ReferenceError: Cannot access 'foo' before initialization
```

Why?

- `foo` is in the TDZ.
- JavaScript cannot access its value before initialization.

### **Comparison**

| Type                           | Can call before declaration? |
| ------------------------------ | ---------------------------- |
| Function declaration           | Yes                          |
| Function expression with `var` | No – TypeError               |
| Function expression with `let` | No – ReferenceError          |
| Arrow function with `const`    | No – ReferenceError          |

## **7. Function and variable name collision**

Your original example:

```
function foo() {
  console.log(1);
}

var foo = 2;

function foo() {
  console.log(3);
}

foo();
```

Output:

```
TypeError: foo is not a function
```

This is an important correction to your notes.

In a typical non-strict classic script or function scope where these declarations are allowed, the later function declaration initializes the binding during instantiation. Then normal execution reaches:

```
var foo = 2;
```

This assignment replaces the function with the number `2`.

Therefore:

```
foo(); // TypeError
```

### **Another example: multiple function declarations**

```
function foo() {
  console.log(1);
}

function foo() {
  console.log(2);
}

foo();
```

Output:

```
2
```

The later function declaration takes precedence during instantiation.

**Senior-level takeaway:** Do not assume that a later function declaration always determines the final runtime value. Normal assignments can overwrite that function during execution.

## **8. Local variable hoisting and shadowing**

Consider:

```
var foo = 1;

function func1() {
  console.log(foo);
  var foo = 2;
}

func1();
```

Output:

```
undefined
```

Why?

The local `var foo` creates a function-scoped binding that shadows the global `foo`.

Conceptually:

```
var foo = 1;

function func1() {
  var foo;

  console.log(foo); // undefined

  foo = 2;
}

func1();
```

JavaScript does not fall back to the outer `foo` because a local binding with the same name exists.

### **Interview question**

**Why doesn't the function print the global value **`1`**?**

Because lexical scope resolution finds the local `foo` binding first. That binding is initialized to `undefined` before execution reaches its assignment.

## **9. Global scope vs function scope**

```
var a = 100;

function abc() {
  var b = 200;
  console.log(a);
  console.log(b);
}

abc();

console.log(a);
console.log(b);
```

Output:

```
100
200
100
ReferenceError: b is not defined
```

Explanation:

- `a` is accessible inside and outside the function.
- `b` belongs to the function scope.
- The global scope cannot access the local variable `b`.

**Correction to your notes:** Local variables are not necessarily destroyed immediately when a function returns. Their bindings can remain reachable through closures.

## **10. Assignment without var, let or const**

Your original statement needs an important qualification.

```
function abc() {
  a = 10;
}

abc();

console.log(a);
```

In a non-strict classic script, if no binding for `a` exists in an accessible environment, this assignment can create a property on the global object.

Output in a typical browser:

```
10
```

But in strict mode:

```
"use strict";

function abc() {
  a = 10;
}

abc();
```

Output:

```
ReferenceError: a is not defined
```

### **Important differences**

| Environment                       | Undeclared assignment                                          |
| --------------------------------- | -------------------------------------------------------------- |
| Non-strict classic browser script | Can create a global property                                   |
| Strict mode                       | ReferenceError                                                 |
| ES module                         | Strict mode by default; ReferenceError                         |
| Node.js CommonJS                  | Strictness depends on code; no automatic global in strict mode |

**Senior-level recommendation:** Always declare variables explicitly. Accidental globals create unpredictable behavior and make debugging difficult.

## **11. Hoisting inside loops**

```
function foo() {
  console.log(i);

  for (var i = 0; i < 3; i++) {
    console.log(i);
  }

  console.log(i);
}

foo();
```

Output:

```
undefined
0
1
2
3
```

Why?

`var` is function-scoped, not block-scoped. The declaration inside the loop is available throughout the function.

Conceptually:

```
function foo() {
  var i;

  console.log(i); // undefined

  for (i = 0; i < 3; i++) {
    console.log(i);
  }

  console.log(i); // 3
}
```

With `let`, the variable is block-scoped:

```
function foo() {
  for (let i = 0; i < 3; i++) {
    console.log(i);
  }

  console.log(i);
}

foo();
```

Output:

```
0
1
2
ReferenceError: i is not defined
```

## **12. Hoisting and the this keyword**

Your example:

```
var a = "BFE";
let b = "bigfrontend";

console.log(this.a);
console.log(this.b);
```

The output depends on the execution environment.

| Environment                 | `this.a`            | `this.b`    |
| --------------------------- | ------------------- | ----------- |
| Browser classic script      | `"BFE"`             | `undefined` |
| Browser ES module           | `undefined`         | `undefined` |
| Node.js CommonJS top-level  | Usually `undefined` | `undefined` |
| Node.js ES module top-level | `undefined`         | `undefined` |

Why?

- In a classic browser script, top-level `var` generally creates a property on `window`.
- Top-level `let` and `const` do not create properties on `window`.
- ES modules have module scope, and top-level `this` is `undefined`.

Remember: `this` behavior is determined by the execution context and how a function is invoked, not simply by hoisting.

## **13. Closures, lexical scope and hoisting**

Your original example:

```
let a = 1;

(function () {
  let foo = () => a;
  let a = 2;

  console.log(foo());
})();
```

Output:

```
2
```

Let's understand why.

1. The outer `a` is declared with value `1`.
2. Inside the IIFE, a local `a` binding is established.
3. The arrow function is created and closes over its lexical environment.
4. When `foo()` executes, it resolves `a` from the IIFE's local environment.
5. The local `a` has already been initialized to `2`.

The arrow function does not capture the value `1` at creation time. It retains access to the lexical binding.

### **Tricky interview example**

```
let a = 1;

(function () {
  let foo = () => a;

  console.log(foo());

  let a = 2;
})();
```

Output:

```
ReferenceError: Cannot access 'a' before initialization
```

Why?

The local `a` shadows the outer `a`, but it is still in the TDZ when `foo()` tries to read it.

This combines three concepts:

- Lexical scope
- Closure
- Temporal Dead Zone

## **14. Function declarations inside blocks**

This is a tricky area.

```
{
  console.log(typeof foo);

  function foo() {
    return "Hello";
  }
}
```

In modern JavaScript, block-level function declarations generally have block scope. Their precise behavior can have legacy differences in non-strict scripts.

A safer and clearer approach is:

```
{
  function foo() {
    return "Hello";
  }

  console.log(foo()); // Hello
}

console.log(typeof foo); // undefined
```

For predictable code, avoid relying on legacy block-function behavior.

## **15. Hoisting in React applications**

Hoisting is relevant in React because React components and helper functions are ordinary JavaScript functions.

### **Scenario 1: Function declaration in a component**

```
function UserProfile() {
  const user = getUser();

  function getUser() {
    return {
      name: "Sudhir",
      role: "Developer",
    };
  }

  return <h1>{user.name}</h1>;
}
```

This works because `getUser` is a function declaration.

### **Scenario 2: Arrow function declared after usage**

```
function UserProfile() {
  const user = getUser();

  const getUser = () => ({
    name: "Sudhir",
  });

  return <h1>{user.name}</h1>;
}
```

This throws:

```
ReferenceError: Cannot access 'getUser' before initialization
```

The `const getUser` binding is in the TDZ when it is accessed.

### **Scenario 3: Component declaration**

```
function App() {
  return <UserProfile />;
}

function UserProfile() {
  return <h1>User Profile</h1>;
}
```

This works because `UserProfile` is a function declaration.

But this does not work:

```
function App() {
  return <UserProfile />;
}

const UserProfile = () => {
  return <h1>User Profile</h1>;
};
```

When `App()` executes before `UserProfile` is initialized, it throws a `ReferenceError`.

**Practical recommendation:** Keep component declarations and dependencies organized so that components are initialized before they are rendered. Prefer consistent module organization rather than relying on hoisting.

## **16. Common interview traps**

| Question                                                 | Correct answer                                                                           |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Does JavaScript physically move declarations to the top? | No. Hoisting describes declaration/binding initialization semantics.                     |
| Are `let` and `const` hoisted?                           | Yes, their bindings are created but remain uninitialized until declaration evaluation.   |
| Can a function declaration be called before declaration? | Yes, in its normal scope.                                                                |
| Can a function expression be called before assignment?   | No.                                                                                      |
| Why does `var` return undefined before assignment?       | Its binding is initialized to `undefined`.                                               |
| Why does `let` throw ReferenceError?                     | Its binding is in the TDZ.                                                               |
| Does function scope override global scope?               | A local binding shadows the outer binding.                                               |
| Does an undeclared assignment always create a global?    | No. Strict mode and ES modules throw ReferenceError.                                     |
| Does `const` prevent object mutation?                    | No. It prevents reassignment of the binding.                                             |
| Is hoisting the same as scope?                           | No. Hoisting concerns declaration setup; scope determines where bindings are accessible. |

## **17. Senior-level scenario-based interview questions**

### **Q1. What happens when a variable and function have the same name?**

```
console.log(foo);

var foo = 10;

function foo() {
  return 20;
}

console.log(foo);
```

<details><summary>Show Answer</summary>


```
[Function: foo]
10
```

The function declaration initializes the binding during instantiation. The `var` declaration does not reset it to `undefined`. Later, the assignment changes its value to `10`.


</details>

### **Q2. What happens when two function declarations have the same name?**

```
function test() {
  return "First";
}

function test() {
  return "Second";
}

console.log(test());
```

<details><summary>Show Answer</summary>


```
Second
```

The later function declaration takes precedence during instantiation.


</details>

### **Q3. What happens when var and let use the same name?**

```
var a = 10;
let a = 20;
```

<details><summary>Show Answer</summary>


```
SyntaxError
```

They cannot declare the same identifier in the same lexical scope.


</details>

### **Q4. What happens when a function declaration is inside a function?**

```
function outer() {
  inner();

  function inner() {
    console.log("Inside inner");
  }
}

outer();
```

<details><summary>Show Answer</summary>


```
Inside inner
```

The inner function declaration is initialized within the scope of `outer`.


</details>

### **Q5. What happens when an arrow function references a variable before initialization?**

```
const getValue = () => value;

console.log(getValue());

const value = 100;
```

<details><summary>Show Answer</summary>


```
ReferenceError: Cannot access 'value' before initialization
```

The arrow function is created successfully, but reading `value` during its execution happens while the binding is still in the TDZ.


</details>

### **Q6. Does hoisting happen in ES modules?**

**Answer:** Yes. ES modules have declaration instantiation and evaluation phases. Their lexical bindings can be uninitialized during instantiation, and imports are live bindings.

## **18. Interview-ready answer**

If the interviewer asks, "What is hoisting in JavaScript?", you can answer:

> Hoisting is JavaScript's behavior of establishing declarations and their bindings before executing statements in a particular scope.
>
> The behavior depends on the declaration type. Variables declared with `var` are initialized to `undefined`, whereas `let` and `const` bindings are created but remain uninitialized in the Temporal Dead Zone until their declarations are evaluated.
>
> Function declarations are initialized during scope instantiation, so they can generally be called before their textual declaration. However, function expressions and arrow functions follow the hoisting behavior of the variable declaration used to store them.
>
> In React applications, this is important when organizing component declarations, helper functions, and dependencies to avoid accessing variables or components before initialization.

## **19. Quick revision sheet**

**Remember these five rules**

`var`

undefined

Declaration initialized early.

`let` / `const`

TDZ

Binding exists but is initially uninitialized.

Function declaration

Callable early

Function initialized during instantiation.

Function expression

Not callable early

Follows the variable declaration's initialization rules.

Undeclared assignment

Avoid

Can create a global property in non-strict scripts; throws in strict mode.

## **20. Test yourself – Senior JavaScript interview quiz**

**5 interview questions**

5/5 answered

**1. What is the output?**

console.log(a);\
var a = 10;

10

undefined

ReferenceError

TypeError

**Correct**

The var binding is initialized to undefined before execution reaches the assignment.

**2. What happens here?**

foo();\
var foo = () => console.log('Hello');

Hello

undefined

TypeError

ReferenceError

**Correct answer: TypeError**

foo is undefined when called, so JavaScript throws TypeError.

**3. What is the output?**

function test() {\
  console.log(a);\
  var a = 20;\
}\
var a = 10;\
test();

10

20

undefined

ReferenceError

**Correct**

The local var a shadows the global a and is initialized to undefined.

**4. What happens here?**

console.log(typeof a);\
let a = 10;

undefined

'undefined'

ReferenceError

TypeError

**Correct**

typeof does not bypass the TDZ for a lexical binding.

**5. What is the output?**

function foo() { return 1; }\
var foo = 2;\
console.log(foo);

1

2

undefined

TypeError

**Correct answer: 2**

The function initializes the binding first, then the var assignment replaces its value with 2.

Submit answers

# **3/5 correct**

Try again

**Next topic recommendation:** 2.7 – Execution Context and Call Stack: how JavaScript creates Global Execution Context, Function Execution Context, Lexical Environment, and executes nested function calls.
