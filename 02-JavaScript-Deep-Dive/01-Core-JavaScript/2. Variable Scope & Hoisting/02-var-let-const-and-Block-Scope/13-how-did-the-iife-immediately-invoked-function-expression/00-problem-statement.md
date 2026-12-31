Before block-scoped `let` was introduced in ES6, developers used **Immediately Invoked Function Expressions (IIFEs)** to manually construct a new lexical scope for each loop iteration.

Because `var` only respects **function scope**, wrapping the loop body inside an immediately invoked function forced the engine to allocate a distinct stack frame (and closure environment) for each iteration.

---

### The Problem in ES5 (Shared Scope)

With `var`, every callback shares the exact same variable `i` in the parent function/global scope:

```javascript
for (var i = 0; i < 3; i++) {
  setTimeout(function() {
    console.log(i); // All closures point to the same outer `i`
  }, 100);
}
// Logs: 3, 3, 3

```

---

### The IIFE Solution (Per-Iteration Scope)

By wrapping the asynchronous callback in an IIFE and passing `i` as an argument, JavaScript **binds the argument by value** to the function parameter `j`.

```javascript
for (var i = 0; i < 3; i++) {
  (function(j) {
    // `j` is a brand-new local variable inside this function's scope
    setTimeout(function() {
      console.log(j);
    }, 100);
  })(i); // Pass the current value of `i` (0, then 1, then 2)
}
// Logs: 0, 1, 2

```

---

### How It Works in Memory

Each iteration invokes the outer IIFE immediately, producing an isolated lexical environment record that gets captured by the inner timer callback:

```
[ Global / Outer Scope: var i = 3 ]
       │
       ├─► IIFE Scope 0: [ j = 0 ] ◄── Captured by Closure 0 (logs 0)
       │
       ├─► IIFE Scope 1: [ j = 1 ] ◄── Captured by Closure 1 (logs 1)
       │
       └─► IIFE Scope 2: [ j = 2 ] ◄── Captured by Closure 2 (logs 2)

```

1. **Iteration 0 (`i = 0`):** The IIFE runs with `0`. The parameter `j` is created and initialized to `0`. The `setTimeout` closure captures this specific activation record.
2. **Iteration 1 (`i = 1`):** The IIFE runs with `1`. A **new function execution context** is pushed onto the call stack with its own independent `j = 1`.
3. **Iteration 2 (`i = 2`):** Another independent context is created with `j = 2`.

When the timers finally fire after 100ms, each closure inspects its own preserved lexical environment and reads its respective `j` value.

---

### Alternative ES5 Variations

Developers also used two related patterns to achieve the same result:

#### 1. Function Factory / Currying

```javascript
function makeHandler(capturedIndex) {
  return function() {
    console.log(capturedIndex);
  };
}

for (var i = 0; i < 3; i++) {
  setTimeout(makeHandler(i), 100);
}

```

#### 2. Passing Arguments to `setTimeout`

```javascript
for (var i = 0; i < 3; i++) {
  // `setTimeout` passes additional arguments directly to the callback function
  setTimeout(function(capturedIndex) {
    console.log(capturedIndex);
  }, 100, i);
}

```

---

### Comparison: ES5 IIFE vs. ES6 `let`

| Feature               | ES5 (IIFE + `var`)                                    | ES6 (`let`)                                      |
| --------------------- | ----------------------------------------------------- | ------------------------------------------------ |
| **Mechanism**         | Creates a new function call stack frame per iteration | Spec invokes `CreatePerIterationEnvironment`     |
| **Syntax Overhead**   | Verbose wrapper function boilerplate                  | Built into `for (let i = 0; ...)` syntax         |
| **Engine Allocation** | Full function object execution context                | Declarative environment record (optimized by V8) |

# **JavaScript IIFE Pattern – How ES5 Replicated Per-Iteration Scope**

This is an important senior JavaScript interview topic because it connects **function scope, closures, execution contexts, lexical environments, and asynchronous callbacks**.

Before ES6 introduced `let` and `const`, developers commonly used Immediately Invoked Function Expressions (IIFEs) to solve the classic `var` loop closure problem.

The key concept:

**An IIFE creates a new function execution context for every invocation. Passing the current loop value as an argument creates a separate parameter binding that the inner callback can capture.**

## **1. The problem: Shared **`var`** binding**

Consider this ES5 code:

```
for (var i = 0; i < 3; i++) {
  setTimeout(function () {
    console.log(i);
  }, 100);
}
```

<details><summary>Show Output</summary>


```
3
3
3
```

Why?

1. `var` creates one shared binding for `i`.
2. Each callback closes over that same binding.
3. The loop completes before the timer callbacks execute.
4. By then, `i` has become `3`.
5. Every callback reads the current value of the same binding.


</details>

## **2. Solution: Using an IIFE**

```
for (var i = 0; i < 3; i++) {
  (function (j) {
    setTimeout(function () {
      console.log(j);
    }, 100);
  })(i);
}
```

<details><summary>Show Output</summary>


```
0
1
2
```


</details>

### **How does it work?**

Let's break down this syntax:

```
(function (j) {
  // Function body
})(i);
```

There are two important operations:

- `(function (j) {})` creates a function expression.
- `(i)` immediately invokes that function and passes the current value of `i`.

Each invocation creates a new function execution context with its own parameter binding.

| IIFE invocation | Argument passed | Local parameter |
| --------------- | --------------- | --------------- |
| First           | `0`             | `j = 0`         |
| Second          | `1`             | `j = 1`         |
| Third           | `2`             | `j = 2`         |

The inner `setTimeout` callback closes over its own `j`.

## **3. Visualizing the execution**

**Shared outer variable**

**Outer scope**

# **i = 3**

One shared var binding after the loop finishes.

Three separate IIFE invocations

IIFE 1

**j = 0**

Timer 1 captures j

IIFE 2

**j = 1**

Timer 2 captures j

IIFE 3

**j = 2**

Timer 3 captures j

Timer outputs: 0, 1, 2

**Important technical detail:** JavaScript passes the primitive number value into the function parameter. It does not pass the outer variable itself. Each invocation gets a distinct parameter binding.

The execution context is removed from the call stack when the IIFE returns, but its lexical environment remains reachable because the timer callback closes over `j`.

## **4. Alternative ES5 solutions**

