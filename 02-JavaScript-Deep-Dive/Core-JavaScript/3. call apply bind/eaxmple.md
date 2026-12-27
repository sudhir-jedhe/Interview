***eaxmple.md***

### Explanation of `call()`, `apply()`, and `bind()`

In JavaScript, the `call()`, `apply()`, and `bind()` methods are used to set the context (`this`) of a function and control the way arguments are passed. Although they are similar, they differ in how they pass arguments and how they invoke the function.

Let's break down each method, including examples:

---

### 1. **Function.prototype.call()**

The `call()` method invokes a function with a specified `this` context and individual arguments.

#### Syntax

```javascript
func.call(thisArg, arg1, arg2, ...);
```

- **`thisArg`**: The value to use as `this` when calling the function.
- **`arg1, arg2, ...`**: Arguments to pass to the function.

#### Example

```javascript
function printThisAndData(...data) {
  console.log(this.data, ...data);
}

const obj = { data: 0 };
const data = [1, 2, 3];

printThisAndData.call(obj, data);       // logs: 0 [1, 2, 3]
printThisAndData.call(obj, ...data);    // logs: 0 1 2 3
```

- **Key Point**: `call()` immediately invokes the function, and each argument is passed individually.

---

### 2. **Function.prototype.apply()**

The `apply()` method works similarly to `call()`, but it requires arguments to be passed as an array (or array-like object).

#### Syntax

```javascript
func.apply(thisArg, [arg1, arg2, ...]);
```

- **`thisArg`**: The value to use as `this` when calling the function.
- **`[arg1, arg2, ...]`**: An array or array-like object of arguments to pass to the function.

#### Example

```javascript
function printThisAndData(...data) {
  console.log(this.data, ...data);
}

const obj = { data: 0 };
const data = [1, 2, 3];

printThisAndData.apply(obj, data);      // logs: 0 1 2 3
printThisAndData.apply(obj, ...data);   // Throws a TypeError
```

- **Key Point**: `apply()` expects the arguments to be passed as an array, not as individual parameters like `call()`.

---

### 3. **Function.prototype.bind()**

The `bind()` method is different from `call()` and `apply()`. It **does not invoke the function immediately**; instead, it returns a new function with the `this` context bound to the specified value and any initial arguments pre-set. The returned function can be invoked later.

#### Syntax

```javascript
const boundFunc = func.bind(thisArg, arg1, arg2, ...);
```

- **`thisArg`**: The value to use as `this` when the function is called.
- **`arg1, arg2, ...`**: Arguments to pre-set for the function.

#### Example

```javascript
function printThisAndData(...data) {
  console.log(this.data, ...data);
}

const obj = { data: 0 };
const data = [1, 2, 3];

const printObjAndData = printThisAndData.bind(obj);

printObjAndData(data);                  // logs: 0 [1, 2, 3]
printObjAndData(...data);               // logs: 0 1 2 3

const printObjTwoAndData = printThisAndData.bind(obj, 2);

printObjTwoAndData(data);               // logs: 0 2 [1, 2, 3]
printObjTwoAndData(...data);            // logs: 0 2 1 2 3
```

- **Key Point**: `bind()` creates a new function that can be invoked later with the specified `this` context and any pre-set arguments.

---

### **Real-life Usage Examples**

Understanding the differences between `call()`, `apply()`, and `bind()` can help in various situations when you need to control the `this` context or pass specific arguments to a function. Here are some practical examples:

---

### Example 1: **Bind a Method to an Object**

You can use `apply()` to create a function that invokes a method at a given key of an object, optionally prepending any additional supplied parameters to the arguments.

#### Code

```javascript
const bindKey = (context, fn, ...boundArgs) => (...args) =>
  context[fn].apply(context, [...boundArgs, ...args]);

const freddy = {
  user: 'fred',
  greet: function(greeting, punctuation) {
    return greeting + ' ' + this.user + punctuation;
  }
};

const freddyBound = bindKey(freddy, 'greet');
console.log(freddyBound('hi', '!')); // 'hi fred!'
```

- **Explanation**: The `bindKey` function binds the `greet` method of the `freddy` object, ensuring that `this` inside `greet` always refers to `freddy`.

---

### Example 2: **Bind All Object Methods**

You can also bind all methods of an object to the object itself, so that their `this` context is always correctly set.

#### Code

```javascript
const bindAll = (obj, ...fns) =>
  fns.forEach(fn => {
    const f = obj[fn];
    obj[fn] = function() {
      return f.apply(obj, arguments);
    };
  });

let view = {
  label: 'docs',
  click: function() {
    console.log('clicked ' + this.label);
  }
};

bindAll(view, 'click');
document.body.addEventListener('click', view.click); // Logs 'clicked docs' when clicked
```

- **Explanation**: The `bindAll` function binds all methods specified in the object to the object itself, so that `this` in the methods always refers to the object.

---

### Example 3: **Bind Function Context**

If you need to invoke a function with a specific context and optional pre-set arguments, you can use `apply()` or `bind()`.

#### Code

```javascript
const bind = (fn, context, ...boundArgs) => (...args) =>
  fn.apply(context, [...boundArgs, ...args]);

function greet(greeting, punctuation) {
  return greeting + ' ' + this.user + punctuation;
}

const freddy = { user: 'fred' };
const freddyBound = bind(greet, freddy);
console.log(freddyBound('hi', '!')); // 'hi fred!'
```

- **Explanation**: The `bind` function ensures that the `greet` function always uses `freddy` as its `this` context, and it allows you to pre-set arguments if needed.

---

### Key Takeaways

- **`call()`**: Immediately invokes the function with the specified `this` context and individual arguments.
- **`apply()`**: Like `call()`, but expects arguments to be passed as an array.
- **`bind()`**: Returns a new function with the `this` context set and allows you to pre-set arguments, but it doesn't invoke the function immediately.

---

By understanding the distinctions and use cases for `call()`, `apply()`, and `bind()`, you can apply these methods to handle function context management and argument passing more effectively in your JavaScript code.

`call()`, `apply()`, and `bind()` are among the most frequently asked JavaScript interview topics. Below are common interview questions along with concise answers.

---

# 1. What is the difference between `call()`, `apply()`, and `bind()`?

| `call()`                      | `apply()`                    | `bind()`                                 |
| ----------------------------- | ---------------------------- | ---------------------------------------- |
| Invokes function immediately  | Invokes function immediately | Returns a new function                   |
| Arguments passed individually | Arguments passed as an array | Arguments passed individually (optional) |
| Returns function result       | Returns function result      | Returns bound function                   |

Example:

```javascript
function greet(city) {
    console.log(this.name, city);
}

const user = { name: "John" };

greet.call(user, "Delhi");
greet.apply(user, ["Delhi"]);

const fn = greet.bind(user);
fn("Delhi");
```

---

# 2. Why do we need `bind()`?

`bind()` is used when we want to execute a function later while preserving the value of `this`.

Example:

```javascript
const person = {
    name: "Alice",

    sayHi() {
        console.log(this.name);
    }
};

setTimeout(person.sayHi, 1000); // undefined

setTimeout(person.sayHi.bind(person), 1000); // Alice
```

---

# 3. What happens if you don't use `bind()` in callbacks?

`this` may refer to another object (or `undefined` in strict mode).

```javascript
const obj = {
    name: "John",

    show() {
        console.log(this.name);
    }
};

const fn = obj.show;

fn(); // undefined
```

Correct:

```javascript
const fn = obj.show.bind(obj);

fn(); // John
```

---

# 4. Which one is faster: `call()` or `apply()`?

There is almost no practical performance difference in modern JavaScript engines.

Choose based on the argument format:

- `call()` → individual arguments
- `apply()` → array of arguments

---

# 5. Can we use `call()` instead of `apply()`?

Yes.

```javascript
const arr = [1, 2, 3];

fn.call(obj, ...arr);
```

is equivalent to

```javascript
fn.apply(obj, arr);
```

Today, developers usually prefer the spread operator (`...`) over `apply()`.

---

# 6. What does `bind()` return?

It returns a **new function**.

```javascript
function greet() {}

const bound = greet.bind({});

console.log(typeof bound); // "function"
```

---

# 7. Does `bind()` execute the function?

No.

```javascript
function hello() {
    console.log("Hello");
}

const fn = hello.bind(null);

console.log("Before");

// Nothing printed yet

fn();

// Hello
```

---

# 8. Can we change `this` after using `bind()`?

No.

```javascript
function show() {
    console.log(this.name);
}

const obj1 = { name: "Alice" };
const obj2 = { name: "Bob" };

const bound = show.bind(obj1);

bound.call(obj2);
```

Output:

```
Alice
```

Once a function is bound, `call()` and `apply()` cannot change its `this`.

---

# 9. What is function borrowing?

Using `call()` or `apply()` to use another object's method.

```javascript
const person1 = {
    name: "Alice",

    greet() {
        console.log(this.name);
    }
};

const person2 = {
    name: "Bob"
};

person1.greet.call(person2);
```

Output:

```
Bob
```

---

# 10. Can arrow functions use `call()`, `apply()`, or `bind()`?

No. Arrow functions do not have their own `this`; they inherit it lexically.

```javascript
const name = "Global";

const obj = {
    name: "John",

    arrow: () => {
        console.log(this.name);
    }
};

obj.arrow.call({ name: "Alice" });
```

Output:

```
Global
```

`call()` cannot change the `this` of an arrow function.

---

# 11. What is partial application using `bind()`?

`bind()` can pre-fill arguments.

```javascript
function multiply(a, b) {
    return a * b;
}

const double = multiply.bind(null, 2);

console.log(double(5));
```

Output:

```
10
```

---

# 12. What happens if `thisArg` is `null` or `undefined`?

```javascript
function show() {
    console.log(this);
}

show.call(null);
```

- In **non-strict mode**, `this` becomes the global object (`window` in browsers).
- In **strict mode**, `this` remains `null`.

---

# 13. Can `apply()` accept multiple arguments?

No.

Incorrect:

```javascript
fn.apply(obj, 1, 2, 3);
```

Correct:

```javascript
fn.apply(obj, [1, 2, 3]);
```

---

# 14. Can `call()` accept an array?

Yes, but only as a **single argument**.

```javascript
function show(...args) {
    console.log(args);
}

show.call(null, [1, 2, 3]);
```

Output:

```
[[1, 2, 3]]
```

To pass array elements as separate arguments:

```javascript
show.call(null, ...[1, 2, 3]);
```

Output:

```
[1, 2, 3]
```

---

# 15. Real Interview Question

### What is the output?

```javascript
const person = {
    name: "John"
};

function greet(city) {
    console.log(this.name, city);
}

const bound = greet.bind(person);

bound.call({ name: "Alice" }, "Delhi");
```

**Answer:**

```
John Delhi
```

Reason: `bind()` permanently binds `this`. `call()` cannot override it.

---

# 16. Tricky Interview Question

```javascript
function test() {
    console.log(this);
}

const obj = {};

const fn = test.bind(obj);

fn.apply(window);
```

**Output:**

```
{}
```

Reason: `bind()` takes precedence over `apply()` for the `this` value.

---

# 17. Which method is used in event handlers?

Usually `bind()`.

```javascript
button.addEventListener(
    "click",
    obj.handleClick.bind(obj)
);
```

---

## Quick Interview Cheat Sheet

| Question                                | Answer                                  |
| --------------------------------------- | --------------------------------------- |
| Executes immediately?                   | `call()`, `apply()`                     |
| Returns new function?                   | `bind()`                                |
| Arguments individually?                 | `call()`, `bind()`                      |
| Arguments as array?                     | `apply()`                               |
| Can `bind()` be overridden by `call()`? | No                                      |
| Used for function borrowing?            | `call()`, `apply()`                     |
| Used for event handlers?                | `bind()`                                |
| Works with arrow functions?             | Cannot change `this` of arrow functions |
| Supports partial application?           | `bind()`                                |

These questions cover the majority of `call()`, `apply()`, and `bind()` topics commonly asked in JavaScript interviews, especially for front-end and full-stack roles.

Here are some **advanced (`call()`, `apply()`, `bind()`) interview questions** that are commonly asked in interviews at companies like Amazon, Microsoft, Adobe, Walmart, and product-based startups.

---

# 1. What is the output?

```javascript
const obj = {
  name: "John"
};

function show() {
  console.log(this.name);
}

const bound = show.bind(obj);

bound.call({ name: "Alice" });
```

### Output

```
John
```

### Why?

`bind()` permanently binds `this`. Once a function is bound, `call()` and `apply()` cannot change its `this`.

---

# 2. What is the output?

```javascript
const obj = {
  x: 10,

  getX() {
    return this.x;
  }
};

const fn = obj.getX;

console.log(fn());
```

### Output

```
undefined
```

(in strict mode)

### Why?

The method is detached from the object, so `this` is no longer `obj`.

Correct:

```javascript
const fn = obj.getX.bind(obj);
```

---

# 3. What is the output?

```javascript
const obj = {
  name: "John"
};

function greet(age) {
  console.log(this.name, age);
}

greet.bind(obj)(25);
```

### Output

```
John 25
```

---

# 4. What is the output?

```javascript
function add(a, b) {
  return a + b;
}

const add10 = add.bind(null, 10);

console.log(add10(5));
```

### Output

```
15
```

This is called **partial application**.

---

# 5. Predict the output

```javascript
function show() {
  console.log(this);
}

show.call(null);
```

### Answer

Strict mode:

```
null
```

Non-strict mode:

```
window
```

---

# 6. What is the output?

```javascript
const person = {
  name: "John",

  greet: () => {
    console.log(this.name);
  }
};

person.greet.call({ name: "Alice" });
```

### Output

```
undefined
```

### Why?

Arrow functions don't have their own `this`.

`call()`, `apply()`, and `bind()` cannot change the `this` value of an arrow function.

---

# 7. What is the output?

```javascript
function show(a, b) {
  console.log(this.name, a, b);
}

const obj = {
  name: "John"
};

show.apply(obj, [10, 20]);
```

### Output

```
John 10 20
```

---

# 8. Predict the output

```javascript
function show(a) {
  console.log(a);
}

show.call(null, [1, 2]);
```

### Output

```
[1, 2]
```

Only one argument is passed.

---

# 9. What is the output?

```javascript
function show(...args) {
  console.log(args);
}

show.call(null, ...[1, 2, 3]);
```

### Output

```
[1, 2, 3]
```

---

# 10. What is the output?

```javascript
function show() {
  console.log(this.name);
}

const obj = {
  name: "John"
};

const fn = show.bind(obj);

setTimeout(fn, 1000);
```

### Output

```
John
```

Without `bind()`, `this` would not refer to `obj`.

---

# 11. Can `bind()` be called multiple times?

```javascript
function show() {
  console.log(this.name);
}

const fn = show.bind({ name: "John" });

const fn2 = fn.bind({ name: "Alice" });

fn2();
```

### Output

```
John
```

### Why?

The first `bind()` wins. Subsequent `bind()` calls cannot change `this`.

---

# 12. What is the output?

```javascript
function show() {
  console.log(this.name);
}

const obj = {
  name: "John"
};

const bound = show.bind(obj);

bound.apply({ name: "Alice" });
```

### Output

```
John
```

---

# 13. What is the output?

```javascript
const obj = {
  x: 5,

  show() {
    console.log(this.x);
  }
};

const another = {
  x: 100
};

another.show = obj.show;

another.show();
```

### Output

```
100
```

`this` depends on **how the function is called**, not where it was defined.

---

# 14. Predict the output

```javascript
const obj = {
  x: 10,

  show() {
    return () => {
      console.log(this.x);
    };
  }
};

const fn = obj.show();

fn.call({ x: 50 });
```

### Output

```
10
```

The returned arrow function captures `this` from `show()`, so `call()` has no effect.

---

# 15. Constructor + bind (Very Popular)

```javascript
function Person(name) {
  this.name = name;
}

const BoundPerson = Person.bind({
  name: "Old"
});

const p = new BoundPerson("John");

console.log(p.name);
```

### Output

```
John
```

### Why?

When a bound function is called with `new`, the newly created instance becomes `this`, ignoring the bound `thisArg`.

---

# 16. What is the output?

```javascript
function show() {
  console.log(this.name);
}

const obj = {
  name: "John"
};

const bound = show.bind(obj);

new bound();
```

### Output

```
undefined
```

### Why?

Using `new` creates a fresh object. The bound `this` is ignored, so the new object has no `name` property.

---

# 17. Implement your own `bind()`

```javascript
Function.prototype.myBind = function (context, ...args) {
  const fn = this;

  return function (...newArgs) {
    return fn.apply(context, [...args, ...newArgs]);
  };
};
```

This is a common coding interview question. (A production-ready polyfill also needs to handle constructor calls with `new`.)

---

# 18. Implement your own `call()`

```javascript
Function.prototype.myCall = function (context, ...args) {
  context = context || globalThis;

  const key = Symbol();

  context[key] = this;

  const result = context[key](...args);

  delete context[key];

  return result;
};
```

---

# 19. Implement your own `apply()`

```javascript
Function.prototype.myApply = function (context, args = []) {
  context = context || globalThis;

  const key = Symbol();

  context[key] = this;

  const result = context[key](...args);

  delete context[key];

  return result;
};
```

---

# 20. Most Difficult Interview Question

### What is the output?

```javascript
const obj = {
  name: "John"
};

function show() {
  console.log(this.name);
}

const bound = show.bind(obj);

const another = {
  name: "Alice",
  fn: bound
};

another.fn.call({
  name: "Bob"
});
```

### Output

```
John
```

### Why?

1. `show.bind(obj)` permanently binds `this` to `obj`.
2. Assigning the bound function to another object does not change its `this`.
3. Calling it with `call()` also cannot override the bound `this`.

---

## Interview Tip

A common follow-up question is:

> **Which has higher priority: `new`, `bind`, `call`, or `apply`?**

The precedence is:

```
new  >  bind  >  call/apply  >  implicit object call  >  default/global
```

For example:

```javascript
function Foo() {
  console.log(this);
}

const bound = Foo.bind({ a: 1 });

bound.call({ b: 2 }); // this -> { a: 1 }

new bound();          // this -> new instance
```

Understanding this precedence helps explain many tricky `this`-binding questions in interviews.

If you mean **complex interview questions on `this`**, here are some of the trickiest ones, along with explanations.

---

# 1. Nested Function

```javascript
const obj = {
  name: "John",

  show() {
    console.log(this.name);

    function inner() {
      console.log(this.name);
    }

    inner();
  }
};

obj.show();
```

### Output

```text
John
undefined
```

**Why?**

- `show()` is called as `obj.show()`, so `this === obj`.
- `inner()` is a regular function, so `this` is the global object (or `undefined` in strict mode).

**Fix**

```javascript
const obj = {
  name: "John",

  show() {
    const inner = () => {
      console.log(this.name);
    };

    inner();
  }
};

obj.show();
```

Output:

```text
John
```

---

# 2. Method Extraction

```javascript
const obj = {
  name: "John",

  show() {
    console.log(this.name);
  }
};

const fn = obj.show;

fn();
```

### Output

```text
undefined
```

`this` depends on **how the function is called**, not where it is defined.

---

# 3. `setTimeout`

```javascript
const obj = {
  name: "John",

  show() {
    setTimeout(function () {
      console.log(this.name);
    }, 0);
  }
};

obj.show();
```

### Output

```text
undefined
```

### Fix

```javascript
setTimeout(() => {
  console.log(this.name);
});
```

Output

```text
John
```

---

# 4. `bind()` vs `call()`

```javascript
function show() {
  console.log(this.name);
}

const obj1 = {
  name: "John"
};

const obj2 = {
  name: "Alice"
};

const fn = show.bind(obj1);

fn.call(obj2);
```

### Output

```text
John
```

`bind()` wins.

---

# 5. Arrow Function Inside Object

```javascript
const obj = {
  name: "John",

  show: () => {
    console.log(this.name);
  }
};

obj.show();
```

### Output

```text
undefined
```

Arrow functions don't create their own `this`.

---

# 6. Arrow Returning Arrow

```javascript
const obj = {
  name: "John",

  show() {
    return () => {
      console.log(this.name);
    };
  }
};

const fn = obj.show();

fn.call({
  name: "Alice"
});
```

### Output

```text
John
```

Arrow functions ignore `call()`.

---

# 7. Constructor + `bind()`

```javascript
function Person(name) {
  this.name = name;
}

const Bound = Person.bind({
  name: "Old"
});

const p = new Bound("John");

console.log(p.name);
```

### Output

```text
John
```

`new` ignores the bound `this`.

---

# 8. Multiple `bind()`

```javascript
function show() {
  console.log(this.name);
}

const fn1 = show.bind({
  name: "John"
});

const fn2 = fn1.bind({
  name: "Alice"
});

fn2();
```

### Output

```text
John
```

Only the first `bind()` affects `this`.

---

# 9. Object Reference Trick

```javascript
const obj = {
  name: "John",

  show() {
    console.log(this.name);
  }
};

const another = {
  name: "Alice",
  show: obj.show
};

another.show();
```

### Output

```text
Alice
```

`this` is determined by the object before the dot (`another.show()`).

---

# 10. Chained Assignment

```javascript
const obj = {
  name: "John",

  show() {
    console.log(this.name);
  }
};

const fn = obj.show;

obj.show();
fn();
```

### Output

```text
John
undefined
```

---

# 11. Destructuring

```javascript
const obj = {
  name: "John",

  show() {
    console.log(this.name);
  }
};

const { show } = obj;

show();
```

### Output

```text
undefined
```

Destructuring extracts the function without its object context.

---

# 12. Callback

```javascript
const obj = {
  name: "John",

  show() {
    console.log(this.name);
  }
};

function execute(fn) {
  fn();
}

execute(obj.show);
```

### Output

```text
undefined
```

---

# 13. Array Method

```javascript
const obj = {
  nums: [1, 2, 3],

  print() {
    this.nums.forEach(function (n) {
      console.log(this, n);
    });
  }
};

obj.print();
```

### Output

```text
undefined 1
undefined 2
undefined 3
```

### Fix

```javascript
this.nums.forEach((n) => {
  console.log(this.nums, n);
});
```

---

# 14. `call()` on Arrow Function

```javascript
const show = () => {
  console.log(this);
};

show.call({
  x: 10
});
```

### Output

The lexical `this` (not `{ x: 10 }`).

`call()` cannot change the `this` of an arrow function.

---

# 15. The Hardest One

```javascript
const obj = {
  name: "John",

  show() {
    console.log(this.name);

    return function () {
      console.log(this.name);

      return () => {
        console.log(this.name);
      };
    };
  }
};

obj.show()()();
```

### Output

```text
John
undefined
undefined
```

### Explanation

1. `obj.show()` → `this` is `obj` → `"John"`.
2. Returned regular function is called as `()`, so `this` is `undefined` (or the global object in non-strict mode).
3. The returned arrow function captures the `this` of the regular function, so it also logs `undefined`.

---

## Golden Rules for `this`

Remember these five rules in order of precedence:

1. **`new` binding** → `this` is the newly created object.
2. **Explicit binding** → `call()`, `apply()`, `bind()`.
3. **Implicit binding** → `obj.method()`.
4. **Default binding** → regular function call (`fn()`).
5. **Arrow functions** → no own `this`; they inherit it lexically from the surrounding scope.

These patterns cover the majority of advanced `this` questions asked in JavaScript interviews.
Here are **advanced and tricky interview questions** on `let`, `var`, and `const` that are commonly asked in JavaScript interviews.

---

# 1. What is the output?

```javascript
console.log(a);
var a = 10;

console.log(b);
let b = 20;
```

### Output

```text
undefined
ReferenceError
```

**Explanation**

- `var` is hoisted and initialized with `undefined`.
- `let` is hoisted but stays in the **Temporal Dead Zone (TDZ)** until its declaration.

---

# 2. What is the output?

```javascript
var a = 10;

function test() {
    console.log(a);
    var a = 20;
}

test();
```

### Output

```text
undefined
```

Equivalent to:

```javascript
function test() {
    var a;
    console.log(a);
    a = 20;
}
```

---

# 3. What is the output?

```javascript
let a = 10;

function test() {
    console.log(a);
    let a = 20;
}

test();
```

### Output

```text
ReferenceError
```

**Reason:** The inner `a` shadows the outer `a` but is in the TDZ until initialized.

---

# 4. What is the output?

```javascript
{
    console.log(a);
    let a = 10;
}
```

### Output

```text
ReferenceError
```

---

# 5. What is the output?

```javascript
{
    console.log(a);
    var a = 10;
}
```

### Output

```text
undefined
```

---

# 6. What is the output?

```javascript
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 0);
}
```

### Output

```text
3
3
3
```

---

# 7. What is the output?

```javascript
for (let i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 0);
}
```

### Output

```text
0
1
2
```

**Reason:** `let` creates a new binding for each loop iteration.

---

# 8. What is the output?

```javascript
const obj = {
    name: "John"
};

obj.name = "Alice";

console.log(obj.name);
```

### Output

```text
Alice
```

`const` prevents reassignment of the variable, not mutation of the object.

---

# 9. What is the output?

```javascript
const obj = {
    name: "John"
};

obj = {};
```

### Output

```text
TypeError
```

You cannot reassign a `const` variable.

---

# 10. What is the output?

```javascript
{
    var x = 10;
}

console.log(x);
```

### Output

```text
10
```

---

# 11. What is the output?

```javascript
{
    let x = 10;
}

console.log(x);
```

### Output

```text
ReferenceError
```

---

# 12. What is the output?

```javascript
var a = 10;

{
    let a = 20;
}

console.log(a);
```

### Output

```text
10
```

---

# 13. What is the output?

```javascript
let a = 10;

{
    let a = 20;
    console.log(a);
}

console.log(a);
```

### Output

```text
20
10
```

This demonstrates **variable shadowing**.

---

# 14. What is the output?

```javascript
let a = 10;

{
    var b = 20;
}

console.log(a);
console.log(b);
```

### Output

```text
10
20
```

---

# 15. What is the output?

```javascript
var a = 10;

{
    var a = 20;
}

console.log(a);
```

### Output

```text
20
```

`var` ignores block scope.

---

# 16. What is the output?

```javascript
var a = 1;

function test() {
    console.log(a);

    if (true) {
        var a = 2;
    }

    console.log(a);
}

test();
```

### Output

```text
undefined
2
```

The inner `var a` is hoisted to the top of the function.

---

# 17. What is the output?

```javascript
let a = 1;

function test() {
    console.log(a);

    if (true) {
        let a = 2;
    }
}

test();
```

### Output

```text
1
```

The inner `let` exists only inside the `if` block.

---

# 18. What is the output?

```javascript
function test() {
    if (true) {
        var a = 10;
        let b = 20;
    }

    console.log(a);
    console.log(b);
}

test();
```

### Output

```text
10
ReferenceError
```

---

# 19. What is the output?

```javascript
console.log(typeof a);

let a = 10;
```

### Output

```text
ReferenceError
```

Many expect `"undefined"`, but `typeof` does **not** bypass the TDZ for `let` and `const`.

---

# 20. What is the output?

```javascript
console.log(typeof a);
```

### Output

```text
"undefined"
```

Here, `a` was never declared, so `typeof` safely returns `"undefined"`.

---

# 21. What is the output?

```javascript
let x = 10;

{
    console.log(x);

    let x = 20;
}
```

### Output

```text
ReferenceError
```

The inner `x` shadows the outer one and is in the TDZ.

---

# 22. What is the output?

```javascript
var x = 10;

{
    console.log(x);

    var x = 20;
}
```

### Output

```text
undefined
```

Equivalent to:

```javascript
var x;

console.log(x);

x = 10;

console.log(x);

x = 20;
```

The `var x` declaration inside the block is the same declaration as the outer `var x`, so the first `console.log(x)` runs before the assignment `x = 10`.

---

# 23. What is the output?

```javascript
const arr = [1, 2];

arr.push(3);

console.log(arr);
```

### Output

```text
[1, 2, 3]
```

---

# 24. What is the output?

```javascript
const arr = [1, 2];

arr = [];
```

### Output

```text
TypeError
```

---

# 25. What is the output?

```javascript
var a = 10;

(function () {
    console.log(a);

    var a = 20;
})();
```

### Output

```text
undefined
```

The `var a` inside the IIFE is hoisted within that function.

---

## ⭐ Most Frequently Asked Theory Questions

1. What is hoisting?
2. What is the Temporal Dead Zone (TDZ)?
3. Why is `let` preferred over `var`?
4. Why should `const` be the default choice?
5. Can a `const` object be modified?
6. Difference between **scope** and **hoisting**.
7. Difference between **redeclaration** and **reassignment**.
8. What is variable shadowing?
9. What is illegal shadowing?
10. Why does `let` in a `for` loop print `0 1 2`, while `var` prints `3 3 3`?

These questions are commonly used to test a deep understanding of JavaScript's scoping and execution model.

*************************

# **JavaScript&#x20;**`call()`**,&#x20;**`apply()`**,&#x20;**`bind()`**, Function Borrowing, and&#x20;**`this`**&#x20;— Complete Interview Notes**

Your examples cover many important interview scenarios. The core concepts are correct, but a few examples need correction—particularly `apply()`, `null`/`undefined` handling, custom `bind()`, and the precedence of `new` versus `bind()`.

Let's organize the concepts and distinguish the behaviors that are often confused in senior JavaScript interviews.

## **1.&#x20;**`call()`**,&#x20;**`apply()`**, and&#x20;**`bind()`

All three are methods inherited from `Function.prototype`. They control how a function is invoked, but differ in argument handling and invocation timing.

| Feature             | `call()`                  | `apply()`                 | `bind()`                                 |
| ------------------- | ------------------------- | ------------------------- | ---------------------------------------- |
| Invokes immediately | Yes                       | Yes                       | No                                       |
| Returns             | Function's result         | Function's result         | New function                             |
| Arguments           | Individually              | Array-like object         | Individually, optionally pre-filled      |
| Sets `this`         | For this invocation       | For this invocation       | For ordinary calls to the bound function |
| Partial application | Possible through wrappers | Possible through wrappers | Built in                                 |

### `call()`**&#x20;— individual arguments**

```
function introduce(role, department) {
  return `${this.name} works as ${role} in ${department}`;
}

const employee = { name: "John" };

console.log(
  introduce.call(employee, "Developer", "Technology")
);

// John works as Developer in Technology
```

### `apply()`**&#x20;— array-like arguments**

```
function introduce(role, department) {
  return `${this.name} works as ${role} in ${department}`;
}

const employee = { name: "John" };
const args = ["Developer", "Technology"];

console.log(introduce.apply(employee, args));

// John works as Developer in Technology
```

### `bind()`**&#x20;— returns a new function**

```
function introduce(role, department) {
  return `${this.name} works as ${role} in ${department}`;
}

const employee = { name: "John" };

const introduceJohn = introduce.bind(employee, "Developer");

console.log(introduceJohn("Technology"));

// John works as Developer in Technology
```

**Important:** `bind()` fixes the `this` value for ordinary calls and prepends arguments. It does not execute the original function immediately.

## **2. Important correction:&#x20;**`call()`**&#x20;versus&#x20;**`apply()`**&#x20;with spread syntax**

Your example contains:

```
printThisAndData.apply(obj, ...data);
```

This is not the correct way to spread an array into `apply()`.

The correct alternatives are:

```
printThisAndData.call(obj, ...data);

printThisAndData.apply(obj, data);
```

The distinction is:

- `call(obj, ...data)` spreads array elements into individual function arguments.
- `apply(obj, data)` passes the array as the second argument, which `apply()` uses as its argument list.

Also, the incorrect `apply(obj, ...data)` form does not reliably throw a `TypeError`. JavaScript passes the first spread element as `apply()`'s second argument; the remaining elements become extra arguments to `apply()`, which are ignored.

## **3. Function borrowing**

**Function borrowing** means using an existing function with a different object as its `this` value, without copying the function implementation.

```
const employee1 = {
  name: "John",

  greet() {
    return `Hello ${this.name}`;
  }
};

const employee2 = {
  name: "Alice"
};

console.log(employee1.greet.call(employee2));

// Hello Alice
```

Here:

1. `greet()` is defined on `employee1`.
2. We invoke it using `call()`.
3. `employee2` becomes the `this` value.
4. The original method implementation is reused.

The same can be done with `apply()`:

```
employee1.greet.apply(employee2);
```

**Enterprise example:** Reuse common formatting or validation logic across different domain objects instead of duplicating the implementation.

## **4. Method borrowing**

Method borrowing is a common form of function borrowing: one object uses a method originally defined on another object.

For example, borrowing an array method for an array-like object:

```
const user = {
  0: "John",
  1: "Alice",
  2: "David",
  length: 3
};

const result = Array.prototype.join.call(user, ", ");

console.log(result);

// John, Alice, David
```

`user` is not an array, but it has indexed properties and a `length` property. `Array.prototype.join()` can operate on this array-like object.

Another practical example:

```
const numbers = [10, 20, 30];

const hasValue = Array.prototype.includes.call(
  numbers,
  20
);

console.log(hasValue);

// true
```

### **Function borrowing versus method borrowing**

| Function borrowing                          | Method borrowing                                |
| ------------------------------------------- | ----------------------------------------------- |
| General concept                             | Specific form of borrowing                      |
| Reuses a function with another `this` value | Reuses an object's method with another receiver |
| Can involve standalone functions            | Usually involves object methods                 |
| Uses `call()` or `apply()` frequently       | Uses `call()`, `apply()`, or wrappers           |

## **5. Partial application**

**Partial application** means creating a new function by pre-filling some of the original function's arguments.

The remaining arguments are supplied later.

```
function calculateTax(amount, taxRate, discount) {
  return amount + amount * taxRate - discount;
}

const calculateGST = calculateTax.bind(null, 1000, 0.18);

console.log(calculateGST(50));

// 1130
```

Argument mapping:

| Original parameter | Value               |
| ------------------ | ------------------- |
| `amount`           | 1000 — pre-filled   |
| `taxRate`          | 0.18 — pre-filled   |
| `discount`         | 50 — supplied later |

Partial application does not inherently require `bind()`. You can also use closures:

```
function calculateTax(amount, taxRate, discount) {
  return amount + amount * taxRate - discount;
}

function createTaxCalculator(amount, taxRate) {
  return function (discount) {
    return calculateTax(amount, taxRate, discount);
  };
}

const calculateGST = createTaxCalculator(1000, 0.18);

console.log(calculateGST(50));

// 1130
```

### **Enterprise use case: API configuration**

```
function requestApi(baseUrl, token, endpoint) {
  return fetch(`${baseUrl}${endpoint}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}

const requestBankingApi = requestApi.bind(
  null,
  "https://api.example.com",
  "access-token"
);

requestBankingApi("/accounts");
requestBankingApi("/transactions");
```

In production, avoid hardcoding or exposing sensitive tokens in frontend code. The example demonstrates argument pre-filling, not secure token storage.

## **6. Currying**

**Currying** transforms a function that accepts multiple arguments into a sequence of functions, each accepting one argument (in the usual unary form).

Normal function:

```
function add(a, b, c) {
  return a + b + c;
}

console.log(add(10, 20, 30));

// 60
```

Curried function:

```
function add(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

console.log(add(10)(20)(30));

// 60
```

Using arrow functions:

```
const add = a => b => c => a + b + c;

console.log(add(10)(20)(30));

// 60
```

### **Partial application versus currying**

This distinction is frequently tested in senior JavaScript interviews.

| Partial application                          | Currying                                                    |
| -------------------------------------------- | ----------------------------------------------------------- |
| Pre-fills some arguments                     | Transforms a multi-argument function into chained functions |
| May accept multiple arguments at once        | Typically accepts one argument per function                 |
| Reduces the number of arguments still needed | Changes the function's calling structure                    |
| Can use `bind()` or closures                 | Usually implemented with nested functions or closures       |

Example:

```
// Partial application
function multiply(a, b, c) {
  return a * b * c;
}

const multiplyByTwo = multiply.bind(null, 2);

console.log(multiplyByTwo(3, 4));

// 24
```

```
// Currying
const multiplyCurried = a => b => c => a * b * c;

console.log(multiplyCurried(2)(3)(4));

// 24
```

**Remember:** Currying is a transformation of function shape; partial application is the process of fixing some arguments.

## **7. Correct custom&#x20;**`bind()`**&#x20;implementation**

Your `myBind()` implementation is a good beginner-level implementation. However, it does not support constructor calls using `new`.

First, the basic version:

```
function myBind(func, thisArg, ...boundArgs) {
  if (typeof func !== "function") {
    throw new TypeError("First argument must be a function");
  }

  return function (...args) {
    return func.apply(thisArg, [...boundArgs, ...args]);
  };
}
```

Example:

```
function greet(greeting, punctuation) {
  return `${greeting}, ${this.name}${punctuation}`;
}

const person = { name: "John" };

const greetJohn = myBind(greet, person, "Hello");

console.log(greetJohn("!"));

// Hello, John!
```

### **Constructor-compatible version**

Native `bind()` has an important additional behavior: if the bound function is called with `new`, the bound `thisArg` is ignored, but the pre-filled arguments are still used.

A more complete educational implementation:

```
function myBind(func, thisArg, ...boundArgs) {
  if (typeof func !== "function") {
    throw new TypeError("First argument must be a function");
  }

  function boundFunction(...args) {
    const finalArgs = [...boundArgs, ...args];

    if (new.target) {
      return Reflect.construct(func, finalArgs, new.target);
    }

    return Reflect.apply(func, thisArg, finalArgs);
  }

  if (func.prototype) {
    boundFunction.prototype = Object.create(func.prototype, {
      constructor: {
        value: boundFunction,
        writable: true,
        configurable: true
      }
    });
  }

  return boundFunction;
}
```

Example:

```
function Person(name, age) {
  this.name = name;
  this.age = age;
}

const BoundPerson = myBind(Person, { name: "Ignored" }, "John");

const person = new BoundPerson(30);

console.log(person.name); // John
console.log(person.age);  // 30
console.log(person instanceof Person); // true
```

This is still an educational approximation, not a complete specification-level polyfill. Native `bind()` also handles details such as bound function metadata and `new.target` semantics.

## **8. Important corrections to your&#x20;**`this`**&#x20;examples**

### **A.&#x20;**`null`**&#x20;and&#x20;**`undefined`**&#x20;do not always become&#x20;**`globalThis`

Your explanation says:

> If `thisArg` is null, `this` defaults to globalThis.

That is only true for a non-strict ordinary function.

```
function nonStrictFunction() {
  return this;
}

function strictFunction() {
  "use strict";
  return this;
}

console.log(nonStrictFunction.call(null) === globalThis);
// true

console.log(strictFunction.call(null));
// null
```

The conversion depends on the target function's `this` mode, not simply on whether `call()` or `apply()` was used.

Also, ES modules are automatically strict mode.

### **B. Arrow functions cannot have their&#x20;**`this`**&#x20;changed**

```
const person = {
  name: "John",

  greet: () => {
    console.log(this.name);
  }
};

person.greet.call({ name: "Alice" });
```

The arrow function uses the lexical `this` from where it was created. It does not use the object before the dot or the `thisArg` passed to `call()`.

The exact output depends on the surrounding environment. In an ES module, top-level `this` is `undefined`, so accessing `this.name` throws a `TypeError`.

### **C. A bound function can be bound more than once**

```
function show() {
  console.log(this.name);
}

const first = show.bind({ name: "John" });

const second = first.bind({ name: "Alice" });

second();

// John
```

The second `bind()` can pre-fill additional arguments, but it cannot replace the original bound `this`.

### **D.&#x20;**`new`**&#x20;takes precedence over a bound&#x20;**`this`

```
function Person(name) {
  this.name = name;
}

const BoundPerson = Person.bind(
  { name: "Old" },
  "John"
);

const person = new BoundPerson();

console.log(person.name);

// John
```

The constructor call creates a new instance, so the bound `thisArg` is ignored. The bound argument `"John"` is retained.

A useful interview rule is:

- `new` overrides the bound `thisArg` when constructing with a bound constructor.
- `bind()` overrides ordinary call-site `this` for its bound function.
- `call()` and `apply()` cannot override an existing bound `this`.
- Arrow functions always use lexical `this`.

## **9. Practical differences in React applications**

In modern React function components, developers usually use arrow functions, closures, and hooks instead of manually binding `this`.

However, understanding binding remains useful when working with JavaScript libraries, legacy React class components, DOM APIs, and callback-based enterprise code.

### **Scenario 1: React class component — why&#x20;**`bind()`**&#x20;is needed**

```
import React from "react";

class Employee extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "John"
    };

    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    console.log(this.state.name);
  }

  render() {
    return (
      <button onClick={this.handleClick}>
        Show Employee
      </button>
    );
  }
}

export default Employee;
```

Without binding, passing `this.handleClick` as a callback loses the method's original receiver.

An alternative is a class-field arrow function:

```
class Employee extends React.Component {
  state = {
    name: "John"
  };

  handleClick = () => {
    console.log(this.state.name);
  };

  render() {
    return (
      <button onClick={this.handleClick}>
        Show Employee
      </button>
    );
  }
}
```

Modern React function components generally avoid this problem because they do not use class-instance `this`.

### **Scenario 2: Reusable API functions using closures**

```
function createApiClient(baseUrl, token) {
  return {
    get(endpoint) {
      return fetch(`${baseUrl}${endpoint}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
    }
  };
}

const bankingApi = createApiClient(
  "https://api.example.com",
  "access-token"
);

bankingApi.get("/accounts");
bankingApi.get("/transactions");
```

This example uses closures rather than `bind()`: the returned methods retain access to `baseUrl` and `token`.

### **Scenario 3: Currying for reusable validation**

```
const validateField = fieldName => validator => value => {
  const valid = validator(value);

  return {
    field: fieldName,
    value,
    valid
  };
};

const validateEmail = validateField("email")(
  value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
);

console.log(validateEmail("john@example.com"));
console.log(validateEmail("invalid-email"));
```

The same pattern can be used to create reusable validators for customer IDs, account numbers, phone numbers, and transaction references.

### **Scenario 4: Partial application for permission checks**

```
function hasPermission(user, permission, resource) {
  return user.permissions.includes(permission) &&
    user.resources.includes(resource);
}

const currentUser = {
  permissions: ["READ", "UPDATE"],
  resources: ["ACCOUNTS", "PROFILE"]
};

const canAccessResource = hasPermission.bind(
  null,
  currentUser,
  "READ"
);

console.log(canAccessResource("ACCOUNTS")); // true
console.log(canAccessResource("PAYMENTS")); // false
```

This is useful for creating reusable frontend permission checks. Remember that frontend checks are only for user experience; the backend must enforce authorization independently.

### **Which technique should you choose?**

| Requirement                                       | Recommended technique        |
| ------------------------------------------------- | ---------------------------- |
| Invoke a function with another `this` immediately | `call()`                     |
| Invoke using an array of arguments                | `apply()`                    |
| Preserve `this` for a future callback             | `bind()`                     |
| Reuse a method on another object                  | Function/method borrowing    |
| Pre-fill some arguments                           | Partial application          |
| Transform a function into chained calls           | Currying                     |
| Retain configuration or state                     | Closures                     |
| Modern React function component callbacks         | Closures and arrow functions |

## **10. More corrections to your interview examples**

These are worth fixing in your notes:

| Original claim/example                                   | Correct understanding                                                                                                                     |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `apply(obj, ...data)` throws `TypeError`                 | Not necessarily; it passes the first spread value as the argument-list parameter. Use `apply(obj, data)`.                                 |
| `null` always becomes `globalThis`                       | Only for non-strict ordinary functions. Strict functions preserve `null`.                                                                 |
| Detached method always logs `undefined`                  | In strict mode, `this` is `undefined`; accessing `this.name` throws `TypeError`. In non-strict mode, it generally uses the global object. |
| Arrow function in an ES module logs `undefined`          | Accessing `this.name` when `this` is `undefined` throws `TypeError`.                                                                      |
| `new > bind > call/apply` is a universal precedence rule | It is a useful simplification for ordinary functions and bound constructors, not a complete rule for every callable type.                 |
| `bind()` only pre-fills arguments                        | It also has special constructor behavior when used with `new`.                                                                            |
| Custom `bind()` is equivalent to native `bind()`         | A simple wrapper misses constructor semantics and other native details.                                                                   |

One more issue: your custom `myCall()` and `myApply()` implementations use:

```
context = context || globalThis;
```

This is not correct for all values. It converts `0`, `false`, and `""` to `globalThis`, even though native methods treat them according to the target function's strictness. A production-quality polyfill must also handle primitive receivers, exceptions, and cleanup safely.

## **11. Senior JavaScript interview questions**

Try these before checking the answers.

**Knowledge check**

0/5 answered

**Question 1. What is the output?**

const user = { name: "John" };\n\nfunction show() {\n  return this.name;\n}\n\nconst fn = show\.bind(user);\nconsole.log(fn.call({ name: "Alice" }));

John

Alice

undefined

TypeError

**Question 2. What is the output?**

function multiply(a, b, c) {\n  return a \* b \* c;\n}\n\nconst double = multiply.bind(null, 2);\nconsole.log(double(3, 4));

9

24

12

TypeError

**Question 3. What is the output?**

const obj = {\n  value: 10,\n  getValue() {\n    return this.value;\n  }\n};\n\nconst other = { value: 50 };\nconsole.log(obj.getValue.call(other));

10

50

undefined

TypeError

**Question 4. Which statement best describes currying?**

Pre-filling any number of arguments

Converting a multi-argument function into chained function calls

Borrowing an object's method

Binding this permanently

**Question 5. What happens here?**

function Person(name) {\n  this.name = name;\n}\nconst Bound = Person.bind({ name: "Old" }, "John");\nconsole.log(new Bound().name);

Old

John

undefined

TypeError

Submit answers

## **12. Interview-ready answer**

If an interviewer asks, "Explain function borrowing, partial application, and currying," you can answer:

> Function borrowing is reusing an existing function with a different `this` context, commonly through `call()` or `apply()`. Method borrowing is a specific case where one object uses another object's method.
>
> Partial application means pre-filling some arguments to create a reusable function. JavaScript's `bind()` supports this while also binding `this`.
>
> Currying transforms a function that accepts multiple arguments into a sequence of functions that accept arguments incrementally.
>
> In enterprise applications, these techniques help with reusable utilities, API configuration, validation, permission checks, and callback handling. In modern React, closures and arrow functions are more common than manual `this` binding.

**Suggested next topic:** Implement `myCall()`, `myApply()`, and a constructor-compatible `myBind()` from scratch, including tricky interview test cases.

# **Implement&#x20;**`myCall()`**,&#x20;**`myApply()`**, and constructor-compatible&#x20;**`myBind()`**&#x20;from scratch**

These are common senior JavaScript interview questions because they test your understanding of:

1. `this` binding rules.
2. Function invocation and `this` context.
3. Rest parameters and spread syntax.
4. Closures and prototype inheritance.
5. Constructor behavior and `new.target`.

We'll implement all three methods, test edge cases, and discuss where simplified polyfills differ from native JavaScript.

## **1. Understand the native methods**

| Method    | Executes immediately? | Arguments                               | Returns         |
| --------- | --------------------- | --------------------------------------- | --------------- |
| `call()`  | Yes                   | Individual arguments                    | Function result |
| `apply()` | Yes                   | Array-like arguments                    | Function result |
| `bind()`  | No                    | Individual arguments, partially applied | New function    |

Example:

```
function introduce(city, country) {
  return `${this.name} lives in ${city}, ${country}`;
}

const user = { name: "Alex" };

introduce.call(user, "Pune", "India");

introduce.apply(user, ["Pune", "India"]);

const boundIntroduce = introduce.bind(user, "Pune");

boundIntroduce("India");
```

## **2. Implement&#x20;**`myCall()`

### **Approach**

JavaScript determines `this` from how a regular function is invoked.

If we temporarily attach the target function to the supplied object and invoke it as a method, that object becomes `this`.

For example:

```
const user = {
  name: "Alex"
};

user.introduce = introduce;

user.introduce("Pune", "India");
```

Here, `this` refers to `user`.

We can use this behavior to implement `myCall()`.

### **Implementation**

```
Function.prototype.myCall = function (context, ...args) {
  // Ensure this is a callable function.
  if (typeof this !== "function") {
    throw new TypeError("myCall must be called on a function");
  }

  // Simplified thisArg conversion.
  const receiver =
    context === null || context === undefined
      ? globalThis
      : Object(context);

  // Use a unique key to avoid overwriting an existing property.
  const fnKey = Symbol("temporaryFunction");

  receiver[fnKey] = this;

  try {
    return receiver[fnKey](...args);
  } finally {
    delete receiver[fnKey];
  }
};
```

### **Test it**

```
function greet(city, country) {
  return `Hello, I am ${this.name} from ${city}, ${country}`;
}

const person = {
  name: "Sudhir"
};

const result = greet.myCall(person, "Pune", "India");

console.log(result);
// Hello, I am Sudhir from Pune, India
```

**Execution flow:**

1. `greet.myCall(person, ...)` makes `this` inside `myCall` refer to `greet`.
2. We create a unique temporary property on `person`.
3. We assign `greet` to that property.
4. Calling `person[fnKey](...)` makes `person` the invocation receiver.
5. We return the function result.
6. `finally` removes the temporary property, even if the function throws.

**Important limitation:** This is the classic property-based polyfill, not a perfect replacement for native `call()`. It boxes primitive receivers and uses `globalThis` for nullish receivers. Native `call()` preserves the supplied `thisArg` for strict functions, including primitives, `null`, and `undefined`. It also works with non-extensible objects without adding a temporary property. Exact native semantics require an intrinsic such as `Reflect.apply()`.

## **3. Implement&#x20;**`myApply()`

The main difference from `myCall()` is how arguments are supplied.

- `myCall(context, arg1, arg2)`
- `myApply(context, [arg1, arg2])`

The second argument to native `apply()` can be any array-like object. It does not have to be an actual array.

```
Function.prototype.myApply = function (context, args) {
  if (typeof this !== "function") {
    throw new TypeError("myApply must be called on a function");
  }

  const receiver =
    context === null || context === undefined
      ? globalThis
      : Object(context);

  const fnKey = Symbol("temporaryFunction");

  // null or undefined means no arguments.
  const actualArgs =
    args === null || args === undefined
      ? []
      : Array.from(
          { length: args.length },
          (_, index) => args[index]
        );

  receiver[fnKey] = this;

  try {
    return receiver[fnKey](...actualArgs);
  } finally {
    delete receiver[fnKey];
  }
};
```

### **Test with an array**

```
function calculateTotal(price, tax, discount) {
  return price + tax - discount + this.extraCharge;
}

const order = {
  extraCharge: 10
};

const result = calculateTotal.myApply(order, [100, 18, 5]);

console.log(result);
// 123
```

### **Test with an array-like object**

```
function displayDetails(name, age) {
  return `${this.company}: ${name}, ${age}`;
}

const employee = {
  company: "ABC Technologies"
};

const args = {
  0: "Alex",
  1: 30,
  length: 2
};

console.log(displayDetails.myApply(employee, args));
// ABC Technologies: Alex, 30
```

The `length` property makes `args` array-like.

**Interview point:** `apply()` accepts array-like arguments, not just arrays. For example, an object with numeric properties and a `length` property can be used.

## **4. Implement constructor-compatible&#x20;**`myBind()`

This is the most important implementation because it tests closures, partial application, `this`, and constructor behavior.

### **First understand normal&#x20;**`bind()`

```
function Employee(name, role) {
  this.name = name;
  this.role = role;
}

const employee = {
  company: "ABC Technologies"
};

const BoundEmployee = Employee.bind(employee, "Alex");

const result = BoundEmployee("Developer");

console.log(employee);
// { company: "ABC Technologies", name: "Alex", role: "Developer" }
```

`bind()` returns a new function. It does not execute the original function immediately.

### **Constructor behavior**

Now consider:

```
function Employee(name, role) {
  this.name = name;
  this.role = role;
}

const employee = {
  company: "ABC Technologies"
};

const BoundEmployee = Employee.bind(employee, "Alex");

const person = new BoundEmployee("Developer");

console.log(person.name); // Alex
console.log(person.role); // Developer
console.log(employee.name); // undefined
```

Why?

When a bound function is invoked using `new`:

- The bound `thisArg` is ignored.
- The constructor creates a new instance.
- Previously bound arguments are still applied.
- The new instance uses the original constructor's prototype.

We can use `new.target` and `Reflect.construct()` to reproduce this behavior.

### **Constructor-compatible implementation**

```
Function.prototype.myBind = function (context, ...boundArgs) {
  if (typeof this !== "function") {
    throw new TypeError("myBind must be called on a function");
  }

  const originalFunction = this;

  function boundFunction(...laterArgs) {
    const allArgs = [...boundArgs, ...laterArgs];

    // Called with new: constructor invocation.
    if (new.target) {
      return Reflect.construct(
        originalFunction,
        allArgs,
        new.target === boundFunction
          ? originalFunction
          : new.target
      );
    }

    // Normal invocation: use the bound thisArg.
    return Reflect.apply(
      originalFunction,
      context,
      allArgs
    );
  }

  return boundFunction;
};
```

### **Test 1: Normal function invocation**

```
function greet(city, country) {
  return `${this.name} lives in ${city}, ${country}`;
}

const user = {
  name: "Alex"
};

const boundGreet = greet.myBind(user, "Pune");

console.log(boundGreet("India"));
// Alex lives in Pune, India
```

### **Test 2: Partial application**

```
function calculate(price, tax, discount) {
  return price + tax - discount;
}

const calculateWithTax = calculate.myBind(null, 1000, 180);

console.log(calculateWithTax(50));
// 1130
```

The first two arguments are pre-filled. The remaining argument is supplied when the bound function is called.

### **Test 3: Constructor invocation**

```
function Employee(name, role) {
  this.name = name;
  this.role = role;
}

Employee.prototype.getDetails = function () {
  return `${this.name} - ${this.role}`;
};

const company = {
  name: "ABC Technologies"
};

const BoundEmployee = Employee.myBind(company, "Alex");

const employee = new BoundEmployee("Developer");

console.log(employee.name);
// Alex

console.log(employee.role);
// Developer

console.log(employee.getDetails());
// Alex - Developer

console.log(employee instanceof Employee);
// true

console.log(company.name);
// ABC Technologies
```

Notice that the original `company` object was not modified.

### **Test 4: Subclassing a bound constructor**

```
function Employee(name) {
  this.name = name;
}

const BoundEmployee = Employee.myBind(null, "Alex");

class Manager extends BoundEmployee {
  constructor(department) {
    super();
    this.department = department;
  }
}

const manager = new Manager("Engineering");

console.log(manager.name);
// Alex

console.log(manager.department);
// Engineering

console.log(manager instanceof Manager);
// true

console.log(manager instanceof Employee);
// true
```

When a subclass invokes the bound constructor through `super()`, `new.target` is the subclass. Passing that `new.target` to `Reflect.construct()` preserves the subclass prototype.

One additional detail is needed to make the constructor behavior more complete: native bound constructors also support `instanceof` checks against the bound function.

Add this before `return boundFunction` in the implementation:

```
Object.defineProperty(boundFunction, Symbol.hasInstance, {
  value(instance) {
    return instance instanceof originalFunction;
  }
});
```

Now test:

```
function Employee(name) {
  this.name = name;
}

const BoundEmployee = Employee.myBind(null, "Alex");

const employee = new BoundEmployee();

console.log(employee instanceof Employee);
// true

console.log(employee instanceof BoundEmployee);
// true
```

## **5. Tricky interview test cases**

These cases are particularly useful for understanding the differences between the three implementations and native JavaScript.

### **Case 1: Repeated binding**

```
function show() {
  return this.name;
}

const first = {
  name: "First"
};

const second = {
  name: "Second"
};

const bound1 = show.myBind(first);
const bound2 = bound1.myBind(second);

console.log(bound2());
// First
```

**Why?** Once a function is bound, another `bind()` cannot change its bound `this`.

### **Case 2: Bound arguments accumulate**

```
function add(a, b, c) {
  return a + b + c;
}

const first = add.myBind(null, 10);
const second = first.myBind(null, 20);

console.log(second(30));
// 60
```

The first bound argument remains, and the second bind adds another argument.

### **Case 3: Arrow functions ignore&#x20;**`this`**&#x20;binding**

```
const user = {
  name: "Alex"
};

const greet = () => {
  return this.name;
};

console.log(greet.myCall(user));
```

The result depends on the lexical environment where the arrow was created. In an ES module, top-level `this` is `undefined`, so accessing `this.name` throws a `TypeError`.

`call()`, `apply()`, and `bind()` cannot change an arrow function's lexical `this`.

### **Case 4: Strict versus non-strict functions**

```
function strictFunction() {
  "use strict";
  return this;
}

console.log(strictFunction.call(null));
// null

console.log(strictFunction.call(100));
// 100
```

For a non-strict ordinary function, JavaScript converts a nullish `thisArg` to the global object and boxes primitive values.

Our property-based `myCall()` and `myApply()` implementations do not perfectly reproduce these strict-mode semantics.

### **Case 5:&#x20;**`new`**&#x20;overrides the bound&#x20;**`this`

```
function User(name) {
  this.name = name;
}

const existingUser = {
  name: "Existing"
};

const BoundUser = User.myBind(existingUser, "New User");

const result = new BoundUser();

console.log(result.name);
// New User

console.log(existingUser.name);
// Existing
```

Constructor invocation creates a new instance rather than using the bound object as `this`.

### **Case 6: Passing an array-like object to&#x20;**`myApply()`

```
function display(a, b) {
  return `${this.name}: ${a}, ${b}`;
}

const user = {
  name: "Alex"
};

const args = {
  0: "React",
  1: "JavaScript",
  length: 2
};

console.log(display.myApply(user, args));
// Alex: React, JavaScript
```

### **Case 7: Function throws an error**

```
function test() {
  throw new Error("Something went wrong");
}

const user = {};

try {
  test.myCall(user);
} catch (error) {
  console.log(error.message);
}

console.log(Reflect.ownKeys(user));
// []
```

Our `finally` block removes the temporary function property even when the invoked function throws.

### **Case 8: Non-extensible object**

```
const user = Object.freeze({
  name: "Alex"
});

function greet() {
  return this.name;
}

console.log(greet.call(user));
// Alex
```

Native `call()` works here. The property-based `myCall()` implementation will fail because it cannot add a temporary property to the frozen object.

## **6. Comparison of all three implementations**

| Feature                      | `myCall()`           | `myApply()`          | `myBind()`              |
| ---------------------------- | -------------------- | -------------------- | ----------------------- |
| Immediate execution          | Yes                  | Yes                  | No                      |
| Argument handling            | Rest parameters      | Array-like           | Bound + later arguments |
| Returns function result      | Yes                  | Yes                  | No, returns function    |
| Supports partial application | No                   | No                   | Yes                     |
| Constructor behavior         | Normal function call | Normal function call | Yes, using `new`        |
| Uses temporary property      | Yes                  | Yes                  | No                      |
| Uses `Reflect.construct`     | No                   | No                   | Yes                     |

## **7. Production-quality considerations**

There are some important differences between an interview polyfill and a fully native-compatible implementation.

| Concern                      | Our implementation                                         | Native behavior                            |
| ---------------------------- | ---------------------------------------------------------- | ------------------------------------------ |
| Strict `this` semantics      | Not fully supported by property-based call/apply           | Fully supported                            |
| Frozen objects               | Temporary property fails                                   | Works                                      |
| Existing property collisions | Symbol reduces collision risk                              | No temporary property                      |
| Arrow function binding       | Cannot change lexical `this`                               | Cannot change lexical `this`               |
| Bound constructor            | Supported                                                  | Supported                                  |
| Bound function `instanceof`  | Supported with `Symbol.hasInstance`                        | Supported                                  |
| Non-constructible target     | `new` ultimately throws, but wrapper remains constructible | Bound function itself is non-constructible |

Also, native `bind()` preserves important function metadata and has special internal behavior. A complete native polyfill is more complicated than these educational implementations.

**A useful implementation rule:** use `Object.defineProperty()` when installing your custom methods on `Function.prototype`, so they are non-enumerable rather than adding enumerable properties to every function.

```
Object.defineProperty(Function.prototype, "myCall", {
  value: function (context, ...args) {
    // Implementation
  },
  writable: true,
  configurable: true
});
```

For production application code, use native `call()`, `apply()`, `bind()`, or `Reflect.apply()` rather than custom prototype modifications.

## **8. Senior JavaScript interview questions**

**Test your understanding**

5/5 answered

**1. What is the main difference between call() and apply()?**

They use different this-binding rules

They differ in how arguments are passed

apply() returns a new function

call() supports constructors only

**Correct**

Both invoke immediately. call() accepts individual arguments; apply() accepts an array-like argument list.

**2. What happens when a bound function is invoked using new?**

The bound thisArg is used

The bound arguments are discarded

The bound thisArg is ignored, but bound arguments remain

The constructor always throws

**Incorrect — The bound thisArg is ignored, but bound arguments remain**

Constructor invocation creates a new instance. The bound thisArg is ignored, while pre-filled arguments are retained.

**3. Can bind() change the this value of an arrow function?**

Yes, always

Only when called with new

No, arrow functions use lexical this

Only in strict mode

**Incorrect — No, arrow functions use lexical this**

Arrow functions do not have their own this binding.

**4. Why use finally in the property-based myCall() implementation?**

To initialize this

To clean up the temporary property even if the function throws

To make the function asynchronous

To preserve the prototype

**Incorrect — To clean up the temporary property even if the function throws**

The temporary property must be removed on both successful and exceptional execution.

**5. What does Reflect.construct() help implement in myBind()?**

Argument validation

Prototype-safe constructor invocation

Array-like conversion

Lexical this

**Incorrect — Prototype-safe constructor invocation**

Reflect.construct() invokes the target as a constructor and allows control over newTarget.

Check answers

**Score: 1 / 5**

Retry quiz

## **9. Interview-ready explanation**

You can explain your implementation like this:

> `call()`, `apply()`, and `bind()` are used to control the `this` value of a regular function. I can implement simplified versions of `call()` and `apply()` by temporarily attaching the target function to the supplied object and invoking it as a method. I use a unique Symbol to avoid property collisions and a finally block to clean up.
>
> For `bind()`, I return a new function that closes over the original function, bound `this`, and pre-filled arguments. To support constructor invocation, I check `new.target` and use `Reflect.construct()`. This ensures that the bound `this` is ignored during construction while preserving the bound arguments and prototype behavior.

**Recommended next topic:** Implement `Array.prototype.map()`, `filter()`, `reduce()`, and `flat()` from scratch, including polyfill edge cases and tricky interview tests.

# **Implement&#x20;**`map()`**,&#x20;**`filter()`**,&#x20;**`reduce()`**, and&#x20;**`flat()`**&#x20;from scratch**

These are important JavaScript coding-round questions for senior frontend and full-stack developers. The key is not just reproducing the output: a good polyfill should understand **sparse arrays, callback arguments,&#x20;**`thisArg`**, initial accumulator values, recursion, and array-like behavior**.

We'll implement each method, test tricky cases, identify common incorrect implementations, and finish with interview questions.

## **1. Understand the native methods**

| Method     | Purpose                                    | Returns                  |
| ---------- | ------------------------------------------ | ------------------------ |
| `map()`    | Transform each existing element            | New array of same length |
| `filter()` | Keep elements passing a condition          | New array                |
| `reduce()` | Accumulate elements into one result        | Accumulator              |
| `flat()`   | Flatten nested arrays to a specified depth | New flattened array      |

Example:

```
const numbers = [1, 2, 3, 4];

const mapped = numbers.map(n => n * 2);
// [2, 4, 6, 8]

const filtered = numbers.filter(n => n > 2);
// [3, 4]

const total = numbers.reduce((sum, n) => sum + n, 0);
// 10

const flattened = [1, [2, [3, 4]]].flat(2);
// [1, 2, 3, 4]
```

# **2. Implement&#x20;**`myMap()`

## **How native&#x20;**`map()`**&#x20;works**

Native `map()`:

1. Validates that the receiver is not null or undefined.
2. Converts the receiver to an object.
3. Reads and normalizes its length.
4. Creates a new result array with that length.
5. Checks whether each index exists using `HasProperty`.
6. Invokes the callback for existing indexes only.
7. Stores the callback result at the corresponding index.

**Important:** `map()` skips holes in sparse arrays, preserving those holes in the result.

## **Implementation**

```
Array.prototype.myMap = function (callback, thisArg) {
  if (this == null) {
    throw new TypeError("Cannot map null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const source = Object(this);
  const length = source.length >>> 0;

  const result = new Array(length);

  for (let i = 0; i < length; i++) {
    if (i in source) {
      result[i] = callback.call(thisArg, source[i], i, source);
    }
  }

  return result;
};
```

### **Example 1: Transform values**

```
const numbers = [1, 2, 3, 4];

const result = numbers.myMap((value) => {
  return value * 2;
});

console.log(result);
// [2, 4, 6, 8]
```

### **Example 2: Callback arguments**

```
const users = ["Alex", "John", "Sam"];

const result = users.myMap((value, index, array) => {
  return `${index}: ${value} (total: ${array.length})`;
});

console.log(result);
```

Output:

```
[
  "0: Alex (total: 3)",
  "1: John (total: 3)",
  "2: Sam (total: 3)"
]
```

The callback receives:

- `value`: Current element.
- `index`: Current index.
- `array`: Original source array.

### **Example 3:&#x20;**`thisArg`

```
const multiplier = {
  factor: 5
};

const numbers = [1, 2, 3];

const result = numbers.myMap(function (value) {
  return value * this.factor;
}, multiplier);

console.log(result);
// [5, 10, 15]
```

**Interview point:** Use a regular callback function when you want `thisArg` to control `this`. An arrow callback has lexical `this` and ignores the supplied `thisArg`.

## **Tricky&#x20;**`map()`**&#x20;test cases**

### **Test 1: Sparse arrays**

```
const numbers = [1, , 3];

const result = numbers.myMap(value => value * 2);

console.log(result);
// [2, empty, 6]

console.log(1 in result);
// false
```

Why? The method checks whether the index exists before invoking the callback.

### **Test 2: Modifying the original array**

```
const numbers = [1, 2, 3];

const result = numbers.myMap((value, index, array) => {
  if (index === 0) {
    array.push(4);
  }

  return value * 2;
});

console.log(result);
// [2, 4, 6]

console.log(numbers);
// [1, 2, 3, 4]
```

The initial length is captured before iteration. Appended elements beyond that length are not visited.

### **Test 3: Changing an upcoming element**

```
const numbers = [1, 2, 3];

const result = numbers.myMap((value, index, array) => {
  if (index === 0) {
    array[1] = 100;
  }

  return value;
});

console.log(result);
// [1, 100, 3]
```

The value is read when its index is visited, not copied at the start.

# **3. Implement&#x20;**`myFilter()`

## **How native&#x20;**`filter()`**&#x20;works**

`filter()` checks each existing element and includes it in the result only when the callback returns a truthy value.

Unlike `map()`, the result does not preserve the original indexes or length.

### **Implementation**

```
Array.prototype.myFilter = function (callback, thisArg) {
  if (this == null) {
    throw new TypeError("Cannot filter null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const source = Object(this);
  const length = source.length >>> 0;

  const result = [];

  for (let i = 0; i < length; i++) {
    if (i in source) {
      const value = source[i];

      if (callback.call(thisArg, value, i, source)) {
        result.push(value);
      }
    }
  }

  return result;
};
```

### **Example 1: Filter even numbers**

```
const numbers = [1, 2, 3, 4, 5, 6];

const result = numbers.myFilter(number => number % 2 === 0);

console.log(result);
// [2, 4, 6]
```

### **Example 2: Filter employees**

```
const employees = [
  { name: "Alex", salary: 50000, active: true },
  { name: "John", salary: 30000, active: false },
  { name: "Sam", salary: 70000, active: true }
];

const result = employees.myFilter(employee => {
  return employee.active && employee.salary > 40000;
});

console.log(result);
// [
//   { name: "Alex", salary: 50000, active: true },
//   { name: "Sam", salary: 70000, active: true }
// ]
```

### **Example 3:&#x20;**`thisArg`

```
const config = {
  minimumSalary: 40000
};

const employees = [
  { name: "Alex", salary: 50000 },
  { name: "John", salary: 30000 },
  { name: "Sam", salary: 70000 }
];

const result = employees.myFilter(function (employee) {
  return employee.salary >= this.minimumSalary;
}, config);

console.log(result);
// Alex and Sam
```

## **Tricky&#x20;**`filter()`**&#x20;test cases**

### **Test 1: Sparse arrays**

```
const numbers = [1, , 3, , 5];

const result = numbers.myFilter(value => true);

console.log(result);
// [1, 3, 5]
```

Unlike `map()`, `filter()` produces a compact array containing only the accepted elements.

### **Test 2: Callback returns non-boolean values**

```
const values = [0, 1, "", "hello", null, 10];

const result = values.myFilter(value => value);

console.log(result);
// [1, "hello", 10]
```

The callback result is converted to a boolean condition. It does not have to return literal `true` or `false`.

### **Test 3: Modifying the original array**

```
const numbers = [1, 2, 3];

const result = numbers.myFilter((value, index, array) => {
  if (index === 0) {
    array.push(4);
  }

  return true;
});

console.log(result);
// [1, 2, 3]

console.log(numbers);
// [1, 2, 3, 4]
```

Again, the original length is captured before iteration.

### `map()`**&#x20;vs&#x20;**`filter()`**&#x20;— important difference**

```
const numbers = [1, 2, 3, 4];

const mapped = numbers.map(value => value > 2);

const filtered = numbers.filter(value => value > 2);

console.log(mapped);
// [false, false, true, true]

console.log(filtered);
// [3, 4]
```

- `map()` transforms each existing element.
- `filter()` decides which existing elements to retain.

# **4. Implement&#x20;**`myReduce()`

`reduce()` is one of the most frequently asked JavaScript interview questions.

## **How native&#x20;**`reduce()`**&#x20;works**

`reduce()` executes a reducer callback for each existing element and carries an accumulator between iterations.

Its callback receives four arguments:

```
callback(accumulator, currentValue, currentIndex, array)
```

There are two different execution paths:

**When an initial value is supplied:**

- The initial value becomes the accumulator.
- Iteration starts at index `0`.

**When no initial value is supplied:**

- The first existing array element becomes the accumulator.
- Iteration begins after that element.
- An empty array throws a `TypeError`.

A particularly important detail: explicitly passing `undefined` counts as supplying an initial value.

## **Implementation**

```
Array.prototype.myReduce = function (callback, initialValue) {
  if (this == null) {
    throw new TypeError("Cannot reduce null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const source = Object(this);
  const length = source.length >>> 0;

  let accumulator;
  let index = 0;

  // Check whether an initial value was supplied.
  if (arguments.length >= 2) {
    accumulator = initialValue;
  } else {
    // Find the first existing element.
    while (index < length && !(index in source)) {
      index++;
    }

    if (index >= length) {
      throw new TypeError(
        "Reduce of empty array with no initial value"
      );
    }

    accumulator = source[index];
    index++;
  }

  // Process remaining existing elements.
  for (; index < length; index++) {
    if (index in source) {
      accumulator = callback(
        accumulator,
        source[index],
        index,
        source
      );
    }
  }

  return accumulator;
};
```

### **Example 1: Sum of numbers**

```
const numbers = [10, 20, 30, 40];

const result = numbers.myReduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, 0);

console.log(result);
// 100
```

Execution walkthrough:

| Iteration | Accumulator | Current value | New accumulator |
| --------- | ----------- | ------------- | --------------- |
| Initial   | 0           | —             | 0               |
| 1         | 0           | 10            | 10              |
| 2         | 10          | 20            | 30              |
| 3         | 30          | 30            | 60              |
| 4         | 60          | 40            | 100             |

### **Example 2: Reduce without an initial value**

```
const numbers = [10, 20, 30];

const result = numbers.myReduce((acc, current) => {
  return acc + current;
});

console.log(result);
// 60
```

Here, `10` is the initial accumulator. The callback first runs at index `1`.

### **Example 3: Count occurrences**

```
const fruits = [
  "apple",
  "banana",
  "apple",
  "orange",
  "banana",
  "apple"
];

const result = fruits.myReduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;

  return acc;
}, {});

console.log(result);
// {
//   apple: 3,
//   banana: 2,
//   orange: 1
// }
```

### **Example 4: Group employees by department**

```
const employees = [
  { name: "Alex", department: "IT" },
  { name: "John", department: "HR" },
  { name: "Sam", department: "IT" },
  { name: "Mike", department: "HR" }
];

const grouped = employees.myReduce((acc, employee) => {
  const department = employee.department;

  if (!acc[department]) {
    acc[department] = [];
  }

  acc[department].push(employee);

  return acc;
}, {});

console.log(grouped);
```

Result:

```
{
  IT: [
    { name: "Alex", department: "IT" },
    { name: "Sam", department: "IT" }
  ],
  HR: [
    { name: "John", department: "HR" },
    { name: "Mike", department: "HR" }
  ]
}
```

## **Tricky&#x20;**`reduce()`**&#x20;test cases**

### **Test 1: Empty array with initial value**

```
console.log([].myReduce((acc, value) => acc + value, 100));
// 100
```

No callback invocation occurs. The initial accumulator is returned.

### **Test 2: Empty array without initial value**

```
[].myReduce((acc, value) => acc + value);
```

TypeError

An empty array without an initial value has no element to use as the accumulator.

### **Test 3: Explicitly passing&#x20;**`undefined`

```
const numbers = [10, 20, 30];

const result = numbers.myReduce((acc, value) => {
  return (acc ?? 0) + value;
}, undefined);

console.log(result);
// 60
```

This is different from omitting the initial value.

- Omitted initial value: first existing element becomes accumulator.
- Explicit `undefined`: `undefined` is the initial accumulator, and iteration starts at index zero.

### **Test 4: Sparse arrays**

```
const numbers = [, , 10, 20];

const result = numbers.myReduce((acc, value) => {
  return acc + value;
});

console.log(result);
// 30
```

The first existing element (`10`) becomes the accumulator. Holes are skipped.

### **Test 5: Returning the accumulator**

```
const numbers = [1, 2, 3];

const result = numbers.myReduce((acc, value) => {
  acc.push(value * 2);
  return acc;
}, []);

console.log(result);
// [2, 4, 6]
```

The reducer must return the next accumulator. Forgetting the return statement can cause the next iteration's accumulator to become `undefined`.

### **Test 6: Object accumulation**

```
const numbers = [1, 2, 3];

const result = numbers.myReduce((acc, value) => {
  acc.total += value;
  return acc;
}, { total: 0 });

console.log(result);
// { total: 6 }
```

The accumulator can be an object, array, string, number, or any other value.

# **5. Implement&#x20;**`myFlat()`

`flat()` creates a new array by flattening nested arrays to a specified depth.

Native behavior:

```
const numbers = [1, [2, [3, [4]]]];

console.log(numbers.flat());
// [1, 2, [3, [4]]]

console.log(numbers.flat(2));
// [1, 2, 3, [4]]

console.log(numbers.flat(Infinity));
// [1, 2, 3, 4]
```

Default depth is `1`.

## **Implementation using recursion**

```
Array.prototype.myFlat = function (depth = 1) {
  if (this == null) {
    throw new TypeError("Cannot flat null or undefined");
  }

  const source = Object(this);
  const length = source.length >>> 0;

  const result = [];

  function flatten(array, currentDepth) {
    for (let i = 0; i < array.length; i++) {
      // Skip holes in sparse arrays.
      if (!(i in array)) {
        continue;
      }

      const value = array[i];

      if (Array.isArray(value) && currentDepth > 0) {
        flatten(value, currentDepth - 1);
      } else {
        result.push(value);
      }
    }
  }

  const normalizedDepth = Number.isNaN(Number(depth))
    ? 0
    : Math.trunc(Number(depth));

  flatten(source, normalizedDepth);

  return result;
};
```

This is an educational implementation. It handles ordinary arrays and depth values, but does not fully reproduce native `flat()` behavior for custom species, proxies, and every specification-level conversion edge case.

### **Example 1: Default depth**

```
const numbers = [1, [2, 3], [4, 5]];

console.log(numbers.myFlat());
// [1, 2, 3, 4, 5]
```

### **Example 2: Depth 2**

```
const numbers = [
  1,
  [2, [3, 4]],
  [5, [6, [7]]]
];

console.log(numbers.myFlat(2));
// [1, 2, 3, 4, 5, 6, [7]]
```

### **Example 3: Infinite depth**

```
const numbers = [
  1,
  [2, [3, [4, [5]]]]
];

console.log(numbers.myFlat(Infinity));
// [1, 2, 3, 4, 5]
```

### **Example 4: Negative depth**

```
const numbers = [1, [2, [3]]];

console.log(numbers.myFlat(-1));
// [1, [2, [3]]]
```

A negative depth behaves like zero: no nested array is flattened.

## **Tricky&#x20;**`flat()`**&#x20;test cases**

### **Test 1: Sparse arrays**

```
const numbers = [1, , 3, [4, , 6]];

console.log(numbers.myFlat());
// [1, 3, 4, 6]
```

Native `flat()` removes holes from arrays at the levels being flattened.

### **Test 2: Flatten only arrays**

```
const data = [
  1,
  { values: [2, 3] },
  [4, 5]
];

console.log(data.myFlat());
// [1, { values: [2, 3] }, 4, 5]
```

`flat()` does not recursively flatten arrays inside objects.

### **Test 3: Strings are not flattened**

```
const data = [
  "hello",
  ["react", "javascript"]
];

console.log(data.myFlat());
// ["hello", "react", "javascript"]
```

A string is not treated as a nested array or iterable.

### **Test 4: Depth zero**

```
const data = [1, [2, [3]]];

console.log(data.myFlat(0));
// [1, [2, [3]]]
```

### **Test 5: Original array remains unchanged**

```
const data = [1, [2, [3]]];

const result = data.myFlat(Infinity);

console.log(data);
// [1, [2, [3]]]

console.log(result);
// [1, 2, 3]
```

`flat()` creates a new outer array. It does not deep-clone objects or other retained values.

### **Test 6: Nested array reference**

```
const nested = [2, 3];

const data = [1, nested];

const result = data.myFlat();

console.log(result);
// [1, 2, 3]
```

The nested array is expanded into the result. Objects within the array would retain their original references.

# **6. Important polyfill edge cases and specification details**

The four implementations above use:

```
const length = source.length >>> 0;
```

This is a common interview shortcut, but it is not an exact implementation of the specification's `LengthOfArrayLike` operation.

The unsigned right shift converts the length to a 32-bit unsigned integer. For example, a length larger than \\(2^{32}-1\\) wraps around.

A more accurate educational helper is:

```
function toLength(value) {
  const number = Number(value);

  if (Number.isNaN(number) || number <= 0) {
    return 0;
  }

  if (number === Infinity) {
    return Number.MAX_SAFE_INTEGER;
  }

  return Math.min(
    Math.floor(number),
    Number.MAX_SAFE_INTEGER
  );
}
```

Replace `source.length >>> 0` with:

```
const length = toLength(source.length);
```

This better represents the specification's `ToLength` behavior.

There are other important details:

| Edge case                                   | Native behavior                                                                |
| ------------------------------------------- | ------------------------------------------------------------------------------ |
| Null or undefined receiver                  | Throws `TypeError`                                                             |
| Non-function callback for map/filter/reduce | Throws `TypeError`                                                             |
| Sparse array                                | Skips missing indexes                                                          |
| Inherited numeric property                  | Treats it as present                                                           |
| Element appended during iteration           | Does not visit beyond initial length                                           |
| Upcoming element modified during iteration  | Reads its updated value when visited                                           |
| `map()`                                     | Preserves holes                                                                |
| `filter()`                                  | Produces a compact result                                                      |
| `reduce()`                                  | Skips holes and finds first existing element when no initial value is supplied |
| `flat()`                                    | Removes holes at flattened levels                                              |

## **Why use&#x20;**`index in source`**&#x20;instead of checking&#x20;**`source[i] !== undefined`**?**

Consider:

```
const values = [10, undefined, 30];

console.log(1 in values);
// true

console.log(values[1]);
// undefined

console.log(10 in values);
// false
```

An explicitly stored `undefined` is a real array element. A hole is an absent property.

Therefore:

```
if (i in source)
```

is the correct approach for matching the native methods' property-presence behavior, including inherited properties.

# **7. Array methods — common mistakes**

\| Incorrect approach | Why it is wrong |\
\|---|---|\
\| Using `for...of` for `map()` | It visits array holes as `undefined`, unlike native `map()` |\
\| Using `for...in` | It can visit inherited and non-index enumerable properties |\
\| Checking `source[i] !== undefined` | Confuses holes with explicitly stored `undefined` |\
\| Using `filter()` to implement `map()` | Changes length and removes rejected values |\
\| Starting `reduce()` with `0` always | Breaks the no-initial-value behavior and non-numeric accumulations |\
\| Using `depth = depth || 1` in `flat()` | Incorrectly turns explicit depth `0` into `1` |\
\| Mutating the original array in `flat()` | Native `flat()` returns a new array |\
\| Recursively flattening every object | Native `flat()` only recursively expands actual arrays |

## **8. Practical React and enterprise scenarios**

### **Scenario 1:&#x20;**`map()`**&#x20;for rendering transaction records**

```
function TransactionList({ transactions }) {
  return (
    <ul>
      {transactions.map(transaction => (
        <li key={transaction.id}>
          {transaction.description}: {transaction.amount}
        </li>
      ))}
    </ul>
  );
}
```

Use a stable unique key, not the array index, when the list can be reordered, inserted into, or deleted from.

### **Scenario 2:&#x20;**`filter()`**&#x20;for search**

```
function searchTransactions(transactions, searchText) {
  const query = searchText.trim().toLowerCase();

  return transactions.filter(transaction =>
    transaction.description.toLowerCase().includes(query)
  );
}
```

For a large dataset, consider server-side filtering, debouncing, and pagination rather than filtering thousands of records on every keystroke.

### **Scenario 3:&#x20;**`reduce()`**&#x20;for dashboard totals**

```
const totalAmount = transactions.reduce((total, transaction) => {
  return total + transaction.amount;
}, 0);
```

For financial applications, consider integer minor units (such as paise) or an appropriate decimal arithmetic library rather than relying on floating-point currency calculations.

### **Scenario 4:&#x20;**`flat()`**&#x20;for nested menu structures**

```
const menu = [
  "Dashboard",
  ["Accounts", ["Savings", "Current"]],
  ["Reports", ["Monthly", "Annual"]]
];

const flattenedMenu = menu.flat(Infinity);

console.log(flattenedMenu);
// [
//   "Dashboard",
//   "Accounts",
//   "Savings",
//   "Current",
//   "Reports",
//   "Monthly",
//   "Annual"
// ]
```

Use `flat(Infinity)` only when the data structure is expected to be safely nestable and the required output is genuinely flat.

# **9. More difficult senior interview test cases**

Try predicting each output before running the code.

### **Test 1: Hole versus&#x20;**`undefined`

```
const arr = [1, , undefined, 4];

console.log(arr.map(x => x));
// [1, empty, undefined, 4]

console.log(arr.filter(x => true));
// [1, undefined, 4]

console.log(arr.reduce((acc, x) => {
  return acc + 1;
}, 0));
// 3

console.log(arr.flat());
// [1, undefined, 4]
```

**Key lesson:** A hole is not the same as an explicitly stored `undefined`.

### **Test 2: Inherited array index**

```
const prototype = {
  1: 100
};

const arr = [10, , 30];

Object.setPrototypeOf(arr, prototype);

console.log(arr.map(x => x * 2));
// [20, 200, 60]
```

Why does this happen?

The `in` operator checks both own properties and inherited properties. Native array methods use property-presence checks, so inherited indexed properties can be visited.

### **Test 3: Reduce without initial value and leading holes**

```
const arr = [, , 10, 20, 30];

const result = arr.reduce((acc, value, index) => {
  console.log(index);
  return acc + value;
});

console.log(result);
```

Output:

```
3
4
60
```

The first existing element (`10`) becomes the accumulator, so the callback starts at index `3`.

### **Test 4: Flat with fractional depth**

```
const arr = [1, [2, [3, [4]]]];

console.log(arr.flat(1.9));
// [1, 2, [3, [4]]]
```

The depth is converted to an integer by truncating the fractional part.

### **Test 5: Array-like object**

```
const arrayLike = {
  0: "React",
  1: "JavaScript",
  2: "Node",
  length: 3
};

console.log(Array.prototype.map.call(
  arrayLike,
  value => value.toUpperCase()
));

// ["REACT", "JAVASCRIPT", "NODE"]
```

`map()`, `filter()`, and `reduce()` are generic methods: they can operate on suitable array-like objects, not only actual arrays.

`flat()` is also generic for its outer receiver, although only nested arrays are recursively flattened.

# **10. How to install custom methods safely**

During interviews, assigning directly to `Array.prototype` is acceptable for demonstration. In real applications, modifying built-in prototypes is generally discouraged.

A safer way to install an educational implementation is:

```
Object.defineProperty(Array.prototype, "myMap", {
  value: function (callback, thisArg) {
    // myMap implementation
  },
  writable: true,
  configurable: true,
  enumerable: false
});
```

Why `enumerable: false`?

```
const arr = [10, 20, 30];

for (const key in arr) {
  console.log(key);
}
```

If you assign methods directly:

```
Array.prototype.myMap = function () {};
```

the property is enumerable by default and can unexpectedly appear in `for...in` loops over arrays.

Native array methods are non-enumerable.

## **11. Native specification details worth knowing**

The implementations in this guide are educational polyfills, not complete replacements for native methods.

There are some advanced differences:

| Specification feature | Why it matters                                                                                 |
| --------------------- | ---------------------------------------------------------------------------------------------- |
| `ArraySpeciesCreate`  | Native `map()`, `filter()`, and `flat()` can use a custom constructor through `Symbol.species` |
| `LengthOfArrayLike`   | Correctly normalizes array-like length, including large values                                 |
| `HasProperty`         | Includes inherited indexed properties                                                          |
| `Call`                | Invokes the callback with the correct argument and `this` semantics                            |
| `FlattenIntoArray`    | Defines the native recursive flattening behavior                                               |
| `ToIntegerOrInfinity` | Defines how `flat()` converts its depth argument                                               |

For example, a custom array subclass can affect the type of array returned by native `map()` and `filter()`. Our implementations always create ordinary arrays.

# **12. Interview practice — test your understanding**

**Senior JavaScript coding quiz**

7/7 answered

**1. What does map() do when an array contains a hole?**

Calls callback with undefined

Skips the index and preserves the hole

Removes the index

Throws TypeError

**Incorrect — Skips the index and preserves the hole**

map() skips missing properties and creates a corresponding hole in the result.

**2. What happens when reduce() receives an empty array without an initial value?**

Returns undefined

Returns 0

Throws TypeError

Returns an empty array

**Correct**

There is no element to use as the initial accumulator.

**3. What does filter() return when its callback returns a truthy string?**

Throws TypeError

Keeps the element

Keeps only the string

Converts the element to a string

**Correct**

The callback result is evaluated for truthiness.

**4. What does flat(2) do?**

Flattens exactly two nested arrays everywhere

Flattens up to two levels

Flattens only arrays of length two

Flattens everything

**Incorrect — Flattens up to two levels**

Depth specifies the maximum number of nested array levels to flatten.

**5. Which check best distinguishes a hole from an explicit undefined value?**

arr[i] !== undefined

Boolean(arr[i])

i in arr

typeof arr[i]

**Incorrect — i in arr**

The in operator checks whether the property exists, including inherited properties.

**6. What happens if an element is appended during map() execution?**

It is always visited

It is visited only if its value is truthy

It is not visited if its index is beyond the initially captured length

map() throws

**Incorrect — It is not visited if its index is beyond the initially captured length**

The iteration length is captured before callbacks execute.

**7. Which method produces a compact array after skipping holes?**

map()

filter()

reduce()

All of them

**Correct**

filter() adds only accepted existing elements to a new result array.

Submit answers

# **3 / 7**

Retry

## **13. What to say in a senior developer interview**

> I understand the internal behavior of JavaScript array methods and can implement simplified polyfills using loops and callbacks. For `map()` and `filter()`, I capture the initial length and check property existence to handle sparse arrays correctly. For `reduce()`, I distinguish between an omitted initial value and an explicitly supplied `undefined`, and find the first existing element when needed. For `flat()`, I use recursion and depth tracking while skipping holes. I also consider inherited indexes, array-like objects, callback arguments, mutation during iteration, and specification details such as `ArraySpeciesCreate`.

**Recommended next coding-round topic:** Implement `Promise.all()`, `Promise.allSettled()`, `Promise.race()`, and `Promise.any()` from scratch, including asynchronous edge cases and concurrency interview questions.
