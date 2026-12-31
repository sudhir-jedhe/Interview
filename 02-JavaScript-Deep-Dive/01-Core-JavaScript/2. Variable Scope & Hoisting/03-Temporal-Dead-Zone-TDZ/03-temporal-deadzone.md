# Temporal Dead Zone (TDZ) in JavaScript

## What is TDZ?

**Temporal Dead Zone (TDZ)** is the period between:

```javascript
{
  // TDZ starts

  let count = 10;

  // TDZ ends
}
```

and the point where the variable is initialized.

A variable declared with `let`, `const`, or `class`:

- Is **hoisted**
- Exists in memory
- Is **not initialized**
- Cannot be accessed

Accessing it before initialization throws:

```text
ReferenceError
```

---

## TDZ vs var

### var

```javascript
console.log(x);

var x = 10;
```

Output:

```text
undefined
```

Internal Behaviour:

```javascript
var x;

console.log(x);

x = 10;
```

---

### let

```javascript
console.log(x);

let x = 10;
```

Output:

```text
ReferenceError:
Cannot access 'x'
before initialization
```

Internal Behaviour:

```text
x is hoisted
↓
x remains uninitialized
↓
TDZ
↓
let x = 10
↓
TDZ ends
```

---

# Block Scope TDZ

```javascript
{
  console.log(age);

  let age = 30;
}
```

Output:

```text
ReferenceError
```

Because:

```text
Block Scope Created
↓
age exists
↓
age in TDZ
↓
console.log(age)
↓
ReferenceError
```

---

# Tricky Interview Question #1

```javascript
let x = 10;

function test() {
  console.log(x);

  let x = 20;
}

test();
```

<details><summary>Show Output</summary>


```text
ReferenceError
```


</details>

### Why?

```text
Function Scope Created
↓
Local x hoisted
↓
Local x enters TDZ
↓
console.log(x)
↓
ReferenceError
```

Many developers incorrectly answer:

```text
10
```

but the inner variable shadows the outer one.

---

# Tricky Interview Question #2

```javascript
var a = 10;

{
  console.log(a);

  let a = 20;
}
```

<details><summary>Show Output</summary>


```text
ReferenceError
```


</details>

### Why?

```text
Block Scope Created
↓
Inner a hoisted
↓
Inner a enters TDZ
↓
console.log(a)
↓
ReferenceError
```

---

# Function Parameter TDZ

## Example 1

```javascript
function demo(a = b, b = 10) {
  console.log(a, b);
}

demo();
```

<details><summary>Show Output</summary>


```text
ReferenceError
```


</details>

### Why?

Parameters are evaluated:

```text
Left → Right
```

Execution:

```text
Evaluate a = b
↓
b not initialized
↓
TDZ
↓
ReferenceError
```

---

## Example 2

```javascript
function demo(b = 10, a = b) {
  return [a, b];
}

console.log(demo());
```

<details><summary>Show Output</summary>


```javascript
[10, 10];
```


</details>

### Why?

```text
b initialized first
↓
a reads initialized b
```

---

## Example 3 (Favourite Interview Question)

```javascript
let x = 1;

function test(x = x) {
  console.log(x);
}

test();
```

<details><summary>Show Output</summary>


```text
ReferenceError
```

Most candidates answer:

```text
1
```

Wrong.

Execution:

```text
Parameter Scope Created
↓
Parameter x exists
↓
x still in TDZ
↓
x = x evaluated
↓
ReferenceError
```

The parameter `x` shadows the outer `x`.

---


</details>

# Class TDZ

```javascript
const user = new User();

class User {
  constructor() {
    this.name = "Sudhir";
  }
}
```

<details><summary>Show Output</summary>


```text
ReferenceError
```

Classes also participate in TDZ.

```text
Class hoisted
↓
Not initialized
↓
new User()
↓
ReferenceError
```

---


</details>

# TDZ in Real React Bugs

## React Bug #1

```jsx
function UserList() {
  const users = fetchUsers();

  const fetchUsers = () => [];

  return <div>{users.length}</div>;
}
```

<details><summary>Show Output</summary>


```text
ReferenceError
Cannot access
'fetchUsers'
before initialization
```


</details>

### Why?

Arrow functions assigned to `const` are subject to TDZ.

---

### Fix

```jsx
function UserList() {
  const fetchUsers = () => [];

  const users = fetchUsers();

  return <div>{users.length}</div>;
}
```

---

## React Bug #2

```jsx
function Dashboard() {
  const query = useQuery({
    queryFn: fetchUsers,
  });

  const fetchUsers = async () => {
    return api.getUsers();
  };
}
```

<details><summary>Show Output</summary>


```text
ReferenceError
```

Because:

```text
fetchUsers
used before initialization
```

---


</details>

## React Bug #3

```jsx
const value = createTheme();

const createTheme = () => ({
  mode: "dark",
});
```

<details><summary>Show Output</summary>


```text
ReferenceError
```

Very common during refactoring when developers convert:

```javascript
function createTheme() {}
```

to

```javascript
const createTheme = () => {};
```

---


</details>

# TDZ + Closures

## Example 1

```javascript
function createCounter() {
  return function () {
    return count;
  };

  let count = 0;
}
```

### Question

Will this throw?

<details><summary>Show Answer</summary>


```text
No
```


</details>

### Why?

```text
Function created
↓
count initialized
↓
Closure references count
↓
Function called later
```

```javascript
const counter = createCounter();

console.log(counter());
```

Output:

```text
0
```

---

## Example 2

```javascript
function createCounter() {
  const fn = () => count;

  console.log(fn());

  let count = 10;
}

createCounter();
```

<details><summary>Show Output</summary>


```text
ReferenceError
```


</details>

### Why?

```text
fn executes immediately
↓
count still in TDZ
↓
ReferenceError
```

---

## Example 3 (React)

```jsx
function App() {
  const handler = () => {
    console.log(config);
  };

  handler();

  const config = {
    theme: "dark",
  };
}
```

<details><summary>Show Output</summary>


```text
ReferenceError
```

The closure is created successfully.

The problem occurs because it executes before `config` initialization.

---


</details>

# Architect-Level Question

```javascript
let user = "Sudhir";

function Profile(name = user) {
  let user = "Admin";

  return name;
}

console.log(Profile());
```

<details><summary>Show Output</summary>


```text
Sudhir
```


</details>

### Why?

Execution:

```text
Parameter initialization starts
↓
Outer user resolved
↓
Parameters completed
↓
Function body starts
↓
Inner user enters TDZ
↓
Inner user initialized
```

The TDZ of the inner `user` starts only inside the function body.

---

# Senior Interview Summary

### What Interviewers Expect

✅ `let`, `const`, and `class` are hoisted

✅ They are not initialized immediately

✅ TDZ exists until declaration executes

✅ TDZ affects:

- Block scope
- Function scope
- Classes
- Default parameters

✅ TDZ can combine with:

- Closures
- Shadowing
- React hooks
- Arrow functions
- Nested scopes

---

# Perfect Architect Answer

> The Temporal Dead Zone is the period between scope creation and variable initialization for `let`, `const`, and `class` declarations. Although these declarations are hoisted, they remain uninitialized until execution reaches their declaration. Accessing them during this period throws a `ReferenceError`. TDZ commonly appears in React when arrow functions, hook callbacks, configuration objects, closures, or default parameters are referenced before initialization. Understanding TDZ requires understanding hoisting, lexical scope, closures, and parameter evaluation order.

1. TDZ Impact on React Hooks (Interview Summary)

TDZ is not a React concept, but it frequently appears when hooks reference variables, callbacks, or configuration objects before initialization. Variables declared with let and const are hoisted but remain inaccessible until initialization.

Common Hook-Related TDZ Bugs
Bug 1: useQuery
function Users() {

const query = useQuery({
queryFn: fetchUsers
});

const fetchUsers = async () => {
return api.getUsers();
};
}

Result
ReferenceError
Cannot access 'fetchUsers'
before initialization

Fix
function Users() {

const fetchUsers = async () => {
return api.getUsers();
};

const query = useQuery({
queryFn: fetchUsers
});
}

Bug 2: useEffect
function App() {

useEffect(() => {
loadData();
}, []);

const loadData = () => {
console.log("loaded");
};
}

Result
ReferenceError

Why?
Render Starts
↓
useEffect callback created
↓
loadData in TDZ
↓
ReferenceError

Bug 3: useMemo
const config = useMemo(
() => createConfig(),
[]
);

const createConfig = () => ({
theme: "dark"
});

Output:

ReferenceError

Senior Interview Takeaway

A common React TDZ rule:

Function declarations can usually be used before they appear in the file, but arrow functions assigned to const cannot. TDZ-related React bugs often occur during refactoring when function declarations are converted to arrow functions.

1. TDZ + Closures (Advanced Examples)

Many developers misunderstand the relationship between closures and TDZ.

A closure does not automatically cause a TDZ error.

The timing of execution matters.

Example 1: Closure Executes After TDZ
function createUser() {

const getName = () => name;

let name = "Sudhir";

return getName;
}

const fn = createUser();

console.log(fn());

Output
Sudhir

Why?
Closure created
↓
name initialized
↓
Function returned
↓
Closure invoked later

TDZ already ended.

Example 2: Closure Executes During TDZ
function createUser() {

const getName = () => name;

console.log(
getName()
);

let name = "Sudhir";
}

createUser();

Output
ReferenceError

Why?
Closure executes
↓
name still in TDZ
↓
ReferenceError

Example 3: Nested Closure
let name = "Global";

function outer() {

const getName =
() => name;

let name = "Local";

return getName;
}

const fn = outer();

console.log(fn());

Output
Local

Because:

Closure references local name
↓
name initialized
↓
Function executed later

Example 4: React Closure Bug
function App() {

const handleClick =
() => {

      console.log(
        config.theme
      );

    };

handleClick();

const config = {
theme: "dark"
};
}

Output
ReferenceError

The closure exists.

The problem is:

closure executes
before config initializes

Example 5 (Architect Level)
function test() {

const fn1 =
() => value;

let value = 10;

const fn2 =
() => value;

value = 20;

console.log(fn1());
console.log(fn2());
}

test();

Output
20
20

Why?

Closures store a reference to the variable, not a snapshot of its value.

This tests:

Closures
Lexical Scope
TDZ
Variable References

1. Common TDZ Interview Pitfalls

These are the mistakes that candidates frequently make.

Pitfall #1
Wrong Assumption
let is not hoisted.

Correct Answer
let is hoisted
but not initialized.

TDZ only exists because hoisting occurs.

Pitfall #2
Wrong Answer
let x = 10;

function test() {
console.log(x);

let x = 20;
}

Many answer:

10

Actual answer:

ReferenceError

because the inner x shadows the outer one.

Pitfall #3

Function Parameters

function demo(
a = b,
b = 10
) {}

demo();

Many answer:

a = 10

Actual answer:

ReferenceError

because parameters are initialized left-to-right and b is still in TDZ.

Pitfall #4
let x = 1;

function test(
x = x
) {}

test();

Many answer:

1

Actual:

ReferenceError

because the parameter x shadows the outer variable and is still in TDZ.

Pitfall #5

Assuming Closures Ignore TDZ

Wrong:

Closures bypass TDZ.

Correct:

Closures obey TDZ.

The important factor is when the closure executes.

Pitfall #6

Arrow Function vs Function Declaration

Works
sayHello();

function sayHello() {
console.log("Hi");
}

Fails
sayHello();

const sayHello = () => {
console.log("Hi");
};

Output:

ReferenceError

Very common in React projects.

Architect-Level One-Liner

TDZ bugs usually appear when developers confuse hoisting with initialization. In React, the most common sources are arrow functions, hook callbacks, memoized values, configuration objects, and default parameter evaluation. With closures, the key question is not whether a variable is captured but whether the closure executes before or after the variable leaves its Temporal Dead Zone.

********************

# **2.4.4 Temporal Dead Zone (TDZ) – Senior JavaScript & React Interview Preparation**

Your notes cover the important TDZ scenarios. The next step is to understand the execution details, correct a few misleading explanations, and connect them to real React debugging scenarios.

There are several important interview traps in this material.

## **1. Important corrections to your notes**

### **Correction 1: TDZ does not end simply when execution reaches the declaration line**

Consider:

```
let value = value + 10;
```

<details><summary>Show Output</summary>


```
ReferenceError
```

Why?

1. The binding `value` exists.
2. It is uninitialized.
3. JavaScript evaluates the right-hand side first.
4. The right-hand side tries to read `value`.
5. The read fails because the binding is still in TDZ.

The binding becomes initialized only after its initializer has been evaluated successfully.


</details>

### **Correction 2: Your **`useEffect`** example does not throw a TDZ error**

Your example:

```
function App() {
  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    console.log("loaded");
  };
}
```

**Actual result: Works.**

Why?

- During rendering, JavaScript creates the callback passed to `useEffect`.
- Creating the callback does not execute its body.
- `loadData` is initialized before rendering finishes.
- React executes the effect after the component commits.

Compare this with:

```
function App() {
  useEffect(() => {
    loadData();
  }, []);

  loadData(); // ReferenceError

  const loadData = () => {
    console.log("loaded");
  };

  return <div>Dashboard</div>;
}
```

Here, `loadData()` executes immediately while the binding is still in TDZ.

**Interview takeaway:** Creating a closure does not necessarily access its captured variables. Executing the closure does.

### **Correction 3: The **`useQuery`** example depends on when the callback is evaluated**

```
function Users() {
  const query = useQuery({
    queryFn: fetchUsers,
  });

  const fetchUsers = async () => {
    return api.getUsers();
  };

  return <div>Users</div>;
}
```

**Result: ReferenceError.**

The expression `fetchUsers` is evaluated immediately when the options object is constructed. It does not matter that the query function might execute later.

Correct:

```
function Users() {
  const fetchUsers = async () => {
    return api.getUsers();
  };

  const query = useQuery({
    queryFn: fetchUsers,
  });

  return <div>Users</div>;
}
```

### **Correction 4: The first closure example contains unreachable code**

Your example:

```
function createCounter() {
  return function () {
    return count;
  };

  let count = 0;
}
```

The `let count = 0` statement is never executed because the function returns first.

Therefore:

```
const counter = createCounter();

console.log(counter()); // ReferenceError
```

The closure captures the binding, but that binding was never initialized.

A correct version:

```
function createCounter() {
  let count = 0;

  return function () {
    return count;
  };
}

const counter = createCounter();

console.log(counter()); // 0
```

This distinction is especially important in senior-level interviews.

## **2. React Hooks – TDZ scenarios**

Common interview scenarios for senior React developers

### **Scenario 1: useEffect and function declaration**

```
function Dashboard() {
  useEffect(() => {
    loadData();
  }, []);

  function loadData() {
    console.log("Data loaded");
  }

  return <div>Dashboard</div>;
}
```

<details><summary>Show Output</summary>


```
Data loaded
```

A function declaration is initialized during scope setup and can normally be called before its textual declaration.


</details>

### **Scenario 2: useEffect and const arrow function**

```
function Dashboard() {
  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    console.log("Data loaded");
  };

  return <div>Dashboard</div>;
}
```

<details><summary>Show Output</summary>


```
Data loaded
```

This also works because the effect callback executes after the component's render has completed.


</details>

### **Scenario 3: useMemo**

```
function App() {
  const config = useMemo(
    () => createConfig(),
    []
  );

  const createConfig = () => ({
    theme: "dark",
  });

  return <div>{config.theme}</div>;
}
```

<details><summary>Show Output</summary>


```
ReferenceError
```

Why?

`useMemo` invokes its calculation function during rendering when it needs to calculate the initial value. At that point, `createConfig` is still uninitialized.

Correct:

```
function App() {
  const createConfig = () => ({
    theme: "dark",
  });

  const config = useMemo(
    () => createConfig(),
    []
  );

  return <div>{config.theme}</div>;
}
```


</details>

### **Scenario 4: useCallback**

```
function App() {
  const handler = useCallback(() => {
    console.log(userId);
  }, []);

  const userId = 101;

  return <button onClick={handler}>Click</button>;
}
```

**Output:** Works when the button is clicked after rendering.

The callback is created during rendering, but its body executes later.

### **Scenario 5: Hook dependency array**

```
function App() {
  const result = useMemo(() => userId * 2, [userId]);

  const userId = 10;

  return <p>{result}</p>;
}
```

<details><summary>Show Output</summary>


```
ReferenceError
```

Both the calculation expression and dependency array are evaluated during rendering. The `userId` binding is still in TDZ.

Correct:

```
function App() {
  const userId = 10;

  const result = useMemo(
    () => userId * 2,
    [userId]
  );

  return <p>{result}</p>;
}
```


</details>

## **3. Advanced JavaScript interview questions**

### **Question 1: What is the output?**

```
let value = 100;

function test() {
  console.log(typeof value);

  let value = 200;
}

test();
```

Answer: ReferenceError

The local `value` shadows the global `value` from the beginning of the function's lexical scope. `typeof` does not bypass TDZ.

### **Question 2: What is the output?**

```
function test() {
  const getValue = () => value;

  let value = 10;

  value = 20;

  return getValue();
}

console.log(test());
```

Answer: 20

The closure accesses the same lexical binding, not a snapshot of the original value.

### **Question 3: What is the output?**

```
let user = "Global";

function test(name = user) {
  let user = "Local";
  return name;
}

console.log(test());
```

Answer: Global

Default parameter initializers are evaluated in the parameter environment before the function body executes. The body-level `user` does not shadow the outer binding for this initializer.

### **Question 4: What is the output?**

```
const result = (() => {
  console.log(value);

  var value = 10;

  return value;
})();

console.log(result);
```

Answer: undefined, then 10

`var` is initialized to `undefined` during variable environment setup. It does not have a TDZ.

### **Question 5: What is the output?**

```
{
  const print = () => console.log(message);

  let message = "Hello";

  print();
}
```

Answer: Hello

The closure is created before initialization, but it executes after initialization.

## **4. Senior-level practical scenario: React refactoring**

**Interviewer:** Your team has converted several function declarations into arrow functions during a code-quality refactoring. After deployment, the application starts throwing `ReferenceError` during component rendering. How would you investigate?

**Suggested answer:**

I would first identify whether the error is caused by accessing a lexical binding before initialization.

I would specifically inspect:

1. Functions converted from declarations to `const` arrow functions.
2. Configuration objects that reference functions declared later.
3. `useMemo` calculations and dependency arrays.
4. Hook options that evaluate callbacks immediately.
5. Circular module dependencies that can expose uninitialized lexical exports.

For example:

```
// Previously
function createConfig() {
  return { theme: "dark" };
}

// After refactoring
const config = createConfig();

const createConfig = () => ({
  theme: "dark",
});
```

The refactored version throws a `ReferenceError`.

I would move the function declaration above its usage or restore a function declaration where appropriate. I would also add tests around module initialization and component rendering to prevent regressions.

## **5. TDZ vs Hoisting – final comparison**

| Declaration          | Hoisted? | Initialized during setup? | TDZ? |
| -------------------- | -------- | ------------------------- | ---- |
| `var`                | Yes      | `undefined`               | No   |
| `let`                | Yes      | No                        | Yes  |
| `const`              | Yes      | No                        | Yes  |
| `class`              | Yes      | No                        | Yes  |
| Function declaration | Yes      | Function object           | No   |

Remember: this is a conceptual summary of JavaScript's environment and binding initialization rules, not a claim about a particular engine's physical memory layout.

## **6. Interview-ready architect answer**

> The Temporal Dead Zone is the period between entering a lexical scope and initializing a `let`, `const`, or `class` binding. These declarations are hoisted in the sense that their bindings are created before execution reaches their declaration, but they remain uninitialized until the declaration is evaluated.
>
> In real-world React applications, TDZ errors commonly occur when developers access arrow functions, configuration variables, or memoized values before initialization. A particularly important distinction is that creating a closure does not necessarily access its captured variables; the error occurs if the closure executes while the referenced binding is still in TDZ.
>
> I also consider default parameter evaluation order, lexical shadowing, and module initialization when debugging these issues.

## **7. Quick revision checklist**

- `let`, `const`, and `class` have TDZ.
- `var` is initialized to `undefined`.
- Function declarations can generally be called before their textual declaration.
- Arrow functions assigned to `const` cannot be accessed before initialization.
- Default parameters are evaluated left to right.
- Closures capture bindings, not snapshots.
- A closure can be created during TDZ but must not access an uninitialized binding.
- `useEffect` callbacks generally execute after rendering.
- `useMemo` calculations execute during rendering.
- Hook arguments and dependency arrays are evaluated during rendering.
- TDZ is JavaScript behavior, not React behavior.

## **8. Test yourself – senior interview quiz**

**TDZ knowledge check**

5/5 answered

**1. What happens when a closure is created before a let variable is initialized, but called afterward?**

ReferenceError immediately

It works if the variable has been initialized before the call

It returns undefined

**Incorrect**

Creating the closure does not read the captured variable. The later call reads its initialized binding.

**2. What happens in this code: useEffect(() => loadData(), []); const loadData = () => {};**

ReferenceError during render

It works because the effect executes after render

It always throws TypeError

**Correct**

The effect callback is created during render and invoked later, after loadData has been initialized.

**3. What happens when useMemo(() => createConfig(), []) appears before const createConfig = () => ({});?**

It works because useMemo is deferred

ReferenceError during initial rendering

It returns undefined

**Incorrect**

The useMemo calculation runs during rendering, before createConfig is initialized.

**4. Why does function test(x = x) {} throw when called without arguments?**

The outer x is unavailable globally

The parameter x shadows the outer binding and reads itself before initialization

Default parameters are evaluated after the function body

**Correct**

The parameter binding exists but is uninitialized while its own default initializer is evaluated.

**5. What does a closure capture?**

A snapshot of the variable's value

A reference to the lexical binding

A copy of the entire execution context

**Incorrect**

Closures retain access to lexical bindings, so they observe subsequent assignments to those bindings.

# **2/5 correct**

Retry quiz
