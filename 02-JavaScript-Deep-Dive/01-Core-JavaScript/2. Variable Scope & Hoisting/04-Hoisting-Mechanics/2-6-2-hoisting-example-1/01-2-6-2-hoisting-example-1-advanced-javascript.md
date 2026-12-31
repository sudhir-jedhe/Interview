# **2.6.2. Hoisting Example 1 – Advanced JavaScript Interview Preparation**

This example is primarily about the differences between `var`, `let`, and `const`, especially their **scope, hoisting, initialization, redeclaration, reassignment, and closure behavior**.

Your examples are mostly correct. However, a few important distinctions need clarification for senior-level interviews.

## **1. Scope: Function scope vs block scope**

JavaScript has different scope rules depending on the declaration keyword.

| Keyword | Scope          | Accessible outside a block? |
| ------- | -------------- | --------------------------- |
| `var`   | Function scope | Yes, within the function    |
| `let`   | Block scope    | No                          |
| `const` | Block scope    | No                          |

### **Example**

```js
function example() {
  if (true) {
    var x = 10;
    let y = 20;
    const z = 30;
  }

  console.log(x); // 10
  console.log(y); // ReferenceError
  console.log(z); // ReferenceError
}

example();
```

**Execution explanation:**

- `x` belongs to the function scope.
- `y` and `z` belong to the `if` block.
- After leaving the block, `y` and `z` cannot be accessed.

**Senior interview question:** Why does `var` ignore block scope?

Because `var` declarations are scoped to the nearest function or script/module variable environment, not to ordinary blocks such as `if`, `for`, or `while`.

## **2. Hoisting and Temporal Dead Zone**

```js
function testHoisting() {
  console.log(a);
  console.log(b);
  console.log(c);

  var a = 10;
  let b = 20;
  const c = 30;
}

testHoisting();
```

Output:

```text
undefined
ReferenceError: Cannot access 'b' before initialization
```

The third `console.log()` never executes because the exception interrupts normal execution.

Conceptually, the function's declarations are established before execution:

```js
function testHoisting() {
  var a;
  // b and c exist but are uninitialized

  console.log(a); // undefined
  console.log(b); // ReferenceError

  a = 10;
  let b = 20;
  const c = 30;
}
```

Remember:

- `var`: initialized to `undefined`.
- `let` and `const`: uninitialized until declaration evaluation.
- Accessing an uninitialized lexical binding throws `ReferenceError`.

## **3. Redeclaration vs reassignment**

These are two different JavaScript operations.

| Operation      | Meaning                        | Example       |
| -------------- | ------------------------------ | ------------- |
| Declaration    | Creates a binding              | `let a;`      |
| Initialization | Gives initial value            | `let a = 10;` |
| Reassignment   | Changes existing value         | `a = 20;`     |
| Redeclaration  | Declares same identifier again | `let a = 30;` |

### **Example**

```js
var a = 10;
var a = 20; // Allowed

let b = 10;
b = 20; // Allowed

// let b = 30; // SyntaxError

const c = 10;
// c = 20; // TypeError
// const c = 30; // SyntaxError
```

Important distinction:

- Redeclaring a lexical binding in the same scope causes `SyntaxError`.
- Reassigning a `const` binding causes `TypeError`.
- Reassigning a `let` binding is allowed.

## **4. Initialization and reassignment**

```js
var a;
let b;

// const c; // SyntaxError: Missing initializer

a = 10;
b = 20;

console.log(a, b);
```

Output:

```text
10 20
```

A `const` declaration must include an initializer:

```js
const user = "Developer";
```

But remember: `const` does not mean the referenced object is immutable.

## **5. Advanced and tricky examples**

### **Example 1: var vs let inside asynchronous loops**

```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var:", i), 0);
}

for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let:", j), 0);
}
```

Output:

```text
var: 3
var: 3
var: 3
let: 0
let: 1
let: 2
```

**Why?**

- `var` creates one shared binding for the loop.
- All callbacks reference the same binding.
- By the time callbacks execute, its value is `3`.
- `let` creates a fresh per-iteration binding for the loop variable.

This behavior is especially important when working with asynchronous callbacks, event handlers, and React event-related logic.

### **Alternative: Fixing var with a closure**

```js
for (var i = 0; i < 3; i++) {
  ((value) => {
    setTimeout(() => console.log(value), 0);
  })(i);
}
```

Output:

```text
0
1
2
```

Each invocation receives a separate parameter value.

### **Example 2: Shadowing**

```js
var x = 10;
let y = 20;

if (true) {
  var x = 30;
  let y = 40;

  console.log(x, y);
}

console.log(x, y);
```

Output:

```text
30 40
30 20
```

**Why?**

- `var x = 30` refers to the same function/global binding as the outer `var x`.
- `let y = 40` creates a new block-scoped binding.
- The outer `y` remains unchanged.

Strictly speaking, the inner `var x` is not shadowing the outer `var x`; it is redeclaring the same binding in that scope.

### **Example 3: TDZ inside a block**

```js
{
  console.log(a);
  console.log(b);

  let a = 10;
  var b = 20;
}
```

Output:

```text
ReferenceError: Cannot access 'a' before initialization
```

The `console.log(b)` is never reached.

A subtle point: although `var b` is function/script scoped, the declaration is established according to its enclosing variable environment. It is not initialized at the beginning of the block.

### **Example 4: var inside a block**

```js
function example() {
  if (true) {
    var a = 10;
    let b = 20;
    const c = 30;
  }

  console.log(a);
  console.log(b);
  console.log(c);
}

example();
```

Output:

```text
10
ReferenceError: b is not defined
```

The function stops at the error. `console.log(c)` does not execute.

This is a common interview question about function scope versus block scope.

### **Example 5: const with mutable objects**

```js
const user = {
  name: "John",
};

user.age = 30;

console.log(user);
```

Output:

```text
{
  name: "John",
  age: 30
}
```

But:

```js
const user = {
  name: "John",
};

user = {
  name: "Jane",
};
```

Output:

```text
TypeError: Assignment to constant variable
```

**Why?**

`const` prevents reassignment of the binding, not mutation of the object.

If you need to prevent changes to an object, consider `Object.freeze()` for shallow immutability or an appropriate deep-immutability strategy.

### **Example 6: const in loops**

Your example is correct:

```js
for (const i = 0; i < 3; i++) {
  console.log(i);
}
```

Output:

```text
0
TypeError: Assignment to constant variable
```

The loop initializes `i` to `0`, executes the first iteration, then tries to increment it. That reassignment fails.

But this works:

```js
const users = ["John", "David", "Alex"];

for (const user of users) {
  console.log(user);
}
```

Output:

```text
John
David
Alex
```

Why? A `for...of` loop creates a fresh binding for each iteration. Each binding is initialized with the next value and is not reassigned.

### **Example 7: let in closures**

```js
function createFunctions() {
  const funcs = [];

  for (let i = 0; i < 3; i++) {
    funcs.push(() => console.log(i));
  }

  return funcs;
}

const functions = createFunctions();

functions[0]();
functions[1]();
functions[2]();
```

Output:

```text
0
1
2
```

Each closure retains access to its own per-iteration `i` binding.

### **Example 8: var in closures**

```js
function createFunctions() {
  const funcs = [];

  for (var i = 0; i < 3; i++) {
    funcs.push(() => console.log(i));
  }

  return funcs;
}

const functions = createFunctions();

functions[0]();
functions[1]();
functions[2]();
```

Output:

```text
3
3
3
```

All closures reference the same function-scoped `i`.

**Senior interview takeaway:** A closure captures access to a lexical binding, not a snapshot of the variable's value.

### **Example 9: TDZ with default function parameters**

```js
function example(a = b, b = 10) {
  console.log(a, b);
}

example();
```

Output:

```text
ReferenceError: Cannot access 'b' before initialization
```

Why?

Default parameters are evaluated from left to right.

1. JavaScript evaluates `a = b`.
2. It attempts to read `b`.
3. `b` has not been initialized yet.
4. A `ReferenceError` occurs.

Compare:

```js
function example(a = 10, b = a) {
  console.log(a, b);
}

example();
```

Output:

```text
10 10
```

Here, `a` is initialized before the default initializer for `b` executes.

### **Example 10: Global object and var, let, const**

Your original example:

```js
var a = 10;
let b = 20;
const c = 30;

window.a = 40;
window.b = 50;
window.c = 60;

console.log(window.a, window.b, window.c);
```

Output in a browser classic script:

```text
40 50 60
```

There is an important correction here.

`window.b = 50` and `window.c = 60` explicitly create or update object properties. They do not change the lexical bindings `b` and `c`.

To see the difference:

```js
var a = 10;
let b = 20;
const c = 30;

window.a = 40;
window.b = 50;
window.c = 60;

console.log(a, b, c);
console.log(window.a, window.b, window.c);
```

Output:

```text
40 20 30
40 50 60
```

This assumes a browser classic script. ES modules have different top-level scope behavior.

### **Example 11: Variable leakage from loops**

```js
for (var i = 0; i < 3; i++) {}

console.log(i);
```

Output:

```text
3
```

With `let`:

```js
for (let j = 0; j < 3; j++) {}

console.log(j);
```

Output:

```text
ReferenceError: j is not defined
```

`var` belongs to the surrounding function or script scope, while `let` belongs to the loop's lexical scope.

### **Example 12: Function expressions and hoisting**

```js
console.log(foo);
console.log(bar);

var foo = function () {
  return "Hello";
};

let bar = function () {
  return "World";
};
```

Output:

```text
undefined
ReferenceError: Cannot access 'bar' before initialization
```

The second error stops execution before either assignment executes.

This is a particularly useful distinction:

- `foo` is initialized to `undefined`.
- `bar` is uninitialized and in the TDZ.
- Neither function expression is assigned yet.

## **6. Important corrections and additional interview traps**

| Statement                                    | Correct explanation                                                                            |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `var` inside a block is global               | Not necessarily. It belongs to the nearest function or script variable scope.                  |
| `let` and `const` are not hoisted            | Their bindings are established before execution, but remain uninitialized.                     |
| `const` makes an object immutable            | It prevents reassignment, not object mutation.                                                 |
| Every closure captures a separate value      | No. It captures access to bindings; separate bindings depend on scope and iteration semantics. |
| `window.b = 50` changes `let b`              | No. It changes a separate object property.                                                     |
| `const` cannot be used in loops              | It can be used in `for...of` and `for...in`; a traditional incrementing loop is the problem.   |
| `var` is always global                       | No. A `var` inside a function is function-scoped.                                              |
| An undeclared variable always becomes global | Only in certain non-strict execution contexts. Strict mode and ES modules throw.               |

## **7. React real-world interview scenarios**

### **Scenario A: Why does a React component prefer const?**

```js
function ProductList({ products }) {
  const filteredProducts = products.filter(
    (product) => product.active
  );

  return (
    <ul>
      {filteredProducts.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}
```

`filteredProducts` is not reassigned, so `const` is appropriate.

### **Scenario B: When should you use let?**

```js
function calculateTotal(products) {
  let total = 0;

  for (const product of products) {
    total += product.price;
  }

  return total;
}
```

`total` changes during calculation, so `let` is appropriate. The `product` binding does not change within an iteration, so `const` is appropriate.

### **Scenario C: Does changing a let variable trigger a React re-render?**

```jsx
function Counter() {
  let count = 0;

  const increment = () => {
    count++;
    console.log(count);
  };

  return <button onClick={increment}>Increment</button>;
}
```

No. React does not track ordinary local variable changes.

Use state instead:

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount((previous) => previous + 1)}>
      Count: {count}
    </button>
  );
}
```

**Senior interview takeaway:** JavaScript scope determines variable accessibility, but React state determines whether a component should render again.

## **8. Quick revision table**

| Concept                        | `var`                | `let` | `const` |
| ------------------------------ | -------------------- | ----- | ------- |
| Function scope                 | Yes                  | No    | No      |
| Block scope                    | No                   | Yes   | Yes     |
| Hoisted binding                | Yes                  | Yes   | Yes     |
| Initialized to undefined       | Yes                  | No    | No      |
| TDZ                            | No                   | Yes   | Yes     |
| Reassignment                   | Yes                  | Yes   | No      |
| Redeclaration in same scope    | Yes, where permitted | No    | No      |
| Must initialize at declaration | No                   | No    | Yes     |
| Object mutation                | Yes                  | Yes   | Yes     |
| Traditional loop counter       | Yes                  | Yes   | No      |

## **9. Senior interview quiz**

**Test your understanding**

5/5 answered

**Q1. What is the output?**

var x = 10;\
if (true) {\
  var x = 20;\
  let y = 30;\
}\
console.log(x);

10

20

30

ReferenceError

**Correct answer: 20**

var inside the block refers to the same outer binding, so x becomes 20.

**Q2. What happens?**

for (const i = 0; i < 2; i++) {\
  console.log(i);\
}

0, 1

1, 2

0, then TypeError

SyntaxError before execution

**Correct answer: 0, then TypeError**

The first iteration prints 0. The increment attempts to reassign const i and throws TypeError.

**Q3. What is the output?**

const obj = { a: 1 };\
obj.a = 2;\
console.log(obj.a);

1

2

TypeError

ReferenceError

**Correct**

const prevents reassignment of obj, not mutation of its properties.

**Q4. What happens?**

function test() {\
  console.log(typeof value);\
  let value = 10;\
}\
test();

undefined

'undefined'

ReferenceError

TypeError

**Correct**

typeof does not bypass the TDZ of an existing lexical binding.

**Q5. What is the output?**

for (let i = 0; i < 3; i++) {\
  setTimeout(() => console.log(i), 0);\
}

3, 3, 3

0, 1, 2

0, 0, 0

ReferenceError

**Correct answer: 0, 1, 2**

The loop creates a new per-iteration lexical binding for i.

Submit answers

