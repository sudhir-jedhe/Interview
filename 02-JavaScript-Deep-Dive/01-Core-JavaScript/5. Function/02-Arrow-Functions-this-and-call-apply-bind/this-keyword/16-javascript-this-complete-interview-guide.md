# **JavaScript **`this`** — Complete Interview Guide**

This image covers 20 important aspects of JavaScript's `this` keyword. The most important rule to remember is:

Golden rule

`this`** is determined by how a function is called, not where it is written.**

Exception: Arrow functions don't have their own `this`; they inherit it from their surrounding lexical scope.

Let's go through each concept with examples and common interview traps.

## **1. Global context**

```javascript
console.log(this);
```

| Environment                        | Result           |
| ---------------------------------- | ---------------- |
| Browser, classic script            | `window`         |
| Browser, strict classic script     | `window`         |
| Node.js CommonJS module, top level | `module.exports` |
| Node.js ES module, top level       | `undefined`      |

Important: The image's statement that browser global `this` becomes `undefined` in strict mode is incorrect. Strict mode changes `this` for regular function calls, not the top-level `this` of a classic browser script.

## **2. Regular function**

```javascript
function show() {
  console.log(this);
}

show();
```

- Non-strict browser script: `window`.
- Strict mode: `undefined`.
- Node.js behavior depends on the module system and strictness.

```javascript
"use strict";

function show() {
  console.log(this);
}

show(); // undefined
```

## **3. Object method**

```javascript
const user = {
  name: "Priya",

  greet() {
    console.log(this.name);
  },
};

user.greet(); // Priya
```

Here, `this` refers to the object before the dot: `user`.

## **4. Nested objects**

```javascript
const company = {
  department: {
    name: "Frontend",

    show() {
      console.log(this.name);
    },
  },
};

company.department.show();
// Frontend
```

`this` refers to `company.department`, not `company`.

## **5. Losing **`this`

One of the most common interview questions.

```javascript
const user = {
  name: "Priya",

  greet() {
    console.log(this.name);
  },
};

const fn = user.greet;

fn(); // undefined (strict mode)
```

Why?

Because the function was extracted from the object. It is now called as a standalone function.

Fix:

```javascript
const fn = user.greet.bind(user);

fn(); // Priya
```

## **6. Arrow function**

Arrow functions don't have their own `this`.

```javascript
const user = {
  name: "Priya",

  greet: () => {
    console.log(this.name);
  },
};

user.greet(); // Not "Priya"
```

The arrow inherits `this` from its surrounding lexical scope.

Use a regular method when you need the object as `this`.

## **7. Arrow function inside a method**

```javascript
const user = {
  name: "Priya",

  greet() {
    const print = () => {
      console.log(this.name);
    };

    print();
  },
};

user.greet(); // Priya
```

Why does this work?

1. `greet()` is called as `user.greet()`.
2. Therefore, `this` inside `greet` is `user`.
3. The arrow function inherits that `this`.

Interview favourite

## **8. Constructor function**

```javascript
function User(name) {
  this.name = name;
}

const user = new User("Priya");

console.log(user.name); // Priya
```

When called with `new`:

1. A new object is created.
2. The constructor's `this` refers to that object.
3. The object's prototype is linked to the constructor's prototype.
4. The new object is returned unless the constructor explicitly returns another object.

## **9. Classes**

```javascript
class User {
  constructor(name) {
    this.name = name;
  }

  greet() {
    console.log(this.name);
  }
}

const user = new User("Priya");

user.greet(); // Priya
```

Class methods execute in strict mode.

Extracting a method loses its receiver:

```javascript
const greet = user.greet;

greet(); // TypeError when accessing this.name
```

Fix:

```javascript
const greet = user.greet.bind(user);

greet(); // Priya
```

## **10. Event listeners**

Regular callback:

```javascript
button.addEventListener("click", function () {
  console.log(this);
});
```

For a regular function listener, `this` refers to the element on which the listener was registered.

Arrow callback:

```javascript
button.addEventListener("click", () => {
  console.log(this);
});
```

Here `this` is inherited from the surrounding scope, not automatically the button.

## **11. call(), apply(), bind()**

All three allow explicit control over `this`.

```javascript
function greet(city, country) {
  console.log(`${this.name} from ${city}, ${country}`);
}

const user = {
  name: "Priya",
};
```

**call():** Immediately invokes with individual arguments.

```javascript
greet.call(user, "Pune", "India");
```

**apply():** Immediately invokes with an argument array.

```javascript
greet.apply(user, ["Pune", "India"]);
```

**bind():** Returns a new function with bound `this`.

```javascript
const fn = greet.bind(user, "Pune");

fn("India");
```

| Method | Executes immediately? | Arguments                     |
| ------ | --------------------- | ----------------------------- |
| call   | Yes                   | Individual                    |
| apply  | Yes                   | Array                         |
| bind   | No                    | Individual, optionally preset |

## **12. setTimeout loses **`this`

```javascript
const user = {
  name: "Priya",

  greet() {
    console.log(this.name);
  },
};

setTimeout(user.greet, 1000);
```

The method is passed as a callback, so its original object receiver is lost.

Fix 1 — bind:

```javascript
setTimeout(user.greet.bind(user), 1000);
```

Fix 2 — arrow wrapper:

```javascript
setTimeout(() => user.greet(), 1000);
```

## **13. Destructuring problem**

```javascript
const user = {
  name: "Priya",

  greet() {
    console.log(this.name);
  },
};

const { greet } = user;

greet(); // undefined in strict mode
```

Destructuring extracts the function; it doesn't preserve its receiver.

Fix:

```javascript
const { greet } = user;

greet.call(user); // Priya
```

## **14. Callback problem**

```javascript
const obj = {
  count: 0,

  start() {
    setInterval(function () {
      this.count++;
      console.log(this.count);
    }, 1000);
  },
};

obj.start();
```

The regular callback has its own call-time `this`, so it doesn't refer to `obj`.

Fix 1 — arrow:

```javascript
start() {
  setInterval(() => {
    this.count++;
    console.log(this.count);
  }, 1000);
}
```

Fix 2 — bind:

```javascript
start() {
  setInterval(function () {
    this.count++;
    console.log(this.count);
  }.bind(this), 1000);
}
```

## **15. Implicit vs explicit binding**

```javascript
user.greet();
```

Implicit binding

The receiver is determined by the object before the dot.

```javascript
greet.call(user);
```

Explicit binding

You explicitly supply the receiver.

## **16. Default binding**

```javascript
function show() {
  console.log(this);
}

show();
```

When no receiver is supplied:

- Non-strict regular function: global object in browser environments.
- Strict regular function: `undefined`.

## **17. Hard binding**

```javascript
const bound = user.greet.bind(user);

bound();
```

A bound function retains its bound `this` when called normally.

An important exception: using a bound function with `new` creates a new instance, and the bound `this` is ignored for that constructor invocation.

## **18. **`this`** vs lexical scope**

These are different concepts.

| Concept       | Determines                        |
| ------------- | --------------------------------- |
| Lexical scope | Where variables are accessible    |
| `this`        | The function's execution receiver |

Example:

```javascript
const name = "Global";

const user = {
  name: "Priya",

  greet() {
    const arrow = () => {
      console.log(this.name);
    };

    arrow();
  },
};

user.greet(); // Priya
```

The arrow inherits `this` from `greet`, while variable lookup follows lexical scope.

## **19. Common mistakes**

| Mistake                                           | Correct understanding                              |
| ------------------------------------------------- | -------------------------------------------------- |
| Arrow function as an object method                | Arrow doesn't get the object as `this`             |
| Extracting an object method                       | Receiver is lost                                   |
| Forgetting `bind()`                               | Callback may have unexpected `this`                |
| Assuming nested object methods use outer object   | Receiver is the object immediately before the call |
| Assuming `this` means scope                       | `this` and lexical scope are different             |
| Assuming strict mode changes global script `this` | It doesn't                                         |

## **20. One-line cheat sheet**

| Function call                       | `this`                                |
| ----------------------------------- | ------------------------------------- |
| `obj.method()`                      | `obj`                                 |
| `fn()` in strict mode               | `undefined`                           |
| `fn()` in non-strict browser script | `window`                              |
| `new User()`                        | Newly created instance                |
| `fn.call(obj)`                      | `obj`                                 |
| `fn.apply(obj, args)`               | `obj`                                 |
| `fn.bind(obj)`                      | Bound to `obj` for normal calls       |
| Arrow function                      | Inherited lexical `this`              |
| Regular DOM event listener          | Event target/current listener element |
| Arrow DOM event listener            | Lexical `this`                        |

# **21. Test your understanding — interview quiz**

Try predicting the output before revealing each answer.

**JavaScript **`this`** quiz**

8/8 answered

**1. What is the output?**

const user = { name: 'Priya', greet() { return this.name; } }; console.log(user.greet());

Hide answer

Answer

**Priya**

The function is called through user, so this is user.

**2. What is the output in strict mode?**

'use strict'; function show() { console.log(this); } show();

Hide answer

Answer

**undefined**

A standalone regular function call has no receiver in strict mode.

**3. What is the output?**

const user = { name: 'Priya', greet: () => console.log(this.name) }; user.greet();

Hide answer

Answer

**Not Priya; depends on the surrounding lexical this.**

Arrow functions don't receive this from the object method call.

**4. What is the output?**

const user = { name: 'Priya', greet() { return this.name; } }; const fn = user.greet; console.log(fn.call(user));

Hide answer

Answer

**Priya**

call explicitly sets this to user.

**5. What is the output?**

const user = { name: 'Priya', greet() { const fn = () => this.name; return fn(); } }; console.log(user.greet());

Hide answer

Answer

**Priya**

The arrow inherits this from the greet method.

**6. What is the output?**

function User(name) { this.name = name; } const u = new User('Priya'); console.log(u.name);

Hide answer

Answer

**Priya**

new creates an instance and binds constructor this to it.

**7. What is the output?**

const user = { name: 'Priya', greet() { return this.name; } }; const fn = user.greet.bind(user); console.log(fn());

Hide answer

Answer

**Priya**

bind returns a function with a fixed receiver for normal calls.

**8. What is this inside a regular DOM click listener?**

button.addEventListener('click', function () { console.log(this); });

Hide answer

Answer

**The button element**

For a regular listener callback, this is the currentTarget element.

Reset quiz

**Senior interview takeaway:** Whenever you see `this`, ask three questions:

1. Is this a regular function or an arrow function?
2. How is the function being called?
3. Has `this` been explicitly bound using `call`, `apply`, or `bind`?

Those three questions solve most JavaScript `this` interview problems.
