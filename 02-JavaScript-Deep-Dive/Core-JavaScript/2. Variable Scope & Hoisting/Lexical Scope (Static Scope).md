***Lexical Scope (Static Scope).md***

**Lexical Scope** (also known as **Static Scope**) means that variable scope is determined by the **physical placement of functions and blocks in the source code at author time**, not where or how they are called at runtime.

In a lexically scoped language like JavaScript, an inner function always has access to the variables declared in its outer (enclosing) parent scopes, based strictly on where the function is defined in the source file.

---

### How It Works: Definition Site vs. Call Site

The engine resolves identifiers by looking at where the function was **written**, completely ignoring the runtime call stack:

```javascript
const x = "Global x";

function printX() {
  // Resolved lexically to the outer (Global) scope where printX was defined
  console.log(x);
}

function caller() {
  const x = "Caller local x";
  printX(); // Invoked here, but still resolves to the definition site
}

caller(); // Logs: "Global x" (NOT "Caller local x")

```

* In **Lexical Scope (JavaScript):** `printX()` prints `"Global x"` because its parent scope at write-time is the Global Scope.
* In a **Dynamic Scope** language (like Bash or early Lisp dialects), `printX()` would print `"Caller local x"` because it would resolve variables using the runtime call stack.

---

### The Scope Chain Lookup

When the JavaScript engine evaluates an identifier inside a scope:

1. It checks the local **Environment Record**.
2. If not found, it traverses the **outer reference pointer** (`[[Scopes]]`) up to the parent lexical scope.
3. It continues ascending up the chain until it reaches the Global Scope.
4. If still not found, it throws a `ReferenceError`.

```
┌────────────────────────────────────────────────────────┐
│ Global Scope (outermost)                               │
│   const appName = "Dashboard";                         │
│                                                        │
│   ┌──────────────────────────────────────────────────┐ │
│   │ outerFunction()                                  │ │
│   │   const user = "Alex";                           │ │
│   │                                                  │ │
│   │   ┌────────────────────────────────────────────┐ │ │
│   │   │ innerFunction()                            │ │ │
│   │   │   const action = "login";                  │ │ │
│   │   │   // Can access: action, user, appName     │ │ │
│   │   └────────────────────────────────────────────┘ │ │
│   │                                                  │ │
│   │   // Can access: user, appName (NOT action)      │ │
│   └──────────────────────────────────────────────────┘ │
│                                                        │
│   // Can access: appName (NOT user, NOT action)        │
└────────────────────────────────────────────────────────┘

```

> **One-Way Visibility:** Outer scopes can never look down into inner scopes, but inner scopes can always look up into enclosing outer scopes.

---

### Why Lexical Scope Makes Closures Possible

Because a function remembers its lexical environment via an internal reference (`[[Scopes]]`), it retains access to those outer variables **even after the outer function has finished executing and was popped off the call stack**:

```javascript
function createMultiplier(factor) {
  // `factor` is preserved in the returned function's lexical scope
  return function (num) {
    return num * factor;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15

```

---

### Lexical Scope vs. Dynamic `this`

A common source of confusion in JavaScript is mixing up variable resolution with `this`:

| Mechanism                             | Resolution Rule     | Behavior                                                                                       |
| ------------------------------------- | ------------------- | ---------------------------------------------------------------------------------------------- |
| **Variables (`let`, `const`, `var`)** | **Lexical Scope**   | Fixed at **author/write time** based on code structure.                                        |
| **Regular Function `this**`           | **Dynamic Context** | Depends on **how/where the function is invoked** at runtime (`obj.fn()`, `call()`, `apply()`). |
| **Arrow Function `this**`             | **Lexical `this**`  | Inherits `this` from the enclosing lexical parent scope.                                       |

```javascript
const person = {
  name: "Sam",
  // Regular function: dynamic this
  regularGreet: function () {
    console.log(this.name);
  },
  // Arrow function: lexical this (inherits enclosing scope, e.g. global/module)
  arrowGreet: () => {
    console.log(this.name);
  },
};

person.regularGreet(); // "Sam"
person.arrowGreet();   // undefined (or window.name)

```

---

### Key Takeaways

* **Static Analysis:** Compilers and JIT engines (like V8) optimize variable access at compile-time into fixed memory offsets because scope chains never change at runtime.
* **Lexical nesting:** An inner block or function always has access to all variables defined in its outer ancestor scopes.
* **Predictability:** You can determine the exact scope and value of any identifier simply by reading the source code structure.

**************************

# **Lexical Scope (Static Scope) in JavaScript**

Your explanation is correct in its central concept. Lexical scope is one of the most important foundations of JavaScript because it explains:

* How JavaScript resolves variables.
* Why inner functions can access outer variables.
* Why calling a function from another function does not change its parent scope.
* How closures preserve access to variables.
* Why JavaScript behaves differently from dynamically scoped languages.

Let's explore this from beginner to senior JavaScript interview level.

## **1. What is Lexical Scope?**

**Lexical Scope**, also known as **Static Scope**, means that the scope of a variable is determined by where a function or block is written in the source code, not by where the function is called.

In simple terms:

> JavaScript determines the parent scope of a function based on where that function is defined.

Example:

```
const message = "Global Message";

function displayMessage() {
  console.log(message);
}

function caller() {
  const message = "Local Message";

  displayMessage();
}

caller();
```

Output:

```
Global Message
```

Why?

* `displayMessage()` is defined in the global scope.
* Its outer lexical environment is the global environment.
* `caller()` has its own local `message`.
* Calling `displayMessage()` from `caller()` does not change its lexical parent.

The function uses the environment where it was defined, not the environment from which it was called.

## **2. Definition Site vs Call Site**

This is the most important distinction in lexical scope.

Consider:

```
const x = "Global";

function first() {
  const x = "First";

  function second() {
    console.log(x);
  }

  second();
}

function third() {
  const x = "Third";

  secondFunction();
}

function secondFunction() {
  console.log(x);
}

first();
third();
```

Output:

```
First
Global
```

Let's understand why.

| Function         | Definition location | Value of `x` |
| ---------------- | ------------------- | ------------ |
| `second`         | Inside `first`      | `"First"`    |
| `secondFunction` | Global scope        | `"Global"`   |

Even though functions can be invoked from different locations, their lexical parent is determined by their definition location.

**Interview tip:** Never confuse the function's lexical parent with its caller.

## **3. How the Scope Chain Works**

JavaScript resolves identifiers using a chain of Environment Records.

Consider:

```
const appName = "Banking Dashboard";

function outerFunction() {
  const username = "Alex";

  function innerFunction() {
    const action = "Login";

    console.log(action);
    console.log(username);
    console.log(appName);
  }

  innerFunction();
}

outerFunction();
```

Output:

```
Login
Alex
Banking Dashboard
```

The identifier lookup process is:

1. Search the current lexical environment.
2. If the identifier is not found, search the outer lexical environment.
3. Continue traversing the outer environment chain.
4. Stop at the first matching binding.
5. If no binding exists, accessing the unresolved identifier results in a `ReferenceError`.

**Lexical scope chain**

Level 1 · Current scope

**innerFunction()**\
`action = "Login"`

Can access action, username, appName

Level 2 · Parent scope

**outerFunction()**\
`username = "Alex"`

Can access username and appName, not action

**Global scope**\
`appName = "Banking Dashboard"`

Cannot access username or action

### **One-way visibility**

An inner scope can access its outer scope's bindings, but an outer scope cannot access variables declared only inside an inner scope.

```
function outer() {
  const user = "Alex";

  function inner() {
    const role = "Admin";

    console.log(user); // Alex
  }

  inner();

  // console.log(role); // ReferenceError
}

outer();
```

This is called lexical nesting.

## **4. Lexical Scope vs Dynamic Scope**

These are two different variable-resolution models.

| Lexical (static) scope                           | Dynamic scope                                                     |
| ------------------------------------------------ | ----------------------------------------------------------------- |
| Parent scope determined by source-code structure | Variable lookup depends on runtime calling environment            |
| Function definition determines outer scope       | Caller chain can affect variable lookup                           |
| Easier to reason about statically                | Depends on the call sequence                                      |
| Used by JavaScript                               | Used by some languages and shell environments in certain contexts |

JavaScript uses lexical scope for ordinary variable resolution.

Example:

```
const value = "Global";

function printValue() {
  console.log(value);
}

function execute() {
  const value = "Local";
  printValue();
}

execute();
```

Output:

```
Global
```

Even though `printValue()` is called inside `execute()`, it does not use `execute()` as its lexical parent.

A hypothetical dynamically scoped implementation could resolve `value` from the active caller environment and print `"Local"` instead.

## **5. Why Lexical Scope Makes Closures Possible**

A closure is a function together with access to its surrounding lexical environment.

This allows an inner function to access variables from an outer function even after the outer function has returned.

Example:

```
function createMultiplier(factor) {
  return function (number) {
    return number * factor;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5)); // 10
console.log(double(10)); // 20

console.log(triple(5)); // 15
console.log(triple(10)); // 30
```

### **Step-by-step execution**

**Step 1: Create the&#x20;**`double`**&#x20;function**

```
const double = createMultiplier(2);
```

* `createMultiplier(2)` executes.
* A local binding `factor = 2` is established.
* The inner function is returned.
* `double` references that returned function.

**Step 2: Create the&#x20;**`triple`**&#x20;function**

```
const triple = createMultiplier(3);
```

A separate invocation creates another `factor` binding with value `3`.

**Step 3: Invoke the returned functions**

```
double(5); // 10
triple(5); // 15
```

Each function accesses its own captured binding.

**Two independent closures**

**double**\
`factor = 2`

`5 × 2 = 10`

Its own lexical binding

**triple**\
`factor = 3`

`5 × 3 = 15`

Its own lexical binding

### **Does the outer function remain on the call stack?**

No.

After `createMultiplier()` returns, its execution has completed. The closure does not keep the entire function execution context or call stack alive.

Instead, the necessary captured bindings remain accessible while the returned function is reachable.

This is the key relationship between lexical scope and closures.

## **6. Lexical Scope vs&#x20;**`this`**&#x20;in JavaScript**

This is a very common interview trap.

Lexical scope controls how JavaScript resolves variable identifiers. The `this` value has separate rules.

| Feature                | Regular function         | Arrow function                    |
| ---------------------- | ------------------------ | --------------------------------- |
| Variables              | Lexically resolved       | Lexically resolved                |
| `this`                 | Determined by invocation | Inherited lexically               |
| `call()` / `apply()`   | Can set `this`           | Cannot change its `this`          |
| `arguments`            | Has its own binding      | Does not have its own `arguments` |
| Constructor with `new` | Can be constructable     | Cannot be used as a constructor   |

### **A. Regular function: dynamic&#x20;**`this`

```
const person = {
  name: "Sam",

  greet: function () {
    console.log(this.name);
  }
};

person.greet(); // Sam

const greetFunction = person.greet;

greetFunction(); // undefined in strict mode
```

The first invocation uses `person` as the receiver. The second is a plain function call, so in strict mode `this` is `undefined`.

### **B. Arrow function: lexical&#x20;**`this`

```
const person = {
  name: "Sam",

  greet: () => {
    console.log(this.name);
  }
};

person.greet();
```

The arrow function does not receive `person` as its `this`.

Instead, it inherits `this` from its surrounding lexical context.

The result depends on that surrounding context:

* In an ES module, top-level `this` is `undefined`.
* In a classic browser script, top-level `this` is generally the global object.
* In a function or method, an arrow nested inside it inherits that function's `this`.

A more reliable example of lexical `this`:

```
const person = {
  name: "Sam",

  greet: function () {
    const arrow = () => {
      console.log(this.name);
    };

    arrow();
  }
};

person.greet(); // Sam
```

Here, the arrow function inherits `this` from `greet()`, which receives `person` as its receiver.

**Important:** Arrow functions are lexically scoped for `this`, but their ordinary variable identifiers still follow the normal lexical scope chain.

## **7. Lexical Scope with&#x20;**`var`**,&#x20;**`let`**, and&#x20;**`const`

Lexical scope applies to all three declaration types, but their scope boundaries are different.

```
var globalVar = "Global var";
let globalLet = "Global let";
const globalConst = "Global const";

function example() {
  var functionVar = "Function var";

  if (true) {
    let blockLet = "Block let";
    const blockConst = "Block const";
    var nestedVar = "Nested var";

    console.log(functionVar);
    console.log(blockLet);
    console.log(blockConst);
  }

  console.log(nestedVar); // Nested var

  // console.log(blockLet); // ReferenceError
  // console.log(blockConst); // ReferenceError
}

example();
```

| Declaration         | Scope                    |
| ------------------- | ------------------------ |
| `var`               | Function or global scope |
| `let`               | Block scope              |
| `const`             | Block scope              |
| Function parameters | Function parameter scope |
| Class declarations  | Lexical scope            |

Remember: `var` is function-scoped, but its visibility is still determined through lexical environments.

## **8. Lexical Scope and the Temporal Dead Zone**

Lexical scope also explains why a variable can exist in a scope but cannot be accessed before initialization.

```
const message = "Outer";

function example() {
  console.log(message);

  let message = "Inner";
}

example();
```

Output:

```
ReferenceError: Cannot access 'message' before initialization
```

Why doesn't JavaScript use the outer `message`?

1. The function's lexical environment contains the inner `message` binding.
2. That binding is established before the function body executes.
3. The inner binding is initially uninitialized.
4. Identifier resolution finds the inner binding.
5. Accessing it before initialization throws a `ReferenceError`.

This demonstrates two important concepts working together:

* Lexical scope determines which binding is selected.
* TDZ determines whether that binding can currently be accessed.

## **9. Lexical Scope in JavaScript and V8**

Now let's connect the language concept with V8 internals.

When V8 processes JavaScript code, it performs parsing and scope analysis.

It determines:

* Where variables are declared.
* Which lexical scope owns each variable.
* Which variables are referenced by nested functions.
* Which variables are captured by closures.
* Whether variables can use optimized local storage or need context storage.

For example:

```
function outer() {
  const user = "Alex";

  function inner() {
    return user;
  }

  return inner;
}

const getUser = outer();

console.log(getUser()); // Alex
```

V8 can identify that `inner()` references `user`, which belongs to the enclosing scope.

It preserves the necessary binding so the returned function can access it.

### **Important V8 terminology**

| Term      | Purpose                                                 |
| --------- | ------------------------------------------------------- |
| Scope     | Represents lexical scope information during compilation |
| ScopeInfo | Stores scope metadata                                   |
| Context   | Provides runtime storage for context-allocated bindings |
| Closure   | Function that retains access to its lexical environment |

One correction to your original notes: `[[Scopes]]` is commonly seen in browser developer tools as a debugging representation of closure scopes. It is not a standard ECMAScript internal slot that every JavaScript function is required to expose.

Also, lexical scope does not mean V8 always resolves every variable through a chain of runtime objects. V8 can optimize variable access into local slots, registers, or other representations.

**The language guarantees lexical behavior, not a particular memory layout.**

## **10. Important exception:&#x20;**`eval()`**&#x20;and&#x20;**`with`

For senior interviews, understand that lexical scope is the normal rule, but JavaScript has some special mechanisms.

### **A. Direct&#x20;**`eval()`

Direct `eval()` can execute code within the caller's lexical environment.

```
function example() {
  let value = 100;

  eval("console.log(value)");
}

example(); // 100
```

Direct `eval()` can access the surrounding lexical bindings.

However, indirect `eval()` executes in the global environment instead of the caller's local lexical environment.

```
function example() {
  let value = 100;

  const indirectEval = eval;

  indirectEval("console.log(typeof value)");
}

example(); // "undefined"
```

### **B.&#x20;**`with`**&#x20;statement**

The `with` statement introduces an Object Environment Record into the scope-resolution chain.

```
const user = {
  name: "Alex"
};

with (user) {
  console.log(name); // Alex
}
```

However, `with` is prohibited in strict mode and should generally be avoided because it makes identifier resolution difficult to reason about.

These are advanced exceptions, not reasons to describe JavaScript as dynamically scoped.

## **11. Common senior-level interview questions**

| Question                                                      | Expected answer                                                               |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| What is lexical scope?                                        | Scope is determined by where code is defined.                                 |
| What is static scope?                                         | Another name for lexical scope.                                               |
| Does calling a function change its lexical parent?            | No.                                                                           |
| What is the scope chain?                                      | The chain of outer lexical environments used for identifier lookup.           |
| How does lexical scope enable closures?                       | Inner functions retain access to enclosing lexical bindings.                  |
| Does a closure retain the entire call stack?                  | No, only the necessary lexical bindings remain accessible.                    |
| Is `this` lexically scoped in regular functions?              | No, regular-function `this` depends on invocation.                            |
| Is `this` lexically scoped in arrow functions?                | Yes.                                                                          |
| Does `var` follow lexical scope?                              | Yes, but its declaration boundary is function/global rather than block scope. |
| Can an outer function access inner variables?                 | Not through ordinary lexical lookup.                                          |
| What happens when a variable is not found in the scope chain? | An unresolved identifier produces a `ReferenceError` when evaluated.          |
| Does V8 create a heap object for every scope?                 | No, it optimizes scope storage.                                               |

## **12. Practical React example: Lexical scope and stale closures**

This is particularly important for React developers.

```
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setTimeout(() => {
      console.log(count);
    }, 2000);
  }

  return (
    <div>
      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button onClick={handleClick}>
        Log Count After 2 Seconds
      </button>
    </div>
  );
}
```

### **Real-world scenario**

1. The component renders with `count = 0`.
2. The user clicks the delayed logging button.
3. `handleClick` schedules a callback.
4. The user increments the count to `5`.
5. The scheduled callback logs `0`.

Why?

The callback closes over the `count` binding from the render in which it was created. Each React render has its own state snapshot and associated closures.

This is called a **stale closure** when the callback uses an older value than intended.

One solution for state updates based on previous state is the functional updater:

```
setCount(previousCount => previousCount + 1);
```

For delayed callbacks that need the latest value rather than the render snapshot, a ref can be appropriate.

## **13. Interview-ready explanation**

> Lexical scope, also called static scope, means JavaScript determines variable accessibility based on where functions and blocks are defined in the source code, rather than where they are called.
>
> When JavaScript resolves an identifier, it first checks the current lexical environment. If the binding is not found, it follows the outer environment chain until it finds the variable or reaches the outermost environment.
>
> This behavior makes closures possible because an inner function retains access to variables from its enclosing lexical scopes even after the outer function has completed execution.
>
> We should also distinguish lexical scope from `this`: regular functions determine `this` based on invocation, whereas arrow functions inherit `this` from their surrounding lexical context.
>
> In React, understanding lexical scope is particularly important for closures, event handlers, asynchronous callbacks, and stale-state issues.

## **14. Test your understanding**

**Lexical scope quiz**

5/5 answered

**1. Where is a function's lexical parent determined?**

const value = "Global";\
function show() {\
&#x20; console.log(value);\
}\
function caller() {\
&#x20; const value = "Local";\
&#x20; show();\
}\
caller();

Where the function is called

Where the function is defined

The latest function in the call stack

Correct

The function's lexical parent is determined by its definition location. Output is Global.

**2. What is the output?**

const x = "Outer";\
function first() {\
&#x20; const x = "Inner";\
&#x20; return () => console.log(x);\
}\
const fn = first();\
fn();

Outer

Inner

ReferenceError

Correct

The returned arrow function retains access to the lexical binding from first().

**3. How does a regular function determine its this value?**

Lexical parent

Invocation context

Global scope only

Incorrect

A regular function's this depends on how it is invoked.

**4. Why can a closure access a variable after its outer function returns?**

The entire call stack remains alive

The captured lexical binding remains accessible

All variables become global

Incorrect

The necessary captured binding remains reachable through the closure.

**5. What does this print?**

function outer() {\
&#x20; const x = 10;\
&#x20; function inner() {\
&#x20;   const y = 20;\
&#x20; }\
&#x20; inner();\
&#x20; console.log(typeof y);\
}\
outer();

"number"

"undefined"

ReferenceError

Correct

typeof an unresolved identifier returns the string undefined. The inner y is not accessible in outer.

# **Score: 3/5**

Retry quiz

**Recommended next topic:** Lexical Scope vs Dynamic Scope vs Scope Chain vs Closure — with tricky nested-function execution examples and V8 interview scenarios.
