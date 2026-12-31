### **Approach 3: Using **`bind()`

```
for (var i = 0; i < 3; i++) {
  setTimeout(
    console.log.bind(null, i),
    100
  );
}
```

<details><summary>Show Output</summary>


```
0
1
2
```

`bind()` creates a new function with the current argument value preconfigured.


</details>

## **5. ES5 IIFE vs. ES6 **`let`

Modern JavaScript provides a simpler solution.

**ES5 approach:**

```
for (var i = 0; i < 3; i++) {
  (function (j) {
    setTimeout(function () {
      console.log(j);
    }, 100);
  })(i);
}
```

**ES6 approach:**

```
for (let i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 100);
}
```

| Feature                 | IIFE + `var`                      | `let`                           |
| ----------------------- | --------------------------------- | ------------------------------- |
| Scope mechanism         | Function scope                    | Block scope                     |
| New binding             | Function parameter per invocation | Per-iteration loop binding      |
| Closure                 | Captures parameter                | Captures iteration binding      |
| Syntax                  | More verbose                      | Concise                         |
| Specification mechanism | Function invocation               | `CreatePerIterationEnvironment` |
| Modern recommendation   | Usually unnecessary               | Preferred                       |

## **6. Tricky interview questions**

### **Q1. Does an IIFE create a new execution context?**

Yes. Every function invocation creates a new function execution context with its own local bindings and parameter values.

### **Q2. Why does passing **`i`** as an argument solve the problem?**

Because the function parameter receives the current primitive value. Each invocation creates a separate parameter binding, so the inner callback does not depend on the changing outer `i`.

### **Q3. Does an IIFE copy the entire outer execution context?**

No. It creates its own function execution context. It can still access outer variables through the lexical scope chain.

### **Q4. What happens if we use an IIFE but don't pass **`i`**?**

Consider:

```
for (var i = 0; i < 3; i++) {
  (function () {
    setTimeout(function () {
      console.log(i);
    }, 100);
  })();
}
```

Output:

```
3
3
3
```

The IIFE creates a new scope, but the callback still accesses the outer shared `i`. Creating a function scope alone is insufficient; we must capture the current value in a local binding.

### **Q5. Does an IIFE always create a closure?**

Not necessarily. An IIFE creates a function execution context, but a closure is relevant when a function retains access to bindings from its surrounding lexical environment. In our example, the inner timer callback does exactly that.

### **Q6. Can we use an arrow function for an IIFE?**

Yes, in modern JavaScript:

```
for (var i = 0; i < 3; i++) {
  ((j) => {
    setTimeout(() => console.log(j), 100);
  })(i);
}
```

However, arrow functions were introduced in ES6, so this is not an ES5-compatible solution.

### **Q7. Why was the IIFE pattern popular before ES6?**

Because JavaScript originally lacked block-scoped `let` and `const`. Developers used function scope to isolate variables and prevent accidental sharing between loop iterations.

### **Q8. Is IIFE still useful in modern React applications?**

Yes, but less frequently. It can still be useful for isolated initialization, module-style encapsulation in older scripts, and creating local scopes. For loop closure problems, `let` is usually simpler.

## **7. Real-world React scenario**

Imagine rendering a list of account actions in an older JavaScript implementation.

```
var accounts = ["Savings", "Current", "Investment"];

for (var i = 0; i < accounts.length; i++) {
  (function (account) {
    document
      .getElementById(account)
      .addEventListener("click", function () {
        console.log("Selected:", account);
      });
  })(accounts[i]);
}
```

Each event handler captures its own account name.

Without the IIFE, if the callback referred to `accounts[i]`, it could access an out-of-range index when the user clicks later.

In modern React, we would generally avoid manually attaching DOM listeners and use event handlers directly:

```
function AccountList() {
  const accounts = ["Savings", "Current", "Investment"];

  return (
    <div>
      {accounts.map((account) => (
        <button
          key={account}
          onClick={() => console.log("Selected:", account)}
        >
          {account}
        </button>
      ))}
    </div>
  );
}
```

React's event handlers close over the relevant `account` value from the render that created them.

## **8. Practical coding challenges**

Predict the output before revealing the answers.

**IIFE and closure quiz**

5/5 answered

**1. What is printed?**

for (var i = 0; i < 3; i++) {\
  (function(j) {\
    console.log(j);\
  })(i);\
}

3, 3, 3

0, 1, 2

undefined, undefined, undefined

Incorrect

\
**0, 1, 2**

Each IIFE invocation receives the current value of i as its own parameter j.

**2. What is printed?**

for (var i = 0; i < 3; i++) {\
  (function() {\
    setTimeout(() => console.log(i), 10);\
  })();\
}

0, 1, 2

3, 3, 3

ReferenceError

Correct

\
**3, 3, 3**

The IIFE does not capture i in a local parameter. Every callback still reads the shared outer binding.

**3. What is printed?**

for (var i = 0; i < 3; i++) {\
  (function(j) {\
    setTimeout(() => {\
      j++;\
      console.log(j);\
    }, 10);\
  })(i);\
}

0, 1, 2

1, 2, 3

3, 3, 3

Correct

\
**1, 2, 3**

Each callback modifies its own captured parameter binding, initially 0, 1, and 2.

**4. What is printed?**

function create(x) {\
  return function() { return x; };\
}\
var a = create(10);\
var b = create(20);\
console.log(a(), b());

10, 20

20, 20

undefined, undefined

Incorrect

\
**10, 20**

Each create invocation has its own parameter binding.

**5. What is printed?**

for (var i = 0; i < 2; i++) {\
  setTimeout(function(x) {\
    console.log(x);\
  }, 10, i);\
}

2, 2

0, 1

undefined, undefined

Correct

\
**0, 1**

setTimeout passes the supplied extra argument to the callback when it executes.

Check answers

# **3/5 correct**

Reset

## **9. Interview-ready answer**

If the interviewer asks, "How did developers solve the `var` loop closure problem before ES6?", answer:

> Before ES6 introduced block-scoped variables, JavaScript developers commonly used IIFEs to create a separate function scope for every loop iteration. They passed the current loop value as an argument to the IIFE, which initialized a new local parameter for each invocation. An inner callback then closed over that parameter, preserving the iteration-specific value even when it executed asynchronously later. ES6 simplified this using `let` and the specification's `CreatePerIterationEnvironment` mechanism.

## **10. Remember these three concepts together**

| Topic | Core idea                                                              |
| ----- | ---------------------------------------------------------------------- |
| `var` | One shared function-scoped loop variable                               |
| IIFE  | Creates a separate function scope and parameter binding per invocation |
| `let` | Creates separate per-iteration lexical bindings automatically          |

**Senior interview tip:** The IIFE does not magically fix closures. It works because each invocation creates a new parameter binding, and the inner callback closes over that binding.
