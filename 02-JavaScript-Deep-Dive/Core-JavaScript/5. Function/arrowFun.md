***arrowFun.md***

# In this code, you're working with a class `Site` that has a method `getHandle()`, which returns an object containing three methods: `getName1`, `getName2`, and `getName3`. Each of these methods behaves differently due to the way they reference `this`

Let's break down what happens when you run the code:

### 1. **`getName1()`**

This method is a **regular function**. In JavaScript, the value of `this` inside a regular function is determined by how the function is called. When `getName1` is called as `site.getHandle().getName1()`, `this` refers to the **object returned by `getHandle()`**, not the `Site` instance.

- `this.name` will access `name` from the **object returned by `getHandle()`** (which doesn't have a `name` property, so `this.name` is `undefined`).

  ```javascript
  console.log(site.getHandle().getName1()); // undefined
  ```

### 2. **`getName2()`**

This is an **arrow function**. Arrow functions do not have their own `this`. Instead, they inherit `this` from the surrounding lexical context, i.e., the context in which they were defined. In this case, `getName2` is defined inside the `getHandle()` method, and thus `this` in `getName2` refers to the `Site` instance because `getHandle()` was called on `site` (an instance of `Site`).

- `this.name` in `getName2()` refers to the `name` property of the `Site` instance, which is `"BFE"`.

  ```javascript
  console.log(site.getHandle().getName2()); // "BFE"
  ```

### 3. **`getName3()`**

This method is a **regular function**, but unlike `getName1()`, it is **defined using the function keyword** within the returned object. In this case, `this` will refer to the object the function is called on — which is the object returned by `getHandle()`.

- Since the object returned by `getHandle()` doesn't have a `name` property, `this.name` will be `undefined` again.

  ```javascript
  console.log(site.getHandle().getName3()); // undefined
  ```

### Summary of Behavior

- **`getName1()`**: Since it’s a regular function, `this` refers to the object returned by `getHandle()`, which doesn't have a `name` property. Therefore, `this.name` is `undefined`.
- **`getName2()`**: Since it’s an arrow function, `this` is lexically bound to the `Site` instance (i.e., `site`), so `this.name` refers to `"BFE"`.
- **`getName3()`**: Like `getName1()`, it’s a regular function, so `this` refers to the object returned by `getHandle()`, which doesn't have a `name` property. Therefore, `this.name` is `undefined`.

### The output of the code will be

```javascript
undefined; // from getName1()
("BFE"); // from getName2()
undefined; // from getName3()
```

### Key Takeaways

- **Regular functions**: `this` depends on how the function is called.
- **Arrow functions**: `this` is lexically bound and inherited from the surrounding context (the class in this case).

This pattern highlights one of JavaScript's most tested concepts: **how `this` binding works across regular methods, arrow functions, and explicit closure variable aliasing**.

Here is a typical implementation of that `Site` class and a breakdown of why each method behaves differently:

```javascript
class Site {
  constructor(name) {
    this.name = name || "Default Site";
  }

  getHandle() {
    // Variable alias for lexical scope capture
    const self = this;

    return {
      name: "Handle Object",

      // 1. Regular Function / Method
      getName1: function () {
        return this.name;
      },

      // 2. Arrow Function
      getName2: () => {
        return this.name;
      },

      // 3. Regular Function using closure variable (`self` / `that`)
      getName3: function () {
        return self.name;
      },
    };
  }
}
```

---

### How Each Method Behaves & Why

Assuming we instantiate the class and call `getHandle()`:

```javascript
const site = new Site("MyAwesomeSite");
const handle = site.getHandle();

console.log(handle.getName1()); // Output: "Handle Object"
console.log(handle.getName2()); // Output: "MyAwesomeSite"
console.log(handle.getName3()); // Output: "MyAwesomeSite"
```

---

### 1. `getName1()` — Dynamic `this` (Implicit Binding)

- **Behavior:** Refers to `handle` (the object executing the function), returning `"Handle Object"`.
- **Why:** Traditional `function` keywords determine `this` **at runtime, depending on how the function is invoked**. Because you call `handle.getName1()`, the object to the left of the dot (`handle`) becomes `this`. It loses reference to the outer `Site` instance.

---

### 2. `getName2()` — Lexical `this` (Arrow Function)

- **Behavior:** Refers to the `Site` instance, returning `"MyAwesomeSite"`.
- **Why:** Arrow functions **do not have their own `this` context**. Instead, they capture `this` lexically from the surrounding scope where `getHandle()` was executed. Since `site.getHandle()` was called, `this` inside `getHandle()` was the `site` instance, so the arrow function inherits that reference.

---

### 3. `getName3()` — Variable Closure (`self` / `that`)

- **Behavior:** Refers to the `Site` instance, returning `"MyAwesomeSite"`.
- **Why:** Before ES6 arrow functions existed, developers preserved outer scope contexts by assigning `const self = this;` inside the method. Because JavaScript functions form closures, `getName3()` retains access to `self` regardless of how or where `getName3()` is invoked.

---

### Summary Comparison Table

| Method         | Syntax Type                       | How `this` / Context is Found                           | Value of `name`   |
| -------------- | --------------------------------- | ------------------------------------------------------- | ----------------- |
| **`getName1`** | Regular `function()`              | Resolved dynamically at call time (`handle.getName1()`) | `"Handle Object"` |
| **`getName2`** | Arrow `() => {}`                  | Inherits `this` lexically from `getHandle()`            | `"MyAwesomeSite"` |
| **`getName3`** | Regular `function()` using `self` | Reads `self` from closure scope                         | `"MyAwesomeSite"` |

#### What if the methods are detached?

```javascript
const { getName1, getName2, getName3 } = site.getHandle();

getName1(); // Returns undefined or throws TypeError (Strict Mode) because `this` is lost
getName2(); // Still returns "MyAwesomeSite" (bound lexically)
getName3(); // Still returns "MyAwesomeSite" (bound via closure)
```

*****************

# **JavaScript Arrow Functions vs Regular Functions – Understanding&#x20;**`this`

This is a very common senior JavaScript interview question. It tests three important concepts:

1. **Dynamic&#x20;**`this`**&#x20;binding** – regular functions.
2. **Lexical&#x20;**`this`**&#x20;binding** – arrow functions.
3. **Closures** – preserving outer variables using `self` or `that`.

Let's understand each behavior with execution examples.

## **1. Complete code example**

```javascript
class Site {
  constructor(name) {
    this.name = name || "Default Site";
  }

  getHandle() {
    const self = this;

    return {
      name: "Handle Object",

      // Regular function
      getName1: function() {
        return this.name;
      },

      // Arrow function
      getName2: () => {
        return this.name;
      },

      // Regular function using closure
      getName3: function() {
        return self.name;
      }
    };
  }
}

const site = new Site("MyAwesomeSite");

const handle = site.getHandle();

console.log(handle.getName1()); // Handle Object
console.log(handle.getName2()); // MyAwesomeSite
console.log(handle.getName3()); // MyAwesomeSite
```

Let's understand why each method returns a different value.

## **2.&#x20;**`getName1()`**&#x20;– Regular function and dynamic&#x20;**`this`

```javascript
getName1: function() {
  return this.name;
}
```

When we execute:

```javascript
handle.getName1();
```

JavaScript determines `this` from the object before the dot.

Here:

```javascript
this === handle;
```

And the `handle` object contains:

```javascript
{
  name: "Handle Object"
}
```

Therefore:

```javascript
console.log(handle.getName1());

// Handle Object
```

**Interview concept:** For a regular function, `this` depends on how the function is invoked, not where it is defined.

## **3.&#x20;**`getName2()`**&#x20;– Arrow function and lexical&#x20;**`this`

```javascript
getName2: () => {
  return this.name;
}
```

Arrow functions behave differently.

They do not create their own `this`.

Instead, they inherit `this` from their surrounding lexical scope.

Look at where the arrow function is defined:

```javascript
getHandle() {
  return {
    getName2: () => {
      return this.name;
    }
  };
}
```

The arrow function is defined inside `getHandle()`.

When we execute:

```javascript
site.getHandle();
```

The `this` inside `getHandle()` refers to the `site` instance.

Therefore, the arrow function captures that same `this`.

```javascript
console.log(handle.getName2());

// MyAwesomeSite
```

**Important:** Even though we call `handle.getName2()`, the arrow function ignores the calling object's `this`.

## **4.&#x20;**`getName3()`**&#x20;– Regular function and closure**

```javascript
const self = this;

return {
  getName3: function() {
    return self.name;
  }
};
```

This approach was commonly used before ES6 arrow functions.

Let's understand it.

First:

```javascript
const self = this;
```

Inside `getHandle()`, `this` refers to the `site` instance.

Therefore:

```javascript
self === site;
```

Next:

```javascript
getName3: function() {
  return self.name;
}
```

This is a regular function, but it doesn't depend on its own `this`.

Instead, it accesses `self` from its outer lexical scope through a closure.

Therefore:

```javascript
console.log(handle.getName3());

// MyAwesomeSite
```

Even if the method is detached from its object, it can still access `self`.

## **5. Visualize the three execution contexts**

**Site instance**

**site**

**name: "MyAwesomeSite"**

site.getHandle()

**Returned handle object**

**getName1 – Regular function**

this → handle

Handle Object

**getName2 – Arrow function**

this → site instance (lexical)

MyAwesomeSite

**getName3 – Closure**

self → site instance

MyAwesomeSite

## **6. What happens when methods are detached?**

Consider:

```javascript
const {
  getName1,
  getName2,
  getName3
} = site.getHandle();

console.log(getName1());
console.log(getName2());
console.log(getName3());
```

Assuming the code runs in strict mode (as class methods and ES modules do):

| Function     | Result            | Reason                  |
| ------------ | ----------------- | ----------------------- |
| `getName1()` | TypeError         | `this` is undefined     |
| `getName2()` | `"MyAwesomeSite"` | Lexical `this`          |
| `getName3()` | `"MyAwesomeSite"` | Closure variable `self` |

Why does `getName1()` throw?

Because the method was detached from its object.

When called independently:

```javascript
getName1();
```

There is no object before the dot to provide `this`.

In strict mode, `this` is `undefined`, so accessing `this.name` throws a TypeError.

In non-strict mode, a detached regular function generally gets the global object as `this`, so the result may instead be `undefined`.

## **7. What happens with call(), apply() and bind()?**

This is another important interview follow-up.

### **Regular function**

```javascript
const handle = site.getHandle();

console.log(handle.getName1.call(site));
// MyAwesomeSite
```

A regular function allows its `this` value to be explicitly changed using `call()`.

### **Arrow function**

```javascript
console.log(handle.getName2.call({
  name: "Another Site"
}));
```

Output:

```plaintext
MyAwesomeSite
```

Why?

Because arrow functions ignore `call()`, `apply()` and `bind()` attempts to change their `this`.

### **Closure function**

```javascript
console.log(handle.getName3.call({
  name: "Another Site"
}));
```

Output:

```plaintext
MyAwesomeSite
```

Why?

Because `getName3()` accesses `self`, not `this`.

**Interview takeaway:** Explicit `this` binding cannot override an arrow function's lexical `this`, and changing a regular function's `this` cannot change variables captured through its closure.

## **8. Important differences between regular and arrow functions**

| Feature                            | Regular function                   | Arrow function |
| ---------------------------------- | ---------------------------------- | -------------- |
| Own `this`                         | Yes                                | No             |
| `this` binding                     | Dynamic                            | Lexical        |
| Own `arguments`                    | Yes                                | No             |
| Can use `call()` to change `this`  | Yes                                | No             |
| Can use `apply()` to change `this` | Yes                                | No             |
| Can use `bind()` to change `this`  | Yes                                | No             |
| Can be used as constructor         | Yes, if constructible              | No             |
| Own `prototype`                    | Usually yes for ordinary functions | No             |
| Suitable for object methods        | Yes                                | Usually avoid  |
| Suitable for callbacks             | Yes                                | Often useful   |

## **9. Real-world React example**

This concept is particularly useful when working with React event handlers and callbacks.

Consider:

```javascript
class UserProfile extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "Sudhir"
    };
  }

  handleClick() {
    console.log(this.state.name);
  }

  render() {
    return (
      <button onClick={this.handleClick}>
        Show Name
      </button>
    );
  }
}
```

This can fail because the regular `handleClick` method is passed as a detached callback. Its `this` is not automatically bound to the component instance.

Three common solutions:

**Solution 1: Bind in constructor**

```javascript
constructor(props) {
  super(props);

  this.handleClick = this.handleClick.bind(this);
}
```

**Solution 2: Use a class field arrow function**

```javascript
handleClick = () => {
  console.log(this.state.name);
};
```

**Solution 3: Bind when passing the callback**

```javascript
<button onClick={this.handleClick.bind(this)}>
  Show Name
</button>
```

The second approach is commonly used in modern class components.

For function components, event handlers are usually defined directly inside the component function.

## **10. Senior-level interview questions**

**Interview practice**

8/8 reviewed

**1. Why does an arrow function not have its own this?**

Arrow functions use lexical this, which means they inherit this from the surrounding execution context instead of creating their own.

Hide answer

**2. Can call(), apply() or bind() change an arrow function's this?**

No. These methods cannot override an arrow function's lexical this.

Hide answer

**3. What is the difference between closure and lexical this?**

A closure preserves access to variables from an outer scope. Lexical this is a specific behavior where an arrow function captures the surrounding this value.

Hide answer

**4. Why does getName1() return a different value from getName2()?**

getName1 is a regular function whose this depends on the calling object. getName2 is an arrow function whose this comes from getHandle().

Hide answer

**5. Why does getName3() still work when detached?**

It accesses self, which was captured from the outer function scope. It does not depend on its own this.

Hide answer

**6. Can we use arrow functions as object methods?**

Yes, but they generally should not be used when the method needs this to refer to the calling object. They inherit this from their surrounding scope.

Hide answer

**7. Why do React class components sometimes require bind(this)?**

A regular class method passed as a callback loses its implicit instance receiver. Binding preserves the component instance as this.

Hide answer

**8. What happens if we use an arrow function as a constructor?**

It throws a TypeError because arrow functions are not constructible and cannot be invoked with new.

Hide answer

## **11. Final interview takeaway**

Remember these three rules:

- **Regular function:** `this` depends on how the function is called.
- **Arrow function:** `this` comes from the surrounding lexical scope.
- **Closure:** A function remembers variables from its outer scope even after that outer function finishes executing.

One important distinction: `self = this` is not a special JavaScript keyword. It is simply a normal variable that preserves a reference through closure.

**Senior-level interview answer:**

"Regular functions have dynamic `this` binding, determined by their invocation. Arrow functions don't create their own `this`; they inherit it lexically. Closures allow functions to retain access to outer variables, which is why the traditional `self = this` pattern works even when a regular function is detached from its original object."
