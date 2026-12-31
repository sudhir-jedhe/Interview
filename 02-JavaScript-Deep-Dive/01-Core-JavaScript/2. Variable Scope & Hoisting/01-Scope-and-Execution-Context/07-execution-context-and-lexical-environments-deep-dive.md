Every piece of JavaScript code runs inside an **Execution Context**, and every context relies on a **Lexical Environment** to track identifiers and resolve variables.

Understanding these two components reveals how JavaScript handles hoisting, scope chains, closures, and the call stack under the hood.

---

### 1. The Execution Context (The Container)

An **Execution Context (EC)** is an internal specification wrapper created by the engine whenever code is evaluated.

```text
┌─────────────────────────────────────────────────────────────┐
│                      Execution Context                      │
│                                                             │
│  1. LexicalEnvironment     ──► Resolves `let`, `const`, etc.│
│  2. VariableEnvironment    ──► Resolves `var`, declarations │
│  3. ThisBinding            ──► Value of `this`              │
└─────────────────────────────────────────────────────────────┘

```

#### Types of Execution Contexts

* **Global Execution Context (GEC):** Created when the script first starts. There is only one GEC per environment.
* **Function Execution Context (FEC):** Created dynamically each time a function is **invoked** (not defined).
* **`eval()` Execution Context:** Created inside code executed with `eval()`.

#### The Call Stack

Execution Contexts are pushed and popped from the **Call Stack** (LIFO: Last In, First Out). The context at the top of the stack is the currently executing thread.

---

### 2. The Two Phases of an Execution Context

Whenever an Execution Context is spawned, it executes in two distinct phases:

```text
[ Phase 1: Creation Phase ] 
  ├── Scans for declarations
  ├── Sets up memory allocation (Hoisting)
  │     ├── `var` ──► initialized to `undefined`
  │     ├── `let`/`const` ──► uninitialized (TDZ)
  │     └── `function` ──► stored in memory with body
  └── Initializes `this` binding & Lexical Environment

[ Phase 2: Execution Phase ]
  └── Interprets & executes code line-by-line (assigns values, executes calls)

```

---

### 3. The Anatomy of a Lexical Environment

A **Lexical Environment** is a concrete engine structure used to resolve identifier names to their values. It consists of two parts:

$$\text{Lexical Environment} = \text{Environment Record} + \text{Outer Environment Reference}$$

```text
┌───────────────────────────────────────────────────────────────────────────┐
│                            Lexical Environment                            │
│                                                                           │
│  ┌─────────────────────────────────────────────────────────────────────┐  │
│  │ 1. Environment Record                                               │  │
│  │    Stores local variables, functions, and parameters.               │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
│  ┌─────────────────────────────────────────────────────────────────────┐  │
│  │ 2. Outer Reference (outerEnv)                                       │  │
│  │    A physical pointer to the parent Lexical Environment (Lexical).  │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────────────────────┘

```

#### A. Environment Records (The Storage)

* **Declarative Environment Record:** Used by function and block scopes to store `let`, `const`, `class`, and function declarations directly in memory slots.
* **Object Environment Record:** Used in the global context to bind bindings to a concrete object (e.g., `window`).
* **Global Environment Record:** A hybrid record containing both an *Object Record* (for `var`) and a *Declarative Record* (for `let`/`const`).

#### B. Outer Environment Reference (The Scope Chain Link)

The **Outer Reference** points directly to the lexical environment where the current code was **physically written in the source file**, regardless of where it is called at runtime.

---

### 4. How Variable Resolution Works (The Scope Chain)

When code requests an identifier (e.g., `console.log(x)`):

1. The engine checks the current context's **Environment Record**.
2. If found, it reads the value.
3. If not found, it traverses the **Outer Reference** to inspect the parent's Environment Record.
4. It repeats this traversal up to the **Global Lexical Environment**.
5. If still not found, it throws a `ReferenceError: x is not defined`.

```javascript
const globalVar = 'Global';

function outer() {
  const outerVar = 'Outer';

  function inner() {
    const innerVar = 'Inner';
    console.log(innerVar);  // 1. Found in current Lexical Environment
    console.log(outerVar);  // 2. Traverses outer reference -> found in outer's Lexical Environment
    console.log(globalVar); // 3. Traverses outer reference -> found in Global Environment
  }

  inner();
}

outer();

```

---

### 5. Why Closures Exist (Persistent Lexical Environments)

When an execution context finishes executing, it is popped off the Call Stack. Normally, its memory would be garbage collected.

However, if an inner function retains a reference to that lexical environment via its internal `[[Scopes]]` slot, **the engine retains the Lexical Environment on the Heap**:

```javascript
function makeCounter() {
  let count = 0; // Lives in makeCounter's Lexical Environment

  return function increment() {
    count++;
    return count;
  };
}

const counter = makeCounter();
// `makeCounter()` Execution Context is popped off the Call Stack.
// BUT its Lexical Environment remains alive on the Heap!

console.log(counter()); // 1
console.log(counter()); // 2

```

---

### Summary Checklist

| Concept                | What It Is                                   | Primary Job                                                                  |
| ---------------------- | -------------------------------------------- | ---------------------------------------------------------------------------- |
| **Execution Context**  | The active execution frame on the Call Stack | Coordinates execution phases, `this`, and environment records.               |
| **Environment Record** | Key-value storage dictionary                 | Holds variables, arguments, and function declarations.                       |
| **Outer Reference**    | Pointer to the enclosing lexical scope       | Powers scope chain resolution and enables closures.                          |
| **Lexical Scoping**    | Static scoping rules                         | Ensures functions resolve variables where they were **defined**, not called. |

***************

# **2.8.3 How JavaScript Execution Contexts and Lexical Environments Work**

Your notes explain the relationship between **Execution Context, Lexical Environment, Environment Records, Scope Chain, and Closures**. These concepts are closely connected, but there are a few technical details worth correcting to make the explanation accurate for a senior JavaScript interview.

Let's understand them from the JavaScript engine's perspective, with visual examples and practical React scenarios.

## **1. Execution Context: The environment in which JavaScript executes**

An **Execution Context (EC)** is an abstract specification concept that represents the state needed to execute JavaScript code.

Whenever JavaScript starts evaluating code, an execution context is involved.

An execution context conceptually contains:

```js
┌─────────────────────────────────────────────┐
│             Execution Context               │
├─────────────────────────────────────────────┤
│                                             │
│  LexicalEnvironment                         │
│    └── let, const, class, parameters, etc.   │
│                                             │
│  VariableEnvironment                        │
│    └── var declarations                     │
│                                             │
│  ThisBinding                                │
│    └── Current value of this                │
│                                             │
└─────────────────────────────────────────────┘
```

**Important distinction:** These are specification-level concepts, not necessarily three separate physical objects in the JavaScript engine. Engines such as V8 optimize their internal representation.

### **Types of execution contexts**

| Context                    | When it is created                                                   |
| -------------------------- | -------------------------------------------------------------------- |
| Global Execution Context   | When a script or execution environment starts evaluating code        |
| Function Execution Context | Whenever a function is invoked                                       |
| Eval Execution Context     | When `eval()` evaluates code that requires its own execution context |

For example:

```js
const name = "Sudhir";

function greet() {
  const message = "Hello";

  function welcome() {
    console.log(message);
  }

  welcome();
}

greet();
```

Conceptually, the execution contexts are:

```text
Global Execution Context
        |
        | calls greet()
        ▼
greet() Execution Context
        |
        | calls welcome()
        ▼
welcome() Execution Context
```

Each function invocation gets its own execution context and local bindings.

**Senior-level correction:** Avoid saying there is always exactly one Global Execution Context per entire application. Separate scripts, modules, realms, workers, and frames have distinct execution environments and context lifecycles.

## **2. Call Stack: How execution contexts are managed**

JavaScript uses a call stack to manage synchronous function execution.

The call stack follows the **LIFO principle**:

* Last In: the most recently called function.
* First Out: the function that completes first.

Consider:

```js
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

### **Step-by-step execution**

## **Call stack visualization**

Conceptual stack at each execution stage

**Step 1**

**first()**

Calls first()

**Step 2**

**second()**

first()

first() calls second()

**Step 3**

**third()**

second()

first()

second() calls third()

**Step 4**

**first()**

Other contexts have returned

The top box represents the currently executing function.

> **Output:**

```text
First started
Second started
Third executed
Second completed
First completed
```

Notice that `first()` cannot finish until `second()` finishes, and `second()` cannot finish until `third()` finishes.

### **Interactive call stack**

**Initial**

1 / 7

**Global**\

Top

PreviousNextReset

## **3. Creation Phase and Execution Phase**

A useful teaching model is to explain execution context initialization using two phases.

### **Phase 1: Creation / declaration instantiation**

Before executing the relevant code, JavaScript establishes the required bindings.

| Declaration          | Initialization behavior                                      |
| -------------------- | ------------------------------------------------------------ |
| `var`                | Initialized to `undefined`                                   |
| `let`                | Binding created but uninitialized (TDZ)                      |
| `const`              | Binding created but uninitialized (TDZ)                      |
| Function declaration | Function object initialized during declaration instantiation |
| Function expression  | Depends on the variable declaration holding it               |

Example:

```js
console.log(a);
console.log(b);
console.log(c);

var a = 10;
let b = 20;
const c = 30;
```

Output:

```text
undefined
ReferenceError: Cannot access 'b' before initialization
```

The third statement is never reached because execution stops at the error.

### **Phase 2: Execution**

After initialization, statements are evaluated and assignments and function calls occur.

```js
var a = 10;

function calculate() {
  var b = 20;
  let c = 30;

  return a + b + c;
}

console.log(calculate());
```

Output:

```text
60
```

**Important correction:** The two-phase model is a simplified learning explanation. ECMAScript specifies declaration instantiation and evaluation algorithms; engines are not required to perform two literal full scans of the source code.

## **4. Lexical Environment: How JavaScript remembers variables**

A Lexical Environment is a specification structure used to associate identifiers with their bindings and determine where to look for variables.

It conceptually consists of:

\\[ \text{Lexical Environment} = \text{Environment Record} + \text{Outer Environment Reference} \\]

```text
┌─────────────────────────────────────────────┐
│             Lexical Environment              │
│                                             │
│  ┌───────────────────────────────────────┐  │
│  │ Environment Record                    │  │
│  │                                       │  │
│  │ Variables                             │  │
│  │ Functions                             │  │
│  │ Parameters                            │  │
│  └───────────────────────────────────────┘  │
│                                             │
│  Outer Environment Reference                │
│       │                                     │
│       ▼                                     │
│  Parent Lexical Environment                 │
└─────────────────────────────────────────────┘
```

### **Example**

```js
const company = "OpenAI";

function department() {
  const departmentName = "Engineering";

  function employee() {
    const employeeName = "Sudhir";

    console.log(employeeName);
    console.log(departmentName);
    console.log(company);
  }

  employee();
}

department();
```

Conceptual lexical environment chain:

```text
employee() Environment
  employeeName = "Sudhir"
           |
           ▼
department() Environment
  departmentName = "Engineering"
           |
           ▼
Global Environment
  company = "OpenAI"
           |
           ▼
  No outer environment
```

Output:

```text
Sudhir
Engineering
OpenAI
```

### **Environment Records**

ECMAScript defines several types of Environment Records.

| Environment Record             | Purpose                                                                      |
| ------------------------------ | ---------------------------------------------------------------------------- |
| Declarative Environment Record | Stores bindings such as local variables, parameters and lexical declarations |
| Object Environment Record      | Associates bindings with properties of an object                             |
| Function Environment Record    | Specialized declarative record for function execution                        |
| Global Environment Record      | Combines an object record and a declarative record                           |
| Module Environment Record      | Stores module-level bindings, including imported and exported bindings       |
| Catch Environment Record       | Provides the binding for a `catch` clause                                    |

One correction to your note: function scopes use a specialized **Function Environment Record**, not merely a generic Declarative Environment Record.

### **Global Environment Record: An important interview detail**

A browser's classic script global environment is conceptually composed of two records:

```js
Global Environment Record
       |
       ├── Object Environment Record
       │      └── var declarations and global object bindings
       │
       └── Declarative Environment Record
              └── let, const and class declarations
```

Example in a browser classic script:

```js
var firstName = "Sudhir";
let lastName = "Jedhe";

console.log(window.firstName); // "Sudhir"
console.log(window.lastName);  // undefined
```

The global lexical binding for `lastName` exists, but it is not a property of `window`.

This distinction is important when discussing global scope, hoisting, and the global object.

## **5. Scope Chain: How JavaScript finds a variable**

When JavaScript encounters an identifier, it resolves that identifier through the current lexical environment and its outer environment chain.

Consider:

```js
const a = 100;

function outer() {
  const b = 200;

  function inner() {
    const c = 300;

    console.log(c);
    console.log(b);
    console.log(a);
  }

  inner();
}

outer();
```

### **Variable lookup**

| Expression | Lookup path            | Result |
| ---------- | ---------------------- | ------ |
| `c`        | inner environment      | 300    |
| `b`        | inner → outer          | 200    |
| `a`        | inner → outer → global | 100    |

Visual representation:

**Identifier lookup for **`a`

**1. inner()**

Does it contain a? No.

**2. outer()**

Does it contain a? No.

**3. Global**

**a = 100**

Found

If the identifier cannot be resolved anywhere in the environment chain, JavaScript throws a `ReferenceError`.

```js
function test() {
  console.log(employeeName);
}

test();
```

Output:

```text
ReferenceError: employeeName is not defined
```

### **Lexical scope vs dynamic scope**

JavaScript uses lexical (static) scoping.

```js
const message = "Global";

function printMessage() {
  console.log(message);
}

function execute() {
  const message = "Local";
  printMessage();
}

execute();
```

Output:

```text
Global
```

Why?

Because `printMessage()` was defined in the global lexical environment. Its outer reference is based on where the function was defined, not where it was invoked.

| Lexical scope                          | Dynamic scope                                  |
| -------------------------------------- | ---------------------------------------------- |
| Based on where the function is defined | Based on the calling location                  |
| Used by JavaScript                     | Not JavaScript's normal variable-scoping model |
| Supports closures                      | Would resolve through the call chain           |

## **6. Closures: Why lexical environments can outlive functions**

A closure occurs when a function retains access to bindings from its surrounding lexical environment.

Consider:

```js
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

### **What happens internally?**

**Step 1:** `createCounter()` is invoked.

```text
createCounter() Execution Context
  |
  └── Lexical Environment
        count = 0
```

**Step 2:** The inner function is returned and assigned to `counter`.

```text
counter
  |
  ▼
increment() function
  |
  ▼
Access to createCounter's lexical environment
  |
  └── count = 0
```

**Step 3:** `createCounter()` returns.

Its execution context is removed from the call stack.

However, the returned function still needs the `count` binding.

**Step 4:** `counter()` executes repeatedly and updates the same binding.

```text
First call  → count = 1
Second call → count = 2
Third call  → count = 3
```

**Closure lifecycle**

**Call Stack**

createCounter() has returned; its execution context is gone.

**Returned increment function**

Still has access to the required outer binding.

**Retained lexical state**

# **count = 3**

Conceptual retained environment

### **Important technical correction to your notes**

Your note says:

> The engine retains the Lexical Environment on the Heap through an internal `[[Scopes]]` slot.

This is a useful conceptual illustration, but it is not an exact ECMAScript requirement.

More accurately:

* A function has an internal `[[Environment]]` reference to the lexical environment in which it was created.
* A closure can keep the necessary outer bindings reachable after the outer function returns.
* Garbage collection cannot reclaim objects that remain reachable.
* Engines may optimize closure storage and retain only the necessary bindings.

`[[Scopes]]` is commonly encountered in developer tools and engine debugging representations. It is not the standard specification mechanism you should cite as the defining closure relationship.

## **7. Important distinction: Execution Context vs Lexical Environment vs Call Stack**

These three concepts are related but are not interchangeable.

| Concept             | What it represents                          | Responsibility                        |
| ------------------- | ------------------------------------------- | ------------------------------------- |
| Execution Context   | State required to execute code              | Manages execution-related information |
| Lexical Environment | Identifier bindings and outer environment   | Resolves variables                    |
| Environment Record  | Bindings within an environment              | Stores and manages identifiers        |
| Scope Chain         | Chain of outer environment references       | Finds identifiers                     |
| Call Stack          | Runtime execution mechanism                 | Tracks active function calls          |
| Closure             | Function retaining access to outer bindings | Preserves lexical access              |

**Interview tip:** A Lexical Environment does not get pushed onto the call stack independently. The call stack manages execution contexts. Those contexts refer to the environments needed for identifier resolution.

## **8. Real-world React examples**

These concepts are particularly important in React because function components execute repeatedly, and event handlers, effects, and callbacks capture variables from particular renders.

### **Scenario 1: Why does a React component recreate local variables?**

```js
function UserProfile() {
  const userName = "Sudhir";

  console.log("Component rendered");

  return <h2>{userName}</h2>;
}
```

Every time React renders this component:

1. The component function executes.
2. A new invocation gets its own execution context.
3. Local variables are evaluated again.
4. React uses the returned JSX to update the UI as necessary.

A normal local variable does not automatically persist between renders.

### **Scenario 2: Why does **`useState`** preserve values?**

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

React preserves state across component renders using its own state-management mechanism.

The component function runs again, but React provides the current state value for that render.

**Important:** `useState` is not simply a closure. React manages state as part of its component rendering and hook machinery.

### **Scenario 3: Stale closure in **`useEffect`

This is a common senior React interview question.

```jsx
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

**Problem:** The interval continues logging the initial value of `count`, which is `0`.

Why?

* The effect runs after the initial render.
* Its callback closes over the initial render's `count`.
* The empty dependency array means React does not rerun this effect when `count` changes.

**Solution 1: Use a functional state update when you need to update state based on its previous value.**

```js
useEffect(() => {
  const timer = setInterval(() => {
    setCount(previousCount => previousCount + 1);
  }, 1000);

  return () => clearInterval(timer);
}, []);
```

**Solution 2: Include the dependency when the effect needs the latest value.**

```js
useEffect(() => {
  console.log(count);
}, [count]);
```

The key interview point: closures are not inherently problematic. Incorrectly managing the lifetime and dependencies of callbacks can produce stale values.

## **9. Senior JavaScript interview questions and answers**

### **Q1. Does an execution context store all local variables directly?**

Not necessarily. The execution context is a specification abstraction. Bindings are represented through environment records, and JavaScript engines can optimize their physical storage.

### **Q2. Does every function call create a new lexical environment?**

A function invocation establishes the environment needed for its parameters and local declarations. The precise environment structure depends on the function and language semantics.

### **Q3. What happens to the lexical environment after a function returns?**

If no reachable function or other reference needs it, it can become eligible for garbage collection. If a closure retains access to its bindings, the necessary environment data remains reachable.

### **Q4. Is lexical environment the same as scope?**

No. A lexical environment is a specification mechanism for managing bindings and outer references. Scope describes the language rules governing where identifiers are accessible.

### **Q5. Why does JavaScript use lexical scoping?**

It makes variable resolution predictable because the outer environment of a function is determined by its definition location, rather than the runtime call chain.

### **Q6. Can a closure modify a variable from its outer function?**

Yes. A closure retains access to the binding, not just its initial value.

```js
function create() {
  let value = 10;

  return function update() {
    value = 20;
    return value;
  };
}

const updateValue = create();

console.log(updateValue()); // 20
```

### **Q7. Is the call stack responsible for storing closures?**

No. The call stack tracks active execution contexts. A closure can retain access to outer bindings even after the outer function's execution context has returned.

### **Q8. Does **`useCallback`** prevent closure-related bugs?**

No. `useCallback` caches a function reference between renders while its dependencies remain unchanged. Incorrect dependencies can still cause stale closures.

### **Q9. Can two closures share the same lexical environment?**

Yes.

```js
function createCounter() {
  let count = 0;

  return {
    increment() {
      return ++count;
    },

    decrement() {
      return --count;
    }
  };
}

const counter = createCounter();

console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.decrement()); // 1
```

Both methods access the same `count` binding.

### **Q10. What is the difference between **`[[Environment]]`** and an execution context?**

`[[Environment]]` is an internal slot on a function object that references the lexical environment associated with its creation. An execution context is the specification structure used while code executes.

## **10. Common misconceptions to avoid**

| Incorrect statement                                                                 | Correct understanding                                                               |
| ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Lexical environments are always physical heap objects.                              | They are specification abstractions; engines choose their implementation.           |
| Every function has a separate physical memory block.                                | Function invocation establishes required execution state; engines optimize storage. |
| Closures capture variable values.                                                   | Closures retain access to bindings.                                                 |
| A returned function keeps the entire outer function execution context on the stack. | The outer execution context returns; necessary lexical data may remain reachable.   |
| `[[Scopes]]` defines closures in ECMAScript.                                        | `[[Environment]]` is the relevant internal function slot.                           |
| JavaScript resolves variables based on the caller.                                  | JavaScript uses lexical scoping.                                                    |
| `useState` is just a closure.                                                       | React manages state across component renders.                                       |
| The call stack stores every lexical environment.                                    | The call stack tracks active execution contexts.                                    |

## **11. Quick revision sheet**

| Term                | Remember this                                |
| ------------------- | -------------------------------------------- |
| Execution Context   | Environment in which code executes           |
| GEC                 | Global code execution                        |
| FEC                 | Created when a function is invoked           |
| Creation phase      | Declaration instantiation and initialization |
| Execution phase     | Evaluation of statements                     |
| Lexical Environment | Bindings + outer environment reference       |
| Environment Record  | Manages identifier bindings                  |
| Scope Chain         | Variable lookup through outer environments   |
| Closure             | Function retains access to outer bindings    |
| Call Stack          | LIFO execution-context management            |
| `[[Environment]]`   | Function's lexical environment reference     |

## **12. Interview-ready explanation**

If an interviewer asks, **"Explain how execution contexts and lexical environments work internally in JavaScript,"** you can answer:

> JavaScript executes code within execution contexts. An execution context maintains the information needed to evaluate the code, including lexical and variable environments and the `this` binding.
>
> Whenever a function is invoked, a new function execution context is established and managed through the call stack. JavaScript uses lexical environments to manage variable bindings.
>
> A lexical environment contains an environment record and an outer environment reference. When JavaScript encounters a variable, it first searches the current environment record. If the variable is not found, it follows the outer environment reference until it finds the binding or reaches the end of the scope chain.
>
> This is also the foundation of closures. When an inner function retains access to variables from its outer function, those bindings can remain reachable even after the outer function has returned.
>
> In React, understanding closures helps explain stale state in event handlers, effects, intervals, and callbacks, while understanding execution contexts explains why component-local variables are recreated during renders.

**Recommended next topic: 2.8.4 – Global Execution Context, Global Object, **`this`** Binding, and Differences Between Browser, Node.js CommonJS, and ES Modules.**

# **2.8.4 Global Execution Context, Global Object, **`this`** Binding, and Differences Between Browser, Node.js CommonJS, and ES Modules**

These concepts are important for senior JavaScript interviews because the same JavaScript code can behave differently depending on where it executes.

For example:

```js
console.log(this);
console.log(globalThis);
console.log(window);
```

The output and availability of these expressions depend on whether the code runs in:

1. Browser classic scripts.
2. Browser ES modules.
3. Node.js CommonJS.
4. Node.js ES modules.

Let's understand each environment from the execution-context perspective.

## **1. What is the Global Execution Context?**

The **Global Execution Context (GEC)** is the execution context established when JavaScript starts evaluating global code in a given execution environment.

It provides the initial environment for executing code outside function bodies and manages global-level bindings.

Conceptually:

```js
┌──────────────────────────────────────────────┐
│          Global Execution Context            │
├──────────────────────────────────────────────┤
│                                              │
│  1. Lexical Environment                      │
│     ├── let                                  │
│     ├── const                                │
│     └── class                                │
│                                              │
│  2. Variable Environment                     │
│     └── var declarations                     │
│                                              │
│  3. This Binding                             │
│     └── Environment-specific value           │
│                                              │
└──────────────────────────────────────────────┘
```

### **Example**

```js
var company = "ABC Technologies";

let employee = "Sudhir";

const experience = 9;

function greet() {
  console.log("Hello");
}

console.log(company);
console.log(employee);
console.log(experience);
```

When the script begins:

* Global bindings are established.
* Function declarations are initialized.
* `var` declarations are initialized to `undefined`.
* `let` and `const` bindings are created but remain uninitialized until their declarations execute.
* The global `this` binding is established according to the execution environment.

**Important:** Global execution context is not the same thing as the global object. The global object is an object associated with the environment; the global execution context is the execution state used to evaluate code.

## **2. What is the Global Object?**

The **Global Object** is an object that provides globally accessible properties and built-in functionality in a JavaScript environment.

Examples of global objects:

| Environment                    | Global object |
| ------------------------------ | ------------- |
| Browser main thread            | `window`      |
| Node.js                        | `global`      |
| Modern JavaScript environments | `globalThis`  |

Instead of using environment-specific names, JavaScript provides:

```js
console.log(globalThis);
```

`globalThis` is the standard cross-environment way to access the global object.

### **Browser example**

```js
console.log(window);
console.log(globalThis);

console.log(window === globalThis); // true
```

In a typical browser page's main JavaScript realm, `window` and `globalThis` refer to the same global object.

### **Node.js example**

```js
console.log(global);
console.log(globalThis);

console.log(global === globalThis); // true
```

In Node.js, `global` and `globalThis` refer to the same global object.

### **Why was **`globalThis`** introduced?**

Before `globalThis`, developers commonly used different expressions:

```js
// Browser
window.setTimeout(() => {}, 1000);

// Node.js
global.setTimeout(() => {}, 1000);
```

With `globalThis`:

```js
globalThis.setTimeout(() => {
  console.log("Executed");
}, 1000);
```

This works across standard browser and Node.js environments.

**Senior interview point:** `globalThis` is a standardized way to access the global object. It does not make all global declarations properties of that object.

## **3. Global **`var`**, **`let`**, and **`const`**: Important differences**

One of the most frequently asked JavaScript interview questions is:

**Does declaring a variable globally make it a property of **`window`**?**

The answer depends on the environment and declaration type.

### **Browser classic script**

```js
<script>
  var firstName = "Sudhir";

  let lastName = "Jedhe";

  const age = 35;

  console.log(window.firstName);
  console.log(window.lastName);
  console.log(window.age);
</script>
```

Output:

```text
Sudhir
undefined
undefined
```

Why?

In a browser classic script:

* Top-level `var` generally creates a property on the global object.
* Top-level `let` creates a global lexical binding.
* Top-level `const` creates a global lexical binding.
* Global lexical bindings are not automatically properties of `window`.

Visual representation:

```text
             Global Environment Record
                       |
           ┌───────────┴───────────┐
           |                       |
           ▼                       ▼
   Object Record           Declarative Record
           |                       |
           ▼                       ▼
     firstName              lastName
                           age
           |
           ▼
         window
```

### **Check using **`globalThis`

```js
var city = "Pune";

let country = "India";

const language = "JavaScript";

console.log(globalThis.city);     // "Pune"
console.log(globalThis.country); // undefined
console.log(globalThis.language);// undefined
```

This example assumes a browser classic script and no existing conflicting global declarations.

### **What about ES modules?**

Top-level declarations in ES modules are module-scoped.

```js
// app.js

var name = "Sudhir";

let age = 35;

const role = "Developer";

console.log(globalThis.name); // undefined
console.log(globalThis.age);  // undefined
console.log(globalThis.role); // undefined
```

Unlike a classic browser script, even top-level `var` in a module does not create a global object property.

## **4. Understanding the **`this`** keyword**

The `this` keyword refers to a value determined by how a function is executed, except for arrow functions, which inherit `this` lexically.

This is one of the most important distinctions in JavaScript.

The value of `this` depends on the execution context and invocation style.

### **Five common **`this`** scenarios**

| Invocation type              | How `this` is determined                                   |
| ---------------------------- | ---------------------------------------------------------- |
| Global code                  | Depends on script/module environment                       |
| Regular function call        | Undefined in strict mode; global object in non-strict mode |
| Object method call           | Object before the dot                                      |
| `call`, `apply`, `bind`      | Explicitly supplied `this`                                 |
| Constructor call using `new` | Newly created instance                                     |
| Arrow function               | Inherits surrounding `this`                                |

Let's understand each one.

### **A. Global **`this`

**Browser classic script:**

```js
console.log(this === window); // true
```

**Browser ES module:**

```js
console.log(this); // undefined
```

**Node.js CommonJS:**

```js
console.log(this === module.exports); // true
```

**Node.js ES module:**

```js
console.log(this); // undefined
```

This is an important interview comparison.

### **B. Regular function: Strict vs non-strict mode**

```js
function showThis() {
  console.log(this);
}

showThis();
```

In a browser classic script without strict mode:

```text
// this refers to the global object (window)
```

In strict mode:

```js
"use strict";

function showThis() {
  console.log(this);
}

showThis(); // undefined
```

ES modules automatically execute in strict mode.

Therefore, a plain function call in an ES module has `this === undefined`.

### **C. Object method invocation**

When a regular function is called as an object method, `this` refers to the object used for that method call.

```js
const user = {
  name: "Sudhir",

  greet() {
    console.log(this.name);
  }
};

user.greet();
```

Output:

```text
Sudhir
```

Why?

Because the call expression is:

```text
user.greet();
```

The object immediately before the method reference is `user`.

However, extracting the function changes the invocation:

```js
const greetFunction = user.greet;

greetFunction();
```

In strict mode, `this` inside `greet` is `undefined`.

**Important:** `this` is not permanently attached to the object where a function was defined. It is determined by the call expression.

### **D. **`call()`**, **`apply()`**, and **`bind()`

These methods allow you to explicitly control the `this` value of a regular function.

```js
function introduce(city, country) {
  console.log(
    `${this.name} lives in ${city}, ${country}`
  );
}

const user = {
  name: "Sudhir"
};
```

**call():**

```text
introduce.call(user, "Pune", "India");
```

**apply():**

```text
introduce.apply(user, ["Pune", "India"]);
```

**bind():**

```js
const boundIntroduce = introduce.bind(user);

boundIntroduce("Pune", "India");
```

Output for all three:

```text
Sudhir lives in Pune, India
```

| Method    | Purpose                                  | Arguments                       |
| --------- | ---------------------------------------- | ------------------------------- |
| `call()`  | Invokes immediately with explicit `this` | Passed individually             |
| `apply()` | Invokes immediately with explicit `this` | Passed as an array-like value   |
| `bind()`  | Returns a new bound function             | Passed individually when called |

### **E. Constructor function and **`new`

When a regular constructable function is invoked with `new`, JavaScript creates a new object and binds `this` to that object during construction.

```js
function Employee(name, role) {
  this.name = name;
  this.role = role;
}

const employee = new Employee(
  "Sudhir",
  "Full Stack Developer"
);

console.log(employee.name);
console.log(employee.role);
```

Output:

```text
Sudhir
Full Stack Developer
```

Conceptually, `new`:

1. Creates a new object.
2. Connects its prototype to the constructor's prototype.
3. Calls the constructor with the new object as `this`.
4. Returns the object, unless the constructor explicitly returns another object.

Arrow functions cannot be used as constructors.

## **5. Arrow functions and lexical **`this`

Arrow functions do not create their own `this` binding.

Instead, they use the `this` value from their surrounding lexical context.

Consider:

```js
const user = {
  name: "Sudhir",

  regularFunction: function () {
    console.log(this.name);
  },

  arrowFunction: () => {
    console.log(this.name);
  }
};

user.regularFunction();
user.arrowFunction();
```

In a browser classic script, assuming no outer lexical binding named `name`:

```text
Sudhir
undefined
```

Why?

* `regularFunction()` receives `user` as its `this`.
* `arrowFunction()` inherits `this` from the surrounding scope.
* It does not receive `user` as `this` merely because it is accessed through `user`.

### **Correct use of arrow functions in object methods**

Use a regular method when you need the object as `this`.

```js
const user = {
  name: "Sudhir",

  greet() {
    const printName = () => {
      console.log(this.name);
    };

    printName();
  }
};

user.greet();
```

Output:

```text
Sudhir
```

The arrow function inherits `this` from `greet()`.

**How lexical **`this`** works**

**user.greet()**

this = user

**printName = () = ...**

Inherits this from greet()

**this.name**

# **Sudhir**

## **6. Browser vs Node.js CommonJS vs ES Modules**

This is the most important comparison in this topic.

Let's compare top-level `this`, global variables, and strict mode.

### **Environment comparison**

| Feature                   | Browser classic script                                       | Browser ES module          | Node.js CommonJS         | Node.js ES module       |
| ------------------------- | ------------------------------------------------------------ | -------------------------- | ------------------------ | ----------------------- |
| Top-level `this`          | `window`                                                     | `undefined`                | `module.exports`         | `undefined`             |
| Strict mode               | Not automatic                                                | Automatic                  | Not automatic by default | Automatic               |
| Top-level `var`           | Global object property (subject to global declaration rules) | Module-scoped              | Module-wrapper scoped    | Module-scoped           |
| Top-level `let` / `const` | Global lexical binding                                       | Module-scoped              | Module-wrapper scoped    | Module-scoped           |
| Global object             | `window` / `globalThis`                                      | `window` / `globalThis`    | `global` / `globalThis`  | `global` / `globalThis` |
| `window` available        | Yes in browser main thread                                   | Yes in browser main thread | No                       | No                      |

### **A. Browser classic script**

```js
<script>
  console.log(this === window); // true

  var firstName = "Sudhir";

  let age = 35;

  console.log(window.firstName); // "Sudhir"
  console.log(window.age);       // undefined
</script>
```

### **B. Browser ES module**

```js
<script type="module">
  console.log(this); // undefined

  var firstName = "Sudhir";

  let age = 35;

  console.log(globalThis.firstName); // undefined
  console.log(globalThis.age);       // undefined
</script>
```

Modules have their own scope and strict mode by default.

### **C. Node.js CommonJS**

For example, `app.cjs`:

```js
console.log(this === module.exports); // true

var firstName = "Sudhir";

let age = 35;

console.log(globalThis.firstName); // undefined
console.log(globalThis.age);       // undefined
```

Why?

Node.js CommonJS modules are executed inside a function wrapper, conceptually similar to:

```js
(function (exports, require, module, __filename, __dirname) {
  var firstName = "Sudhir";

  let age = 35;

  console.log(this === module.exports);
});
```

The top-level `this` inside the wrapper refers to `module.exports`.

This explains why CommonJS top-level declarations do not become global object properties.

### **D. Node.js ES modules**

For example, `app.mjs`:

```js
console.log(this); // undefined

var firstName = "Sudhir";

let age = 35;

console.log(globalThis.firstName); // undefined
console.log(globalThis.age);       // undefined
```

Node.js ES modules use module scope and strict mode.

## **7. Why does Node.js CommonJS have a different **`this`**?**

This is a frequently asked interview question.

Node.js CommonJS modules are wrapped in a function before execution.

Conceptually:

```js
(function (
  exports,
  require,
  module,
  __filename,
  __dirname
) {
  // Your CommonJS module code

  console.log(this);
});
```

The wrapper is invoked with `this` associated with `module.exports`.

Example:

```js
// user.cjs

console.log(this === module.exports); // true

this.name = "Sudhir";

console.log(module.exports.name); // Sudhir
```

Here, `this.name` assigns a property to the exported object.

**Senior-level clarification:** The wrapper is a conceptual explanation of Node.js CommonJS behavior. Node's actual module loader implements the wrapping and execution process.

## **8. **`globalThis`**, **`window`**, **`global`**, and **`self`

These identifiers are often confused.

| Identifier   | Meaning                                                   |
| ------------ | --------------------------------------------------------- |
| `globalThis` | Standard cross-environment reference to the global object |
| `window`     | Browser window/global object for the main page realm      |
| `global`     | Node.js global object alias                               |
| `self`       | Global object reference in browser windows and workers    |

Example:

```js
console.log(globalThis === window);
```

This works in a typical browser main-thread page.

In Node.js:

```js
console.log(globalThis === global);
```

This returns `true`.

### **What about Web Workers?**

A Web Worker does not have `window`, because it does not represent a browser window.

```js
// worker.js

console.log(typeof window); // "undefined"

console.log(typeof self); // "object"

console.log(self === globalThis); // true
```

This is a useful example of why `globalThis` is preferable for cross-environment JavaScript.

## **9. Practical React interview scenarios**

Understanding `this` is useful when maintaining legacy React class components and integrating JavaScript APIs.

### **Scenario 1: Why does **`this`** become undefined in a React class component?**

Consider:

```jsx
import React from "react";

class UserProfile extends React.Component {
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
        Show Name
      </button>
    );
  }
}
```

**Problem:** Clicking the button can throw:

```text
TypeError: Cannot read properties of undefined
```

Why?

The method is passed as a callback:

```text
this.handleClick
```

When React invokes the callback, it does not automatically invoke it as:

```text
this.handleClick()
```

Therefore, the method loses its original object receiver.

**Solution 1: Bind in constructor**

```text
constructor(props) {
  super(props);

  this.state = {
    name: "Sudhir"
  };

  this.handleClick = this.handleClick.bind(this);
}
```

**Solution 2: Use a class-field arrow function**

```js
handleClick = () => {
  console.log(this.state.name);
};
```

The arrow function captures the class instance's `this` from its surrounding context.

### **Scenario 2: Why don't React function components need **`this`**?**

```js
function UserProfile() {
  const name = "Sudhir";

  return <h2>{name}</h2>;
}
```

Function components use normal JavaScript function scope, hooks, and closures.

They do not use the class-component `this` instance model.

### **Scenario 3: Event handler with lexical **`this`

```js
const user = {
  name: "Sudhir",

  start() {
    setTimeout(() => {
      console.log(this.name);
    }, 1000);
  }
};

user.start();
```

Output after one second:

```text
Sudhir
```

The arrow callback inherits `this` from `start()`.

If you replace the arrow callback with a regular function:

```js
setTimeout(function () {
  console.log(this.name);
}, 1000);
```

The value of `this` changes according to how the timer callback is invoked. In browsers, timer callbacks commonly receive the global object as `this` in non-strict execution, while strict-mode functions receive `undefined`.

## **10. Tricky interview examples**

These are useful for checking whether you understand the rules rather than just memorizing them.

### **Example 1: Global **`var`** and **`let`

Assume browser classic script:

```js
var x = 10;
let y = 20;

console.log(window.x);
console.log(window.y);
```

Output:

```text
10
undefined
```

### **Example 2: Method extraction**

```js
"use strict";

const user = {
  name: "Sudhir",

  greet() {
    console.log(this.name);
  }
};

const greet = user.greet;

greet();
```

Output:

```text
TypeError: Cannot read properties of undefined
```

`this` is undefined in the extracted regular function call.

### **Example 3: Arrow function inside a method**

```js
"use strict";

const user = {
  name: "Sudhir",

  greet() {
    const arrow = () => {
      console.log(this.name);
    };

    arrow();
  }
};

user.greet();
```

Output:

```text
Sudhir
```

### **Example 4: **`bind()`** and a later call**

```js
const user1 = {
  name: "Sudhir"
};

const user2 = {
  name: "Rahul"
};

function greet() {
  console.log(this.name);
}

const boundGreet = greet.bind(user1);

boundGreet.call(user2);
```

Output:

```text
Sudhir
```

A bound function's `this` cannot be replaced by `call()` or `apply()`.

### **Example 5: Arrow functions cannot be constructors**

```js
const Employee = (name) => {
  this.name = name;
};

const employee = new Employee("Sudhir");
```

Output:

```text
TypeError: Employee is not a constructor
```

Arrow functions do not have the internal construction capability required by `new`.

## **11. Interactive environment quiz**

Test your understanding of the four execution environments.

**JavaScript environment quiz**

5 / 5 answered

**1. In a browser classic script, what does top-level this refer to?**

undefined

window

module.exports

**Correct**

Top-level this in a classic browser script refers to the global object, window.

**2. What is top-level this in a browser ES module?**

window

globalThis

undefined

**Correct**

ES modules are strict mode code, and their top-level this is undefined.

**3. What does top-level this refer to in Node.js CommonJS?**

globalThis

module.exports

undefined

**Correct answer: module.exports**

CommonJS code is wrapped in a function whose this is associated with module.exports.

**4. Do top-level var declarations in Node.js CommonJS create globalThis properties?**

Yes

No

**Correct answer: No**

CommonJS module declarations are scoped to the module wrapper.

**5. What does an arrow function use for this?**

The object before the dot

Its own this

The surrounding lexical this

**Correct answer: The surrounding lexical this**

Arrow functions do not create their own this binding.

Check answers

# **Score: 2 / 5**

Try again

## **12. Senior-level interview questions**

1. What is the difference between the Global Execution Context and the Global Object?
2. Why does top-level `this` return `window` in a classic browser script but `undefined` in an ES module?
3. Why does Node.js CommonJS top-level `this` refer to `module.exports`?
4. Why do global `let` and `const` declarations not become `window` properties?
5. What is the difference between `globalThis`, `window`, `global`, and `self`?
6. How does strict mode change the value of `this` in a regular function call?
7. Why does extracting an object method change its `this` value?
8. What is the difference between lexical `this` and lexical scope?
9. Why can't arrow functions be used as constructors?
10. How do `call()`, `apply()`, and `bind()` differ?
11. Why do React class components sometimes require method binding?
12. Why do React function components not use the class-component `this` model?
13. What happens when a regular function is passed to `setTimeout()`?
14. How does a Web Worker differ from the browser main thread regarding global objects?
15. Can a property added to `globalThis` be accessed from every module automatically?

**A particularly important answer for question 15:** Yes, global object properties can generally be accessed through the global object across modules sharing the same realm, but this is different from declaring a module-scoped variable. Using global properties for application state is usually discouraged because it creates implicit dependencies.

## **13. Final revision: Memorize these differences**

| Concept                   | Browser classic | Browser module | Node CommonJS       | Node ESM      |
| ------------------------- | --------------- | -------------- | ------------------- | ------------- |
| Top-level `this`          | `window`        | `undefined`    | `module.exports`    | `undefined`   |
| Strict mode               | Optional        | Automatic      | Optional by default | Automatic     |
| Top-level `var`           | Global property | Module-scoped  | Wrapper-scoped      | Module-scoped |
| Top-level `let`           | Global lexical  | Module-scoped  | Wrapper-scoped      | Module-scoped |
| Global object             | `window`        | `window`       | `global`            | `global`      |
| Standard global reference | `globalThis`    | `globalThis`   | `globalThis`        | `globalThis`  |

## **14. Interview-ready explanation**

If an interviewer asks, **"Explain the Global Execution Context, global object, and how **`this`** behaves in different JavaScript environments,"** you can answer:

> The Global Execution Context is the initial execution environment established when JavaScript starts evaluating code. It manages global-level declarations, lexical environments, and the global `this` binding.
>
> The global object is a separate concept. In browsers, it is commonly accessed through `window`, while in Node.js it is accessed through `global`. Modern JavaScript provides `globalThis` as a standardized way to access the global object.
>
> Global declarations behave differently depending on the environment. In a browser classic script, top-level `var` generally creates a property on `window`, whereas top-level `let` and `const` create global lexical bindings. In ES modules, top-level declarations are module-scoped.
>
> The `this` keyword depends on how code is invoked. In a classic browser script, top-level `this` refers to `window`. In ES modules, it is undefined. In Node.js CommonJS, top-level `this` refers to `module.exports`.
>
> For regular functions, `this` depends on the invocation pattern, whereas arrow functions inherit `this` lexically from their surrounding context.
>
> Understanding these differences is important when working with browser APIs, Node.js applications, ES modules, callbacks, and legacy React class components.

**Recommended next topic: 2.8.5 – JavaScript **`this`** Keyword in Depth: Implicit Binding, Explicit Binding, Default Binding, **`new`** Binding, Arrow Functions, and the Binding Precedence Rules.**

# **2.8.5 JavaScript **`this`** Keyword in Depth**

**Implicit Binding, Explicit Binding, Default Binding, **`new`** Binding, Arrow Functions, and Binding Precedence Rules**

The `this` keyword is one of the most frequently tested JavaScript interview topics, especially in senior developer interviews.

The most important rule to remember is:

> For a regular function, `this` is generally determined by how the function is called, not where it is defined.

Arrow functions are the exception because they inherit `this` from their surrounding lexical environment.

Let's understand the five major binding rules, their precedence, and real-world scenarios.

## **1. What is **`this`** in JavaScript?**

`this` is a special keyword whose value depends on the execution context and invocation mechanism.

Consider:

```js
const user = {
  name: "Sudhir",

  greet() {
    console.log(this.name);
  }
};

user.greet();
```

Output:

```text
Sudhir
```

Here, `this` refers to `user`.

But consider:

```js
const greet = user.greet;

greet();
```

Now the invocation is different. In strict mode, `this` is `undefined`.

The same function behaves differently because its invocation changed.

## **2. The five major **`this`** binding rules**

## **The five binding mechanisms**

1. **Default Binding**

   A plain function call. In strict mode, `this` is `undefined`.
2. **Implicit Binding**

   A method call. `this` refers to the object before the dot.
3. **Explicit Binding**

   `call()`, `apply()`, and `bind()` explicitly provide `this`.
4. **new Binding**

   A constructor call creates an object and binds `this` to it.
5. **Lexical Binding**

   Arrow functions inherit `this` from their surrounding scope.

## **3. Default Binding**

Default binding happens when a regular function is called without an owning object or an explicit `this` binding.

```js
function showName() {
  console.log(this);
}

showName();
```

The result depends on strict mode.

### **Non-strict mode**

```js
function showName() {
  console.log(this);
}

showName();
```

In a browser classic script without strict mode:

```text
// this === window
```

In Node.js CommonJS, a plain non-strict function call also defaults to the global object.

### **Strict mode**

```js
"use strict";

function showName() {
  console.log(this);
}

showName();
```

Output:

```text
undefined
```

### **Why?**

A regular function called without an explicit receiver has no object to associate with `this`.

* Strict mode preserves `undefined`.
* Sloppy (non-strict) mode substitutes the relevant global `this` value.

ES modules automatically use strict mode.

### **Interview trap: Declaring a function globally does not guarantee global **`this`

```js
"use strict";

const user = {
  name: "Sudhir"
};

function printName() {
  console.log(this?.name);
}

printName();
```

Output:

```text
undefined
```

The function's location does not determine its `this` value.

## **4. Implicit Binding**

Implicit binding occurs when a regular function is invoked as a method of an object.

The object immediately before the method reference becomes `this`.

```js
const employee = {
  name: "Sudhir",

  getName() {
    console.log(this.name);
  }
};

employee.getName();
```

Output:

```text
Sudhir
```

Here:

```text
employee.getName();
```

The receiver is `employee`.

Therefore:

```text
this === employee;
```

### **Scenario 1: Nested objects**

```js
const company = {
  name: "ABC",

  employee: {
    name: "Sudhir",

    getName() {
      console.log(this.name);
    }
  }
};

company.employee.getName();
```

Output:

```text
Sudhir
```

Why?

The method is invoked through `company.employee`.

Therefore, `this` refers to `company.employee`, not `company`.

### **Scenario 2: Losing implicit binding**

```js
const employee = {
  name: "Sudhir",

  getName() {
    console.log(this.name);
  }
};

const getEmployeeName = employee.getName;

getEmployeeName();
```

In strict mode, this produces an error when trying to read `name` from `undefined`.

Why?

The call changed from:

```text
employee.getName();
```

to:

```text
getEmployeeName();
```

The second expression is a plain function call, not a method call.

### **Scenario 3: Returning a method from another function**

```js
const user = {
  name: "Sudhir",

  getName() {
    return this.name;
  }
};

function getFunction() {
  return user.getName;
}

const fn = getFunction();

console.log(fn());
```

In strict mode, this throws a `TypeError`.

The fact that the function originally belonged to `user` does not preserve its `this` binding.

## **5. Explicit Binding**

Explicit binding allows you to specify `this` manually.

JavaScript provides three methods:

* `call()`
* `apply()`
* `bind()`

### **A. **`call()`

`call()` invokes a function immediately with a specified `this` value and arguments supplied individually.

```js
function introduce(city, country) {
  console.log(
    `${this.name} lives in ${city}, ${country}`
  );
}

const user = {
  name: "Sudhir"
};

introduce.call(user, "Pune", "India");
```

Output:

```text
Sudhir lives in Pune, India
```

### **B. **`apply()`

`apply()` also invokes a function immediately, but takes arguments as an array-like value.

```js
function introduce(city, country) {
  console.log(
    `${this.name} lives in ${city}, ${country}`
  );
}

const user = {
  name: "Sudhir"
};

introduce.apply(user, ["Pune", "India"]);
```

Output:

```text
Sudhir lives in Pune, India
```

### **C. **`bind()`

`bind()` returns a new function with a bound `this` value. It does not invoke the function immediately.

```js
function introduce(city, country) {
  console.log(
    `${this.name} lives in ${city}, ${country}`
  );
}

const user = {
  name: "Sudhir"
};

const boundIntroduce = introduce.bind(user);

boundIntroduce("Pune", "India");
```

Output:

```text
Sudhir lives in Pune, India
```

### **Comparison**

| Feature              | `call()`          | `apply()`         | `bind()`                              |
| -------------------- | ----------------- | ----------------- | ------------------------------------- |
| Executes immediately | Yes               | Yes               | No                                    |
| Returns              | Function's result | Function's result | New function                          |
| Arguments            | Individual        | Array-like        | Individual, can be partially supplied |
| Controls `this`      | Yes               | Yes               | Yes                                   |

### **Real-world example: Function borrowing**

Suppose multiple objects need to reuse the same method.

```js
const person = {
  fullName() {
    return `${this.firstName} ${this.lastName}`;
  }
};

const employee = {
  firstName: "Sudhir",
  lastName: "Jedhe"
};

console.log(person.fullName.call(employee));
```

Output:

```text
Sudhir Jedhe
```

This technique is called **method borrowing**.

The method is reused without copying it into another object.

### **Explicit binding and **`bind()`** precedence**

```js
"use strict";

function greet() {
  console.log(this.name);
}

const user1 = { name: "Sudhir" };
const user2 = { name: "Rahul" };

const boundGreet = greet.bind(user1);

boundGreet.call(user2);
```

Output:

```text
Sudhir
```

Once a regular function is bound, subsequent `call()` and `apply()` cannot replace its bound `this`.

## **6. **`new`** Binding (Constructor Binding)**

When a regular constructable function is invoked with the `new` keyword, JavaScript creates a new object and binds `this` to that object during construction.

### **Example**

```js
function Employee(name, role) {
  this.name = name;
  this.role = role;
}

const employee1 = new Employee(
  "Sudhir",
  "Full Stack Developer"
);

const employee2 = new Employee(
  "Rahul",
  "React Developer"
);

console.log(employee1.name);
console.log(employee2.name);
```

Output:

```text
Sudhir
Rahul
```

Each constructor invocation creates a separate object.

### **What happens internally when **`new`** is used?**

Consider:

```js
function Employee(name) {
  this.name = name;
}

const employee = new Employee("Sudhir");
```

Conceptually, JavaScript performs these operations:

## **The **`new`** operation**

1. **Create a new object**

   A new object is allocated.
2. **Set the prototype**

   The new object's prototype is connected to `Employee.prototype`.
3. **Bind **`this`

   The constructor executes with `this` referring to the new object.
4. **Execute constructor body**

   Properties such as `this.name` are assigned.
5. **Return the result**

   If the constructor explicitly returns an object, that object is returned. Otherwise, the newly created object is returned.

### **Constructor return behavior: Important interview question**

**Case 1: Constructor returns a primitive**

```js
function Employee(name) {
  this.name = name;

  return 100;
}

const employee = new Employee("Sudhir");

console.log(employee.name);
```

Output:

```text
Sudhir
```

Returning a primitive does not replace the newly constructed object.

**Case 2: Constructor returns an object**

```js
function Employee(name) {
  this.name = name;

  return {
    name: "Rahul"
  };
}

const employee = new Employee("Sudhir");

console.log(employee.name);
```

Output:

```text
Rahul
```

An explicitly returned object replaces the newly constructed object.

### **Can **`bind()`** be overridden by **`new`**?**

This is a tricky senior-level question.

```js
function Employee(name) {
  this.name = name;
}

const user = {
  name: "Existing User"
};

const BoundEmployee = Employee.bind(user);

const employee = new BoundEmployee("Sudhir");

console.log(employee.name);
console.log(user.name);
```

Output:

```text
Sudhir
Existing User
```

Why?

When a bound function is invoked using `new`:

* The bound `this` value is ignored.
* A new object is created.
* The constructor executes with the new object as `this`.
* The bound arguments, if any, are still applied.

**Remember:** `new` takes precedence over a bound `this` value when the bound function is constructable.

## **7. Arrow Functions: Lexical **`this`** Binding**

Arrow functions behave differently from regular functions.

They do not create their own `this` binding. Instead, they inherit `this` from the surrounding lexical environment.

### **Example 1: Arrow function inside an object method**

```js
const employee = {
  name: "Sudhir",

  greet() {
    const printName = () => {
      console.log(this.name);
    };

    printName();
  }
};

employee.greet();
```

Output:

```text
Sudhir
```

Execution:

```text
employee.greet()
       |
       ▼
this = employee
       |
       ▼
printName() arrow function
       |
       ▼
Inherits this from greet()
       |
       ▼
this.name = "Sudhir"
```

### **Example 2: Arrow function does not receive implicit binding**

```js
const employee = {
  name: "Sudhir",

  greet: () => {
    console.log(this.name);
  }
};

employee.greet();
```

The arrow function does not receive `employee` as `this`.

Its `this` comes from the surrounding lexical environment.

In a typical browser classic script, top-level `this` is `window`, so `this.name` may be undefined.

In an ES module, `this` is undefined, so accessing `this.name` throws a `TypeError`.

### **Example 3: Arrow function ignores **`call()`

```js
const user1 = {
  name: "Sudhir"
};

const user2 = {
  name: "Rahul"
};

const greet = () => {
  console.log(this.name);
};

greet.call(user1);
greet.call(user2);
```

Neither `call()` invocation changes the arrow function's `this`.

The arrow function continues to use its surrounding lexical `this`.

### **Example 4: Arrow function ignores **`bind()`

```js
const user = {
  name: "Sudhir"
};

const greet = () => {
  console.log(this.name);
};

const boundGreet = greet.bind(user);

boundGreet();
```

The bound function does not acquire `user` as its `this`.

`bind()` cannot change the lexical `this` of an arrow function.

### **Example 5: Arrow functions cannot be constructors**

```js
const Employee = (name) => {
  this.name = name;
};

const employee = new Employee("Sudhir");
```

Output:

```text
TypeError: Employee is not a constructor
```

Arrow functions:

* Do not have their own `this`.
* Do not have their own `arguments`.
* Cannot be invoked with `new`.
* Do not have a `prototype` property for constructor use.
* Can inherit `super` and `new.target` behavior lexically in the relevant contexts.

### **Regular function vs arrow function**

| Feature                  | Regular function      | Arrow function |
| ------------------------ | --------------------- | -------------- |
| Own `this`               | Yes                   | No             |
| Own `arguments`          | Yes                   | No             |
| Can be constructor       | If constructable      | No             |
| Can use `new`            | Yes, if constructable | No             |
| `call()` changes `this`  | Yes, unless bound     | No             |
| `apply()` changes `this` | Yes, unless bound     | No             |
| `bind()` changes `this`  | Yes                   | No             |
| `this` behavior          | Invocation-dependent  | Lexical        |

## **8. **`this`** Binding Precedence Rules**

This is one of the most important parts of the topic.

When multiple binding mechanisms appear together, which one wins?

For regular functions, the practical precedence is:

## **Regular function binding precedence**

**1. **`new`** Binding**

Highest

A constructor call overrides a bound `this` value for a constructable bound function.

**2. Explicit Binding**

`bind()` establishes a persistent `this`; `call()` and `apply()` provide it for an invocation.

**3. Implicit Binding**

The receiver object in a method call supplies `this`.

**4. Default Binding**

Lowest

Plain function call: undefined in strict mode, global `this` in sloppy mode.

**Special case: Arrow functions**

Lexical `this` is inherited from the surrounding environment. The normal binding rules cannot replace it.

Let's test each precedence rule.

### **Case 1: Explicit binding vs implicit binding**

```js
"use strict";

const user1 = {
  name: "Sudhir"
};

const user2 = {
  name: "Rahul",

  greet() {
    console.log(this.name);
  }
};

user2.greet.call(user1);
```

Output:

```text
Sudhir
```

Explicit binding wins over implicit binding.

### **Case 2: **`bind()`** vs **`call()`

```js
"use strict";

const user1 = {
  name: "Sudhir"
};

const user2 = {
  name: "Rahul"
};

function greet() {
  console.log(this.name);
}

const boundFunction = greet.bind(user1);

boundFunction.call(user2);
```

Output:

```text
Sudhir
```

The bound `this` cannot be replaced by `call()`.

### **Case 3: **`new`** vs **`bind()`

```js
function Employee(name) {
  this.name = name;
}

const user = {
  name: "Rahul"
};

const BoundEmployee = Employee.bind(user);

const employee = new BoundEmployee("Sudhir");

console.log(employee.name);
```

Output:

```text
Sudhir
```

`new` takes precedence over the bound `this`.

### **Case 4: Arrow function vs explicit binding**

```js
const user = {
  name: "Sudhir"
};

const greet = () => {
  console.log(this.name);
};

greet.call(user);
```

`call()` cannot change the arrow function's lexical `this`.

### **Important qualification**

The precedence diagram applies to regular functions and their applicable invocation mechanisms. Arrow functions are not simply the lowest item in the same competition: they have no own `this` binding to compete for.

Also, a bound arrow function remains an arrow function in its `this` behavior, and arrow functions cannot be constructors.

## **9. Additional tricky **`this`** scenarios**

These examples frequently appear in senior JavaScript interviews.

### **Scenario 1: Implicit binding is lost when passing a callback**

```js
"use strict";

const user = {
  name: "Sudhir",

  greet() {
    console.log(this.name);
  }
};

function execute(callback) {
  callback();
}

execute(user.greet);
```

Output:

```text
TypeError: Cannot read properties of undefined
```

Why?

The method is passed as a function reference. Inside `execute`, it is invoked as a plain function.

**Solution: Use **`bind()`**.**

```text
execute(user.greet.bind(user));
```

Output:

```text
Sudhir
```

This is particularly important when passing callbacks to event listeners, timers, and other APIs.

### **Scenario 2: Nested object method binding**

```js
const user = {
  name: "Sudhir",

  address: {
    city: "Pune",

    getCity() {
      console.log(this.city);
    }
  }
};

user.address.getCity();
```

Output:

```text
Pune
```

The receiver is `user.address`, not `user`.

### **Scenario 3: **`this`** inside a callback**

```js
const employee = {
  name: "Sudhir",

  showName() {
    setTimeout(function () {
      console.log(this.name);
    }, 1000);
  }
};

employee.showName();
```

In a browser, a timer callback may receive the global object as `this` in non-strict execution. In strict execution, `this` is undefined.

**Better solution: Arrow function**

```js
const employee = {
  name: "Sudhir",

  showName() {
    setTimeout(() => {
      console.log(this.name);
    }, 1000);
  }
};

employee.showName();
```

Output:

```text
Sudhir
```

### **Scenario 4: **`call()`** with **`null`** and **`undefined`

```js
"use strict";

function showThis() {
  console.log(this);
}

showThis.call(null);
showThis.call(undefined);
```

Output:

```text
null
undefined
```

In strict mode, the supplied `this` value is preserved.

In non-strict mode, `null` and `undefined` passed to a regular function through `call()` or `apply()` are substituted with the relevant global `this` value.

### **Scenario 5: Primitive values as **`this`

```js
function showThis() {
  console.log(typeof this);
}

showThis.call("Sudhir");
```

In strict mode:

```text
string
```

The primitive string is preserved.

In non-strict mode, JavaScript generally boxes primitive `this` values into their corresponding wrapper objects.

This distinction is known as `this` substitution.

## **10. Real-world React scenarios**

### **Scenario 1: Class component event handler**

One of the classic React interview questions:

Why does this code fail?

```jsx
class UserProfile extends React.Component {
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
        Show Name
      </button>
    );
  }
}
```

The method is passed as a callback without preserving the instance as its receiver.

**Solution A: Constructor binding**

```text
constructor(props) {
  super(props);

  this.handleClick = this.handleClick.bind(this);
}
```

**Solution B: Class field arrow function**

```js
handleClick = () => {
  console.log(this.state.name);
};
```

Both approaches preserve access to the component instance.

### **Scenario 2: Modern React function component**

```jsx
function UserProfile() {
  const [name, setName] = React.useState("Sudhir");

  const handleClick = () => {
    console.log(name);
  };

  return (
    <button onClick={handleClick}>
      {name}
    </button>
  );
}
```

There is no class instance and no need to bind `this`.

The event handler uses a closure to access `name` from the render in which it was created.

### **Scenario 3: Why should you avoid arrow functions as object methods?**

```js
const account = {
  balance: 1000,

  withdraw: (amount) => {
    this.balance -= amount;
  }
};

account.withdraw(100);
```

The arrow function does not receive `account` as `this`.

A better implementation:

```js
const account = {
  balance: 1000,

  withdraw(amount) {
    this.balance -= amount;
  }
};

account.withdraw(100);

console.log(account.balance); // 900
```

Use regular methods when the method needs the object as its `this`.

## **11. Common interview mistakes**

| Mistake                                               | Correct understanding                                          |
| ----------------------------------------------------- | -------------------------------------------------------------- |
| `this` always refers to the current object.           | It depends on the invocation mechanism.                        |
| A function remembers its original object.             | A regular function does not permanently remember its receiver. |
| `bind()` immediately executes a function.             | It returns a new bound function.                               |
| `call()` and `apply()` return functions.              | They invoke immediately and return the function's result.      |
| Arrow functions have their own `this`.                | They inherit `this` lexically.                                 |
| `call()` can override arrow function `this`.          | It cannot.                                                     |
| `new` cannot be used with a bound function.           | It can be used if the original function is constructable.      |
| `bind()` always wins over `new`.                      | `new` takes precedence over a bound `this`.                    |
| Object method `this` depends on where it was defined. | It depends on the method call receiver.                        |
| React function components require `this` binding.     | They use function scope and hooks instead.                     |

## **12. Senior-level interview questions and answers**

**Q1. What is the difference between implicit and explicit binding?**

Implicit binding occurs when a function is called as an object method. Explicit binding uses `call()`, `apply()`, or `bind()` to supply `this`.

**Q2. Which has higher precedence: implicit binding or explicit binding?**

Explicit binding takes precedence over implicit binding for a regular function.

**Q3. Which has higher precedence: **`bind()`** or **`new`**?**

`new` takes precedence over the bound `this` value when constructing through a constructable bound function.

**Q4. Can we change an arrow function's **`this`** using **`call()`**, **`apply()`**, or **`bind()`**?**

No. Arrow functions inherit `this` lexically and do not have their own `this` binding.

**Q5. Why does extracting an object method cause problems?**

Because the method's original receiver is lost. When invoked as a plain function, its `this` follows default-binding rules.

**Q6. What is the difference between **`this`** and lexical scope?**

Lexical scope determines where variables are resolved based on where code is defined. Regular-function `this` is determined by invocation, whereas arrow-function `this` is lexical.

**Q7. Can we use **`bind()`** multiple times?**

Yes, but subsequent `bind()` calls cannot replace the original bound `this`. They can partially apply additional arguments.

```js
function greet(message, name) {
  console.log(message, name, this.role);
}

const user = { role: "Developer" };

const firstBind = greet.bind(user, "Hello");

const secondBind = firstBind.bind(
  { role: "Manager" },
  "Welcome"
);

secondBind("Sudhir");
```

Output:

```text
Hello Sudhir Developer
```

The original bound `this` and first bound argument are retained. The second bind cannot replace them.

**Q8. Can a constructor return another object?**

Yes. An explicitly returned object replaces the newly constructed object. A primitive return value is ignored for ordinary constructor calls.

**Q9. Can we use **`new`** with arrow functions?**

No. Arrow functions are not constructable.

**Q10. How does **`this`** behave in an ES module?**

At module top level, `this` is undefined. Regular functions also execute in strict mode by default, so plain function calls have undefined `this`.

## **13. Quick revision sheet**

| Binding  | Example                 | `this` value             |
| -------- | ----------------------- | ------------------------ |
| Default  | `greet()`               | Undefined in strict mode |
| Implicit | `user.greet()`          | `user`                   |
| Explicit | `greet.call(user)`      | `user`                   |
| Apply    | `greet.apply(user, [])` | `user`                   |
| Bind     | `greet.bind(user)`      | Bound object             |
| New      | `new Employee()`        | Newly created instance   |
| Arrow    | `() => this.name`       | Inherited lexical `this` |

## **14. Interview-ready explanation**

If an interviewer asks, **"Explain JavaScript **`this`** binding rules and their precedence,"** you can answer:

> JavaScript determines the `this` value of a regular function based on how it is invoked.
>
> There are four main binding rules. Default binding applies when a function is called without a receiver. Implicit binding applies when a function is called as an object method. Explicit binding uses `call()`, `apply()`, or `bind()` to provide a specific `this` value. Constructor binding occurs when a function is invoked with `new`, where `this` refers to the newly created instance.
>
> In terms of precedence, `new` takes precedence over a bound `this`, explicit binding takes precedence over implicit binding, and implicit binding takes precedence over default binding.
>
> Arrow functions are different because they do not have their own `this`. They inherit it from their surrounding lexical environment, so `call()`, `apply()`, and `bind()` cannot change their `this`.
>
> Understanding these rules helps prevent common bugs involving callbacks, timers, object methods, and legacy React class components.

## **15. Test your understanding**

**Senior JavaScript quiz**

5/5 answered

**1. Which binding has the highest precedence for a constructable bound function?**

Implicit binding

Default binding

new binding

bind binding

**Correct answer: new binding**

A constructor call using new overrides the bound this value.

**2. What does call() do?**

Returns a new function

Invokes immediately with a supplied this

Creates a closure

**Correct**

call() immediately invokes the function with the supplied this and individual arguments.

**3. Can bind() change an arrow function's this?**

Yes

No

**Correct**

Arrow functions inherit this lexically.

**4. What is this in a strict-mode plain function call?**

window

globalThis

undefined

**Correct answer: undefined**

Strict-mode regular functions preserve undefined for a plain function call.

**5. What happens when a method is extracted and called separately?**

It always retains its original object

Its original implicit receiver is lost

It becomes an arrow function

**Correct**

The extracted function is no longer invoked through its original object.

Submit answers

# **Score: 3/5**

Retry quiz

**Recommended next topic: 2.8.6 – JavaScript **`call()`**, **`apply()`**, **`bind()`** Internals, Function Borrowing, Partial Application, Currying, and Polyfills.**
