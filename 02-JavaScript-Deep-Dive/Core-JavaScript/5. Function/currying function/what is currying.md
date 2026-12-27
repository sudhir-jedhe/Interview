***what is currying.md***

You've provided a nice example of currying in JavaScript! To expand on it, currying transforms a function that takes multiple arguments into a series of functions that each take one argument. Let's break it down and explain the key concepts:

### 1. **Traditional Function (Non-Curried)**

```javascript
const multiArgFunction = (a, b, c) => a + b + c;
console.log(multiArgFunction(1, 2, 3)); // 6
```

- This function takes three arguments (`a`, `b`, `c`) and returns their sum.
- You call it once with all three arguments and get the result.

### 2. **Curried Function**

```javascript
const curryUnaryFunction = (a) => (b) => (c) => a + b + c;
```

- The function `curryUnaryFunction` is a curried version of `multiArgFunction`.
- It returns a function that accepts the next argument until all arguments have been provided.

### Example Breakdown

- **Step 1**: `curryUnaryFunction(1)` returns a new function that expects the next argument `b`.
- **Step 2**: `curryUnaryFunction(1)(2)` returns another function that expects the final argument `c`.
- **Step 3**: `curryUnaryFunction(1)(2)(3)` finally computes the result, which is `6`.

### Why Use Currying?

- **Improved Reusability**: You can use a curried function partially. For example, if you only need to provide a specific argument later, you can reuse the curried functions.
- **Functional Composition**: Currying makes it easier to compose functions because you can chain them together and apply each function to a single argument.

### Example of Partial Application (Reusability)

```javascript
const add = (a) => (b) => a + b;

const add5 = add(5);  // `add5` is a function that adds 5 to any number.
console.log(add5(10)); // 15
```

Here, `add5` is a reusable function that adds `5` to any value passed to it.

### Code Summary

```javascript
const multiArgFunction = (a, b, c) => a + b + c;
console.log(multiArgFunction(1, 2, 3)); // 6

// Curried version of multiArgFunction
const curryUnaryFunction = (a) => (b) => (c) => a + b + c;

console.log(curryUnaryFunction(1)(2)(3)); // 6
```

### Key Takeaways

- **Currying** makes a function more flexible and reusable.
- A curried function returns a series of functions that take one argument at a time.
- **Partial application** allows you to "pre-fill" some arguments, creating new functions.

```js
const curry = (fn) => {
  const args = [];

  const curried = (...newArgs) => {
    args.push(...newArgs);

    if (args.length < fn.length) {
      return curried;
    } else {
      return fn(...args);
    }
  };

  return curried;
};

// Example usage:
const sum = (a, b, c, d) => a + b + c + d;

const curriedSum = curry(sum);
const result = curriedSum(1)(2)(3)(4); // 1 + 2 + 3 + 4 = 10
console.log(result);  // Output: 10
```

```js
function curriedSum(a) {
  let sum = a;
  
  function addNext(b) {
    if (b === undefined) {
      return sum;
    }
    sum += b;
    return addNext;
  }
  
  return addNext;
}

// Test the curriedSum function
console.log(curriedSum(1)(2)(3)(4)()); // Should output 10

// Let's break it down step by step
const step1 = curriedSum(1);
console.log(step1()); // 1

const step2 = step1(2);
console.log(step2()); // 3

const step3 = step2(3);
console.log(step3()); // 6

const step4 = step3(4);
console.log(step4()); // 10

// We can also use it with different numbers of arguments
console.log(curriedSum(5)(10)(15)()); // 30
console.log(curriedSum(2)(4)(6)(8)(10)()); // 30
```

// 1. Basic Currying
const basicCurry = (a) => (b) => (c) => a + b + c;
console.log("1. Basic Currying:", basicCurry(1)(2)(3)); // 6

// 2. Partial Application
const partialAdd = (a) => (b) => (c) => a + b + c;
const add5 = partialAdd(5);
const add5and10 = add5(10);
console.log("2. Partial Application:", add5and10(15)); // 30

// 3. Variadic Currying
function variadicCurry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    } else {
      return function(...args2) {
        return curried.apply(this, args.concat(args2));
      }
    }
  };
}

const sum = (a, b, c) => a + b + c;
const curriedSum = variadicCurry(sum);
console.log("3. Variadic Currying:",
  curriedSum(1)(2)(3),      // 6
  curriedSum(1, 2)(3),      // 6
  curriedSum(1)(2, 3),      // 6
  curriedSum(1, 2, 3)       // 6
);

// 4. Infinite Currying
const infiniteCurry = (fn) => {
  const next = (...args) => {
    return (x) => {
      if (x === undefined) {
        return fn(...args);
      }
      return next(...args, x);
    };
  };
  return next();
};

const infiniteSum = infiniteCurry((args) => args.reduce((a, b) => a + b, 0));
console.log("4. Infinite Currying:", infiniteSum(1)(2)(3)(4)(5)()); // 15

// 5. Object-Oriented Currying
const objectCurry = (obj, fn) => {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(obj, args);
    } else {
      return function(...args2) {
        return curried.apply(this, args.concat(args2));
      }
    }
  };
};

const person = {
  name: "John",
  greet(greeting, punctuation) {
    return `${greeting}, ${this.name}${punctuation}`;
  }
};

const curriedGreet = objectCurry(person, person.greet);
console.log("5. Object-Oriented Currying:", curriedGreet("Hello")("!")); // Hello, John!

// 6. Lazy Evaluation
const lazyCurry = (fn) => {
  const args = [];
  return function curried(arg) {
    args.push(arg);
    if (args.length === fn.length) {
      const result = fn.apply(this, args);
      args.length = 0; // Reset args for next use
      return result;
    } else {
      return curried;
    }
  };
};

const lazySum = lazyCurry((a, b, c) => a + b + c);
console.log("6. Lazy Evaluation:", lazySum(1)(2)(3)); // 6

// 7. Currying with Default Parameters
const defaultCurry = (a = 0) => (b = 0) => (c = 0) => a + b + c;
console.log("7. Currying with Default Parameters:",
  defaultCurry(1)(2)(3),  // 6
  defaultCurry(1)(2)(),   // 3
  defaultCurry(1)()()     // 1
);

// 8. Currying with Placeholders
const *= Symbol('placeholder');
function advancedCurry(fn) {
  return function curried(...args) {
    const complete = args.length >= fn.length && !args.slice(0, fn.length).includes(*);
    if (complete) return fn.apply(this, args);
    return function(...newArgs) {
      const res = args.map(arg => arg === _ && newArgs.length ? newArgs.shift() : arg);
      return curried.apply(this, res.concat(newArgs));
    }
  };
}

const curriedDivide = advancedCurry((a, b) => a / b);
console.log("8. Currying with Placeholders:",
  curriedDivide(10, 2),    // 5
  curriedDivide(*, 2)(10), // 5
  curriedDivide(10)(2),    // 5
  curriedDivide(*)(10)(2)  // 5
);

**Currying** is a functional programming technique where a function with multiple arguments is transformed into a sequence of functions, each taking **one argument at a time**. Currying is commonly discussed alongside closures, higher-order functions, and functional programming concepts in JavaScript interview guidelines. [\[Interview...JavaScript \| PDF\]](https://persistentsystems.sharepoint.com/sites/Pi/HR/Talent-Management/Documents/Interview%20Guidelines%20and%20Standards-HTML-CSS-JavaScript.pdf?web=1)

# Normal Function

```javascript
function add(a, b, c) {
  return a + b + c;
}

console.log(
  add(10, 20, 30)
);
```

Output:

```text
60
```

***

# Curried Version

```javascript
function add(a) {

  return function (b) {

    return function (c) {

      return a + b + c;

    };

  };

}

console.log(
  add(10)(20)(30)
);
```

Output:

```text
60
```

***

# Arrow Function Version

```javascript
const add =
  a =>
    b =>
      c =>
        a + b + c;

console.log(
  add(10)(20)(30)
);
```

Output:

```text
60
```

***

# How Does It Work?

```javascript
add(10)
```

returns:

```javascript
function(b) {
  return function(c) {
    return 10 + b + c;
  }
}
```

Then:

```javascript
add(10)(20)
```

returns:

```javascript
function(c) {
  return 10 + 20 + c;
}
```

Finally:

```javascript
add(10)(20)(30)
```

returns:

```text
60
```

This works because of **closures**.

***

# Currying and Closures

```javascript
function multiply(a) {

  return function(b) {

    return a * b;

  };
}

const double =
  multiply(2);

console.log(
  double(5)
);
```

Output:

```text
10
```

The inner function remembers:

```javascript
a = 2
```

through closure.

***

# Real World Example

## Tax Calculator

```javascript
function tax(rate) {

  return function(amount) {

    return amount * rate;

  };

}
```

Create reusable functions:

```javascript
const gst18 =
  tax(0.18);

const gst5 =
  tax(0.05);

console.log(
  gst18(1000)
);

console.log(
  gst5(1000)
);
```

Output:

```text
180
50
```

***

# React Example

Imagine different button handlers.

Without currying:

```jsx
<button
  onClick={() =>
    handleClick(1)
  }
>
  Edit
</button>
```

Using currying:

```jsx
const handleClick =
  id =>
    () =>
      console.log(id);
```

```jsx
<button
  onClick={handleClick(1)}
>
  Edit
</button>
```

***

# Generic Curry Function

Interview Favourite:

```javascript
function curry(fn) {

  return function curried(...args) {

    if (
      args.length >= fn.length
    ) {
      return fn(...args);
    }

    return function(...nextArgs) {

      return curried(
        ...args,
        ...nextArgs
      );

    };
  };
}
```

Usage:

```javascript
function sum(a, b, c) {
  return a + b + c;
}

const curriedSum =
  curry(sum);

console.log(
  curriedSum(1)(2)(3)
);

console.log(
  curriedSum(1, 2)(3)
);

console.log(
  curriedSum(1)(2, 3)
);
```

Output:

```text
6
6
6
```

***

# Currying vs Partial Application

### Currying

```javascript
add(10)(20)(30)
```

One argument at a time.

***

### Partial Application

```javascript
function add(a, b, c) {
  return a + b + c;
}

const partial =
  add.bind(null, 10);

partial(20, 30);
```

Output:

```text
60
```

***

# Interview Use Cases

```text
✅ Reusable functions
✅ Event handlers in React
✅ Functional programming
✅ Dependency injection
✅ Configuration APIs
✅ Function composition
```

***

# Senior React Interview Answer

> Currying is a technique where a function taking multiple arguments is transformed into a chain of functions that each accept a single argument. It relies on closures to preserve previously supplied arguments. Currying improves reusability, supports function composition, and is commonly used in React event handlers, functional programming patterns, and utility libraries. A curried function like `add(1)(2)(3)` is equivalent to calling a normal function `add(1, 2, 3)`, but allows partial application of arguments over time.
**Currying has several practical uses in React**, especially for event handlers, reusable logic, and component configuration. It's closely related to **closures** and **higher-order functions**, which are listed as important JavaScript interview topics in the frontend interview guidelines. [\[Interview...Algorithms \| PDF\]](https://persistentsystems.sharepoint.com/sites/Pi/HR/Talent-Management/Documents/Interview%20Guidelines%20and%20Standards%20-%20Design%20Patterns%20and%20Algorithms.pdf?web=1)

# 1. Event Handlers with Parameters

One of the most common React use cases.

### Without Currying

```jsx
function UserList() {
  const handleDelete = (id) => {
    console.log("Delete:", id);
  };

  return (
    <button
      onClick={() => handleDelete(101)}
    >
      Delete
    </button>
  );
}
```

***

### With Currying

```jsx
function UserList() {

  const handleDelete =
    (id) =>
      () => {
        console.log(
          "Delete:",
          id
        );
      };

  return (
    <button
      onClick={handleDelete(101)}
    >
      Delete
    </button>
  );
}
```

### Flow

```text
handleDelete(101)
      ↓
returns function
      ↓
React executes it
when clicked
```

***

# 2. Reusable Form Handlers

For large forms.

```jsx
function Form() {

  const [form, setForm] =
    useState({
      firstName: "",
      lastName: ""
    });

  const handleChange =
    field =>
      e => {

        setForm(prev => ({
          ...prev,
          e.target.value
        }));

      };

  return (
    <>
      <input
        onChange={
          handleChange(
            "firstName"
          )
        }
      />

      <input
        onChange={
          handleChange(
            "lastName"
          )
        }
      />
    </>
  );
}
```

### Benefit

Instead of:

```javascript
handleFirstNameChange
handleLastNameChange
handleEmailChange
```

you create:

```javascript
handleChange(field)
```

once.

***

# 3. Role-Based Actions

Very useful given your frequent RBAC discussions.

```jsx
const performAction =
  role =>
    action =>
      () => {

        console.log(
          `${role} can ${action}`
        );

      };
```

Usage:

```jsx
<button
  onClick={
    performAction(
      "admin"
    )("delete")
  }
>
  Delete User
</button>
```

Output:

```text
admin can delete
```

***

# 4. API Service Configuration

```javascript
const createApiClient =
  baseUrl =>
    endpoint =>
      fetch(
        `${baseUrl}${endpoint}`
      );
```

Usage:

```javascript
const api =
  createApiClient(
    "https://api.com"
  );

api("/users");
api("/posts");
```

This is currying plus partial application.

***

# 5. React Table Actions

Common in enterprise dashboards.

```jsx
const handleRowAction =
  action =>
    rowId =>
      () => {

        console.log(
          action,
          rowId
        );

      };
```

Usage:

```jsx
<button
  onClick={
    handleRowAction(
      "edit"
    )(101)
  }
>
  Edit
</button>

<button
  onClick={
    handleRowAction(
      "delete"
    )(101)
  }
>
  Delete
</button>
```

Output:

```text
edit 101
delete 101
```

***

# 6. Custom Hooks

Currying is useful when building reusable hooks.

```jsx
const usePermission =
  role =>
    permission =>
      role === permission;
```

Usage:

```javascript
const checkAdmin =
  usePermission(
    "admin"
  );

console.log(
  checkAdmin(
    "admin"
  )
);
```

Output:

```text
true
```

***

# 7. Redux Action Creators

```javascript
const updateField =
  field =>
    value => ({
      type: "UPDATE",
      payload: {
        field,
        value
      }
    });
```

Usage:

```javascript
dispatch(
  updateField(
    "name"
  )("Sudhir")
);
```

***

# Interview Comparison

### Normal Function

```javascript
handleClick(id)
```

Call immediately.

***

### Curried Function

```javascript
handleClick(id)()
```

Returns another function.

Useful for:

```text
✅ Event handlers
✅ Form updates
✅ API configuration
✅ Reusable hooks
✅ Redux actions
✅ Permission checks
```

# Senior React Interview Answer

> Currying is particularly useful in React for creating reusable event handlers, form field handlers, role-based actions, and configurable APIs. It allows arguments to be supplied progressively while leveraging closures to retain state. Common examples include `handleChange(field)(event)`, `handleDelete(id)()`, and Redux action creators. Currying improves code reuse and helps avoid repetitive handler definitions in large React applications. [\[Interview...Algorithms \| PDF\]](https://persistentsystems.sharepoint.com/sites/Pi/HR/Talent-Management/Documents/Interview%20Guidelines%20and%20Standards%20-%20Design%20Patterns%20and%20Algorithms.pdf?web=1)

const createApi =
  baseUrl =>
    endpoint =>
      `${baseUrl}${endpoint}`;

const api =
  createApi(
    "<https://api.company.com>"
  );

console.log(
  api("/users")
);

console.log(
  api("/orders")
);

const updateField =
  field =>
    value => ({
      type: "UPDATE",
      payload: {
        field,
        value
      }
    });

console.log(
  updateField(
    "name"
  )("Sudhir")
);

Absolutely. **Currying shines in large React and enterprise applications** because it helps create reusable, configurable functions.

# 1. Permission-Based Access (RBAC)

Very relevant for admin/manager/user roles.

```javascript
const hasPermission =
  role =>
    permission =>
      permissions[role]?.includes(
        permission
      );

const adminAccess =
  hasPermission("admin");

console.log(
  adminAccess("delete-user")
);

console.log(
  adminAccess("edit-user")
);
```

Output:

```text
true
true
```

Benefits:

```text
✅ Reusable
✅ Cleaner RBAC logic
✅ Easy testing
```

***

# 2. Logger Factory

Enterprise applications often need different loggers.

```javascript
const logger =
  level =>
    message =>
      console.log(
        `[${level}] ${message}`
      );

const info =
  logger("INFO");

const error =
  logger("ERROR");

info("Application Started");
error("Database Failed");
```

Output:

```text
[INFO] Application Started
[ERROR] Database Failed
```

***

# 3. API Client Builder

```javascript
const createApiClient =
  baseUrl =>
    endpoint =>
      fetch(
        `${baseUrl}${endpoint}`
      );

const githubApi =
  createApiClient(
    "https://api.github.com"
  );

githubApi("/users");
githubApi("/repos");
```

***

# 4. Feature Flags

```javascript
const isEnabled =
  config =>
    feature =>
      config[feature];

const checkFeature =
  isEnabled({
    darkMode: true,
    betaFeature: false
  });

console.log(
  checkFeature(
    "darkMode"
  )
);
```

Output:

```text
true
```

***

# 5. React Table Actions

Common in enterprise dashboards.

```jsx
const handleAction =
  action =>
    id =>
      () =>
        console.log(
          action,
          id
        );

<button
  onClick={
    handleAction(
      "edit"
    )(101)
  }
>
  Edit
</button>

<button
  onClick={
    handleAction(
      "delete"
    )(101)
  }
>
  Delete
</button>
```

Output:

```text
edit 101
delete 101
```

***

# 6. Form Validation Rules

```javascript
const minLength =
  min =>
    value =>
      value.length >= min;

const validatePassword =
  minLength(8);

console.log(
  validatePassword(
    "password123"
  )
);
```

Output:

```text
true
```

***

# 7. React Hook Configuration

```javascript
const createFetcher =
  baseUrl =>
    async endpoint => {

      const response =
        await fetch(
          `${baseUrl}${endpoint}`
        );

      return response.json();
    };

const fetchApi =
  createFetcher(
    "/api"
  );

fetchApi("/users");
fetchApi("/orders");
```

***

# 8. Redux Middleware Style

Redux itself uses currying extensively. The training material in your environment shows middleware implemented as:

```javascript
const myLogger =
  store =>
    next =>
      action => {
        console.log(action);
        next(action);
      };
```

and notes that `connect()` is a currying-based API.

General shape:

```javascript
const middleware =
  store =>
    next =>
      action => {

        console.log(
          action.type
        );

        next(action);
      };
```

***

# 9. Internationalisation (i18n)

```javascript
const translate =
  language =>
    key =>
      dictionary[language][key];

const t =
  translate("en");

console.log(
  t("welcome")
);
```

Output:

```text
Welcome
```

***

# 10. Theme Provider

```javascript
const theme =
  themeName =>
    property =>
      themes[themeName][property];

const darkTheme =
  theme("dark");

console.log(
  darkTheme(
    "background"
  )
);
```

Output:

```text
#000
```

***

# Senior React Interview Answer

Real-world currying use cases include:

```text
✅ Event Handlers
✅ Form Handlers
✅ Validation Functions
✅ API Client Builders
✅ Redux Middleware
✅ Permission Checks (RBAC)
✅ Feature Flags
✅ Logging Utilities
✅ Internationalisation (i18n)
✅ Theme Configuration
✅ Custom Hooks
```

The biggest advantage is **reusability through closures**. You configure a function once:

```javascript
const adminCheck =
  hasPermission("admin");
```

and reuse it throughout the application without repeatedly passing the same arguments. This pattern is heavily used in React, Redux middleware, functional programming utilities, and enterprise-scale frontend architectures.

*******************************

# **What Is Currying in JavaScript?**

Your notes cover basic currying, generic currying, infinite currying, placeholders, partial application, closures, and React use cases.

The central concept is:

**Currying is a functional programming technique that transforms a function accepting multiple arguments into a sequence of functions, where each function accepts one argument at a time.**

It allows us to supply arguments progressively and create reusable functions.

For a senior JavaScript / React interview, it is important to understand not only the definition but also the differences between currying, partial application, closures, and higher-order functions.

## **1. Normal function vs curried function**

### **Normal function**

A normal function accepts multiple arguments in a single invocation.

```javascript
function add(a, b, c) {
  return a + b + c;
}

console.log(add(10, 20, 30)); // 60
```

All three arguments are supplied together.

### **Curried function**

The same function can be written using nested functions:

```javascript
function add(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

console.log(add(10)(20)(30)); // 60
```

Arrow function equivalent:

```javascript
const add = a => b => c => a + b + c;

console.log(add(10)(20)(30)); // 60
```

### **What happens internally?**

## **Currying execution flow**

**add(10)**

Captures a = 10

Returns function

**add(10)(20)**

Captures b = 20

Returns function

**add(10)(20)(30)**

Uses a = 10, b = 20, c = 30

Returns 60

The inner functions remember previously supplied arguments through **closures**.

## **2. Currying and closures**

A closure is one of the fundamental concepts behind currying.

Consider:

```javascript
function multiply(a) {
  return function (b) {
    return a * b;
  };
}

const double = multiply(2);

console.log(double(5));  // 10
console.log(double(10)); // 20
console.log(double(15)); // 30
```

When we execute:

```javascript
const double = multiply(2);
```

The outer function returns an inner function that retains access to `a = 2`.

Even after `multiply()` finishes execution, the inner function can still access that variable.

**Why is this useful?**

We can configure a function once and reuse it with different inputs.

## **3. Currying vs partial application**

This is one of the most frequently asked interview questions.

Although they are related, they are not the same.

### **Currying**

Converts a multi-argument function into a sequence of single-argument functions.

```javascript
const add = a => b => c => a + b + c;

console.log(add(10)(20)(30)); // 60
```

### **Partial application**

Pre-fills some arguments of a function and returns a function accepting the remaining arguments.

```javascript
function add(a, b, c) {
  return a + b + c;
}

const add10 = add.bind(null, 10);

console.log(add10(20, 30)); // 60
```

### **Comparison**

| Feature          | Currying                              | Partial application                          |
| ---------------- | ------------------------------------- | -------------------------------------------- |
| Purpose          | Transform function argument structure | Pre-fill some arguments                      |
| Argument passing | One at a time in classic currying     | Remaining arguments can be supplied together |
| Output           | Nested functions                      | Function with some arguments already applied |
| Example          | `add(10)(20)(30)`                     | `add10(20, 30)`                              |

Important: Currying can enable partial application, but partial application does not necessarily require currying.

## **4. Generic curry function — interview favourite**

In real applications, we cannot manually write nested functions for every operation. We can create a reusable `curry()` utility.

```javascript
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }

    return function (...nextArgs) {
      return curried.apply(
        this,
        [...args, ...nextArgs]
      );
    };
  };
}
```

### **Example**

```javascript
function sum(a, b, c) {
  return a + b + c;
}

const curriedSum = curry(sum);

console.log(curriedSum(1)(2)(3));    // 6
console.log(curriedSum(1, 2)(3));    // 6
console.log(curriedSum(1)(2, 3));    // 6
console.log(curriedSum(1, 2, 3));   // 6
```

### **How does it work?**

The generic curry function checks:

```javascript
args.length >= fn.length
```

- `fn.length` tells us how many declared parameters the original function has.
- If enough arguments have been collected, execute the original function.
- Otherwise, return another function to collect more arguments.

For `sum(a, b, c)`, `fn.length` is `3`.

| Invocation            | Arguments collected | Result   |
| --------------------- | ------------------- | -------- |
| `curriedSum(1)`       | 1                   | Function |
| `curriedSum(1)(2)`    | 2                   | Function |
| `curriedSum(1)(2)(3)` | 3                   | 6        |

**Important distinction:** This generic implementation supports both single-argument currying and grouped argument collection. Strict mathematical currying accepts one argument at each stage.

### **Limitations of&#x20;**`fn.length`

```javascript
function example(a, b = 10, c) {}

console.log(example.length); // 1
```

Default parameters and rest parameters can make `fn.length` unsuitable for determining the intended arity.

A more flexible implementation accepts explicit arity:

```javascript
function curry(fn, arity = fn.length) {
  return function curried(...args) {
    if (args.length >= arity) {
      return fn.apply(this, args);
    }

    return (...nextArgs) =>
      curried.apply(this, [...args, ...nextArgs]);
  };
}
```

Usage:

```javascript
const sum = (...numbers) =>
  numbers.reduce((total, num) => total + num, 0);

const curriedSum = curry(sum, 3);

console.log(curriedSum(1)(2)(3)); // 6
```

This works because we explicitly specify that three arguments are required.

## **5. Different types of currying**

Your notes contain several variations. They should be understood as different currying patterns rather than interchangeable implementations.

### **A. Basic currying**

The number of arguments is known in advance.

```javascript
const add = a => b => c => a + b + c;

console.log(add(1)(2)(3)); // 6
```

### **B. Variadic or grouped-argument currying**

Multiple arguments can be supplied in each invocation.

```javascript
function curry(fn) {
  function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    }

    return (...nextArgs) =>
      curried(...args, ...nextArgs);
  }

  return curried;
}

const sum = (a, b, c, d) => a + b + c + d;

const curriedSum = curry(sum);

console.log(curriedSum(1)(2)(3)(4)); // 10
console.log(curriedSum(1, 2)(3, 4)); // 10
console.log(curriedSum(1)(2, 3, 4)); // 10
```

### **C. Infinite currying**

The number of arguments is not predefined. An explicit termination condition is used.

```javascript
function sum(a) {
  let total = a;

  function next(b) {
    if (arguments.length === 0) {
      return total;
    }

    total += b;
    return next;
  }

  return next;
}

console.log(sum(1)(2)(3)()); // 6
console.log(sum(5)(10)(15)()); // 30
```

Here, `arguments.length === 0` means only an empty invocation terminates the chain.

### **D. Currying with primitive conversion**

Instead of using an empty call, JavaScript's primitive conversion mechanism can retrieve the result.

```javascript
function sum(a) {
  let total = a;

  function next(b) {
    total += b;
    return next;
  }

  next.valueOf = () => total;
  next.toString = () => String(total);

  return next;
}

console.log(+sum(1)(2)(3)); // 6
```

The unary `+` operator requests numeric conversion.

### **E. Currying with placeholders**

Placeholders allow arguments to be supplied later, even when earlier positions are not yet known.

For example, we want to divide 10 by 2:

```javascript
divide(10, 2); // 5
```

We can also create a partially configured function:

```javascript
const divideBy = divide(10);

divideBy(2); // 5
```

Or use a placeholder to fill an argument position later.

A working implementation:

```javascript
const PLACEHOLDER = Symbol("placeholder");

function curryWithPlaceholder(fn) {
  function mergeArgs(previousArgs, newArgs) {
    const merged = [...previousArgs];
    const remaining = [...newArgs];

    for (let i = 0; i < merged.length; i++) {
      if (
        merged[i] === PLACEHOLDER &&
        remaining.length > 0
      ) {
        merged[i] = remaining.shift();
      }
    }

    return [...merged, ...remaining];
  }

  function curried(...args) {
    const complete =
      args.length >= fn.length &&
      args.slice(0, fn.length).every(
        arg => arg !== PLACEHOLDER
      );

    if (complete) {
      return fn.apply(this, args);
    }

    return function (...nextArgs) {
      return curried.apply(
        this,
        mergeArgs(args, nextArgs)
      );
    };
  }

  return curried;
}

const divide = curryWithPlaceholder((a, b) => a / b);

console.log(divide(10, 2));                    // 5
console.log(divide(10)(2));                    // 5
console.log(divide(PLACEHOLDER, 2)(10));       // 5
console.log(divide(PLACEHOLDER, PLACEHOLDER)(10, 2)); // 5
```

This is a more advanced form of currying. Placeholder support is not part of basic JavaScript currying and must be implemented explicitly.

### **Comparison of the patterns**

| Pattern              | Example            | How it finishes               |
| -------------------- | ------------------ | ----------------------------- |
| Basic                | `add(1)(2)(3)`     | Required arguments collected  |
| Grouped arguments    | `add(1, 2)(3)`     | Required arguments collected  |
| Infinite             | `sum(1)(2)(3)()`   | Empty invocation              |
| Primitive conversion | `+sum(1)(2)(3)`    | Numeric conversion            |
| Placeholder          | `divide(_, 2)(10)` | All required positions filled |

## **6. React use cases for currying**

Currying is useful in React when we want to create reusable handlers by configuring arguments ahead of time.

### **A. Event handlers with parameters**

Without currying:

```javascript
function UserList() {
  const handleDelete = id => {
    console.log("Delete:", id);
  };

  return (
    <button onClick={() => handleDelete(101)}>
      Delete
    </button>
  );
}
```

With currying:

```javascript
function UserList() {
  const handleDelete = id => () => {
    console.log("Delete:", id);
  };

  return (
    <button onClick={handleDelete(101)}>
      Delete
    </button>
  );
}
```

Execution flow:

1. React renders the component.
2. `handleDelete(101)` executes and returns a function.
3. React receives that returned function as the event handler.
4. When clicked, React invokes the returned function.

**Important:** Currying does not eliminate the need to create a function. Both approaches create a callback; currying provides a reusable way to configure it.

### **B. Reusable form handlers**

This is especially useful for large forms with multiple fields.

```javascript
import { useState } from "react";

function UserForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: ""
  });

  const handleChange = field => event => {
    const value = event.target.value;

    setForm(previous => ({
      ...previous,
      [field]: value
    }));
  };

  return (
    <>
      <input
        value={form.firstName}
        onChange={handleChange("firstName")}
        placeholder="First name"
      />

      <input
        value={form.lastName}
        onChange={handleChange("lastName")}
        placeholder="Last name"
      />

      <input
        value={form.email}
        onChange={handleChange("email")}
        placeholder="Email"
      />
    </>
  );
}
```

Notice the computed property:

```javascript
[field]: value
```

It dynamically updates the selected field without creating separate event handlers for every input.

### **C. Role-based actions (RBAC)**

```javascript
const createPermissionChecker = permissions =>
  role =>
    permission =>
      permissions[role]?.includes(permission) ?? false;

const checkPermission = createPermissionChecker({
  admin: ["delete-user", "edit-user"],
  manager: ["edit-user"],
  user: ["view-profile"]
});

const isAdmin = checkPermission("admin");

console.log(isAdmin("delete-user")); // true
console.log(isAdmin("edit-user"));   // true
```

This allows permission configuration to be reused.

**Enterprise security note:** Frontend permission checks only control UI visibility and interactions. Actual authorization must always be enforced by the backend.

### **D. API client configuration**

```javascript
const createApiClient = baseUrl => endpoint =>
  fetch(`${baseUrl}${endpoint}`);

const api = createApiClient("/api");

api("/users");
api("/orders");
api("/products");
```

The base URL is configured once and reused.

A production API client should also handle authentication, response validation, error handling, and request cancellation where appropriate.

### **E. Redux middleware**

Redux middleware demonstrates nested function composition:

```javascript
const loggerMiddleware = store => next => action => {
  console.log("Previous state:", store.getState());
  console.log("Action:", action);

  const result = next(action);

  console.log("Next state:", store.getState());

  return result;
};
```

The structure is:

```plaintext
middleware
    |
    v
store => 
    |
    v
next =>
    |
    v
action =>
    |
    v
Execute middleware logic
```

This is a practical example of currying combined with higher-order functions.

### **F. Validation functions**

```javascript
const minLength = min => value =>
  value.length >= min;

const maxLength = max => value =>
  value.length <= max;

const validatePassword = minLength(8);
const validateUsername = maxLength(20);

console.log(validatePassword("password123")); // true
console.log(validateUsername("sudhir"));      // true
```

Each validation function is configured once and reused.

## **7. Important corrections to your original code**

Some implementations in your notes demonstrate useful ideas but have bugs or design limitations. These are worth correcting before using them in interviews.

### **A. Generic curry with a shared arguments array**

Your original implementation:

```javascript
const curry = fn => {
  const args = [];

  const curried = (...newArgs) => {
    args.push(...newArgs);

    if (args.length < fn.length) {
      return curried;
    }

    return fn(...args);
  };

  return curried;
};
```

It works for this example:

```javascript
const sum = (a, b, c) => a + b + c;

const curriedSum = curry(sum);

console.log(curriedSum(1)(2)(3)); // 6
```

However, it has an important problem: **the shared arguments array is mutable**.

```javascript
const add = curry((a, b) => a + b);

const first = add(10); // Function
const result = add(20); // 30
```

The second call uses the same stored arguments, so independent invocations cannot be safely created.

Prefer the immutable argument accumulation implementation shown earlier, which creates a new argument array at every stage.

### **B. Infinite currying implementation**

Your original implementation:

```javascript
const infiniteCurry = fn => {
  const next = (...args) => {
    return x => {
      if (x === undefined) {
        return fn(...args);
      }

      return next(...args, x);
    };
  };

  return next();
};
```

There is a mismatch in your example:

```javascript
const infiniteSum = infiniteCurry(
  args => args.reduce((a, b) => a + b, 0)
);
```

The implementation calls `fn(...args)`, passing individual arguments, but the callback expects one array.

Correct implementation:

```javascript
const infiniteCurry = fn => {
  const next = (...args) => {
    return function (...nextArgs) {
      if (nextArgs.length === 0) {
        return fn(...args);
      }

      return next(...args, ...nextArgs);
    };
  };

  return next();
};

const infiniteSum = infiniteCurry(
  (...args) => args.reduce((a, b) => a + b, 0)
);

console.log(infiniteSum(1)(2)(3)(4)(5)()); // 15
```

This version also supports multiple arguments per invocation and uses an empty call as the termination condition.

### **C. Lazy currying**

Your lazy implementation stores arguments in a shared array and resets it after execution.

The issue is that after the required arguments are collected, it returns a number instead of the reusable function. It also shares mutable state between independent chains.

For ordinary reusable currying, prefer the immutable generic curry implementation.

Also, remember that currying is not the same as lazy evaluation. Lazy evaluation means delaying computation until the result is actually needed.

### **D. Object-oriented currying**

Your implementation:

```javascript
const objectCurry = (obj, fn) => {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(obj, args);
    }

    return function (...nextArgs) {
      return curried.apply(this, args.concat(nextArgs));
    };
  };
};
```

This is a valid way to preserve a specified object as `this` when the original function is eventually executed.

Example:

```javascript
const person = {
  name: "John",

  greet(greeting, punctuation) {
    return `${greeting}, ${this.name}${punctuation}`;
  }
};

const curriedGreet = objectCurry(person, person.greet);

console.log(curriedGreet("Hello")("!"));
// Hello, John!
```

The important part is:

```javascript
fn.apply(obj, args);
```

It explicitly supplies `person` as the execution context.

### **E. Custom hook example**

Your example:

```javascript
const usePermission = role => permission =>
  role === permission;
```

This is a normal curried function, not really a custom React hook because it does not use React hooks.

A better name is:

```javascript
const createPermissionChecker = role =>
  permission => role === permission;
```

Also, custom hooks must follow the Rules of Hooks when they use React hooks internally.

## **8. Real-world enterprise use cases**

Here are the most useful places to recognize currying in enterprise React applications.

| Use case             | Example                       | Benefit                        |
| -------------------- | ----------------------------- | ------------------------------ |
| Event handlers       | `handleDelete(id)`            | Reusable event callbacks       |
| Form handling        | `handleChange(field)`         | Dynamic field updates          |
| Validation           | `minLength(8)`                | Configurable validation        |
| API configuration    | `createApiClient(baseUrl)`    | Reusable API clients           |
| RBAC                 | `checkPermission(role)`       | Reusable permission checks     |
| Logging              | `logger("ERROR")`             | Configurable loggers           |
| Feature flags        | `isEnabled(config)`           | Reusable feature configuration |
| Redux middleware     | `store => next => action`     | Composable middleware          |
| Internationalization | `translate("en")`             | Language-specific translation  |
| Function composition | `pipe(filter(...), map(...))` | Declarative data processing    |

One additional example is a logger factory:

```javascript
const logger = level => message =>
  console.log(`[${level}] ${message}`);

const info = logger("INFO");
const error = logger("ERROR");

info("Application started");
error("API request failed");
```

Output:

```plaintext
[INFO] Application started
[ERROR] API request failed
```

## **9. Currying vs related JavaScript concepts**

This comparison is particularly useful for senior interviews.

| Concept               | Meaning                                                 | Example              |
| --------------------- | ------------------------------------------------------- | -------------------- |
| Closure               | Remembers lexical variables                             | `multiply(2)`        |
| Higher-order function | Accepts or returns functions                            | `map(callback)`      |
| Currying              | Converts multi-argument functions into nested functions | `add(1)(2)`          |
| Partial application   | Pre-fills some arguments                                | `add.bind(null, 10)` |
| Function composition  | Combines multiple functions                             | `pipe(f, g, h)`      |
| Infinite currying     | Accepts an indefinite number of chained arguments       | `sum(1)(2)(3)()`     |
| Placeholder currying  | Allows arguments to be filled out of order              | `divide(_, 2)(10)`   |

## **10. Senior React interview answer**

If the interviewer asks, "What is currying in JavaScript and where have you used it in React?", you can answer:

**Interview-ready answer**

Currying is a functional programming technique in which a function accepting multiple arguments is transformed into a sequence of functions, each accepting one argument at a time.

It uses closures to retain previously supplied arguments.

In React applications, I can use currying to create reusable event handlers, dynamic form handlers, configurable validation functions, API clients, and permission-checking utilities.

For example, `handleChange(field)(event)` allows me to create a reusable form handler for multiple input fields without writing separate handlers for each field.

Currying also works well with higher-order functions and function composition, particularly when building reusable utility libraries and declarative data pipelines.

## **11. Interview practice questions**

Test your understanding with these questions.

**Currying knowledge check**

5/5 answered

**1. What is the main difference between currying and partial application?**

They are exactly the same

Currying transforms function arguments into nested functions; partial application pre-fills arguments

Partial application always accepts one argument

Currying only works with arrow functions

Correct

Currying changes the function's argument structure. Partial application fixes some arguments and returns a function for the remaining arguments.

**2. What JavaScript concept allows a curried function to remember previously supplied arguments?**

Prototype inheritance

Event bubbling

Closure

Hoisting

Incorrect — Closure

Closures preserve access to variables from the outer lexical environment.

**3. What does fn.length represent in a generic curry implementation?**

Number of arguments supplied so far

Number of declared parameters before the first default parameter

Number of functions returned

Number of arguments in the arguments object

Correct

Function.length has special rules: rest parameters are excluded, and counting stops before the first default parameter.

**4. Why is an immutable argument array useful in generic currying?**

It makes JavaScript synchronous

It avoids shared mutable argument state between independent chains

It eliminates closures

It automatically supports placeholders

Incorrect — It avoids shared mutable argument state between independent chains

Each branch gets its own accumulated arguments, so partially applied functions can be reused safely.

**5. What is the benefit of handleChange(field)(event) in React?**

It avoids React rendering

It creates a reusable handler configured for a particular field

It automatically validates every field

It replaces useState

Incorrect — It creates a reusable handler configured for a particular field

The first call configures the field; the returned function handles the change event.

# **2 / 5 correct**

Try again

## **12. Final revision notes**

Remember these five points for your interview:

1. **Currying:** Converts a multi-argument function into nested single-argument functions.
2. **Closure:** Retains previously supplied arguments.
3. **Partial application:** Preconfigures a function with some arguments.
4. **Generic curry:** Uses argument accumulation and often `fn.length`.
5. **React applications:** Useful for reusable event handlers, form handlers, validation, API configuration, and middleware.

**Most important distinction:** `add(1)(2)(3)` is classic currying, while `add.bind(null, 1)` is partial application. Both improve function reuse, but they solve the problem differently.
