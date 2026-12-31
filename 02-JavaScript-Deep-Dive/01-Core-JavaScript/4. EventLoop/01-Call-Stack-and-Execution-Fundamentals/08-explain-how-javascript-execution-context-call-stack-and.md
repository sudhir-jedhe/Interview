To understand how JavaScript executes code under the hood—from variable hoisting to scope resolution and closures—you need to understand three core components of the JavaScript engine (like V8):

1. **Execution Context (EC)**: The environment in which JavaScript code is evaluated and executed.
2. **Call Stack**: The data structure that manages the lifecycle of these Execution Contexts.
3. **Lexical Environment**: The internal structure that stores variables, functions, and handles scope resolution.

---

## 1. Execution Context (EC)

An Execution Context is an abstract environment created by the engine whenever code runs. Everything in JavaScript executes inside an Execution Context.

There are three types:

* **Global Execution Context (GEC):** Created by default before any code runs. There is only **one** GEC per application. It creates the global object (`window` in browsers, `global` in Node.js) and sets `this` to point to it.
* **Function Execution Context (FEC):** Created every time a function is **invoked** (not when defined). Each function call gets its own independent FEC.
* **Eval Execution Context:** Created when code is executed inside an `eval()` string (rarely used).

---

## 2. The Two Phases of Execution Context Creation

When a function is called or the script starts, the engine does not immediately execute line 1. Instead, the Execution Context goes through **two distinct phases**:

```
           ┌─────────────────────────────────────────┐
           │        EXECUTION CONTEXT CREATION       │
           └────────────────────┬────────────────────┘
                                │
            ┌───────────────────┴───────────────────┐
            ▼                                       ▼
 ┌─────────────────────┐                 ┌─────────────────────┐
 │    1. CREATION      │                 │    2. EXECUTION     │
 │       PHASE         │                 │       PHASE         │
 ├─────────────────────┤                 ├─────────────────────┤
 │ • Allocate Memory   │   ───────►      │ • Execute Code      │
 │ • Hoisting (var/fn) │                 │ • Assign Values     │
 │ • Setup Lexical Env │                 │ • Evaluate Funcs    │
 └─────────────────────┘                 └─────────────────────┘

```

### Phase 1: Creation Phase (Memory Allocation)

Before executing code, the engine scans the code to set up memory allocation:

1. **Hoisting**:

* Functions declared with `function foo() {}` are stored entirely in memory.
* Variables declared with `var` are allocated memory and initialized with `undefined`.
* Variables declared with `let` and `const` are allocated memory but left uninitialized in the **Temporal Dead Zone (TDZ)**. Accessing them before initialization throws a `ReferenceError`.

1. **Setup Scope Chain & Lexical Environment**: The engine determines outer parent links.
2. **Determine `this` Binding**: The value of `this` is dynamically evaluated based on how the function was called.

### Phase 2: Execution Phase

The engine executes the code line by line:

* Assigns actual values to variables (`x = 10`).
* Invokes functions, triggering the creation of a *new* Function Execution Context.

---

## 3. The Call Stack (Managing Execution Order)

The **Call Stack** is a standard LIFO (Last-In, First-Out) stack structure that keeps track of where the engine is in the program.

```javascript
function first() {
  second();
}

function second() {
  console.log("Hello!");
}

first();

```

### Call Stack Lifecycle

```
Step 1:           Step 2:           Step 3:           Step 4:           Step 5:
[ GEC ]    ──►    [ FEC: first ]    ──► [ FEC: second]    ──► [ FEC: first ]    ──► [ GEC ]
                  [ GEC        ]        [ FEC: first ]        [ GEC        ]
                                        [ GEC        ]
(Script starts)   (first() called)      (second() called)     (second finishes)   (first finishes)

```

1. **Global Execution Context (GEC)** is pushed onto the stack.
2. Calling `first()` creates its FEC and pushes it onto the stack.
3. Inside `first()`, calling `second()` creates its FEC and pushes it onto the stack.
4. `second()` finishes and its context is **popped** off the stack.
5. `first()` finishes and its context is **popped** off the stack.
6. When the script ends, GEC is popped off.

---

## 4. Lexical Environment (Under the Hood)

Inside every Execution Context, the engine creates a **Lexical Environment**. This is a specification type used to map identifiers (variable/function names) to actual values in memory.

A Lexical Environment consists of two parts:

```
┌──────────────────────────────────────────────────────────┐
│                   LEXICAL ENVIRONMENT                    │
├──────────────────────────────────────────────────────────┤
│ 1. Environment Record:                                  │
│    Stores local variables, parameters, and functions.   │
├──────────────────────────────────────────────────────────┤
│ 2. Outer Lexical Environment Reference (outerEnv):       │
│    Reference to the parent environment (Scope Chain).    │
└──────────────────────────────────────────────────────────┘

```

### How Scope Chain Resolution Works

When JavaScript looks up a variable, it follows the **Scope Chain**:

1. Checks the current **Environment Record**.
2. If not found, follows the `outerEnv` link to the parent Lexical Environment.
3. Repeats this process up to the **Global Environment Record**.
4. If still not found, throws a `ReferenceError`.

```javascript
const globalVar = 'Global';

function outer() {
  const outerVar = 'Outer';

  function inner() {
    const innerVar = 'Inner';
    console.log(innerVar, outerVar, globalVar);
  }

  inner();
}

outer();

```

### Visualizing the Lexical Environment Chain

```
┌───────────────────────────────────────────────────────┐
│ Global Lexical Environment                            │
│ - Record: { globalVar: 'Global', outer: <func> }       │
│ - outerEnv: null                                      │
└──────────────────────────▲────────────────────────────┘
                           │ (outerEnv link)
┌──────────────────────────┴────────────────────────────┐
│ outer() Lexical Environment                           │
│ - Record: { outerVar: 'Outer', inner: <func> }         │
│ - outerEnv: Global Lexical Environment                │
└──────────────────────────▲────────────────────────────┘
                           │ (outerEnv link)
┌──────────────────────────┴────────────────────────────┐
│ inner() Lexical Environment                           │
│ - Record: { innerVar: 'Inner' }                       │
│ - outerEnv: outer() Lexical Environment               │
└───────────────────────────────────────────────────────┘

```

When `console.log(globalVar)` runs inside `inner()`:

* Engine checks `inner` Environment Record $\rightarrow$ Not found.
* Follows `outerEnv` to `outer` Environment Record $\rightarrow$ Not found.
* Follows `outerEnv` to `Global` Environment Record $\rightarrow$ Found!

---

## How This Connects to Closures

A **closure** happens because when a function is *created*, it retains an internal hidden property called `[[Environment]]` that points directly to the Lexical Environment in which it was created.

Even after `outer()` finishes and its Function Execution Context is popped off the Call Stack, the **Lexical Environment** created during `outer()`'s execution **is not garbage collected** if `inner()`'s `[[Environment]]` reference still points to it!

```javascript
function makeCounter() {
  let count = 0; // Stored in Lexical Environment

  return function increment() {
    count++;
    return count;
  };
}

const counter = makeCounter();
// makeCounter() execution context is POPPED off the Call Stack here...
// BUT its Lexical Environment remains in memory because `increment`'s
// [[Environment]] property retains a live pointer to it!

console.log(counter()); // 1

```

---

## Summary Cheat Sheet

| Component               | What it is                              | Role                                                                                                     |
| ----------------------- | --------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| **Execution Context**   | The running container                   | Manages execution phases (creation vs execution) and `this` binding.                                     |
| **Call Stack**          | LIFO Stack structure                    | Tracks execution order and function invocation depth.                                                    |
| **Lexical Environment** | Map of identifiers $\rightarrow$ values | Holds scope data and handles variable lookups via `outerEnv` pointers.                                   |
| **Closure**             | Persistent Lexical Reference            | Preserves a parent Lexical Environment in memory even after its call frame is popped off the Call Stack. |

xplain JavaScript execution context, call stack, and variable scoping with visual examples.

# **2.8.2 JavaScript Execution Context, Call Stack, and Lexical Environments – Under the Hood**

These three concepts explain how JavaScript manages function calls, variables, scope, hoisting, and closures.

The easiest way to understand them is to imagine three cooperating mechanisms:

1. **Execution Context:** Defines the environment in which JavaScript code executes.
2. **Call Stack:** Tracks which function is currently executing and which function called it.
3. **Lexical Environment:** Keeps track of variable bindings and how JavaScript finds variables in outer scopes.

Let's understand them using visual examples, execution traces, and practical React scenarios.

## **1. How the three concepts work together**

## **JavaScript execution model**

**Execution Context**

Defines the current execution environment

**Call Stack**

Tracks active function calls

**Lexical Environment**

Stores bindings and outer scope references

Conceptual relationship. These are specification-level concepts, not necessarily three separate physical data structures inside V8.

For example:

```
const globalValue = 100;

function outer() {
  const outerValue = 200;

  function inner() {
    const innerValue = 300;

    console.log(globalValue, outerValue, innerValue);
  }

  inner();
}

outer();
```

Output:

```
100 200 300
```

To understand why this happens, we need to examine each mechanism.

## **2. Execution Context (EC)**

An execution context is an abstract environment in which JavaScript code is evaluated and executed.

It maintains information such as:

* Lexical environment.
* Variable environment.
* Outer environment references.
* `this` binding.
* Execution state.

### **Types of execution contexts**

| Type                       | Created when                         |
| -------------------------- | ------------------------------------ |
| Global Execution Context   | A script or module starts evaluation |
| Function Execution Context | A function is invoked                |
| Eval Execution Context     | Direct `eval()` evaluates code       |

### **Visual example: Function execution contexts**

```
var a = 10;

function first() {
  var b = 20;

  function second() {
    var c = 30;
    console.log(a, b, c);
  }

  second();
}

first();
```

Every function invocation creates a new execution context.

**Execution context creation**

**1. Global Execution Context**

`a = 10`

`first = function`

first() invoked

**2. first() Execution Context**

`b = 20`

`second = function`

second() invoked

**3. second() Execution Context**

`c = 30`

`console.log(a, b, c)`

Each function has its own local bindings, but it can access bindings from its outer lexical environments.

### **Creation phase and execution phase**

JavaScript establishes the necessary bindings before executing statements. This is commonly taught using two phases.

**Phase 1: Creation / instantiation**

```
console.log(a);
console.log(b);

var a = 10;
let b = 20;

function greet() {
  console.log("Hello");
}
```

Conceptually:

| Binding | Initial state        |
| ------- | -------------------- |
| `a`     | `undefined`          |
| `b`     | Uninitialized (TDZ)  |
| `greet` | Function initialized |

**Phase 2: Execution**

The engine evaluates statements:

```
var a = 10;
let b = 20;

console.log(a); // 10
console.log(b); // 20
```

Important technical clarification: "Creation phase" and "execution phase" are teaching abstractions. The ECMAScript specification defines declaration instantiation, environment records, and evaluation algorithms; it does not require an engine to literally scan all code in two physical passes.

## **3. Call Stack – How JavaScript manages function calls**

The call stack is a LIFO (Last In, First Out) data structure that tracks active function calls.

Think of it as a stack of tasks:

* The most recently invoked function executes first.
* When it returns, it is removed.
* Execution resumes in the function that called it.

### **Example**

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

### **Visual call stack animation**

**Call stack visualizer**

Step 1 of 7

## **Script starts**

**Top of stack**

**Global**\

Active

Bottom of stack

The global execution context is active.

 PreviousNext 

Reset visualization

### **What happens when a function returns?**

When `third()` returns:

1. Its execution context is removed from the active call stack.
2. Control returns to `second()`.
3. `second()` continues from the statement following `third()`.
4. When `second()` returns, control goes back to `first()`.

**Important:** Removing an execution context from the call stack does not automatically mean that all data associated with it is garbage-collected. A closure may still reference its lexical environment.

### **What is stack overflow?**

Consider:

```
function recursiveFunction() {
  recursiveFunction();
}

recursiveFunction();
```

Every recursive call creates another execution context.

Eventually, the runtime reaches its supported call-stack limit and throws an error similar to:

```
RangeError: Maximum call stack size exceeded
```

This is why recursive algorithms need a terminating condition.

## **4. Lexical Environment – How JavaScript stores and finds variables**

A Lexical Environment is a specification-level structure that associates identifiers (variable and function names) with their bindings.

It has two important components:

1. **Environment Record:** Holds the bindings for the current environment.
2. **Outer Environment Reference:** References the surrounding lexical environment.

### **Visual structure**

**Lexical Environment**

**Environment Record**

name → "Sudhir"

age → 30

greet → function

Outer Environment Reference

**Parent Lexical Environment**

Provides access to outer bindings

The engine uses this relationship to resolve variable names.

### **Example: Three levels of lexical environments**

```
const globalVar = "Global";

function outer() {
  const outerVar = "Outer";

  function inner() {
    const innerVar = "Inner";

    console.log(innerVar);
    console.log(outerVar);
    console.log(globalVar);
  }

  inner();
}

outer();
```

Output:

```
Inner
Outer
Global
```

### **How does JavaScript resolve these variables?**

Suppose JavaScript encounters:

```
console.log(globalVar);
```

inside `inner()`.

It searches the environments in this order:

**Variable lookup: **`globalVar`

**1. inner() environment**

`innerVar = "Inner"`

Not found

**2. outer() environment**

`outerVar = "Outer"`

Not found

**3. Global environment**

`globalVar = "Global"`

Found!

This process is called **scope chain resolution**.

If the identifier cannot be found in any applicable environment, accessing it throws a `ReferenceError`.

```
function test() {
  console.log(unknownVariable);
}

test();

// ReferenceError: unknownVariable is not defined
```

## **5. Lexical scope vs dynamic scope**

JavaScript uses lexical (static) scoping.

This means a function's access to outer variables is determined by where the function is defined, not where it is called.

Consider:

```
const value = "Global";

function outer() {
  const value = "Outer";

  function inner() {
    console.log(value);
  }

  return inner;
}

const fn = outer();

function execute() {
  const value = "Execute";

  fn();
}

execute();
```

Output:

```
Outer
```

Why not `"Execute"`?

Because `inner()` was defined inside `outer()`. Its lexical environment points to the environment where it was created.

**Lexical scope relationship**

**outer()**

`value = "Outer"`

**inner()**

`[[Environment]]` → outer's lexical environment

inner is later invoked from execute()

**execute()**

`value = "Execute"`

Not part of inner's lexical parent chain

This is a fundamental reason JavaScript closures work.

## **6. Function scope vs block scope**

Different declarations create bindings with different scope rules.

### **Example 1: **`var`** is function-scoped**

```
function test() {
  if (true) {
    var a = 10;
  }

  console.log(a); // 10
}

test();
```

The `var` binding belongs to the function environment, not the `if` block.

### **Example 2: **`let`** and **`const`** are block-scoped**

```
function test() {
  if (true) {
    let a = 10;
    const b = 20;

    console.log(a, b); // 10 20
  }

  console.log(a); // ReferenceError
  console.log(b); // ReferenceError
}

test();
```

The block creates a nested lexical environment.

### **Visual comparison**

`var`** – Function scope**

**Function environment**

`a = 10`

**if block**

Does not create a new scope for var

a accessible after if block

`let`** / **`const`** – Block scope**

**Function environment**

**if block lexical environment**

`a = 10`

`b = 20`

a and b inaccessible outside block

### **Important: **`var`** is not the same as global scope**

```
function test() {
  var value = 100;
}

test();

console.log(value); // ReferenceError
```

`var` is function-scoped, not automatically global.

## **7. How closures work under the hood**

A closure occurs when a function retains access to variables from its lexical environment, even after the outer function has finished executing.

Let's examine this step by step.

```
function createCounter() {
  let count = 0;

  return function increment() {
    count++;
    return count;
  };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
```

### **Step 1: **`createCounter()`** is invoked**

A new function execution context is created.

Its lexical environment contains:

```
createCounter Environment
-------------------------
count = 0
increment = function
```

### **Step 2: **`increment`** is returned**

The inner function is returned and assigned to `counter`.

```
const counter = createCounter();
```

The `createCounter()` execution context finishes and leaves the active call stack.

### **Step 3: The inner function retains access to **`count`

The returned function retains its lexical environment relationship.

Conceptually:

**Closure after outer function returns**

**Global environment**

`counter → increment function`

Function's [[Environment]] relationship

**Retained createCounter lexical environment**

`count = 0 → 1 → 2 → 3`

The function can still read and modify `count`.

**Important technical detail:** `[[Environment]]` is the specification's internal environment reference associated with function objects. It is not necessarily a direct pointer to a complete physical memory structure in V8. Engines can optimize the implementation.

### **Step 4: Multiple closures have independent environments**

```
function createCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const counter1 = createCounter();
const counter2 = createCounter();

console.log(counter1()); // 1
console.log(counter1()); // 2

console.log(counter2()); // 1
console.log(counter2()); // 2
```

Output:

```
1
2
1
2
```

Each call to `createCounter()` creates a separate lexical environment.

| Closure    | Its own `count` |
| ---------- | --------------- |
| `counter1` | 2               |
| `counter2` | 2               |

They are independent even though they were created by the same function.

## **8. How the three concepts work together in one complete example**

Consider this code:

```
const globalValue = 100;

function outer() {
  const outerValue = 200;

  function inner() {
    const innerValue = 300;

    console.log(
      globalValue,
      outerValue,
      innerValue
    );
  }

  return inner;
}

const myFunction = outer();

myFunction();
```

Output:

```
100 200 300
```

Let's connect all three concepts.

**Complete execution lifecycle**

1. **Global execution context created**

   The global environment establishes `globalValue` and `outer`.
2. `outer()`** invoked**

   Its execution context is pushed onto the call stack. The local binding `outerValue` is initialized to `200`.
3. `inner()`** function created**

   The function retains its lexical environment relationship to `outer()`.
4. `outer()`** returns**

   Its execution context is popped from the active call stack. Its relevant lexical environment remains reachable through the returned function.
5. `myFunction()`** invoked**

   A new execution context is created for `inner()`.
6. **Scope chain resolution**

   JavaScript finds `innerValue`, then `outerValue`, then `globalValue`.
7. `inner()`** returns**

   Its execution context is removed from the call stack.

This example demonstrates:

* Execution context manages the currently executing function.
* Call stack manages the order of function invocations.
* Lexical environments resolve variable references.
* Closures preserve access to outer bindings.

## **9. What actually happens inside V8?**

V8 is the JavaScript engine used by Chrome and Node.js.

At a conceptual level, it needs to:

1. Parse JavaScript source code.
2. Create internal representations of the code.
3. Establish the required execution environments.
4. Execute functions and evaluate expressions.
5. Manage memory and reclaim unreachable objects.

### **Is every execution context a physical memory object?**

Not necessarily.

This is an important senior-level distinction.

Execution context, lexical environment, and environment records are ECMAScript specification concepts. V8 implements their behavior using internal structures and optimizations.

For example:

* Local variables may be stored in registers or stack slots.
* Some variables captured by closures may need longer-lived storage.
* The engine can optimize away unnecessary allocations.
* Function calls may sometimes be optimized or inlined.

Therefore, avoid saying that every variable is always stored in a separate heap object or that every execution context has an identical physical memory layout.

### **Call stack vs heap memory**

| Call Stack                                               | Heap                                                             |
| -------------------------------------------------------- | ---------------------------------------------------------------- |
| Tracks active function calls                             | Stores dynamically allocated objects and data                    |
| Follows LIFO execution order                             | Managed by garbage collection                                    |
| Function execution state is associated with active calls | Objects and closures may remain reachable after function returns |
| Has runtime-dependent capacity                           | Memory availability depends on runtime and system limits         |

Example:

```
function createUser() {
  const user = {
    name: "Sudhir"
  };

  return user;
}

const result = createUser();
```

When `createUser()` returns:

* Its execution context leaves the active call stack.
* The returned object remains reachable through `result`.
* The object cannot be garbage-collected while it remains reachable.

The same reachability principle explains closure memory retention.

## **10. Practical React examples: Execution Context, Lexical Scope and Closures**

These concepts are particularly important in React because function components execute repeatedly.

### **Scenario 1: Why are local variables recreated on every render?**

```
function Counter() {
  let count = 0;

  function increment() {
    count++;
    console.log(count);
  }

  return (
    <button onClick={increment}>
      Increment
    </button>
  );
}
```

Here, `count` is an ordinary local variable.

Every time React invokes `Counter()`, a new execution context is created and `count` is initialized to `0`.

A subsequent render creates another local `count`.

This variable does not persist as React state.

**Correct approach:**

```
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(previous => previous + 1);
  }

  return (
    <button onClick={increment}>
      Count: {count}
    </button>
  );
}
```

React preserves state between renders, while ordinary local variables are recreated.

### **Scenario 2: How does a stale closure happen?**

Suppose a developer creates an interval inside `useEffect`.

```
import { useEffect, useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      console.log(count);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

**Problem:** The interval callback captures `count` from the initial render.

Because the dependency array is empty, the effect is not recreated when `count` changes.

The callback continues to log the initial value.

**Solution 1: Functional state updater**

If the callback needs to update state using its previous value:

```
useEffect(() => {
  const timer = setInterval(() => {
    setCount(previous => previous + 1);
  }, 1000);

  return () => clearInterval(timer);
}, []);
```

**Solution 2: Add the dependency**

If the callback needs the current `count` value:

```
useEffect(() => {
  const timer = setInterval(() => {
    console.log(count);
  }, 1000);

  return () => clearInterval(timer);
}, [count]);
```

React cleans up the previous interval and creates a new one when `count` changes.

### **Scenario 3: Why does **`useCallback`** sometimes retain an old value?**

```
const handleClick = useCallback(() => {
  console.log(count);
}, []);
```

This callback retains the `count` binding from the render in which it was created.

Because the dependency array is empty, React reuses the callback rather than creating a new one when `count` changes.

Correct implementation:

```
const handleClick = useCallback(() => {
  console.log(count);
}, [count]);
```

**Senior-level takeaway:** `useCallback` does not automatically solve stale closures. Its dependency array determines which render's lexical bindings the callback uses.

## **11. Common mistakes and corrections**

| Incorrect understanding                                          | Correct understanding                                                                                |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Every function definition creates an execution context           | An ordinary function execution context is created when the function is invoked                       |
| The call stack stores all JavaScript variables permanently       | It tracks active function execution; data lifetime follows its reachability and implementation       |
| The lexical environment and call stack are the same              | One resolves variable bindings; the other tracks execution                                           |
| `let` and `const` are not hoisted                                | Their bindings are created during declaration instantiation but remain uninitialized until evaluated |
| Returning from a function destroys all its variables immediately | Closures and other references may keep data reachable                                                |
| JavaScript uses dynamic scope                                    | JavaScript uses lexical scope                                                                        |
| Closures retain a snapshot of variables                          | Closures retain access to bindings                                                                   |
| Every function has a separate global execution context           | Function invocations create function execution contexts                                              |
| Every execution context is a physical object on the stack        | Execution contexts are specification abstractions; engines optimize their implementation             |
| `useCallback` prevents stale closures automatically              | Correct dependency management is still required                                                      |

One more correction to your original note: it says there is only one GEC per application. A more accurate statement is that a JavaScript realm has its own global environment, and scripts or modules have their corresponding evaluation contexts. Different workers, frames, and other realms can have distinct global environments.

## **12. Senior-level interview questions and answers**

### **Q1. What is the difference between execution context and lexical environment?**

<details><summary>Show Answer</summary>


An execution context represents the overall environment in which JavaScript code executes. A lexical environment is a specification structure used for managing identifier bindings and references to outer environments. The execution context uses these environments to resolve variables and execute code.


</details>

### **Q2. What happens to a lexical environment when a function returns?**

<details><summary>Show Answer</summary>


When a function returns, its execution context leaves the active call stack. Its lexical environment can become eligible for garbage collection if nothing references it. However, if a returned inner function retains access to that environment through its internal environment relationship, the required bindings remain reachable.


</details>

### **Q3. How does JavaScript resolve a variable inside a nested function?**

<details><summary>Show Answer</summary>


JavaScript first checks the current environment record. If the identifier is not found, it follows the outer environment reference and continues searching. This process continues until the binding is found or the outermost applicable environment is reached.


</details>

### **Q4. What is the difference between lexical scope and dynamic scope?**

<details><summary>Show Answer</summary>


Lexical scope determines variable accessibility based on where a function is defined. Dynamic scope would determine it based on the calling sequence. JavaScript uses lexical scope, which means the caller's local variables do not automatically become visible to the called function.


</details>

### **Q5. Can a closure access variables after the outer function has returned?**

<details><summary>Show Answer</summary>


Yes. A closure retains access to bindings in its lexical environment. Even after the outer function returns and its execution context is removed from the call stack, those bindings can remain reachable through the closure.


</details>

### **Q6. Does each React render create a new execution context?**

<details><summary>Show Answer</summary>


Yes. React invokes the function component during rendering, creating a new JavaScript function execution context. Ordinary local variables and functions are recreated, but React preserves hook state between renders. Closures created during a render can retain values from that particular render.


</details>

### **Q7. What is the difference between the call stack and event loop?**

<details><summary>Show Answer</summary>


The call stack tracks currently executing JavaScript functions. The event loop coordinates when queued callbacks and jobs can run after the current synchronous execution completes. The event loop does not replace the call stack; it coordinates access to it.


</details>

### **Q8. Why can closures cause memory leaks?**

<details><summary>Show Answer</summary>


Closures can keep references to objects and lexical environments alive. If long-lived callbacks, event listeners, timers, or subscriptions retain references that are no longer needed, those objects may remain reachable and cannot be garbage-collected. Proper cleanup and releasing unnecessary references help prevent this.


</details>

### **Q9. Is the scope chain determined by the call stack?**

<details><summary>Show Answer</summary>


No. The call stack determines execution order. The scope chain is determined by lexical environment relationships established by where functions and blocks are defined. These mechanisms work together but serve different purposes.


</details>

### **Q10. What happens when an identifier is not found in the scope chain?**

<details><summary>Show Answer</summary>


If JavaScript evaluates an unresolved identifier reference, it throws a `ReferenceError`. The special `typeof` operator can return `"undefined"` for an undeclared identifier, although accessing a lexical binding in its TDZ still throws a `ReferenceError`.


</details>

## **13. Quick revision cheat sheet**

| Component           | Main responsibility           | Remember                             |
| ------------------- | ----------------------------- | ------------------------------------ |
| Execution Context   | Executes code                 | Variables, environments, `this`      |
| Call Stack          | Tracks active function calls  | LIFO                                 |
| Lexical Environment | Manages identifier bindings   | Environment Record                   |
| Outer Environment   | Connects nested scopes        | Scope chain                          |
| Hoisting            | Declaration instantiation     | `var`, `let`, `const`, functions     |
| TDZ                 | Prevents early lexical access | `let`, `const`, `class`              |
| Closure             | Retains lexical access        | Outer bindings remain reachable      |
| Garbage Collection  | Reclaims unreachable memory   | Reachability matters                 |
| Event Loop          | Coordinates asynchronous work | Tasks and microtasks                 |
| React Rendering     | Reinvokes component functions | State persists, locals are recreated |

## **14. Final interview-ready explanation**

If the interviewer asks:

**"Explain how JavaScript execution context, call stack, and lexical environments work under the hood."**

You can answer:

> JavaScript uses execution contexts to manage the environment in which code executes. Whenever a script starts, its global execution context is established, and whenever a function is invoked, a new function execution context is created.
>
> Each execution context establishes the necessary lexical and variable environments, declaration bindings, outer environment references, and `this` binding.
>
> The call stack manages the execution order using the LIFO principle. When a function is called, its execution context becomes active on the stack. When the function returns, that context is removed, and execution resumes in the calling function.
>
> Lexical environments manage variable bindings and maintain references to their outer environments. When JavaScript resolves a variable, it first searches the current environment and then follows the outer environment references. This is called scope chain resolution.
>
> Closures are a result of lexical scoping. An inner function retains access to the lexical environment in which it was created, even after the outer function has returned.
>
> These concepts are fundamental to understanding hoisting, TDZ, variable scoping, closures, recursion, asynchronous JavaScript, and React rendering behavior.

## **15. What you should be able to explain without looking at notes**

**Interview preparation checklist**

0/10 completed

Explain how a global execution context is established.

Explain what happens when a function is invoked.

Draw the call stack for three nested functions.

Explain the difference between call stack and lexical environment.

Explain how JavaScript resolves variables through the scope chain.

Demonstrate function scope versus block scope.

Explain why a closure survives after its outer function returns.

Explain why closures can cause stale values in React.

Explain how garbage collection relates to closures.

Explain how the event loop interacts with the call stack.

**Recommended next topic: 2.8.3 – JavaScript **`this`** Keyword, Execution Context, **`call()`**, **`apply()`**, **`bind()`**, Arrow Functions, and Constructor Invocation.**
