Show tricky JavaScript hoisting interview questions involving var, let/const TDZ, function declarations vs function expressions, and class hoisting.

Here are five high-signal JavaScript hoisting interview puzzles covering `var` vs. `function` precedence, Temporal Dead Zone (TDZ) self-referencing traps, named function expressions, and `class` hoisting mechanics.

---

### Puzzle 1: Function Declaration vs. `var` Precedence & Reassignment

```javascript
console.log(typeof compute);

var compute = 'initial';

function compute() {
  return 42;
}

console.log(typeof compute);

```

<details><summary>Show Output</summary>


```text
function
string

```

**Why:**

* **Creation Phase:** Both `var compute` and `function compute()` target the same `VariableEnvironment`. Function declarations take precedence over `var` declarations during creation, so `compute` is initialized to `<fn compute>` (and `var compute` is treated as a redundant declaration and ignored).
* **Execution Phase:**

1. Line 1 reads `compute` before any assignment runs → `'function'`.
2. `var compute = 'initial'` executes its **assignment** (`compute = 'initial'`), overwriting the function reference with a string.
3. `function compute() {}` is skipped during execution (already hoisted).
4. The final log outputs `'string'`.


</details>

---

### Puzzle 2: TDZ Self-Reference Shadowing (`let` / `const`)

```javascript
const rate = 0.18;

function calculate() {
  const rate = rate + 0.02;
  return rate;
}

calculate();

```

<details><summary>Show Output</summary>


```text
ReferenceError: Cannot access 'rate' before initialization

```

**Why:**

* Even though `const rate = 0.18` exists in the outer module/global scope, declaring `const rate` inside `calculate()` registers a block-scoped `rate` binding in `calculate`'s `LexicalEnvironment` in an **`<uninitialized>`** state (the Temporal Dead Zone).
* When evaluating the right-hand side (`rate + 0.02`), JavaScript resolves `rate` to the **inner** TDZ binding—never falling back to the outer `0.18`—and immediately throws a `ReferenceError`.


</details>

---

### Puzzle 3: Function Declaration vs. `var` / `const` Function Expression

```javascript
sayHello();
sayHi();
sayHey();

function sayHello() {
  console.log('Hello');
}

var sayHi = function () {
  console.log('Hi');
};

const sayHey = () => {
  console.log('Hey');
};

```

<details><summary>Show Output</summary>


```text
Hello
TypeError: sayHi is not a function
// (Execution halts before reaching sayHey(); if sayHi() weren't there, sayHey() would throw ReferenceError)

```

**Why:**

* **`sayHello` (Function Declaration):** Both the identifier and the function body are hoisted and initialized during the Creation Phase → logs `'Hello'`.
* **`sayHi` (`var` Function Expression):** Only the variable `sayHi` is hoisted and initialized to `undefined`. Calling `undefined()` throws a **`TypeError`**.
* **`sayHey` (`const` Arrow Function Expression):** Hoisted into the TDZ (`<uninitialized>`). Accessing it before its line throws a **`ReferenceError`**.


</details>

---

### Puzzle 4: Named Function Expression (NFE) Inner Scope

```javascript
var factorial = function computeFact(n) {
  console.log(typeof computeFact);
  return n <= 1 ? 1 : n * computeFact(n - 1);
};

console.log(factorial(3));
console.log(typeof computeFact);

```

<details><summary>Show Output</summary>


```text
function
6
undefined

```

**Why:**

* In a **Named Function Expression**, the name `computeFact` is **not** hoisted into the enclosing outer scope—only `var factorial` is.
* Instead, `computeFact` is bound inside a dedicated intermediate lexical scope visible **exclusively inside the function's own body** (useful for safe recursion even if `factorial` is later reassigned to `null`).
* Outside the function, `typeof computeFact` safely evaluates to `'undefined'` (or throws `ReferenceError` if accessed directly without `typeof`).


</details>

---

### Puzzle 5: `class` Hoisting & Static / `extends` TDZ Traps

Are JavaScript `class` declarations hoisted? **Yes—into the Temporal Dead Zone**, just like `let` and `const`. Even subtler, `extends` expressions are evaluated **during** class initialization, creating a TDZ trap if a base class is declared below a subclass:

```javascript
// Trap A: Instantiating before class declaration
// const p = new Person(); // ReferenceError: Cannot access 'Person' before initialization

class Person {}

// Trap B: Subclass declared above Base class
class Admin extends User {} // ReferenceError: Cannot access 'User' before initialization
class User {}

```

**Why:**

* Unlike `function User() {}` (which hoists completely and allows `Admin.prototype = Object.create(User.prototype)` above `function User`), `class User {}` remains `<uninitialized>` in the TDZ until execution reaches its line.
* Because `extends User` evaluates `User` synchronously when `class Admin` is reached, placing `Admin` above `User` triggers a TDZ `ReferenceError`.

---

### Quick Summary Cheat Sheet

| Construct                     | Hoisted?                                         | Initial Value in Creation Phase | Error If Accessed Early                                   |
| ----------------------------- | ------------------------------------------------ | ------------------------------- | --------------------------------------------------------- |
| `function foo() {}`           | Yes (identifier + body)                          | Function reference              | None (works)                                              |
| `var x = ...`                 | Yes (identifier only)                            | `undefined`                     | `TypeError` (if invoked as fn)                            |
| `let x` / `const x`           | Yes (identifier only)                            | `<uninitialized>` (TDZ)         | `ReferenceError`                                          |
| `class MyClass {}`            | Yes (identifier only)                            | `<uninitialized>` (TDZ)         | `ReferenceError`                                          |
| `var f = function named() {}` | `f` hoisted (`undefined`); `named` local to body | `f`: `undefined`                | `TypeError` on `f()`; `ReferenceError` on `named` outside |

# **Tricky JavaScript Hoisting – Senior Developer Interview Preparation**

Your five puzzles cover the most important hoisting traps. Below are some additional high-signal questions, with exact outputs, explanations, and the tricky distinctions interviewers often test.

One important rule to remember:

**Hoisting is not physically moving code to the top.** JavaScript creates bindings before executing statements. Different declarations are initialized differently during this process.

## **1. Additional tricky interview puzzles**

### **Puzzle 6: **`var`** redeclaration vs. function declaration**

```
var message = "Hello";

function message() {
  return "World";
}

console.log(typeof message);
console.log(message);
```

Output

```
string
Hello
```

**Explanation:**

* Function declaration initially takes precedence over the `var` declaration.
* During execution, `var message = "Hello"` assigns a string.
* The function reference gets overwritten.

### **Puzzle 7: **`let`** and **`var`** inside the same scope**

```
var count = 10;

{
  console.log(count);
  let count = 20;
}
```

Output

```
ReferenceError: Cannot access 'count' before initialization
```

**Explanation:**

The inner `let count` creates a separate lexical binding. That binding shadows the outer `var count` throughout the block, including before its initialization.

### **Puzzle 8: **`typeof`** and TDZ**

```
console.log(typeof username);

let username = "Sudhir";
```

Output

```
ReferenceError: Cannot access 'username' before initialization
```

**Interview trap:** Many developers assume `typeof` always prevents a `ReferenceError`.

It only safely returns `"undefined"` for an undeclared identifier. It does not bypass the TDZ of a declared `let` or `const` binding.

### **Puzzle 9: Function expression assigned to **`var`

```
console.log(getData);

var getData = function () {
  return "Data loaded";
};

console.log(getData());
```

Output

```
undefined
Data loaded
```

**Explanation:**

* `getData` is initialized to `undefined`.
* The function expression is evaluated only when execution reaches its assignment.
* After assignment, it references a function.

### **Puzzle 10: Function declaration inside a block**

```
console.log(typeof greet);

{
  function greet() {
    return "Hello";
  }
}

console.log(typeof greet);
```

**Important:** This example's behavior depends on the execution environment.

* In modern strict mode, including ES modules, the function declaration is block-scoped.
* In non-strict scripts, legacy Annex B rules can introduce additional behavior.

For predictable application code, avoid relying on block-level function declaration differences. Prefer explicit `const greet = () => {}` or function declarations at the intended scope.

### **Puzzle 11: **`const`** initialization order**

```
const first = second;
const second = "React";

console.log(first);
```

Output

```
ReferenceError: Cannot access 'second' before initialization
```

**Explanation:** `second` exists as a lexical binding, but it is still in its TDZ when `first` is initialized.

### **Puzzle 12: Class expression vs. class declaration**

```
console.log(typeof Employee);

var Employee = class {};

console.log(typeof Employee);
```

Output

```
undefined
function
```

**Explanation:**

* `var Employee` is initialized to `undefined`.
* The class expression is evaluated when execution reaches the assignment.
* A class expression is not initialized like a class declaration.

### **Puzzle 13: Class declaration and static initialization**

```
class Account {
  static balance = Account.getBalance();

  static getBalance() {
    return 5000;
  }
}

console.log(Account.balance);
```

Output

```
5000
```

**Explanation:** The class binding is initialized when class evaluation occurs. Static fields are then evaluated as part of class initialization, so the class can reference itself.

### **Puzzle 14: Function declaration inside a function**

```
function test() {
  console.log(typeof calculate);

  function calculate() {
    return 100;
  }

  var calculate = 200;

  console.log(typeof calculate);
}

test();
```

Output

```
function
number
```

**Explanation:**

* Function declaration is initialized during function environment setup.
* `var calculate` does not replace the function during creation.
* Assignment changes the binding to the number `200`.

### **Puzzle 15: Parameter, **`var`**, and function declaration**

```
function demo(value) {
  console.log(value);

  var value = 20;

  function value() {
    return 30;
  }

  console.log(value);
}

demo(10);
```

Output

```
function value() {
  return 30;
}
20
```

**Explanation:** In this non-strict ordinary function example, the parameter and function declaration share the relevant function-level binding. The function declaration initializes that binding, and the later `var value = 20` assignment overwrites it.

## **2. Tricky output-based comparison**

| Declaration            | Before declaration | After initialization |
| ---------------------- | ------------------ | -------------------- |
| `var x = 10`           | `undefined`        | `10`                 |
| `let x = 10`           | ReferenceError     | `10`                 |
| `const x = 10`         | ReferenceError     | `10`                 |
| `function x() {}`      | Function           | Function             |
| `var x = function(){}` | `undefined`        | Function             |
| `const x = () => {}`   | ReferenceError     | Function             |
| `class X {}`           | ReferenceError     | Class constructor    |

## **3. Senior-level interview questions**

**Q1. Does JavaScript hoist function expressions?**

No. The variable declaration is hoisted, but the function expression is evaluated during execution.

**Q2. Why does **`typeof`** return an error for a **`let`** variable in the TDZ?**

Because the binding exists but has not been initialized. `typeof` does not bypass TDZ restrictions.

**Q3. Are **`const`** and **`let`** hoisted?**

Yes. Their bindings are created before execution but remain uninitialized until their declaration is evaluated.

**Q4. Are classes hoisted?**

Yes, but class declarations remain in the TDZ until class evaluation. They cannot be accessed before their declaration.

**Q5. Can a function declaration be overwritten by a variable assignment?**

Yes. A `var` declaration does not overwrite the function during declaration instantiation, but its assignment can overwrite the function during execution.

**Q6. Why do named function expressions have their own name binding?**

It allows reliable self-recursion without depending on the outer variable referencing the function.

**Q7. What is the difference between a function declaration and a function expression?**

A function declaration is initialized during environment setup. A function expression is evaluated when execution reaches the expression.

**Q8. What happens when a subclass extends a class still in the TDZ?**

The `extends` expression tries to evaluate the superclass immediately. Accessing an uninitialized class binding throws a `ReferenceError`.

## **4. Real-world React scenario**

Consider a React component:

```
function UserProfile() {
  console.log(userName);

  var userName = "Sudhir";

  return <h1>{userName}</h1>;
}
```

The console displays:

```
undefined
```

The component still renders the correct username because the assignment occurs before the JSX is returned.

Now consider:

```
function UserProfile() {
  console.log(userName);

  const userName = "Sudhir";

  return <h1>{userName}</h1>;
}
```

This throws a `ReferenceError`.

**Senior developer recommendation:** Prefer `const` by default and `let` when reassignment is necessary. Avoid `var` in modern React applications because function-scoped declarations can introduce unexpected behavior.

## **5. Final interview challenge**

Try predicting the output before revealing the answer.

**Hoisting knowledge test**

5/5 answered

**Question 1. What is printed?**

console.log(a);\
var a = 10;\
console.log(a);

undefined, 10

10, 10

ReferenceError

Correct

\
**Answer: undefined, 10**

The var binding is initialized to undefined before execution; the assignment later sets it to 10.

**Question 2. What happens here?**

console.log(typeof value);\
const value = 100;

undefined

number

ReferenceError

Incorrect

\
**Answer: ReferenceError**

The const binding is in the TDZ when typeof tries to access it.

**Question 3. What is printed?**

foo();\
function foo() { console.log('A'); }\
var foo = function() { console.log('B'); };

A

B

TypeError

Incorrect

\
**Answer: A**

The function declaration is initialized before execution. The later assignment to the function expression has not run yet.

**Question 4. What happens here?**

class Child extends Parent {}\
class Parent {}

Works normally

ReferenceError

TypeError

Incorrect

\
**Answer: ReferenceError**

Parent is in the TDZ when the extends expression is evaluated.

**Question 5. What is printed?**

var fn = function inner() {};\
console.log(typeof fn);\
console.log(typeof inner);

function, undefined

function, function

undefined, ReferenceError

Correct

\
**Answer: function, undefined**

The named function expression's inner name is not available in the outer scope. typeof on the undeclared outer identifier returns undefined.

Check answersReset

# **2 / 5 correct**

**Interview takeaway:** The most important distinction is not simply whether something is hoisted. It is **when the binding is created, when it is initialized, and when its assigned value becomes available.**
