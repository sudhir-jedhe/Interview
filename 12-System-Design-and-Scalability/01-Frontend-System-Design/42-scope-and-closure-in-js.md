# **Scope and Closure in JavaScript**

These are two important JavaScript concepts frequently asked in Senior React Developer interviews.

## **1. What is Scope in JavaScript?**

**Scope defines where a variable or function can be accessed in your code.**

JavaScript has three main types of scope:

1. Global Scope
2. Function Scope
3. Block Scope

### **A. Global Scope**

A variable declared outside any function or block is globally accessible (subject to the execution environment).

```javascript
const username = "Sudhir";

function displayUser() {
  console.log(username);
}

displayUser(); // Sudhir

console.log(username); // Sudhir
```

**Real-world use:** Shared application configuration or constants.

### **B. Function Scope**

Variables declared inside a function are accessible only within that function.

```javascript
function calculateTotal() {
  const price = 100;
  const tax = 10;

  console.log(price + tax); // 110
}

calculateTotal();

console.log(price); // ReferenceError
```

**Important:** `var`, `let`, and `const` declared inside a function are function-scoped in terms of accessibility.

### **C. Block Scope**

Variables declared using `let` and `const` inside `{}` are accessible only within that block.

```javascript
if (true) {
  let age = 30;
  const name = "Sudhir";
  var city = "Pune";
}

console.log(age);  // ReferenceError
console.log(name); // ReferenceError
console.log(city); // Pune
```

**Interview point:**

- `var` → Function scoped.
- `let` → Block scoped.
- `const` → Block scoped.

### **Scope comparison**

| Feature                     | var                           | let                       | const                     |
| --------------------------- | ----------------------------- | ------------------------- | ------------------------- |
| Function scoped             | Yes                           | Yes, when inside function | Yes, when inside function |
| Block scoped                | No                            | Yes                       | Yes                       |
| Reassignment                | Yes                           | Yes                       | No                        |
| Redeclaration in same scope | Yes                           | No                        | No                        |
| Hoisting                    | Yes, initialized as undefined | Yes, TDZ                  | Yes, TDZ                  |

## **2. What is Closure in JavaScript?**

**A closure is created when an inner function remembers and accesses variables from its outer function's scope, even after the outer function has finished executing.**

Let's understand with an example.

```javascript
function outerFunction() {
  let count = 0;

  function innerFunction() {
    count++;
    console.log(count);
  }

  return innerFunction;
}

const counter = outerFunction();

counter(); // 1
counter(); // 2
counter(); // 3
```

**What happens internally?**

1. `outerFunction()` executes.
2. It creates a variable called `count`.
3. It creates `innerFunction()`.
4. The inner function is returned and stored in `counter`.
5. `outerFunction()` finishes execution.
6. However, `innerFunction()` still has access to its outer lexical environment.
7. Every time `counter()` executes, it updates the same `count` variable.

Key concept

 The closure preserves access to the outer variable, not a frozen copy of its value.

## **3. Real-world closure examples**

### **Example 1: Data privacy**

Closures can be used to create private variables.

```javascript
function createBankAccount(initialBalance) {
  let balance = initialBalance;

  return {
    deposit(amount) {
      balance += amount;
      return balance;
    },

    withdraw(amount) {
      if (amount > balance) {
        return "Insufficient balance";
      }

      balance -= amount;
      return balance;
    },

    getBalance() {
      return balance;
    }
  };
}

const account = createBankAccount(10000);

account.deposit(2000);
console.log(account.getBalance()); // 12000

account.withdraw(3000);
console.log(account.getBalance()); // 9000

console.log(account.balance); // undefined
```

Here, `balance` cannot be accessed directly from outside the function.

### **Example 2: Function factory**

Closures allow us to create reusable functions with different configurations.

```javascript
function multiplyBy(multiplier) {
  return function (number) {
    return number * multiplier;
  };
}

const double = multiplyBy(2);
const triple = multiplyBy(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15
```

The returned functions remember their respective `multiplier` values.

### **Example 3: React useState connection**

React hooks use concepts related to closures.

```javascript
function Counter() {
  const [count, setCount] = React.useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <button onClick={handleClick}>
      Count: {count}
    </button>
  );
}
```

The `handleClick` function closes over the `count` value from the render in which it was created.

**Important React interview scenario: stale closure**

```javascript
function Counter() {
  const [count, setCount] = React.useState(0);

  function handleClick() {
    setTimeout(() => {
      console.log(count);
    }, 3000);
  }

  return (
    <>
      <p>{count}</p>
      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>
      <button onClick={handleClick}>
        Log after 3 seconds
      </button>
    </>
  );
}
```

If you click "Log after 3 seconds" and then increment the counter, the timeout logs the `count` value captured when `handleClick` was called, not necessarily the latest value.

One solution when you need the latest value is `useRef`:

```javascript
function Counter() {
  const [count, setCount] = React.useState(0);
  const countRef = React.useRef(count);

  React.useEffect(() => {
    countRef.current = count;
  }, [count]);

  function handleClick() {
    setTimeout(() => {
      console.log(countRef.current);
    }, 3000);
  }

  return (
    <>
      <p>{count}</p>
      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>
      <button onClick={handleClick}>
        Log latest count
      </button>
    </>
  );
}
```

## **4. Difference between Scope and Closure**

| Scope                                | Closure                                                           |
| ------------------------------------ | ----------------------------------------------------------------- |
| Determines variable accessibility.   | Preserves access to outer variables.                              |
| Defines where variables can be used. | Allows inner functions to access outer variables.                 |
| Applies to variables and functions.  | Involves functions and lexical environments.                      |
| Exists during normal code execution. | Occurs when a function retains access to its lexical environment. |

## **5. Important Senior JavaScript Interview Questions**

Try answering these scenarios:

**Question 1. What will be the output?**

JavaScript

var a = 10;\
function test() {\
  var a = 20;\
  console.log(a);\
}\
test();\
console.log(a);

<details><summary>Show Answer</summary>


20, then 10. The local function variable shadows the global variable.

Hide answer


</details>

**Question 2. What will be the output?**

JavaScript

function outer() {\
  let x = 10;\
  return function inner() {\
    console.log(x);\
  };\
}\
const fn = outer();\
fn();

<details><summary>Show Answer</summary>


10\. The returned function retains access to the outer lexical environment.

Hide answer


</details>

**Question 3. What will be the output?**

JavaScript

for (var i = 0; i < 3; i++) {\
  setTimeout(() => console.log(i), 1000);\
}

<details><summary>Show Answer</summary>


3, 3, 3. All callbacks share the same function-scoped variable i.

Hide answer


</details>

**Question 4. How can you fix the previous example?**

JavaScript

for (let i = 0; i < 3; i++) {\
  setTimeout(() => console.log(i), 1000);\
}

<details><summary>Show Answer</summary>


0, 1, 2. let creates a new per-iteration binding for the loop variable.

Hide answer

**Interview tip:** Remember these two statements:

- **Scope:** Where can I access this variable?
- **Closure:** How can this function still access variables from its outer scope, even after that outer function has finished executing?

Because of **closures**. In JavaScript, a function doesn't just carry its code—it also retains a live reference to the **lexical environment** (scope chain) in which it was created. Even after the outer function returns and its execution frame is popped off the call stack, any outer variables still referenced by the inner function stay alive on the heap so the inner function can keep reading or updating them.


</details>

---

## Minimal Example

```ts
function createCounter(initial = 0) {
  let count = initial; // lives in createCounter's lexical environment

  return function increment() {
    count += 1;
    return count;
  };
}

const counterA = createCounter(10);
const counterB = createCounter(0);

counterA(); // 11
counterA(); // 12
counterB(); // 1  (independent closure instance)

```

Each invocation of `createCounter` creates a **separate** lexical environment. `counterA` and `counterB` do not share `count`.

---

## How It Actually Works Under the Hood

1. **Creation time (lexical, not call time):** Which outer variables a function can access is determined by *where the function is written in source code*, not where it is later invoked.
2. **Heap retention vs. call stack:** Local primitives/references normally vanish when a frame exits, *unless* an escaping inner function captures them. The JS engine keeps those captured bindings alive in a closure/context object.
3. **Live bindings, not snapshots:** The inner function holds a reference to the variable binding—not a copied value at creation time. Mutations inside or outside the closure are visible to subsequent calls.
4. **Loop gotcha (`var` vs. `let`):** `var` is function-scoped (one shared binding across iterations), whereas `let`/`const` create a fresh lexical binding per loop iteration.

---

## Senior React Architecture Implications

- **Stale closures in hooks:** `useEffect`, `useCallback`, or event listeners that omit dependencies capture an older render's props/state binding. Pass functional updaters (`setState(prev => ...)`) or refs when async callbacks need the latest value.
- **Memory retention hazards:** A long-lived closure (e.g., a global listener, `BroadcastChannel` handler, or `AbortController` callback) that captures a large object or detached DOM node prevents garbage collection until the closure itself is released.
- **Encapsulation & factories:** Closures back module-private state, abortable request coordinators, and memoized selectors—just keep captured payloads small and explicit.

This happens because of **Lexical Environment and Closure** in JavaScript.

JavaScript does not immediately destroy the outer function's variables when the function finishes if an inner function still needs access to them.

Let's understand step by step.

## **1. Example**

```javascript
function outer() {
  let count = 10;

  function inner() {
    console.log(count);
  }

  return inner;
}

const myFunction = outer();

myFunction(); // 10
```

You might wonder:

**If **`outer()`** has finished executing, how can **`inner()`** still access **`count`**?**

## **2. What happens internally?**

1. **Step 1: Outer function executes**

   ```javascript
   function outer() {
     let count = 10;
     // ...
   }
   ```

   JavaScript creates a lexical environment containing `count = 10`.
2. **Step 2: Inner function is created**

   ```javascript
   function inner() {
     console.log(count);
   }
   ```

   The inner function is created with access to its surrounding lexical environment.
3. **Step 3: Inner function is returned**

   ```javascript
   return inner;
   ```

   We store the returned function in `myFunction`.
4. **Step 4: Outer function finishes**

   ```javascript
   const myFunction = outer();
   ```

   The outer function's execution context is removed from the call stack.

   However, its lexical environment remains reachable because the returned function still references it.
5. **Step 5: Inner function executes**

   ```javascript
   myFunction(); // 10
   ```

   JavaScript looks for `count` in the inner function's scope and then its outer lexical environment. It finds `count = 10`.

## **3. Visual understanding**

**Global Scope**

`myFunction = inner`

references returned function

Closure

**Outer lexical environment**

`count = 10`

**Inner function**

`console.log(count)`

Still has access to count

## **4. Important: Does JavaScript keep every outer variable forever?**

No.

JavaScript uses garbage collection.

- If an outer variable is still reachable through a closure, it remains available.
- If nothing can access the variable or its environment anymore, it can be garbage-collected.

## **5. Senior React interview connection**

Consider this React example:

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  return <button onClick={increment}>Increment</button>;
}
```

Here, `increment` closes over the `count` value from the render in which that function was created.

Every React render creates a new function and a new closure with that render's values.

**Remember this interview answer:**

"A closure works because JavaScript functions retain access to their lexical environment. When an inner function is returned or otherwise remains reachable, the variables it references from the outer scope remain accessible even after the outer function has completed. JavaScript's garbage collector preserves reachable environments and cleans up those that are no longer reachable."

This is the key mechanism behind closures, data privacy, function factories, callbacks, and React stale-closure scenarios.
