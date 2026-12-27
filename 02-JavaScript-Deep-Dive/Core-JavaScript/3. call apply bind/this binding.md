# **JavaScript&#x20;**`this`**&#x20;Binding: Senior Interview Scenarios**

JavaScript has several rules for determining the value of `this`. The most important thing to remember is:

**For regular functions,&#x20;**`this`**&#x20;is determined by how the function is called, not where it is defined. Arrow functions are the exception because they inherit&#x20;**`this`**&#x20;from their surrounding lexical environment.**

We'll cover the five major binding rules, their precedence, tricky examples, and real-world React scenarios.

## **1. The five&#x20;**`this`**&#x20;binding rules**

## **How JavaScript determines&#x20;**`this`

1. **Default binding**

   A regular function called without an explicit receiver.
2. **Implicit binding**

   A function called as a method of an object.
3. **Explicit binding**

   A function called using `call()`, `apply()`, or `bind()`.
4. `new`**&#x20;binding**

   A function invoked as a constructor.
5. **Lexical binding**

   An arrow function inherits `this` from its surrounding scope.

## **2. Default binding**

Default binding occurs when a regular function is called without an explicit receiver.

### **Example 1: Non-strict mode**

```
function showThis() {
  console.log(this);
}

showThis();
```

In a browser classic script, a non-strict regular function called this way receives the global object (`window`).

In Node.js, the global object is `globalThis`, although CommonJS module context and top-level `this` have different behavior.

### **Example 2: Strict mode**

```
"use strict";

function showThis() {
  console.log(this);
}

showThis();

// undefined
```

In strict mode, default binding does not substitute the global object.

### **Example 3: Accessing a property**

```
"use strict";

function getName() {
  console.log(this.name);
}

getName();
```

TypeError

Because `this` is `undefined`, accessing `this.name` throws an error.

### **Interview takeaway**

| Function mode               | Default `this`           |
| --------------------------- | ------------------------ |
| Non-strict regular function | Global object            |
| Strict regular function     | `undefined`              |
| Arrow function              | Inherited lexical `this` |

Remember: ES modules are automatically strict mode.

## **3. Implicit binding**

Implicit binding occurs when a regular function is invoked as an object method.

### **Example 1: Basic object method**

```
const user = {
  name: "Alex",

  greet() {
    console.log(this.name);
  }
};

user.greet();

// Alex
```

Here, `this` refers to the object before the final property access: `user`.

### **Example 2: Different calling objects**

```
const user1 = {
  name: "Alex",
  greet() {
    console.log(this.name);
  }
};

const user2 = {
  name: "John",
  greet: user1.greet
};

user1.greet(); // Alex
user2.greet(); // John
```

The function is the same, but the invocation receiver changes.

### **Example 3: Nested objects**

```
const company = {
  name: "ABC",

  department: {
    name: "Engineering",

    getName() {
      console.log(this.name);
    }
  }
};

company.department.getName();

// Engineering
```

`this` refers to `company.department`, not `company`.

### **Example 4: Method borrowing**

```
const user = {
  name: "Alex",

  greet() {
    console.log(this.name);
  }
};

const employee = {
  name: "John"
};

employee.greet = user.greet;

employee.greet();

// John
```

The function does not permanently belong to the object where it was originally declared.

### **Interview takeaway**

For:

```
obj1.obj2.method();
```

The implicit receiver is `obj2`, because it is the object immediately preceding the method call.

## **4. Explicit binding**

Explicit binding means deliberately setting `this` using `call()`, `apply()`, or `bind()`.

### **Example 1:&#x20;**`call()`

```
function greet(city, country) {
  console.log(`${this.name} lives in ${city}, ${country}`);
}

const user = {
  name: "Alex"
};

greet.call(user, "Pune", "India");

// Alex lives in Pune, India
```

`call()` invokes the function immediately and passes arguments individually.

### **Example 2:&#x20;**`apply()`

```
function greet(city, country) {
  console.log(`${this.name} lives in ${city}, ${country}`);
}

const user = {
  name: "Alex"
};

greet.apply(user, ["Pune", "India"]);

// Alex lives in Pune, India
```

`apply()` invokes the function immediately, but arguments are supplied as an array-like value.

### **Example 3:&#x20;**`bind()`

```
function greet(city) {
  console.log(`${this.name} lives in ${city}`);
}

const user = {
  name: "Alex"
};

const boundGreet = greet.bind(user, "Pune");

boundGreet();

// Alex lives in Pune
```

`bind()` returns a new function with a bound `this` and optionally pre-filled arguments.

### **Example 4: Explicit binding overrides implicit binding**

```
const user1 = {
  name: "Alex",

  greet() {
    console.log(this.name);
  }
};

const user2 = {
  name: "John"
};

user1.greet.call(user2);

// John
```

Although the function is accessed through `user1`, explicit binding sets `this` to `user2`.

### **Example 5: Repeated bind**

```
function greet() {
  console.log(this.name);
}

const user1 = { name: "Alex" };
const user2 = { name: "John" };

const firstBind = greet.bind(user1);
const secondBind = firstBind.bind(user2);

secondBind();

// Alex
```

Once a regular function has been bound, another `bind()` cannot replace its bound `this`.

However, the second bind can still pre-fill additional arguments.

## **5.&#x20;**`new`**&#x20;binding**

When a regular constructor function is invoked with `new`, JavaScript creates a new object and uses that object as `this` during construction.

### **Example 1: Basic constructor**

```
function Employee(name, role) {
  this.name = name;
  this.role = role;
}

const employee = new Employee("Alex", "Developer");

console.log(employee.name);
// Alex

console.log(employee.role);
// Developer
```

Conceptually, `new Employee(...)` performs these operations:

1. Creates a new object.
2. Links its prototype to `Employee.prototype`.
3. Calls `Employee` with the new object as `this`.
4. Returns the object, unless the constructor explicitly returns another object.

### **Example 2: Constructor overriding explicit binding**

```
function Employee(name) {
  this.name = name;
}

const existingUser = {
  name: "Existing"
};

const employee = new Employee.call(existingUser, "Alex");
```

TypeError

This syntax does not work because `new` cannot be applied directly to the result of `Employee.call()` in this way. `call()` returns the function's result, not a constructor.

Use this instead:

```
function Employee(name) {
  this.name = name;
}

const existingUser = {
  name: "Existing"
};

const employee = new Employee("Alex");

console.log(employee.name);
// Alex

console.log(existingUser.name);
// Existing
```

### **Example 3:&#x20;**`new`**&#x20;with a bound function**

```
function Employee(name, role) {
  this.name = name;
  this.role = role;
}

const company = {
  name: "ABC"
};

const BoundEmployee = Employee.bind(company, "Alex");

const employee = new BoundEmployee("Developer");

console.log(employee.name);
// Alex

console.log(employee.role);
// Developer

console.log(company.name);
// ABC
```

**Important:** When a bound function is called using `new`, the bound `thisArg` is ignored, but pre-filled arguments are retained.

### **Example 4: Constructor returns an object**

```
function Employee() {
  this.name = "Alex";

  return {
    name: "John"
  };
}

const employee = new Employee();

console.log(employee.name);
// John
```

A constructor that explicitly returns an object returns that object instead of the newly created instance.

But if it returns a primitive:

```
function Employee() {
  this.name = "Alex";
  return 100;
}

const employee = new Employee();

console.log(employee.name);
// Alex
```

The primitive return value is ignored.

## **6. Arrow functions: lexical&#x20;**`this`**&#x20;binding**

Arrow functions do not have their own `this`. They inherit it from their surrounding lexical environment.

### **Example 1: Arrow function at module top level**

```
const user = {
  name: "Alex"
};

const greet = () => {
  console.log(this);
};

greet.call(user);
```

In an ES module, the top-level `this` is `undefined`. The arrow function keeps that lexical `this`.

### **Example 2: Arrow function inside an object method**

```
const employee = {
  name: "Alex",

  getDetails() {
    const greet = () => {
      console.log(this.name);
    };

    greet();
  }
};

employee.getDetails();

// Alex
```

The arrow inherits `this` from `getDetails()`, where `this` refers to `employee`.

### **Example 3: Arrow function inside a regular function**

```
function Employee(name) {
  this.name = name;

  const getName = () => {
    return this.name;
  };

  return getName;
}

const getEmployeeName = new Employee("Alex");

console.log(getEmployeeName());

// Alex
```

The arrow captures `this` from the constructor invocation.

### **Example 4: Arrow function cannot be constructor**

```
const Employee = (name) => {
  this.name = name;
};

const employee = new Employee("Alex");
```

TypeError

Arrow functions are not constructible.

## **7.&#x20;**`this`**&#x20;binding precedence**

For ordinary constructible functions, the following precedence is a useful interview model:

## **Binding precedence**

**1.&#x20;**`new`**&#x20;binding**

Highest priority over a bound `thisArg`

**2. Explicit binding**

`bind()` / `call()` / `apply()`

**3. Implicit binding**

Object method invocation

**4. Default binding**

Strict: undefined · Non-strict: global object

**Arrow functions: lexical&#x20;**`this`

Separate rule — explicit and implicit `this` rebinding does not apply.

This is a useful mnemonic, not a universal ordering for every JavaScript callable. In particular, arrow functions, class constructors, and non-constructible functions have special rules.

### **Example:&#x20;**`new`**&#x20;beats bound&#x20;**`this`

```
function User(name) {
  this.name = name;
}

const user1 = {
  name: "Alex"
};

const user2 = {
  name: "John"
};

const BoundUser = User.bind(user1, "Sudhir");

const user = new BoundUser.call(user2);
```

The last line throws a `TypeError`, because `new BoundUser.call(...)` attempts to construct `BoundUser.call`, rather than constructing `BoundUser` with explicit binding.

The correct test is:

```
const user = new BoundUser();

console.log(user.name);
// Sudhir

console.log(user1.name);
// Alex
```

### **Example: Correct&#x20;**`new`**&#x20;versus bound&#x20;**`this`**&#x20;comparison**

```
function User(name) {
  this.name = name;
}

const user1 = { name: "Alex" };
const user2 = { name: "John" };

const BoundUser = User.bind(user1, "Sudhir");

const user = new BoundUser();

console.log(user.name);
// Sudhir
```

The constructor-created object wins over the bound `thisArg`.

# **8. Tricky interview scenarios**

These are the questions that often distinguish a developer who knows the definitions from someone who understands JavaScript execution.

## **Scenario 1: Losing implicit binding**

```
const user = {
  name: "Alex",

  greet() {
    console.log(this.name);
  }
};

const greetFunction = user.greet;

greetFunction();
```

What happens?

- In strict mode, `this` is `undefined`, so `this.name` throws a `TypeError`.
- In non-strict mode, `this` becomes the global object, and the result depends on its `name` property.

Why? Assigning the method to a variable loses the object receiver.

Solution:

```
const greetFunction = user.greet.bind(user);

greetFunction();
// Alex
```

## **Scenario 2: Nested method invocation**

```
const user = {
  name: "Alex",

  details: {
    name: "John",

    greet() {
      console.log(this.name);
    }
  }
};

user.details.greet();
```

Output:

```
John
```

The immediate receiver is `user.details`.

## **Scenario 3: Function passed as callback**

```
const user = {
  name: "Alex",

  greet() {
    console.log(this.name);
  }
};

setTimeout(user.greet, 1000);
```

The callback loses its implicit receiver.

Solution:

```
setTimeout(user.greet.bind(user), 1000);
```

Or:

```
setTimeout(() => user.greet(), 1000);
```

The second version invokes the method through `user`, preserving implicit binding.

## **Scenario 4: Explicit binding beats implicit binding**

```
const user1 = {
  name: "Alex",

  greet() {
    console.log(this.name);
  }
};

const user2 = {
  name: "John"
};

user1.greet.call(user2);
```

Output:

```
John
```

Explicit binding takes precedence over implicit binding.

## **Scenario 5:&#x20;**`bind()`**&#x20;versus&#x20;**`call()`

```
function greet() {
  console.log(this.name);
}

const user1 = { name: "Alex" };
const user2 = { name: "John" };

const boundGreet = greet.bind(user1);

boundGreet.call(user2);
```

Output:

```
Alex
```

`call()` cannot override the `this` value already established by `bind()`.

## **Scenario 6:&#x20;**`new`**&#x20;versus&#x20;**`call()`

```
function User(name) {
  this.name = name;
}

const user1 = {
  name: "Existing"
};

const user = new User("Alex");

console.log(user.name);
// Alex

console.log(user1.name);
// Existing
```

The constructor call creates a new instance. It does not use `user1`.

## **Scenario 7: Arrow function inside an object method**

```
const user = {
  name: "Alex",

  greet() {
    const arrow = () => {
      console.log(this.name);
    };

    arrow.call({ name: "John" });
  }
};

user.greet();
```

Output:

```
Alex
```

The arrow inherits `this` from `greet()`.

## **Scenario 8: Regular function inside an arrow**

```
const user = {
  name: "Alex",

  greet: () => {
    function inner() {
      console.log(this.name);
    }

    inner();
  }
};

user.greet();
```

The inner function is regular, so it does not inherit the arrow's lexical `this`.

In strict mode, `this` is `undefined` and accessing `this.name` throws a `TypeError`.

## **Scenario 9: Arrow function with explicit binding**

```
const user1 = {
  name: "Alex"
};

const user2 = {
  name: "John"
};

function createArrow() {
  return () => {
    console.log(this.name);
  };
}

const arrow = createArrow.call(user1);

arrow.call(user2);
```

Output:

```
Alex
```

The arrow captures `this` from the `createArrow.call(user1)` invocation.

## **Scenario 10: Constructor returns another object**

```
function User() {
  this.name = "Alex";

  const anotherUser = {
    name: "John"
  };

  return anotherUser;
}

const user = new User();

console.log(user.name);
// John
```

A constructor explicitly returning an object replaces the newly created instance.

# **9. Special cases senior developers should know**

## **A. Class methods are strict**

```
class User {
  constructor(name) {
    this.name = name;
  }

  greet() {
    console.log(this.name);
  }
}

const user = new User("Alex");

const greet = user.greet;

greet();
```

This throws a `TypeError` because class bodies are always strict mode, and the detached method has `this === undefined`.

Fix:

```
const greet = user.greet.bind(user);

greet();
// Alex
```

## **B. Class arrow properties preserve instance context**

```
class User {
  constructor(name) {
    this.name = name;
  }

  greet = () => {
    console.log(this.name);
  };
}

const user = new User("Alex");

const greet = user.greet;

greet();
// Alex
```

The arrow captures the instance's `this` during construction.

Note that this is an instance field, not a method on `User.prototype`. Each instance gets its own arrow function.

## **C.&#x20;**`super`**&#x20;and arrow functions**

```
class Parent {
  greet() {
    console.log("Parent");
  }
}

class Child extends Parent {
  greet() {
    const callback = () => {
      super.greet();
    };

    callback();
  }
}

new Child().greet();
// Parent
```

Arrow functions can use `super` lexically inherited from the surrounding method.

## **D. DOM event handlers**

```
const button = document.querySelector("#submit");

const user = {
  name: "Alex",

  handleClick() {
    console.log(this.name);
  }
};

button.addEventListener(
  "click",
  user.handleClick.bind(user)
);
```

Without binding, a regular DOM event listener normally receives the event target as `this` (for a non-arrow listener).

Using `bind()` explicitly preserves the intended object context.

# **10. Quick comparison table**

| Scenario                            | `this` value              |
| ----------------------------------- | ------------------------- |
| `fn()` in strict mode               | `undefined`               |
| `fn()` in non-strict mode           | Global object             |
| `obj.fn()`                          | `obj`                     |
| `fn.call(obj)`                      | `obj`                     |
| `fn.apply(obj, args)`               | `obj`                     |
| `fn.bind(obj)()`                    | Bound object              |
| `new Fn()`                          | Newly created instance    |
| Arrow function                      | Lexical `this`            |
| Bound constructor called with `new` | Newly created instance    |
| Detached class method               | `undefined`               |
| Arrow callback inside object method | Inherited method's `this` |

# **11. Test yourself: 10 tricky interview questions**

**JavaScript&#x20;**`this`**&#x20;challenge**

0/10 answered

**Question 1. What is the output?**

Predict the output

const obj = { name: 'Alex', greet() { return this.name; } }; const fn = obj.greet; console.log(fn());

Alex

undefined

TypeError

Depends on strict mode

**Question 2. What is the output?**

Predict the output

function show() { return this.name; } const a = { name: 'A' }; const b = { name: 'B' }; console.log(show\.call(a).length);

1

undefined

TypeError

2

**Question 3. What is the output?**

Predict the output

function User(name) { this.name = name; } const obj = { name: 'Existing' }; const Bound = User.bind(obj, 'Alex'); const user = new Bound(); console.log(obj.name, user.name);

Alex Alex

Existing Alex

Existing Existing

Alex Existing

**Question 4. What is the output?**

Predict the output

const obj = { name: 'Alex', greet() { const fn = () => this.name; return fn.call({name:'Bob'}); } }; console.log(obj.greet());

Alex

Bob

undefined

TypeError

**Question 5. What is the output?**

Predict the output

function show() { return this.x; } const obj = { x: 10, show }; const fn = obj.show\.bind({x:20}); console.log(fn.call({x:30}));

10

20

30

undefined

**Question 6. What is the output?**

Predict the output

const obj = { x: 10, fn: () => this }; console.log(obj.fn() === obj);

true

false

undefined

TypeError

**Question 7. What is the output?**

Predict the output

class User { greet() { return this; } } const user = new User(); const fn = user.greet; console.log(fn());

User instance

Global object

undefined

null

**Question 8. What is the output?**

Predict the output

function User() { this.name = 'Alex'; return 10; } console.log(new User().name);

10

Alex

undefined

TypeError

**Question 9. What is the output?**

Predict the output

function create() { return () => this.x; } const fn = create.call({x:50}); console.log(fn.call({x:100}));

50

100

undefined

TypeError

**Question 10. What is the output?**

Predict the output

function User(name) { this.name = name; } const Bound = User.bind({name:'Old'}); const user = new Bound('New'); console.log(user instanceof User);

true

false

TypeError

undefined

Submit answers

## **12. Final interview cheat sheet**

Remember these five rules:

1. **Default:** No receiver supplied; strict mode gives `undefined`.
2. **Implicit:** `obj.method()` means `this` is `obj`.
3. **Explicit:** `call()`, `apply()`, and `bind()` supply a receiver.
4. **New:** Constructor invocation creates a new `this`; it overrides a bound `thisArg`.
5. **Arrow:** Lexical `this`; cannot be changed by `call()`, `apply()`, or `bind()`.

**Senior interview tip:** When asked to predict `this`, don't start by looking at where the function was declared. First identify the exact invocation expression. Then check whether the function is an arrow, bound function, or constructor. That approach solves most tricky `this` questions.
