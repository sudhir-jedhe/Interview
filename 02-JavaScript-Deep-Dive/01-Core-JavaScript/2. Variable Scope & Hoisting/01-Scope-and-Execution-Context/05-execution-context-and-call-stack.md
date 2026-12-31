### **Execution Context in JavaScript**

**Execution context** is a concept that refers to the environment in which JavaScript code is executed. Understanding execution context is essential for grasping how the JavaScript engine handles code execution, variable scope, and function calls.

In simpler terms, the **execution context** is a container for the code being evaluated and executed. It defines the variables, functions, and the value of `this` that are available at any given point in the program.

There are three primary types of execution contexts in JavaScript:

1. **Global Execution Context (GEC)**
2. **Function Execution Context (FEC)**
3. **Eval Execution Context (rarely used)**

### **1. Global Execution Context (GEC)**

The **global execution context** is the default or base context in which all JavaScript code is executed. When the JavaScript engine first runs the code, it sets up a global execution context. It’s created when the script is first loaded into memory and remains in place until the script finishes running.

- **Global Object**: In a browser, this is the `window` object. In Node.js, it's `global`.
- **`this` in GEC**: In the global context, `this` refers to the global object (`window` in browsers).

**Example:**

```javascript
console.log(this); // In browser, logs the `window` object
let x = 10; // `x` is accessible globally
```

### **2. Function Execution Context (FEC)**

When a function is invoked, a new **execution context** is created for that function. A new function execution context is created every time a function is called. Inside a function execution context, JavaScript maintains:

- **Variable Object (VO)**: Contains all the function’s local variables and function parameters.
- **Scope Chain**: A list of all the variables in the function's scope (local and from outer functions).
- **`this`**: Refers to the value of `this` based on how the function was called.

When the function is invoked, it gets added to the **execution stack** (also known as the **call stack**).

**Example:**

```javascript
function myFunction() {
  let y = 20; // `y` is in the function's local scope
  console.log(x); // Logs 10, because `x` is in the global scope
}

let x = 10;
myFunction(); // Creates a new execution context for `myFunction`
```

### **3. Eval Execution Context**

The **eval execution context** arises when code is executed inside the `eval()` function. This is an unsafe function that executes code passed to it as a string and is rarely used in modern JavaScript.

**Example:**

```javascript
eval("let a = 5; console.log(a);"); // The eval function runs the string as code
```

In general, **eval** should be avoided because it can execute arbitrary code and may introduce security risks.

### **Execution Stack (Call Stack)**

The **execution stack** is a stack data structure that tracks the function execution contexts. Whenever a function is invoked, its execution context is pushed onto the stack. Once the function finishes execution, its context is popped from the stack.

- The **global execution context** is always at the bottom of the stack.
- When the first function is called, a new **function execution context** is created and pushed to the stack.
- As more functions are invoked, more execution contexts are added.
- When a function returns, it is popped off the stack.

### **How JavaScript Handles Execution Context:**

1. **Creation Phase**: When the execution context is created (either global or function), JavaScript performs the following tasks:
   - Sets up the **scope chain**.
   - Creates a **variable object (VO)** or **activation object (AO)** for functions, containing function parameters, declared variables, and function declarations.
   - Sets the value of `this` according to how the function was invoked.
   - Sets up hoisting (declaring functions and variables).

2. **Execution Phase**: After the creation phase, JavaScript begins executing the code line-by-line, referring to variables and functions in the context.

### **Example to Understand Execution Context:**

Consider the following code snippet:

```javascript
var a = 10;

function foo() {
  var b = 20;
  function bar() {
    var c = 30;
    console.log(a, b, c); // Accessing variables from outer scopes
  }
  bar();
}

foo();
```

#### **Step-by-step Breakdown:**

1. **Global Execution Context (GEC)** is created:
   - Global variable `a` is initialized with value `10`.
   - The `foo` function is declared.

2. **Function `foo` is invoked**:
   - A new **function execution context (FEC)** for `foo` is created.
   - The `foo` function's local variable `b` is declared and initialized to `20`.
   - The `bar` function is declared within `foo`.

3. **Function `bar` is invoked inside `foo`**:
   - A new **function execution context (FEC)** for `bar` is created.
   - The `bar` function’s local variable `c` is declared and initialized to `30`.
   - Inside `bar`, `console.log(a, b, c)` is called, and JavaScript looks for `a`, `b`, and `c` in the following order:
     - **Local Scope (bar)**: Finds `c` (value `30`).
     - **Outer Scope (foo)**: Finds `b` (value `20`).
     - **Global Scope**: Finds `a` (value `10`).
   - Finally, the values are logged: `10 20 30`.

#### **Execution Stack:**

1. **Global Context** is pushed onto the stack.
2. **`foo` context** is pushed onto the stack.
3. **`bar` context** is pushed onto the stack.
4. After `bar` finishes executing, its context is popped.
5. After `foo` finishes executing, its context is popped.
6. The **Global Context** remains at the bottom.

### **Hoisting and Execution Context:**

JavaScript hoists function and variable declarations during the **creation phase**. This means that functions and variables are moved to the top of their containing scope before any code is executed.

```javascript
console.log(x); // undefined, not ReferenceError
var x = 10;

foo(); // Works fine, even though it's called before declaration

function foo() {
  console.log("Hello");
}
```

#### How Hoisting Works

- **Variables**: Only the declaration (`var x`) is hoisted, but not the initialization (`x = 10`). Hence, `x` is `undefined` before the assignment happens.
- **Functions**: Function declarations (`function foo() {}`) are fully hoisted, so `foo()` can be called before the actual definition in the code.

### **Summary**

- **Execution Context** is an environment that helps manage variables, functions, and `this` during code execution.
- **Global Execution Context**: It’s the default context and serves as the base for code execution.
- **Function Execution Context**: It’s created when a function is invoked, with its own variable environment.
- **Execution Stack**: A stack structure that keeps track of execution contexts, and helps JavaScript manage function calls.
- **Hoisting**: A JavaScript feature that lifts function and variable declarations to the top of their respective scopes during the creation phase.

Understanding the execution context is essential for mastering JavaScript, as it influences scope, closures, and the value of `this`.

**************************

# **2.8.1 Execution Context in JavaScript – Senior JavaScript Interview Preparation**

Your notes cover the fundamentals of execution context. Let's refine them with the modern JavaScript engine model, step-by-step execution, call stack behavior, lexical environments, `this`, and practical React examples.

One important correction: **Execution context is not simply a container holding variables.** It is an abstract specification mechanism that defines the environment in which JavaScript code executes, including variable bindings, lexical scope, and the value of `this`.

## **1. What is an execution context?**

An execution context is the environment created by JavaScript when it evaluates and executes code.

It determines:

- Which variables and functions are accessible.
- How identifiers are resolved through the scope chain.
- What `this` refers to.
- Where the currently executing code is positioned in the call stack.
- How execution proceeds through function calls and returns.

Think of it this way:

**JavaScript execution**

**Execution Context**

Environment for executing JavaScript code

**Lexical Environment**

let, const, class, function declarations and outer environment reference

**Variable Environment**

var declarations and their bindings

**This Binding**

The value of `this` for the context

**Execution State**

Current code position and execution state

Conceptual learning model, not a literal memory layout used by every JavaScript engine.

## **2. Types of execution contexts**

JavaScript has three commonly discussed execution-context categories.

| Context                    | When created                              | Example              |
| -------------------------- | ----------------------------------------- | -------------------- |
| Global Execution Context   | When a script or module starts evaluation | Top-level code       |
| Function Execution Context | Whenever a function is invoked            | `calculate()`        |
| Eval Execution Context     | When direct `eval()` evaluates code       | `eval("let x = 10")` |

### **A. Global Execution Context (GEC)**

The global execution context is the starting context for executing a script or module.

Example:

```
var name = "Sudhir";
let age = 30;

function greet() {
  console.log("Hello");
}

console.log(name);
console.log(age);
greet();
```

The JavaScript engine establishes the global environment before evaluating the code.

Important details:

**In a browser classic script:**

```
var a = 10;
let b = 20;

console.log(window.a); // 10
console.log(window.b); // undefined
console.log(this === window); // true
```

**In an ES module:**

```
var a = 10;
let b = 20;

console.log(globalThis.a); // Usually undefined
console.log(globalThis.b); // undefined
console.log(this); // undefined
```

Why the difference?

- Top-level `var` in a classic browser script generally becomes a property of the global object.
- Top-level `let` and `const` create global lexical bindings, not global object properties.
- ES modules have their own module scope and are automatically strict.
- Top-level `this` in an ES module is `undefined`.

**Important:** In Node.js CommonJS, top-level declarations also behave differently because the module code is wrapped in a function.

### **B. Function Execution Context (FEC)**

A new function execution context is established whenever a function is invoked.

Example:

```
let globalValue = 100;

function calculate() {
  let localValue = 200;

  function multiply() {
    let result = globalValue + localValue;
    console.log(result);
  }

  multiply();
}

calculate();
```

Execution creates these contexts:

1. Global context.
2. `calculate()` context.
3. `multiply()` context.

Each function invocation has its own parameters, local bindings, and `this` binding.

For example:

```
function calculate(value) {
  let result = value * 2;
  return result;
}

calculate(10);
calculate(20);
```

Two separate function invocations create two separate execution contexts.

Conceptually:

**First invocation**

`calculate(10)`

- `value = 10`
- `result = 20`

**Second invocation**

`calculate(20)`

- `value = 20`
- `result = 40`

Each invocation has independent local bindings.

### **C. Eval Execution Context**

The `eval()` function evaluates JavaScript source code represented as a string.

```
eval("let a = 10; console.log(a);");

// Output:
// 10
```

There is an important distinction:

- Direct `eval()` executes code within the caller's lexical environment, with special rules for declarations.
- Indirect `eval()` executes code in the global environment.

Example:

```
function test() {
  let value = 100;

  eval("console.log(value)");
}

test();

// Output:
// 100
```

This works because direct `eval()` can access the caller's lexical bindings.

Avoid `eval()` when possible because it introduces security risks and makes code harder to analyze and optimize.

## **3. Execution context creation phase and execution phase**

This is one of the most important JavaScript interview topics.

JavaScript execution is often explained using two conceptual phases.

### **Phase 1: Creation phase**

Before executing the code, the engine establishes the necessary execution environment.

It performs tasks such as:

1. Creating the lexical environment.
2. Creating the variable environment.
3. Establishing outer environment references.
4. Creating bindings for declarations.
5. Initializing function declarations.
6. Determining the `this` binding.

For example:

```
console.log(a);
console.log(b);

var a = 10;
let b = 20;

function greet() {
  console.log("Hello");
}
```

Conceptually, before execution:

| Identifier | Creation-phase state            |
| ---------- | ------------------------------- |
| `a`        | Initialized with `undefined`    |
| `b`        | Created but uninitialized (TDZ) |
| `greet`    | Initialized with function       |

### **Phase 2: Execution phase**

The engine evaluates statements and performs assignments.

```
var a = 10;
let b = 20;

console.log(a);
console.log(b);
```

Execution proceeds as follows:

| Statement        | Result                    |
| ---------------- | ------------------------- |
| `var a = 10`     | Assigns `10` to `a`       |
| `let b = 20`     | Initializes `b` with `20` |
| `console.log(a)` | Prints `10`               |
| `console.log(b)` | Prints `20`               |

**Interview correction:** The creation and execution phases are a useful teaching model. The ECMAScript specification defines environment records, binding initialization, and evaluation algorithms rather than requiring every engine to implement two literal passes or particular memory structures.

## **4. Variable Environment vs Lexical Environment**

This is a frequently asked senior JavaScript interview question.

| Variable Environment                                                      | Lexical Environment                                                         |
| ------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Associated with `var` bindings in the traditional execution-context model | Handles lexical bindings such as `let`, `const`, and class declarations     |
| Function-scoped `var` declarations                                        | Block-scoped declarations                                                   |
| `var` is initialized to `undefined` during instantiation                  | `let` and `const` remain uninitialized until their declaration is evaluated |
| Does not provide block scope for `var`                                    | Supports nested lexical scopes                                              |

Modern JavaScript specifications model lexical environments and variable environments as related environment records and references. Avoid treating them as two literal physical objects in memory.

Example:

```
function test() {
  var a = 10;

  if (true) {
    let b = 20;
    const c = 30;

    console.log(a, b, c);
  }

  console.log(a); // 10

  // console.log(b); // ReferenceError
  // console.log(c); // ReferenceError
}

test();
```

Here:

- `a` belongs to the function's variable environment.
- `b` and `c` belong to the block's lexical environment.
- The block environment can access outer function bindings.

## **5. Execution context vs lexical environment vs scope chain**

These concepts are related but not identical.

| Concept             | Meaning                                                           |
| ------------------- | ----------------------------------------------------------------- |
| Execution Context   | The overall execution environment for currently evaluated code    |
| Lexical Environment | Holds identifier bindings and a reference to an outer environment |
| Scope               | The region where a binding is accessible                          |
| Scope Chain         | The sequence of outer environments used to resolve identifiers    |
| Call Stack          | Tracks active execution contexts and function calls               |

Consider:

```
const a = 10;

function outer() {
  const b = 20;

  function inner() {
    const c = 30;

    console.log(a, b, c);
  }

  inner();
}

outer();
```

When `inner()` executes, JavaScript resolves variables using lexical scope:

**Identifier lookup inside **`inner()`

**inner lexical environment**

`c = 30`

**outer lexical environment**

`b = 20`

**Global lexical environment**

`a = 10`

Output:

```
10 20 30
```

The scope chain is determined by where the function is defined, not where it is called.

## **6. Execution Stack (Call Stack)**

The call stack is the mechanism used to track active function calls.

It follows the LIFO principle:

**Last In, First Out.**

Consider:

```
function first() {
  console.log("First started");

  second();

  console.log("First completed");
}

function second() {
  console.log("Second started");

  third();

  console.log("Second completed");
}

function third() {
  console.log("Third executed");
}

first();
```

Output:

```
First started
Second started
Third executed
Second completed
First completed
```

### **Step-by-step call stack**

## **Call stack progression**

1. **Global context**

   `Global`
2. **first() invoked**

   `first()`

   `Global`
3. **second() invoked**

   `second()`

   `first()`

   `Global`
4. **third() invoked**

   `third()`

   `second()`

   `first()`

   `Global`
5. **third() returns**

   `third()` is popped from the stack.
6. **second() returns**

   `second()` is popped from the stack.
7. **first() returns**

   `first()` is popped. The global context remains.

### **What happens with recursion?**

```
function countDown(number) {
  if (number === 0) {
    return;
  }

  console.log(number);
  countDown(number - 1);
}

countDown(3);
```

Output:

```
3
2
1
```

Each recursive call creates a new function execution context.

If recursion becomes too deep, JavaScript can throw:

```
RangeError: Maximum call stack size exceeded
```

This is called stack overflow.

## **7. Nested function execution: Complete example**

Let's analyze your original example in more detail.

```
var a = 10;

function foo() {
  var b = 20;

  function bar() {
    var c = 30;

    console.log(a, b, c);
  }

  bar();
}

foo();
```

**Step 1 – Global execution context**

- Creates binding for `a`.
- Initializes `a` to `undefined`.
- Creates and initializes the `foo` function binding.

**Step 2 – Global execution begins**

- `a` is assigned `10`.
- `foo()` is invoked.

**Step 3 – **`foo()`** execution context**

- Creates `b` and initializes it to `undefined`.
- Creates and initializes `bar`.
- Assigns `20` to `b`.
- Invokes `bar()`.

**Step 4 – **`bar()`** execution context**

- Creates `c`.
- Assigns `30` to `c`.
- Resolves `a`, `b`, and `c` through lexical environments.

**Step 5 – Function returns**

- `bar()` returns and its execution context is removed from the active call stack.
- `foo()` returns and its execution context is removed.
- The global context remains while the script continues.

Output:

```
10 20 30
```

Notice that removing a function's execution context from the call stack does not necessarily mean all its data becomes immediately eligible for garbage collection. Closures can keep lexical environments reachable.

## **8. Synchronous execution vs asynchronous JavaScript**

This is an important distinction for senior React interviews.

JavaScript uses a call stack for executing synchronous code. Asynchronous APIs, such as timers and browser events, are coordinated with the event loop.

Example:

```
console.log("Start");

setTimeout(() => {
  console.log("Timer callback");
}, 0);

console.log("End");
```

Output:

```
Start
End
Timer callback
```

Why?

1. Global code starts executing.
2. `"Start"` is logged.
3. `setTimeout` registers a timer callback.
4. `"End"` is logged.
5. The current synchronous execution finishes.
6. The timer callback becomes eligible for execution and runs when the event loop can process it.

**Simplified JavaScript runtime**

**Call Stack**

Executes JavaScript functions

**Browser / Runtime APIs**

Timers, network, events

**Task Queues**

Microtasks and tasks

**Event Loop**

Coordinates when queued callbacks can execute

A Promise example:

```
console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");
```

Output:

```
Start
End
Promise
Timeout
```

Promise callbacks are scheduled as microtasks, which are processed before the next timer task after the current synchronous execution completes.

## **9. How execution context affects **`this`

Execution context also establishes the `this` binding.

However, `this` is not determined by the lexical scope chain in ordinary functions. It generally depends on the invocation style.

```
const user = {
  name: "Sudhir",

  greet() {
    console.log(this.name);
  }
};

user.greet(); // Sudhir

const greetFunction = user.greet;

greetFunction(); // undefined in strict mode
```

Why?

- `user.greet()` is a method call, so `this` refers to `user`.
- `greetFunction()` is a standalone call. In strict mode, `this` is `undefined`.

Arrow functions behave differently because they do not have their own `this` binding.

```
const user = {
  name: "Sudhir",

  greet: () => {
    console.log(this.name);
  }
};

user.greet(); // Does not refer to user.name
```

For a detailed interview discussion, this topic should be studied separately under `this`, `call`, `apply`, `bind`, and arrow functions.

## **10. Execution context in React applications**

Understanding execution contexts helps explain how React function components execute.

Consider:

```
function Counter() {
  const [count, setCount] = React.useState(0);

  function increment() {
    setCount(previous => previous + 1);
  }

  console.log("Component executed");

  return (
    <button onClick={increment}>
      Count: {count}
    </button>
  );
}
```

What happens?

1. React invokes `Counter()` during rendering.
2. JavaScript creates an execution context for that invocation.
3. The `count` variable is initialized from the current React state.
4. The `increment` function is created.
5. JSX is returned.
6. The component invocation finishes.
7. When the user clicks, React processes the state update.
8. React schedules another render and invokes the component again.

The next invocation has a new execution context and new local bindings.

**React component execution**

**Render 1**

`Counter()`

`count = 0`

Returns button displaying `Count: 0`

User clicks button

**Render 2**

`Counter()`

`count = 1`

Returns button displaying `Count: 1`

Important interview distinction:

- The component function is invoked again during rendering.
- React preserves state between renders; ordinary local variables are recreated.
- Closures can retain bindings from a particular render.
- React controls when component functions are invoked. A state update does not mean React always immediately renders synchronously.

### **Real-world stale closure example**

```
function Counter() {
  const [count, setCount] = React.useState(0);

  function incrementLater() {
    setTimeout(() => {
      console.log(count);
    }, 2000);
  }

  return (
    <div>
      <p>{count}</p>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button onClick={incrementLater}>
        Log after 2 seconds
      </button>
    </div>
  );
}
```

If `incrementLater` is called when `count` is `0`, the callback retains access to the `count` binding from that render. Even if the component renders again with `count = 5`, the old callback can still log `0`.

This is a stale closure scenario.

It is not because JavaScript failed to update the execution context. It is because the callback was created in an earlier render and retains access to that render's lexical bindings.

## **11. Common interview mistakes and corrections**

| Incorrect statement                                              | Correct explanation                                                                       |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| JavaScript moves all variables to the top                        | Hoisting is a conceptual model of declaration instantiation and binding initialization    |
| Every function has one execution context                         | Every function invocation creates a new function execution context                        |
| Execution context and call stack are the same                    | Context represents the execution environment; call stack tracks active execution          |
| `let` is not hoisted                                             | Its binding is created during instantiation but remains uninitialized in the TDZ          |
| Function calls always create new global contexts                 | Function calls create function execution contexts                                         |
| `this` is always the global object                               | It depends on context and invocation rules                                                |
| Async functions execute entirely outside the call stack          | Their synchronous portions execute on the stack; continuations resume through queued jobs |
| Returning from a function immediately destroys all its variables | Closures or other references may keep associated data reachable                           |
| Every browser global variable becomes a window property          | Global lexical bindings from `let` and `const` do not become window properties            |

## **12. Senior-level interview questions and answers**

### **Q1. What happens when JavaScript invokes a function?**

<details><summary>Show Answer</summary>


When JavaScript invokes a function, it creates a new function execution context. The engine establishes the function's lexical and variable environments, initializes parameters and declarations, determines the `this` binding, and establishes the outer lexical environment reference. The context becomes active on the call stack. When the function returns, it is removed from the active stack.


</details>

### **Q2. What is the difference between execution context and execution stack?**

<details><summary>Show Answer</summary>


Execution context represents the environment in which code executes. The execution stack, or call stack, tracks the active execution contexts. When a function is invoked, its context becomes active on the stack. When it returns, that context is removed.


</details>

### **Q3. Does every function call create a new execution context?**

<details><summary>Show Answer</summary>


Yes. Each function invocation creates a new function execution context, even when the same function is called repeatedly. Each invocation has its own parameters and local bindings.


</details>

### **Q4. What happens when a function returns?**

<details><summary>Show Answer</summary>


The function's execution context is removed from the active call stack, and execution resumes in the caller's context. However, lexical environments may remain reachable through closures, so their associated data is not necessarily garbage-collected immediately.


</details>

### **Q5. Can a function access variables from its caller?**

<details><summary>Show Answer</summary>


Not automatically. JavaScript uses lexical scoping rather than dynamic scoping. A function resolves variables based on where it was defined, not where it was invoked. It can access outer lexical variables from its definition environment.


</details>

### **Q6. Why does a recursive function cause stack overflow?**

<details><summary>Show Answer</summary>


Every recursive invocation creates another function execution context. If recursion continues without reaching a terminating condition, the call stack can exceed the runtime's supported limit, resulting in a `RangeError`.


</details>

### **Q7. Does **`setTimeout`** create a new execution context immediately?**

<details><summary>Show Answer</summary>


Registering a timer does not immediately execute its callback or create the callback's active function execution context. When the callback is eventually selected for execution, it runs as a function invocation with its own execution context.


</details>

### **Q8. What is the relationship between execution context and closures?**

<details><summary>Show Answer</summary>


A function's execution context is active when the function executes. A closure allows a function to retain access to its lexical environment even after the outer function has returned. The execution context can leave the call stack while the relevant lexical environment remains reachable.


</details>

### **Q9. Does React create a new execution context on every render?**

<details><summary>Show Answer</summary>


Yes. When React invokes a function component for rendering, JavaScript creates a new function execution context. React preserves component state separately across renders, while normal local variables and functions are recreated during each invocation.


</details>

### **Q10. Is JavaScript single-threaded?**

<details><summary>Show Answer</summary>


JavaScript execution on a given agent typically uses a single call stack, but the runtime can coordinate asynchronous operations, worker threads, and other agents. Therefore, saying JavaScript is simply single-threaded without explaining the runtime model is an oversimplification.


</details>

## **13. Practical output-based interview questions**

Try answering these before revealing the answers.

**Execution Context Quiz**

4/4 answered

**Question 1. What is the output?**

var a = 10;\
\
function test() {\
  var a = 20;\
  console.log(a);\
}\
\
test();\
console.log(a);

10, 10

20, 10

20, 20

ReferenceError

**Correct**

The function has its own local a binding. The global a remains 10.

**Question 2. What is the output?**

function first() {\
  console.log('A');\
  second();\
  console.log('C');\
}\
\
function second() {\
  console.log('B');\
}\
\
first();

A, C, B

B, A, C

A, B, C

C, B, A

**Correct**

second() runs synchronously between the two log statements in first().

**Question 3. What is the output?**

function outer() {\
  let value = 10;\
  return function inner() {\
    console.log(value);\
  };\
}\
\
const fn = outer();\
fn();

undefined

ReferenceError

10

null

**Correct answer: 10**

The returned inner function closes over the lexical binding value.

**Question 4. What is the output?**

console.log('Start');\
\
setTimeout(() => console.log('Timer'), 0);\
\
Promise.resolve().then(() => console.log('Promise'));\
\
console.log('End');

Start, Timer, Promise, End

Start, End, Promise, Timer

Start, End, Timer, Promise

Promise, Start, End, Timer

**Correct**

Synchronous statements run first, then Promise microtasks, then timer tasks.

## **Score: 3/4**

Try again

## **14. Quick revision sheet**

| Topic               | Remember                                        |
| ------------------- | ----------------------------------------------- |
| GEC                 | Starting execution context                      |
| FEC                 | Created for each function invocation            |
| Eval context        | Associated with direct eval evaluation          |
| Creation phase      | Establishes environments and bindings           |
| Execution phase     | Evaluates statements and assignments            |
| Lexical environment | Stores bindings and outer environment reference |
| Scope chain         | Resolves identifiers through outer environments |
| Call stack          | Tracks active function executions               |
| Closure             | Retains access to lexical bindings              |
| `this`              | Determined by context-specific rules            |
| Recursion           | Multiple nested function contexts               |
| Event loop          | Coordinates asynchronous callback execution     |

## **15. Interview-ready explanation**

If an interviewer asks, "Explain execution context in JavaScript," you can answer:

> Execution context is the environment in which JavaScript code is evaluated and executed. It determines the accessible variables, functions, lexical scope, and the value of `this`.
>
> JavaScript commonly has three execution-context categories: Global, Function, and Eval.
>
> When a script starts, the global execution context is established. Whenever a function is invoked, a new function execution context is created.
>
> During context initialization, JavaScript establishes lexical and variable environments, declaration bindings, outer environment references, and the `this` binding. Then the code is evaluated.
>
> The call stack tracks active execution contexts using the LIFO principle. When a function returns, its context is removed from the active stack.
>
> Understanding execution context is important for understanding hoisting, closures, scope chains, recursion, asynchronous JavaScript, and React component rendering.

**Recommended next topic: 2.8.2 – Global Execution Context, Global Object, **`this`**, and differences between Browser, Node.js, and ES Modules.** This builds directly on the concepts covered here.

# **2.8.2 Global Execution Context, Global Object, **`this`**, and Differences Between Browser, Node.js, and ES Modules**

This is an important senior JavaScript interview topic because the same JavaScript code can behave differently depending on where it executes.

For example:

```
console.log(this);
console.log(globalThis);
console.log(typeof window);
console.log(typeof global);
```

The output depends on the execution environment:

- Browser classic script
- Browser ES module
- Node.js CommonJS
- Node.js ES module

Let's understand the differences step by step.

## **1. What is the Global Execution Context?**

The **Global Execution Context (GEC)** is the initial execution context established when JavaScript starts evaluating a script or module.

It provides the environment for top-level code execution.

It is responsible for establishing:

1. Global or module-level bindings.
2. Function declarations.
3. Lexical environments.
4. Outer environment references.
5. The appropriate `this` binding.

Example:

```
var name = "Sudhir";
let age = 30;

function greet() {
  console.log("Hello JavaScript");
}

console.log(name);
console.log(age);
greet();
```

The global execution context is established before the statements are evaluated.

However, an important distinction:

**A global execution context does not mean every top-level variable becomes a property of the global object.**

This depends on the environment and declaration type.

## **2. What is the Global Object?**

The **Global Object** is an object associated with the JavaScript environment that provides globally available properties and APIs.

Different JavaScript environments expose different global objects.

| Environment                          | Global object |
| ------------------------------------ | ------------- |
| Browser                              | `window`      |
| Node.js                              | `global`      |
| Standard cross-environment reference | `globalThis`  |

Example:

```
console.log(globalThis);
```

`globalThis` is the standardized way to access the global object across JavaScript environments.

Instead of writing:

```
window.setTimeout(() => {
  console.log("Hello");
}, 1000);
```

You can write:

```
globalThis.setTimeout(() => {
  console.log("Hello");
}, 1000);
```

This makes code more portable across environments where the API exists.

**Important:** `globalThis` provides a consistent reference to the global object, but it does not make browser-specific APIs available in Node.js or vice versa.

## **3. Browser: Global Execution Context and Global Object**

In a browser, the global object is commonly accessed through `window`.

Consider:

```
var a = 10;
let b = 20;
const c = 30;

function greet() {
  console.log("Hello");
}

console.log(window.a);
console.log(window.b);
console.log(window.c);
console.log(window.greet);
```

Output in a classic browser script:

```
10
undefined
undefined
function greet() { ... }
```

Why?

| Declaration                    | Becomes `window` property? |
| ------------------------------ | -------------------------- |
| Top-level `var`                | Yes, generally             |
| Top-level `let`                | No                         |
| Top-level `const`              | No                         |
| Top-level function declaration | Yes, generally             |

There are some qualifications: these behaviors apply to classic scripts, and existing global properties, declarations, and script types can affect name availability.

### **3.1 **`var`** creates a global object property**

```
var username = "Sudhir";

console.log(window.username); // Sudhir
console.log(globalThis.username); // Sudhir
```

A top-level `var` declaration in a classic browser script generally creates a property on the global object.

### **3.2 **`let`** and **`const`** create global lexical bindings**

```
let age = 30;
const country = "India";

console.log(age); // 30
console.log(country); // India

console.log(window.age); // undefined
console.log(window.country); // undefined
```

The variables are accessible to the script but do not become properties of `window`.

### **3.3 Explicitly creating a global property**

You can explicitly add properties to the browser's global object.

```
window.customValue = 100;

console.log(window.customValue); // 100
console.log(globalThis.customValue); // 100
```

This is different from declaring a lexical variable:

```
let customAge = 30;

console.log(customAge); // 30
console.log(window.customAge); // undefined
```

### **3.4 Can global lexical variables be accessed through **`window`**?**

No. Global lexical bindings and global object properties are different things.

```
let value = 100;

console.log(value); // 100
console.log(window.value); // undefined
console.log("value" in window); // false
```

This distinction is important when debugging global variables.

## **4. What is **`this`** in JavaScript?**

`this` is a special keyword whose value is determined by the rules applicable to the current execution context.

For ordinary functions, the value of `this` generally depends on how the function is called.

For arrow functions, `this` is inherited lexically from the surrounding scope.

### **4.1 Global **`this`** in a browser classic script**

```
console.log(this === window);
console.log(this === globalThis);
```

Output:

```
true
true
```

In a browser classic script, top-level `this` refers to the global object (`window`).

### **4.2 Global **`this`** in a browser ES module**

```
console.log(this);
console.log(this === window);
console.log(this === globalThis);
```

Output:

```
undefined
false
false
```

Why?

ES modules execute in strict mode, and their top-level `this` is `undefined`.

The global object is still accessible through `globalThis` or `window`.

### **4.3 Global **`this`** in Node.js CommonJS**

```
console.log(this === globalThis);
console.log(this === module.exports);
console.log(this === exports);
```

Output in a standard Node.js CommonJS module:

```
false
true
true
```

Why?

Node.js CommonJS wraps each module in a function.

Conceptually, the module is executed inside a wrapper similar to:

```
(function (exports, require, module, __filename, __dirname) {
  // Your module code
});
```

The top-level `this` inside that wrapper initially refers to `module.exports`.

Therefore, top-level `this` is not the Node.js global object.

### **4.4 Global **`this`** in Node.js ES modules**

```
console.log(this);
console.log(this === globalThis);
```

Output:

```
undefined
false
```

Node.js ES modules follow the ECMAScript module semantics, including `undefined` for top-level `this`.

## **5. Browser vs Node.js vs ES Modules: Complete comparison**

This is the most important comparison to remember for interviews.

Consider the following code:

```
var a = 10;
let b = 20;
const c = 30;

function greet() {
  console.log("Hello");
}

console.log(globalThis.a);
console.log(globalThis.b);
console.log(globalThis.c);
console.log(this);
```

The behavior depends on the environment.

### **5.1 Environment comparison table**

| Behavior               | Browser classic script | Browser ES module | Node.js CommonJS   | Node.js ES module |
| ---------------------- | ---------------------- | ----------------- | ------------------ | ----------------- |
| Global object          | `window`               | `window`          | `global`           | `global`          |
| Standard reference     | `globalThis`           | `globalThis`      | `globalThis`       | `globalThis`      |
| Top-level `this`       | `window`               | `undefined`       | `module.exports`   | `undefined`       |
| Top-level `var`        | Global object property | Module-scoped     | Module-scoped      | Module-scoped     |
| Top-level `let`        | Global lexical binding | Module-scoped     | Module-scoped      | Module-scoped     |
| Top-level `const`      | Global lexical binding | Module-scoped     | Module-scoped      | Module-scoped     |
| Strict mode by default | No                     | Yes               | No, unless enabled | Yes               |
| `window` available     | Yes                    | Yes               | No                 | No                |
| `process` available    | No, normally           | No, normally      | Yes                | Yes               |

Note: This table assumes standard browser scripts and Node.js modules, without custom global modifications or unusual runtime flags.

### **5.2 Browser classic script vs browser ES module**

**File: index.html**

```
<script src="app.js"></script>

<script type="module" src="module.js"></script>
```

**File: app.js**

```
var name = "Sudhir";
let age = 30;

console.log(this === window); // true
console.log(window.name); // Sudhir
console.log(window.age); // undefined
```

**File: module.js**

```
var name = "Sudhir";
let age = 30;

console.log(this); // undefined
console.log(globalThis === window); // true
console.log(window.name); // Not the module's name binding
```

Important differences:

- Classic scripts share the global script environment.
- ES modules have their own module scope.
- Top-level module declarations do not become global object properties.
- ES modules automatically execute in strict mode.
- Module imports and exports provide a formal module system.

### **5.3 Node.js CommonJS vs Node.js ES modules**

**CommonJS file: app.cjs**

```
var name = "Sudhir";
let age = 30;

console.log(globalThis.name); // undefined
console.log(globalThis.age); // undefined

console.log(this === module.exports); // true
```

**ES module file: app.mjs**

```
var name = "Sudhir";
let age = 30;

console.log(globalThis.name); // undefined
console.log(globalThis.age); // undefined

console.log(this); // undefined
```

How does Node.js identify modules?

- `.cjs` explicitly indicates CommonJS.
- `.mjs` explicitly indicates an ES module.
- `.js` depends on the package configuration and Node.js module-detection rules, including the nearest `package.json` `"type"` field.

Example `package.json`:

```
{
  "type": "module"
}
```

With this configuration, `.js` files in the relevant package scope are treated as ES modules.

## **6. What is **`globalThis`** and why was it introduced?**

Before `globalThis`, developers used different global-object references depending on the environment.

```
// Browser
window;

// Node.js
global;

// Web Worker
self;
```

This created problems when writing JavaScript code that needed to run across environments.

ES2020 introduced `globalThis` as a standardized global-object reference.

```
console.log(globalThis);
```

It works in modern browsers and Node.js.

### **Example: Cross-environment global configuration**

```
globalThis.appConfig = {
  environment: "development",
  version: "1.0.0"
};

console.log(globalThis.appConfig.environment);
```

This provides a consistent way to access a global property.

### **Comparison**

| Property     | Purpose                                                 |
| ------------ | ------------------------------------------------------- |
| `window`     | Browser window's global object                          |
| `global`     | Node.js global object                                   |
| `self`       | Common global reference in workers and browser contexts |
| `globalThis` | Standardized global-object reference                    |

**Senior-level point:** `globalThis` is a reference to the environment's global object, but the global object is not identical to the global lexical environment.

For example:

```
let userName = "Sudhir";

globalThis.userName = "Developer";

console.log(userName); // Sudhir
console.log(globalThis.userName); // Developer
```

The lexical binding and the object property are separate bindings.

## **7. Understanding **`this`** in different function invocation patterns**

This is one of the most frequently tested JavaScript interview topics.

The value of `this` depends on the invocation pattern.

### **7.1 Regular function: Global invocation**

```
function showThis() {
  console.log(this);
}

showThis();
```

In a non-strict classic browser script:

```
// this refers to window
```

In strict mode:

```
"use strict";

function showThis() {
  console.log(this);
}

showThis();

// undefined
```

In a Node.js CommonJS module, a regular standalone function called without a receiver also gets `undefined` if it is strict, or the global object if it is non-strict.

### **7.2 Object method invocation**

When a function is called as an object method, `this` refers to the object before the method call.

```
const user = {
  name: "Sudhir",

  greet() {
    console.log(this.name);
  }
};

user.greet();
```

Output:

```
Sudhir
```

Here, `this` refers to `user`.

### **7.3 Detached method invocation**

```
const user = {
  name: "Sudhir",

  greet() {
    console.log(this.name);
  }
};

const greetFunction = user.greet;

greetFunction();
```

In strict mode, the output is:

```
undefined
```

Why?

The function was extracted from the object and invoked as a standalone function.

It no longer has `user` as its `this` receiver.

### **7.4 Using call(), apply(), and bind()**

You can explicitly control the `this` value.

```
function greet() {
  console.log(this.name);
}

const user = {
  name: "Sudhir"
};

greet.call(user); 
// Sudhir

greet.apply(user);
// Sudhir

const boundGreet = greet.bind(user);

boundGreet();
// Sudhir
```

| Method    | Purpose                                                                   |
| --------- | ------------------------------------------------------------------------- |
| `call()`  | Invokes immediately with specified `this` and individual arguments        |
| `apply()` | Invokes immediately with specified `this` and an array-like argument list |
| `bind()`  | Returns a new function with `this` bound                                  |

### **7.5 Constructor invocation**

When a regular constructable function is invoked with `new`, JavaScript creates a new object and binds `this` to that object.

```
function User(name) {
  this.name = name;
}

const user = new User("Sudhir");

console.log(user.name);
```

Output:

```
Sudhir
```

The constructor invocation establishes `this` as the newly constructed instance, subject to normal constructor return-value rules.

### **7.6 Arrow function and lexical **`this`

Arrow functions do not have their own `this`.

They capture `this` from the surrounding lexical environment.

```
const user = {
  name: "Sudhir",

  greet: function () {
    const inner = () => {
      console.log(this.name);
    };

    inner();
  }
};

user.greet();
```

Output:

```
Sudhir
```

Why?

1. `user.greet()` is a method invocation.
2. Therefore, `this` inside `greet` refers to `user`.
3. The arrow function captures that surrounding `this`.
4. Calling `inner()` does not create a new `this` binding for the arrow.

Compare with a regular nested function:

```
const user = {
  name: "Sudhir",

  greet: function () {
    function inner() {
      console.log(this.name);
    }

    inner();
  }
};

user.greet();
```

In strict mode, the output is:

```
undefined
```

The regular nested function gets its own `this` binding based on how it is invoked.

## **8. Why does **`var`** behave differently in Browser and Node.js?**

This is a popular interview trap.

### **Browser classic script**

```
var username = "Sudhir";

console.log(window.username); // Sudhir
```

A top-level `var` declaration in a classic browser script generally creates a global object property.

### **Node.js CommonJS**

```
var username = "Sudhir";

console.log(global.username); // undefined
```

Why?

Because Node.js wraps CommonJS modules inside a function.

Conceptually:

```
(function (exports, require, module, __filename, __dirname) {
  var username = "Sudhir";

  console.log(global.username);
});
```

Therefore, `username` is a local variable inside the module wrapper function, not a global property.

### **Node.js ES module**

```
var username = "Sudhir";

console.log(globalThis.username); // undefined
```

Here, `username` is module-scoped.

**Where does top-level **`var`** belong?**

**Browser classic script**

`var username`

`window.username`

**Browser ES module**

`var username`

Module scope

**Node.js CommonJS**

`var username`

Wrapper function scope

**Node.js ES module**

`var username`

Module scope

## **9. Global object pollution: A real-world problem**

Suppose multiple developers are working on a large enterprise application.

Developer A:

```
var user = "Sudhir";
```

Developer B:

```
var user = "Admin";
```

If these are separate classic scripts sharing the same global environment, they can unintentionally interfere with each other.

This can create:

- Naming conflicts.
- Unexpected overwrites.
- Difficult debugging.
- Dependencies between unrelated scripts.
- Accidental global state changes.

### **Better approach: Use ES modules**

**user.js**

```
const user = {
  name: "Sudhir"
};

export default user;
```

**app.js**

```
import user from "./user.js";

console.log(user.name);
```

Each module has its own top-level scope.

This helps avoid accidental global variable pollution.

### **React application relevance**

React applications typically use ES modules.

```
import React from "react";

const appName = "Banking Portal";

function Dashboard() {
  return <h1>{appName}</h1>;
}

export default Dashboard;
```

Here:

- `appName` is module-scoped.
- `Dashboard` is module-scoped.
- Neither declaration becomes a `window` property.
- Explicitly attaching data to `window` or `globalThis` is generally unnecessary for ordinary component state or configuration.

## **10. Advanced interview traps**

Let's look at some questions that distinguish intermediate from senior JavaScript developers.

### **Trap 1: Is **`window`** equal to **`globalThis`**?**

In a standard browser window:

```
console.log(window === globalThis);
```

Output:

```
true
```

But in Node.js:

```
console.log(typeof window); // undefined
console.log(globalThis === global); // true
```

`window` is not a universal JavaScript global.

### **Trap 2: Is **`this`** equal to **`globalThis`** everywhere?**

No.

| Environment            | Top-level `this === globalThis` |
| ---------------------- | ------------------------------- |
| Browser classic script | `true`                          |
| Browser ES module      | `false`                         |
| Node.js CommonJS       | `false`                         |
| Node.js ES module      | `false`                         |

### **Trap 3: Does strict mode change **`this`**?**

Yes, for a standalone regular function call.

```
function show() {
  console.log(this);
}

show();
```

In a non-strict classic browser script, `this` is the global object.

In strict mode, it is `undefined`.

However, strict mode does not change the `this` receiver of a normal method call:

```
"use strict";

const user = {
  name: "Sudhir",

  greet() {
    console.log(this.name);
  }
};

user.greet(); // Sudhir
```

### **Trap 4: Does **`window.x`** create a lexical variable?**

No.

```
window.x = 100;

console.log(x); // Usually 100, if no other binding shadows it
```

This is a global object property, not a `let` or `const` declaration.

The distinction matters because lexical declarations can shadow object properties.

### **Trap 5: Can an ES module access the global object?**

Yes.

```
console.log(globalThis);

globalThis.appName = "React Application";

console.log(globalThis.appName);
```

ES modules have `undefined` as top-level `this`, but they can still access the global object through `globalThis`.

## **11. Practical senior React interview scenarios**

### **Scenario 1: Why is **`window`** undefined in a React application running on Node.js?**

**Situation:** You write the following code in a React component:

```
function Dashboard() {
  const width = window.innerWidth;

  return <div>{width}</div>;
}
```

It works in the browser but fails during server-side rendering.

**Why?**

When the component renders on the server, the environment is Node.js. Node.js does not provide the browser's `window` object.

<details><summary>Show Solution</summary>


```
import { useEffect, useState } from "react";

function Dashboard() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    setWidth(window.innerWidth);
  }, []);

  return <div>Width: {width}</div>;
}
```

Why this works:

- `useEffect` runs on the client after the component commits.
- The server does not execute this effect.
- Browser-specific APIs are accessed only in the browser.

For production, also consider subscribing to resize events and cleaning up the listener.


</details>

### **Scenario 2: Why should we avoid global variables in React?**

**Problem:**

```
window.currentUser = {
  name: "Sudhir"
};
```

If this value changes, React does not automatically re-render components.

**Better solution:**

Use React state or Context when the value needs to participate in rendering and be shared across components.

```
const [currentUser, setCurrentUser] = useState({
  name: "Sudhir"
});
```

Use a global object only when an actual global integration requirement exists, not as a replacement for React's state management.

### **Scenario 3: Why does an event handler lose **`this`**?**

Consider a legacy React class component:

```
class User extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "Sudhir"
    };
  }

  handleClick() {
    console.log(this.state.name);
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

This can fail because the method is passed as a callback and is not invoked as a method of the component instance.

**Solution 1: Bind in constructor**

```
constructor(props) {
  super(props);

  this.handleClick = this.handleClick.bind(this);
}
```

**Solution 2: Use a class field arrow function**

```
handleClick = () => {
  console.log(this.state.name);
};
```

The arrow function captures the instance's `this` lexically.

In modern React function components, this class-method binding problem is generally avoided by using functions and hooks.

## **12. Interview questions and answers**

| Interview question                                               | Key answer                                                                        |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| What is the global execution context?                            | The initial context established for script or module evaluation.                  |
| What is the global object?                                       | An environment-provided object containing globally available properties and APIs. |
| What is `globalThis`?                                            | Standardized reference to the global object.                                      |
| Why is `window` unavailable in Node.js?                          | `window` is a browser-specific global.                                            |
| Why is top-level `this` undefined in ES modules?                 | ECMAScript module semantics specify undefined.                                    |
| Why does top-level `this` refer to `module.exports` in CommonJS? | Node.js executes CommonJS code inside a wrapper function.                         |
| Does top-level `var` become global in Node.js?                   | Not in normal CommonJS or ES modules.                                             |
| What is the difference between `window` and `globalThis`?        | `window` is browser-specific; `globalThis` is standardized across environments.   |
| Are global lexical bindings properties of `window`?              | No.                                                                               |
| Why are ES modules useful?                                       | They provide module scope and explicit import/export relationships.               |
| Does strict mode change `this`?                                  | Yes, particularly for standalone regular function calls.                          |
| Why should React avoid direct global state?                      | Changes to global object properties do not automatically trigger React rendering. |

## **13. Output-based interview practice**

Try these questions before checking the answers.

**Environment and **`this`** quiz**

5/5 answered

**1. In a browser classic script, what is the output?**

var x = 10;\
let y = 20;\
\
console.log(window\.x);\
console.log(window\.y);

10, 20

undefined, undefined

10, undefined

ReferenceError

 **Correct**

Top-level var generally creates a window property; let creates a global lexical binding.

**2. What is the output in an ES module?**

console.log(this);\
console.log(this === globalThis);

window, true

globalThis, true

undefined, false

undefined, true

 **Answer: undefined, false**

Top-level this in an ES module is undefined.

**3. What is the output in Node.js CommonJS?**

console.log(this === module.exports);\
console.log(this === globalThis);

true, true

true, false

false, true

false, false

 **Correct**

CommonJS top-level this initially refers to module.exports, not the global object.

**4. What is the output in a strict-mode browser script?**

'use strict';\
\
function test() {\
  console.log(this);\
}\
\
test();

window

globalThis

undefined

null

 **Answer: undefined**

A standalone regular function call in strict mode has undefined as its this value.

**5. What happens in Node.js CommonJS?**

var score = 100;\
\
console.log(globalThis.score);

100

undefined

null

ReferenceError

 **Answer: undefined**

The top-level var is local to the CommonJS module wrapper.

# **Score: 2/5**

Try again

## **14. Quick revision sheet**

| Concept                            | Remember                           |
| ---------------------------------- | ---------------------------------- |
| GEC                                | Initial execution context          |
| Browser global object              | `window`                           |
| Node.js global object              | `global`                           |
| Universal global reference         | `globalThis`                       |
| Browser classic top-level `this`   | `window`                           |
| Browser module top-level `this`    | `undefined`                        |
| CommonJS top-level `this`          | Initially `module.exports`         |
| Node.js ES module top-level `this` | `undefined`                        |
| Browser top-level `var`            | Generally a global object property |
| Browser top-level `let` / `const`  | Global lexical bindings            |
| Node.js top-level declarations     | Module-scoped                      |
| ES module                          | Automatically strict               |
| Regular function `this`            | Depends on invocation              |
| Arrow function `this`              | Lexically inherited                |

## **15. Interview-ready explanation**

If an interviewer asks, "Explain the Global Execution Context, Global Object, and the difference between Browser and Node.js environments," you can answer:

> The Global Execution Context is the initial execution context established when JavaScript evaluates a script or module. It establishes the global or module-level environment, declaration bindings, and the appropriate `this` binding.
>
> The global object provides access to globally available properties and runtime APIs. In browsers, it is commonly accessed through `window`, while in Node.js it is accessed through `global`. Modern JavaScript provides `globalThis` as a standardized cross-environment reference.
>
> There are important differences between browser classic scripts, ES modules, and Node.js CommonJS modules. In browser classic scripts, top-level var declarations generally become window properties, whereas let and const create global lexical bindings. In ES modules, top-level declarations are module-scoped, and top-level this is undefined.
>
> Node.js CommonJS wraps each module inside a function, so top-level this initially refers to module.exports, and top-level var declarations do not become global properties.
>
> Understanding these differences is particularly important when developing React applications with server-side rendering, because browser-specific objects such as window and document are not available during server-side execution.

**Recommended next topic: 2.8.3 – **`this`** Keyword in JavaScript: Global Context, Function Invocation, Object Methods, Arrow Functions, **`call()`**, **`apply()`**, **`bind()`**, and **`new`**.**
