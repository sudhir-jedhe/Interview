# Solution 2: Bind a regular function

### **Solution 2: Bind a regular function**

```js
const timer = {
  seconds: 0,

  start() {
    setInterval(function () {
      this.seconds++;
      console.log(this.seconds);
    }.bind(this), 1000);
  }
};

timer.start();
```

Both approaches preserve the intended context.

## **6. Tricky interview cases**

### **Case 1: Arrow function created inside a regular function**

```js
function User() {
  this.name = "Alex";

  const greet = () => {
    console.log(this.name);
  };

  return greet;
}

const user = new User();

user.call({ name: "Bob" });
```

What happens?

The returned arrow function captures `this` from the `User` constructor invocation.

Output:

```text
Alex
```

Calling the arrow function with a different `this` cannot change its captured context.

### **Case 2: Arrow function returned from a factory**

```js
function createUser(name) {
  const user = {
    name
  };

  return () => {
    return user.name;
  };
}

const getName = createUser("Alex");

console.log(getName.call({ name: "Bob" }));
// Alex
```

The arrow function closes over the lexical environment containing `user`.

Notice that this is closure behavior as well as lexical `this` behavior. The returned arrow has access to the outer variable `user`.

### **Case 3: Arrow function with **`arguments`

```js
function regularFunction() {
  const arrow = () => {
    console.log(arguments);
  };

  arrow(100, 200);
}

regularFunction(10, 20);
```

Output:

```text
[10, 20]
```

The arrow function does not have its own `arguments` object. It resolves `arguments` from the surrounding regular function.

For modern code, rest parameters are generally clearer:

```js
const add = (...args) => {
  return args.reduce((total, value) => total + value, 0);
};

console.log(add(10, 20, 30));
// 60
```

### **Case 4: Arrow functions cannot be constructors**

```js
const User = (name) => {
  this.name = name;
};

const user = new User("Alex");
```

TypeError

Arrow functions are not constructible.

### **Case 5: Binding an arrow function multiple times**

```js
const greet = () => {
  console.log(this.name);
};

const first = greet.bind({ name: "Alex" });

const second = first.bind({ name: "Bob" });

second();
```

The `this` value still comes from the lexical environment where `greet` was created.

However, the second `bind()` still returns another bound function. It simply cannot change the arrow's lexical `this`.

### **Case 6: Nested arrow functions**

```js
const employee = {
  name: "Alex",

  getDetails() {
    const getName = () => {
      const getRole = () => {
        return `${this.name} - Developer`;
      };

      return getRole();
    };

    return getName();
  }
};

console.log(employee.getDetails());
// Alex - Developer
```

Both arrows inherit `this` from the regular `getDetails()` method.

## **7. Important connection to your custom **`myCall()`**, **`myApply()`**, and **`myBind()`** implementations**

Remember the implementations we discussed earlier.

A simplified implementation might use:

```js
Function.prototype.myCall = function (context, ...args) {
  const fnKey = Symbol("fn");

  context[fnKey] = this;

  try {
    return context[fnKey](...args);
  } finally {
    delete context[fnKey];
  }
};
```

What happens if the target is an arrow function?

```js
const greet = () => {
  return this.name;
};

greet.myCall({ name: "Alex" });
```

The temporary property makes the arrow function execute as an object method syntactically, but the arrow's lexical `this` remains unchanged.

This is an important distinction:

**The invocation syntax can change, but an arrow function's **`this`** binding cannot.**

The native methods have the same limitation.

## **8. Senior-level interview questions**

| Question                                                                  | Expected answer                                                                        |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Why do arrow functions ignore `call()`?                                   | They have lexical `this`, not their own `this` binding.                                |
| Does `bind()` still work with arrow functions?                            | Yes, it returns a bound function and can pre-fill arguments, but cannot change `this`. |
| Can arrow functions access `arguments`?                                   | They can resolve an outer function's `arguments`, but do not create their own.         |
| Can arrow functions be constructors?                                      | No.                                                                                    |
| Why are arrows useful in callbacks?                                       | They preserve the surrounding lexical `this`.                                          |
| Should arrow functions be used as object methods?                         | Usually not when the method needs the object as `this`.                                |
| Does an arrow function capture the entire outer execution context?        | No. It retains access to the lexical bindings it needs.                                |
| Does an object literal establish lexical `this` for its arrow properties? | No.                                                                                    |

## **9. Interview-ready answer**

> Arrow functions do not have their own `this` binding. They inherit `this` from the surrounding lexical environment in which they are defined. Regular functions determine `this` dynamically based on how they are invoked, whereas arrow functions use lexical `this`.
>
> Therefore, `call()`, `apply()`, and `bind()` cannot override an arrow function's `this`. However, they still work for passing arguments, and `bind()` can still create a new function with partially applied arguments.
>
> This behavior is particularly useful in callbacks, event handlers, and React class components where we want to preserve the surrounding method's context without explicitly binding it.

**Recommended next topic:** JavaScript `this` binding interview scenarios — default binding, implicit binding, explicit binding, `new` binding, arrow lexical binding, and tricky precedence questions.
