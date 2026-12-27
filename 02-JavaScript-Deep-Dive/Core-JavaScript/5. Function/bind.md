***bind.md***

### Explanation of Custom `bind` Implementations

In JavaScript, `Function.prototype.bind()` is a method that allows you to create a new function with a specific `this` value and a sequence of arguments. In the examples you provided, you're implementing custom versions of `bind` and analyzing various approaches. Below, I'll break down the concepts and implementations.

---

### 1. **Custom `bind` Function**

The goal of a custom `bind` function is to bind the `this` context and any arguments passed in the initial call.

#### First Custom `bind` Implementation

```javascript
Function.prototype.myBind = function (...args) {
  var callback = this,
    ctx = args.splice(1); // `args[0]` is the context and the rest are arguments to pass
  return function (...a) {
    callback.call(args[0], ...[...ctx, ...a]); // Calls original function with new context and merged args
  };
};
```

**Key Notes**:

- `args[0]` is the context (`this` value) passed to the bound function.
- The rest of the arguments are passed to the original function as well, including arguments passed when calling the returned function.

**Example:**

```javascript
const result2 = printName.myBind(myName, "Palia");
result2("India"); // Calls printName with myName as `this` and arguments "Palia" and "India"
```

---

### 2. **Binding with Multiple Arguments**

Here you use `myBind` to handle multiple arguments passed to the bound function:

#### Second Implementation

```javascript
Function.prototype.myBind = function (context, ...args1) {
  const originalFunction = this;

  return function (...args2) {
    return originalFunction.apply(context, [...args1, ...args2]);
  };
};
```

**Key Notes**:

- `args1` are the initial arguments provided when binding, and `args2` are the arguments passed when calling the returned function.
- The use of `apply` is important here since `apply` allows us to pass all arguments as an array, which makes it easier to merge `args1` and `args2`.

**Example:**

```javascript
let newFunc = myFunc.myBind(obj, "a_random_id");
newFunc("New York"); // Jack, a_random_id, New York
```

---

### 3. **Simplified `myBind` Implementation**

Here, the custom `bind` method is implemented in the simplest form possible:

```javascript
Function.prototype.myBind = function (obj) {
  let func = this;
  return function () {
    func.apply(obj, arguments);
  };
};
```

- `apply` is used to call the original function with a specific context (`obj`) and arguments.
- The returned function will use the arguments passed to it when invoked.

**Example:**

```javascript
let newFunc = myFunc.myBind(obj, "a_random_id");
newFunc(); // Jack, a_random_id
```

---

### 4. **Binding with Dynamic Arguments**

```javascript
let obj = { name: "Jack" };
let myFunc = function (id, city) {
  console.log(`${this.name}, ${id}, ${city}`);
};

Function.prototype.myBind = function (obj, ...args) {
  let func = this;
  return function (...newArgs) {
    func.apply(obj, [...args, ...newArgs]);
  };
};
```

- `myBind` can accept any number of arguments (`args` and `newArgs`), combining them for the final call.
- `args` are the initial arguments passed when calling `myBind`, and `newArgs` are the additional arguments passed when calling the resulting function.

**Example:**

```javascript
let newFunc = myFunc.myBind(obj, "a_random_id");
newFunc("New York"); // Jack, a_random_id, New York
```

---

### 5. **Handling Multiple Context Binding and Arguments**

Here we bind the function to a specific context (`this`) and allow dynamic argument passing.

#### Example Usage

```javascript
let objIntro = { name: "rahul", city: "gwalior" };

function sayIntro(company, place) {
  console.log(`name is ${this.name}, place is ${this.city} and company is ${company} and work place is ${place}`);
}

Function.prototype.myBind = function (context, args) {
  if (typeof this !== "function") {
    throw new Error(this + " cannot be bound as it's not callable");
  }

  context.fnc = this;
  return function (...nextargs) {
    context.fnc(...args, ...nextargs);
  };
};

sayIntro.myBind(objIntro, ["cognizant", "gurgaon"])();
```

- **Explanation**: Here, the custom `myBind` implementation binds the context and passes additional arguments dynamically.
- **Result**: The `sayIntro` function is called with the context (`objIntro`) and combined arguments.

---

### 6. **Using `apply` in `myBind`**

Here, `apply` is used to call the original function with both the predefined arguments and the dynamic arguments passed at the time of invocation:

```javascript
if (!Function.prototype.bind) {
  Function.prototype.bind = function (context) {
    var fn = this;
    var fnArgs = Array.prototype.slice.call(arguments, 1);

    return function () {
      var allArgs = fnArgs.concat(Array.prototype.slice.call(arguments));
      fn.apply(context, allArgs);
    };
  };
}
```

- The custom `bind` checks if the method exists and then adds it if not.
- It handles any number of arguments passed to the `bind` method and the function.

---

### 7. **Final Custom `bind` Implementation** (Binding with Dynamic Context and Arguments)

```javascript
Function.prototype.myOwnBind = function (newThis) {
  if (typeof this !== "function") {
    throw new Error(this + " cannot be bound as it's not callable");
  }
  var boundTargetFunction = this;
  var boundArguments = Array.prototype.slice.call(arguments, 1);
  return function boundFunction() {
    var targetArguments = Array.prototype.slice.call(arguments);
    return boundTargetFunction.apply(
      newThis,
      boundArguments.concat(targetArguments)
    );
  };
};
```

- **Explanation**: The `myOwnBind` method works like the native `bind`. It attaches the `this` context and allows arguments to be passed both when binding and when invoking the function.

**Example**:

```javascript
let obj = { firstName: "Affan", lastName: "Khan" };
function ChangeFirstName(name) {
  this.firstName = name;
}

let CallChangeName = ChangeFirstName.myOwnBind(obj, "Saif");
CallChangeName();
console.log(obj.firstName); // Saif
```

---

### Conclusion

These examples demonstrate various approaches to implementing a custom `bind` function in JavaScript. The core concept is that `bind` allows us to create a new function with a specified `this` context and arguments. The key difference in each implementation is how arguments and context are handled, and how the function is invoked. The most common techniques rely on `apply` or `call` for invoking the original function with the bound context and arguments.

*******

# **JavaScript&#x20;**`bind()`**&#x20;– Understanding and implementing custom&#x20;**`myBind()`

`bind()` is an important JavaScript interview topic, especially for senior frontend developers.

The main purpose of `Function.prototype.bind()` is to create a **new function with a predefined&#x20;**`this`**&#x20;value and optionally predefined arguments**.

Unlike `call()` and `apply()`, `bind()` does not execute the original function immediately.

It returns a new function that can be called later.

## **1. Understanding native&#x20;**`bind()`

Consider this example:

```javascript
const user = {
  firstName: "Sudhir",
  lastName: "Jedhe"
};

function getFullName(city, country) {
  console.log(
    `${this.firstName} ${this.lastName}, ${city}, ${country}`
  );
}

const boundFunction = getFullName.bind(
  user,
  "Pune"
);

boundFunction("India");
```

Output:

```plaintext
Sudhir Jedhe, Pune, India
```

### **How does it work?**

There are two stages:

**Stage 1: Binding**

```javascript
const boundFunction = getFullName.bind(user, "Pune");
```

- `user` becomes the bound `this`.
- `"Pune"` becomes the first predefined argument.
- A new function is returned.
- `getFullName` is not executed yet.

**Stage 2: Invocation**

```javascript
boundFunction("India");
```

The original function receives:

```javascript
this = user;

city = "Pune";
country = "India";
```

The final argument list is:

```javascript
["Pune", "India"]
```

## **2. Difference between&#x20;**`call()`**,&#x20;**`apply()`**&#x20;and&#x20;**`bind()`

| Feature                    | call()          | apply()         | bind()                       |
| -------------------------- | --------------- | --------------- | ---------------------------- |
| Executes immediately       | Yes             | Yes             | No                           |
| Returns                    | Function result | Function result | New function                 |
| Sets `this`                | Yes             | Yes             | Yes                          |
| Arguments                  | Individually    | Array-like      | Individually at binding time |
| Additional arguments later | No              | No              | Yes                          |

Example:

```javascript
function introduce(city, country) {
  return `${this.name} from ${city}, ${country}`;
}

const user = {
  name: "Sudhir"
};

// call()
console.log(introduce.call(user, "Pune", "India"));

// apply()
console.log(introduce.apply(user, ["Pune", "India"]));

// bind()
const newFunction = introduce.bind(user, "Pune");

console.log(newFunction("India"));
```

All three produce:

```plaintext
Sudhir from Pune, India
```

The difference is when the original function executes.

## **3. Understanding your custom&#x20;**`myBind()`**&#x20;implementations**

### **Approach 1: Using&#x20;**`call()`

Your implementation:

```javascript
Function.prototype.myBind = function (...args) {
  var callback = this;
  var ctx = args.splice(1);

  return function (...a) {
    callback.call(args[0], ...[...ctx, ...a]);
  };
};
```

Let's break it down.

```javascript
var callback = this;
```

Inside `myBind()`, `this` refers to the original function on which `myBind()` was called.

For example:

```javascript
printName.myBind(user, "Pune");
```

Here:

```javascript
callback = printName;
```

Next:

```javascript
var ctx = args.splice(1);
```

Suppose:

```javascript
args = [user, "Pune"];
```

After `splice(1)`:

```javascript
ctx = ["Pune"];
args = [user];
```

Then:

```javascript
callback.call(args[0], ...[...ctx, ...a]);
```

The original function executes with:

- `args[0]` as `this`.
- `ctx` as predefined arguments.
- `a` as additional invocation arguments.

**Important correction:** This implementation does not return the original function's result because it doesn't use `return` before `callback.call()`.

A corrected version:

```javascript
Function.prototype.myBind = function(context, ...boundArgs) {
  const originalFunction = this;

  return function(...newArgs) {
    return originalFunction.call(
      context,
      ...boundArgs,
      ...newArgs
    );
  };
};
```

### **Approach 2: Using&#x20;**`apply()`

Your second implementation:

```javascript
Function.prototype.myBind = function(context, ...args1) {
  const originalFunction = this;

  return function(...args2) {
    return originalFunction.apply(
      context,
      [...args1, ...args2]
    );
  };
};
```

This is a cleaner implementation for understanding argument binding.

Example:

```javascript
const user = {
  name: "Jack"
};

function introduce(id, city) {
  return `${this.name}, ${id}, ${city}`;
}

const newFunction = introduce.myBind(
  user,
  "USER101"
);

console.log(newFunction("Pune"));
```

Output:

```plaintext
Jack, USER101, Pune
```

Argument flow:

```plaintext
Initial arguments: ["USER101"]
Invocation arguments: ["Pune"]

Combined arguments:
["USER101", "Pune"]
```

`apply()` passes the combined arguments to the original function.

### **Approach 3: Simplified implementation**

Your implementation:

```javascript
Function.prototype.myBind = function(obj) {
  let func = this;

  return function() {
    func.apply(obj, arguments);
  };
};
```

This handles basic `this` binding and invocation arguments.

However, it does not support predefined arguments passed to `myBind()`.

It also does not return the original function's result.

Improved version:

```javascript
Function.prototype.myBind = function(context, ...args1) {
  const func = this;

  return function(...args2) {
    return func.apply(context, [...args1, ...args2]);
  };
};
```

This is effectively the same basic approach as Approach 2.

## **4. Understanding the context mutation problem**

Your fifth implementation has an important issue:

```javascript
Function.prototype.myBind = function(context, args) {
  context.fnc = this;

  return function(...nextargs) {
    context.fnc(...args, ...nextargs);
  };
};
```

The problematic line is:

```javascript
context.fnc = this;
```

It directly modifies the original object.

For example:

```javascript
const user = {
  name: "Sudhir"
};
```

After binding, the object becomes:

```javascript
{
  name: "Sudhir",
  fnc: someFunction
}
```

This creates several problems:

1. It modifies the original object.
2. It can overwrite an existing `fnc` property.
3. It leaves the temporary property on the object.
4. It does not return the original function's result.
5. It can fail when the context is `null`, a primitive or a non-extensible object.

Using `call()` or `apply()` avoids the need to attach a temporary function property.

Also, your implementation expects the predefined arguments as an array:

```javascript
sayIntro.myBind(objIntro, ["cognizant", "gurgaon"]);
```

A more convenient API uses rest parameters:

```javascript
sayIntro.myBind(objIntro, "cognizant", "gurgaon");
```

## **5. Understanding the final&#x20;**`myOwnBind()`**&#x20;implementation**

Your implementation:

```javascript
Function.prototype.myOwnBind = function(newThis) {
  if (typeof this !== "function") {
    throw new Error("Target is not callable");
  }

  const boundTargetFunction = this;

  const boundArguments = Array.prototype.slice.call(
    arguments,
    1
  );

  return function boundFunction() {
    const targetArguments = Array.prototype.slice.call(
      arguments
    );

    return boundTargetFunction.apply(
      newThis,
      boundArguments.concat(targetArguments)
    );
  };
};
```

This is a good educational implementation of basic `bind()`.

Let's understand the important concepts.

### **A. Why do we use&#x20;**`this`**?**

```javascript
const boundTargetFunction = this;
```

When you call:

```javascript
ChangeFirstName.myOwnBind(obj, "Saif");
```

Inside `myOwnBind()`:

```javascript
this === ChangeFirstName;
```

Therefore, the original function is stored in `boundTargetFunction`.

### **B. Why use&#x20;**`slice.call(arguments, 1)`**?**

```javascript
const boundArguments =
  Array.prototype.slice.call(arguments, 1);
```

The `arguments` object contains all arguments passed to the current function.

For example:

```javascript
myOwnBind(obj, "Saif", "Khan");
```

The arguments object is conceptually:

```javascript
[obj, "Saif", "Khan"]
```

Using `slice(1)` skips the context and extracts the predefined arguments:

```javascript
["Saif", "Khan"]
```

### **C. Why combine arguments?**

```javascript
boundArguments.concat(targetArguments);
```

Suppose:

```javascript
const boundArguments = ["Saif"];

const targetArguments = ["Khan"];
```

The result becomes:

```javascript
["Saif", "Khan"]
```

This is called **partial application**: some arguments are supplied earlier, and the remaining arguments are supplied later.

### **D. Why use&#x20;**`apply()`**?**

```javascript
boundTargetFunction.apply(
  newThis,
  boundArguments.concat(targetArguments)
);
```

It invokes the original function with the specified context and combined arguments.

### **E. One limitation**

Your implementation does not fully reproduce native `bind()`.

For example, it does not correctly support using the bound function as a constructor with `new`.

This is a very important senior-level interview distinction.

## **6. Advanced concept: What happens when we use&#x20;**`new`**&#x20;with a bound function?**

Consider:

```javascript
function User(name) {
  this.name = name;
}

const obj = {
  name: "Existing User"
};

const BoundUser = User.bind(obj, "Sudhir");

const user1 = new BoundUser();

console.log(user1.name); // Sudhir
console.log(obj.name);   // Existing User
```

You might expect `this` to refer to `obj`, because we bound it using:

```javascript
User.bind(obj, "Sudhir");
```

But it doesn't!

**When a bound function is called using&#x20;**`new`**, the bound&#x20;**`this`**&#x20;value is ignored.**

Instead, JavaScript creates a new instance.

This is native `bind()` constructor behavior.

### **Another important point:&#x20;**`instanceof`

```javascript
function User(name) {
  this.name = name;
}

const BoundUser = User.bind(null, "Sudhir");

const user = new BoundUser();

console.log(user instanceof User);      // true
console.log(user instanceof BoundUser); // true
```

Native bound functions preserve the constructor relationship with the original function.

Your simple custom implementation does not reproduce this behavior.

## **7. Advanced custom&#x20;**`myBind()`**&#x20;implementation**

Here is an improved educational implementation that supports:

- Binding `this`.
- Multiple predefined arguments.
- Additional arguments during invocation.
- Returning the original function's result.
- Constructor calls using `new`.

```javascript
Function.prototype.myBind = function(context, ...boundArgs) {
  if (typeof this !== "function") {
    throw new TypeError("myBind must be called on a function");
  }

  const originalFunction = this;

  function boundFunction(...callArgs) {
    const allArgs = [...boundArgs, ...callArgs];

    // Handle constructor invocation
    if (new.target) {
      return Reflect.construct(
        originalFunction,
        allArgs,
        new.target === boundFunction
          ? originalFunction
          : new.target
      );
    }

    // Handle normal function invocation
    return Reflect.apply(
      originalFunction,
      context,
      allArgs
    );
  }

  // Preserve prototype relationship for constructor use
  if (originalFunction.prototype) {
    boundFunction.prototype = Object.create(
      originalFunction.prototype
    );

    Object.defineProperty(boundFunction.prototype, "constructor", {
      value: boundFunction,
      writable: true,
      configurable: true
    });
  }

  return boundFunction;
};
```

This is still an educational approximation, not a complete native polyfill. Native bound functions have additional internal behavior and property characteristics.

### **Test 1: Normal binding**

```javascript
const user = {
  name: "Sudhir"
};

function greet(city, country) {
  return `${this.name} lives in ${city}, ${country}`;
}

const boundGreet = greet.myBind(user, "Pune");

console.log(boundGreet("India"));
```

Output:

```plaintext
Sudhir lives in Pune, India
```

### **Test 2: Constructor binding**

```javascript
function Employee(name, role) {
  this.name = name;
  this.role = role;
}

const employeeObj = {
  name: "Existing User"
};

const BoundEmployee = Employee.myBind(
  employeeObj,
  "Sudhir"
);

const employee = new BoundEmployee("Developer");

console.log(employee.name); // Sudhir
console.log(employee.role); // Developer

console.log(employeeObj.name); // Existing User
console.log(employee instanceof Employee); // true
console.log(employee instanceof BoundEmployee); // true
```

Notice that `employeeObj` was not modified.

## **8. Important interview concept: Can we change&#x20;**`this`**&#x20;of a bound function?**

No. Once a function is bound, calling it with `call()`, `apply()` or another `bind()` does not override its original bound `this`.

```javascript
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

```plaintext
Sudhir
```

Why?

Because the original `this` binding takes precedence over the `this` passed through `call()`.

Even another bind does not replace it:

```javascript
const anotherBound = boundGreet.bind(user2);

anotherBound();
```

Output:

```plaintext
Sudhir
```

## **9. Important interview concept: Does&#x20;**`bind()`**&#x20;work with arrow functions?**

Arrow functions have lexical `this`.

That means they capture `this` from their surrounding scope rather than receiving it dynamically from the caller.

```javascript
const user = {
  name: "Sudhir"
};

const greet = () => {
  console.log(this.name);
};

const boundGreet = greet.bind(user);

boundGreet();
```

The arrow function ignores the `this` provided by `bind()`.

Its `this` comes from its enclosing scope.

**Interview takeaway:** `bind()` cannot change the lexical `this` of an arrow function.

## **10. Real-world React use case**

One common use case of `bind()` is binding event handlers in React class components.

### **Without binding**

```javascript
class User extends React.Component {
  constructor(props) {
    super(props);
  }

  handleClick() {
    console.log(this.props.name);
  }

  render() {
    return (
      <button onClick={this.handleClick}>
        Click Me
      </button>
    );
  }
}
```

When the event handler is called, the class instance's `this` is not automatically supplied by the event system. Accessing `this.props` can fail.

### **Solution 1: Constructor binding**

```javascript
class User extends React.Component {
  constructor(props) {
    super(props);

    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    console.log(this.props.name);
  }

  render() {
    return (
      <button onClick={this.handleClick}>
        Click Me
      </button>
    );
  }
}
```

### **Solution 2: Class field arrow function**

```javascript
class User extends React.Component {
  handleClick = () => {
    console.log(this.props.name);
  };

  render() {
    return (
      <button onClick={this.handleClick}>
        Click Me
      </button>
    );
  }
}
```

In modern React, function components generally avoid this issue because handlers are declared within the component function.

## **11. Senior JavaScript interview questions**

| Question                                                 | Expected answer                                                        |
| -------------------------------------------------------- | ---------------------------------------------------------------------- |
| Does bind execute immediately?                           | No, it returns a new function.                                         |
| Can we bind multiple arguments?                          | Yes, using partial application.                                        |
| Can we change bound `this` using call?                   | No.                                                                    |
| Does bind work with arrow functions?                     | It cannot override lexical `this`.                                     |
| What happens when `new` is used?                         | Bound `this` is ignored and a new instance is created.                 |
| Does bind return the original function?                  | No, it returns a new bound function.                                   |
| Does bind preserve the original function's return value? | Yes, the bound function returns that value.                            |
| Can we bind a function more than once?                   | Yes, but subsequent bindings cannot replace the original bound `this`. |

## **12. Final revision**

Remember these five important concepts:

1. **Closure:** The returned function retains the original function, bound context and predefined arguments.
2. **Partial application:** Arguments can be supplied during binding and invocation.
3. `call()`**&#x20;/&#x20;**`apply()`**:** Used to invoke the original function with a specific context.
4. **Constructor behavior:** Native `bind()` ignores the bound `this` when invoked with `new`.
5. **Lexical&#x20;**`this`**:** Arrow functions cannot have their `this` changed through `bind()`.

**Senior interview answer:**

"`bind()` creates a new function that permanently binds the original function's `this` value and optionally pre-fills arguments. It uses partial application, and unlike `call()` and `apply()`, it does not invoke the original function immediately. Native bind also supports constructor invocation, where the bound context is ignored."
