### 1. **Different Ways of Creating an Object in JavaScript**

JavaScript allows multiple ways to create objects. Here's a breakdown of the most common methods:

#### a. **Using the Object Constructor**

```javascript
const obj = new Object();
obj.key = "value";
```

#### b. **Using Object Literal**

```javascript
const obj = { key: "value" };
```

#### c. **Using Constructor Function and `new` keyword**

```javascript
function getObject(key, value) {
  this[key] = value;
}
const obj = new getObject("key", "value");
```

#### d. **Using Class Syntax**

```javascript
class Obj {
  constructor(key, value) {
    this[key] = value;
  }
}
const obj = new Obj("key", "value");
```

#### e. **Using `Object.create`**

```javascript
const obj = Object.create({ key: "value" });
```

### 2. **Display All Keys of an Object**

The keys of an object can be obtained using `Object.keys` or a `for...in` loop.

#### a. **Using `Object.keys()`**

```javascript
Object.keys(obj).forEach((key) => console.log(key));
```

#### b. **Using `for...in` loop (Only Own Properties)**

```javascript
for (let key in obj) {
  if (obj.hasOwnProperty(key)) {
    console.log(key);
  }
}
```

### 3. **Display All Values of an Object**

The values of an object can be obtained using `Object.values` or by iterating over the object.

#### a. **Using `Object.values()`**

```javascript
console.log(Object.values(obj));
```

#### b. **Using `for...in` loop**

```javascript
for (let key in obj) {
  if (obj.hasOwnProperty(key)) {
    console.log(obj[key]);
  }
}
```

### 4. **Check If an Object is Empty**

To check if an object has no keys, you can use `Object.keys()` and `JSON.stringify()` to ensure the object is not an empty structure like a `Date`.

```javascript
function isObjectEmpty(obj) {
  if (obj !== null && typeof obj !== "undefined" && typeof obj === "object") {
    return Object.keys(obj).length === 0 && JSON.stringify(obj) === "{}";
  } else {
    return false;
  }
}
```

Here is the complete guide and solution for LeetCode #2727: **Is Object Empty** (determining whether a JavaScript object or array contains key-value pairs or elements).

---

<details><summary>Show Solution</summary>


```javascript
/**
 * Determines whether an object or array is empty.
 *
 * @param {Object|Array} obj - The input object or array.
 * @return {boolean} True if empty, false otherwise.
 */
var isEmpty = function(obj) {
  if (Array.isArray(obj)) {
    return obj.length === 0;
  }
  return Object.keys(obj).length === 0;
};

```

---


</details>

### Alternative Implementation Approaches

#### 1. Universal `for...in` Loop (Fastest Execution)

A `for...in` loop works on both arrays and plain objects. If the loop executes even once, the structure contains at least one key/element, allowing an early return:

```javascript
var isEmpty = function(obj) {
  for (const key in obj) {
    return false; // Found a key, so it's not empty
  }
  return true; // No keys found
};

```

#### 2. JSON Stringification (`JSON.stringify`)

Stringifying the object and checking for `"[]"` or `"{}"`:

```javascript
var isEmpty = function(obj) {
  return JSON.stringify(obj) === '{}' || JSON.stringify(obj) === '[]';
};

```

---

### Usage Examples

#### Example 1: Empty Object

```javascript
const obj = {};
console.log(isEmpty(obj)); 
// Output: true

```

#### Example 2: Non-Empty Object

```javascript
const obj = { "x": 5, "y": 42 };
console.log(isEmpty(obj)); 
// Output: false

```

#### Example 3: Empty Array

```javascript
const arr = [];
console.log(isEmpty(arr)); 
// Output: true

```

#### Example 4: Non-Empty Array

```javascript
const arr = [null, false, 0];
console.log(isEmpty(arr)); 
// Output: false

```

---

### Key Takeaways

1. **`for...in` Early Exit Performance:** The `for...in` approach runs in $O(1)$ time in the best case because it returns `false` on the very first key without having to allocate memory or construct an array of keys like `Object.keys()`.
2. **`Object.keys()` behavior:** `Object.keys([1, 2, 3])` returns `["0", "1", "2"]` (length 3), so `Object.keys(obj).length === 0` actually works for both arrays and objects, but explicit checks or loops are cleaner.

### 5. **Create an Empty Object with No Prototype**

You can create an object without a prototype using `Object.create(null)`:

```javascript
const obj = Object.create(null);
```

### 6. **Create an Object from Key-Value Pairs using `Object.entries`**

`Object.fromEntries()` converts an array or map of key-value pairs into an object.

#### a. **From Array of Key-Value Pairs**

```javascript
const arr = [
  ["0", "a"],
  ["1", "b"],
  ["2", "c"],
];
const obj = Object.fromEntries(arr);
```

#### b. **From a Map**

```javascript
const map = new Map([
  ["foo", "bar"],
  ["baz", 42],
]);
const obj = Object.fromEntries(map);
```

### 7. **Connect 2 Objects Prototypically**

You can connect one object to another using `Object.setPrototypeOf` or by directly modifying the `__proto__` property.

```javascript
const obj1 = { a: 1 };
const obj2 = { b: 2 };
Object.setPrototypeOf(obj2, obj1);

const obj1 = { a: "Object 1 value" };
const obj2 = { b: "Object 2 value" };
obj2.__proto__ = obj1;
```

### 8. **Object with Getter and Setter for Properties**

You can define getters and setters using `Object.defineProperty`:

```javascript
const obj = {};
Object.defineProperty(obj, "data", {
  _data: 0, // closure variable to hold the data
  get() {
    return this._data;
  },
  set(value) {
    this._data = value;
  },
});
```

### 9. **Different Types of Accessor Properties**

You can define various accessor properties with different attributes such as `writable`, `enumerable`, and `configurable`:

```javascript
const obj = {};
Object.defineProperty(obj, "prop", {
  value: 1,
  writable: true,
  configurable: true,
  enumerable: true,
});
```

### 10. **Prevent Modifications to an Object**

You can prevent modification to an object using `Object.preventExtensions`, `Object.seal`, or `Object.freeze`.

#### a. **Prevent Extensions** (Prevent addition of properties)

```javascript
Object.preventExtensions(obj);
console.log(Object.isExtensible(obj)); // false
```

#### b. **Seal** (Prevent addition and deletion of properties)

```javascript
Object.seal(obj);
console.log(Object.isSealed(obj)); // true
```

#### c. **Freeze** (Prevent addition, deletion, or modification)

```javascript
Object.freeze(obj);
console.log(Object.isFrozen(obj)); // true
```

### 11. **Using `for...of` to Iterate Over an Object**

You can make an object iterable by defining the `Symbol.iterator` property:

```javascript
const obj = {
  start: 1,
  end: 10,
  [Symbol.iterator]() {
    let i = this.start;
    return {
      next: () => (i <= this.end ? { value: i++, done: false } : { done: true }),
    };
  },
};

for (let i of obj) {
  console.log(i); // 1 2 3 4 5 6 7 8 9 10
}
```

### 12. **Create a Regular Expression**

Regular expressions can be created using either the literal form or the `RegExp` constructor.

#### a. **Literal Form**

```javascript
let re = /ab+c/g;
```

#### b. **Constructor Form**

```javascript
let re = new RegExp("ab+c", "g");
```

### 13. **Polyfill for `Object.create`**

Here’s a polyfill for `Object.create` if it’s not already implemented:

```javascript
if (typeof Object.create !== "function") {
  Object.create = function (proto, propertiesObject) {
    if (typeof proto === "object" || typeof proto === "function") {
      function F() {}
      F.prototype = proto;
      return new F();
    } else {
      throw new TypeError("Invalid proto or properties object");
    }
  };
}
```

### 14. **Optional Chaining for Objects and Functions**

The optional chaining operator (`?.`) allows for safe access to deeply nested properties:

```javascript
const obj = {
  val: { prop: 10 },
  func: (x) => x * 2,
};

console.log(obj.val?.prop); // 10
console.log(obj.val?.[expr]); // dynamic property access
console.log(obj.func?.(5)); // 10
```

### 15. **Static Variables and Functions in a Class**

Static members are class-level variables or functions, accessed directly on the class.

```javascript
class Browser {
  static className = "Browser";
  
  constructor(os, browserName) {
    this.os = os;
    this.browserName = browserName;
  }

  static areTheySameBrowsers(browser1, browser2) {
    return browser1.browserName === browser2.browserName;
  }
}

console.log(Browser.className); // Browser
```

### 16. **Class with Private Variables and Functions**

Private variables in classes can be defined using the `#` syntax:

```javascript
class ClassWithPrivateFields {
  #privateVar;
  publicVar;
  
  #privatFunc() {
    this.#privateVar = 7;
    this.publicVar = 10;
  }

  publicFunc() {
    this.#privatFunc();
    return [this.#privateVar, this.publicVar];
  }
}

const instance = new ClassWithPrivateFields();
console.log(instance.publicFunc()); // [7, 10]
```

### 17. **Class Inheritance and `super` Keyword**

You can inherit from a parent class using the `extends` keyword and access the parent class methods using `super`.

```javascript
class BaseComponent {
  constructor(componentName) {
    this.componentName = componentName;
  }

  setState(obj) {
    this.state = obj;
    this.render();
  }

  addValues(props) {
    return props.reduce((a, b) => a + b);
  }
}

class Component extends BaseComponent {
  constructor(name = "", props) {
    super(name); // Call parent constructor
    this.state = { ...props };
  }

  render() {
    console.log(`Component ${this.componentName} state:`, this.state);
  }
}

const component = new Component("UI", { a: 1, b: 2 });
```

### 18. **Using Proxy to Intercept Object Operations**

You can create a `Proxy` to intercept object operations like reading or writing properties.

```javascript
let obj = { key: "value" };
let proxy = new Proxy(obj, {
  get(target, handler) {
    console.log(`Getting ${handler}`);
    return target[handler];
  },
  set(target, handler, value) {
    console.log(`Setting ${handler} to ${value}`);
    target[handler] = value;
  }
});

proxy.key = "new value"; // Proxy set is invoked
console.log

(proxy.key);   // Proxy get is invoked
```

### 19. **Iterating Over a Range Object with `for...of`**

To iterate over a range object with `for...of`, define a custom iterator.

```javascript
let range = {
  start: 1,
  end: 10,
  [Symbol.iterator]() {
    let i = this.start;
    return {
      next: () =>
        i <= this.end
          ? { value: i++, done: false }
          : { value: undefined, done: true },
    };
  },
};

for (let i of range) {
  console.log(i); // 1 2 3 4 5 6 7 8 9 10
}
```

### 20. **Private-Looking Variables in Functions Aren't Truly Private**

In JavaScript, closures can simulate private variables, but they can still be accessed indirectly through functions.

```javascript
function ObjectCreator() {
  let privateVar = 0;
  
  this.getPrivateVar = function () {
    return privateVar;
  };
  this.setPrivateVar = function (value) {
    privateVar = value;
  };
}

const obj = new ObjectCreator();
console.log(obj.getPrivateVar()); // 0

// Accessing through a getter/setter
const accessor = {
  get: obj.getPrivateVar,
  set: obj.setPrivateVar,
};
accessor.set(5);
console.log(accessor.get()); // 5
```

# **JavaScript Object – Complete Guide, Corrections & Senior Interview Preparation**

Your notes cover many important JavaScript object concepts. Most examples are correct, but a few implementations need correction, particularly:

- `for...in` and own-property checks.
- Checking whether an object is empty.
- Getters and setters with `Object.defineProperty()`.
- `Object.freeze()` and shallow immutability.
- `Object.create()` polyfill.
- Proxy traps.
- Private variables and closures.
- Duplicate object declarations in the prototype example.

Let's review each topic with corrected implementations and interview explanations.

## **1. Different ways to create objects**

JavaScript supports several ways to create objects.

### **A. Object constructor**

```javascript
const obj = new Object();

obj.name = "John";
obj.age = 30;

console.log(obj);
```

Equivalent to:

```javascript
const obj = {};
```

**Interview point:** Object literals are generally preferred because they are shorter and easier to read.

### **B. Object literal**

```javascript
const obj = {
  name: "John",
  age: 30,
  greet() {
    return `Hello ${this.name}`;
  }
};

console.log(obj.greet());
```

### **C. Constructor function**

```javascript
function Person(name, age) {
  this.name = name;
  this.age = age;
}

const person1 = new Person("John", 30);
const person2 = new Person("David", 25);
```

When `new` is used:

1. A new object is created.
2. Its prototype is connected to `Person.prototype`.
3. The constructor executes with `this` pointing to the new object.
4. The new object is returned unless the constructor explicitly returns another object.

### **D. Class syntax**

```javascript
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return `Hello ${this.name}`;
  }
}

const person = new Person("John", 30);
```

Class methods are placed on `Person.prototype`, rather than copied onto every instance.

### **E. Object.create()**

```javascript
const personPrototype = {
  greet() {
    return `Hello ${this.name}`;
  }
};

const person = Object.create(personPrototype);

person.name = "John";

console.log(person.greet());
```

Unlike a constructor function, `Object.create()` does not invoke a constructor.

## **2. Display all keys of an object**

### **A. Object.keys()**

```javascript
const user = {
  name: "John",
  age: 30,
  city: "Pune"
};

console.log(Object.keys(user));

// ["name", "age", "city"]
```

Important: `Object.keys()` returns only own, enumerable, string-keyed properties.

### **B. for...in**

```javascript
for (const key in user) {
  console.log(key);
}
```

`for...in` can include inherited enumerable properties.

To get only own properties:

```javascript
for (const key in user) {
  if (Object.hasOwn(user, key)) {
    console.log(key);
  }
}
```

Prefer `Object.hasOwn()` over `obj.hasOwnProperty()` because an object might not inherit that method.

```javascript
const obj = Object.create(null);

obj.name = "John";

console.log(Object.hasOwn(obj, "name")); // true
```

### **C. Reflect.ownKeys()**

For all own keys, including symbols and non-enumerable properties:

```javascript
const id = Symbol("id");

const user = {
  name: "John",
  [id]: 101
};

Object.defineProperty(user, "secret", {
  value: "hidden",
  enumerable: false
});

console.log(Reflect.ownKeys(user));

// ["name", "secret", Symbol(id)]
```

### **Comparison**

| Method            | Own properties | Inherited properties | Symbols | Non-enumerable |
| ----------------- | -------------- | -------------------- | ------- | -------------- |
| Object.keys()     | Yes            | No                   | No      | No             |
| Object.values()   | Yes            | No                   | No      | No             |
| Object.entries()  | Yes            | No                   | No      | No             |
| for...in          | Yes            | Yes                  | No      | No             |
| Reflect.ownKeys() | Yes            | No                   | Yes     | Yes            |

## **3. Display all values of an object**

```javascript
const user = {
  name: "John",
  age: 30,
  city: "Pune"
};

console.log(Object.values(user));

// ["John", 30, "Pune"]
```

Using `Object.entries()`:

```javascript
Object.entries(user).forEach(([key, value]) => {
  console.log(key, value);
});
```

Output:

```plaintext
name John
age 30
city Pune
```

## **4. Check whether an object is empty**

Your original implementation:

```javascript
function isObjectEmpty(obj) {
  if (obj !== null && typeof obj === "object") {
    return Object.keys(obj).length === 0 &&
      JSON.stringify(obj) === "{}";
  }

  return false;
}
```

This is unnecessarily complicated and can give misleading results.

For example:

```javascript
const date = new Date();

console.log(Object.keys(date).length); // 0
console.log(JSON.stringify(date));     // Date string
```

The function returns false for the date, but `Object.keys()` already tells us it has no own enumerable string keys.

### **Recommended solution**

```javascript
function isObjectEmpty(obj) {
  return (
    obj !== null &&
    typeof obj === "object" &&
    Object.keys(obj).length === 0
  );
}
```

Examples:

```javascript
console.log(isObjectEmpty({}));       // true
console.log(isObjectEmpty({ a: 1 })); // false
console.log(isObjectEmpty([]));       // true
console.log(isObjectEmpty([1, 2]));   // false
console.log(isObjectEmpty(null));     // false
```

This definition checks for enumerable own string-keyed properties. It does not mean the object has no properties of any kind.

### **LeetCode #2727 – Is Object Empty**

The problem expects an object or array and asks whether it contains any enumerable own properties.

**Solution 1: Object.keys()**

```javascript
var isEmpty = function(obj) {
  return Object.keys(obj).length === 0;
};
```

**Solution 2: for...in early exit**

```javascript
var isEmpty = function(obj) {
  for (const key in obj) {
    if (Object.hasOwn(obj, key)) {
      return false;
    }
  }

  return true;
};
```

**Complexity comparison:**

| Approach      | Time            | Extra space |
| ------------- | --------------- | ----------- |
| Object.keys() | O(n)            | O(n)        |
| for...in      | O(n) worst case | O(1)        |

The `for...in` version can return early after finding the first own enumerable property. Its worst-case complexity is still O(n).

**Avoid JSON.stringify() for this problem.** Serialization is unnecessary and can behave differently for special values, circular references, and custom serialization methods.

## **5. Create an object without a prototype**

```javascript
const dictionary = Object.create(null);

dictionary.name = "John";
dictionary.age = 30;

console.log(dictionary.name); // John

console.log(Object.getPrototypeOf(dictionary)); // null

console.log(dictionary.toString); // undefined
```

Why use it?

It is useful for dictionary-like objects where inherited properties are undesirable.

For example:

```javascript
const userRoles = Object.create(null);

userRoles.admin = "Full Access";
userRoles.editor = "Edit Access";

console.log(Object.hasOwn(userRoles, "admin")); // true
```

Senior interview question:

**What is the difference between **`{}`** and **`Object.create(null)`**?**

- `{}` inherits from `Object.prototype`.
- `Object.create(null)` has no prototype.
- The second does not inherit methods such as `toString()` or `hasOwnProperty()`.

## **6. Create an object from key-value pairs**

Use `Object.fromEntries()`.

```javascript
const entries = [
  ["name", "John"],
  ["age", 30],
  ["city", "Pune"]
];

const user = Object.fromEntries(entries);

console.log(user);
```

Output:

```javascript
{
  name: "John",
  age: 30,
  city: "Pune"
}
```

From a Map:

```javascript
const map = new Map([
  ["name", "John"],
  ["age", 30]
]);

const obj = Object.fromEntries(map);

console.log(obj);
```

Reverse operation:

```javascript
const entries = Object.entries(obj);
```

Remember:

- `Object.entries()` converts an object into key-value pairs.
- `Object.fromEntries()` converts key-value pairs into an object.

## **7. Connect two objects through prototypes**

Your original example has duplicate `const` declarations in the same scope. Here is the corrected version.

```javascript
const obj1 = {
  a: "Object 1 value"
};

const obj2 = {
  b: "Object 2 value"
};

Object.setPrototypeOf(obj2, obj1);

console.log(obj2.b); // Object 2 value
console.log(obj2.a); // Object 1 value
```

Prototype chain:

**obj2**

Own property: b

[[Prototype]]

**obj1**

Own property: a

**Object.prototype**

null

Use `Object.setPrototypeOf()` rather than the legacy `__proto__` accessor for new code.

Also, changing an object's prototype after creation can affect performance. Prefer establishing the prototype when creating the object.

## **8. Getter and setter properties**

Your original getter/setter example has an issue: `_data` is not defined by the `Object.defineProperty()` descriptor.

### **Correct implementation using a closure**

```javascript
const obj = {};

let data = 0;

Object.defineProperty(obj, "value", {
  get() {
    return data;
  },

  set(newValue) {
    data = newValue;
  },

  enumerable: true,
  configurable: true
});

obj.value = 100;

console.log(obj.value); // 100
```

### **Using a private-looking property**

```javascript
const obj = {
  _data: 0,

  get data() {
    return this._data;
  },

  set data(value) {
    this._data = value;
  }
};

obj.data = 100;

console.log(obj.data); // 100
```

Remember that `_data` is only a naming convention. It is not genuinely private.

## **9. Property descriptors**

JavaScript properties can have different attributes.

```javascript
const user = {};

Object.defineProperty(user, "name", {
  value: "John",
  writable: true,
  enumerable: true,
  configurable: true
});

console.log(Object.getOwnPropertyDescriptor(user, "name"));
```

The four important attributes are:

| Attribute    | Meaning                                          |
| ------------ | ------------------------------------------------ |
| value        | Property value                                   |
| writable     | Whether the value can be changed                 |
| enumerable   | Whether it appears in Object.keys() and for...in |
| configurable | Whether it can be deleted or reconfigured        |

Example:

```javascript
const user = {};

Object.defineProperty(user, "id", {
  value: 101
});

console.log(user.id); // 101
console.log(Object.keys(user)); // []
```

Why?

When omitted, `writable`, `enumerable`, and `configurable` default to `false`.

## **10. Prevent modifications to an object**

JavaScript provides three important methods.

### **A. Object.preventExtensions()**

Prevents adding new properties.

```javascript
const user = { name: "John" };

Object.preventExtensions(user);

user.age = 30; // Fails silently in non-strict mode

console.log(user.age); // undefined
```

Existing properties can still be changed or deleted if their descriptors allow it.

### **B. Object.seal()**

Prevents adding or deleting properties.

```javascript
const user = { name: "John" };

Object.seal(user);

user.name = "David"; // Allowed

delete user.name; // Fails in non-strict mode

user.age = 30; // Fails in non-strict mode
```

### **C. Object.freeze()**

Prevents adding, deleting, and changing existing data properties.

```javascript
const user = { name: "John" };

Object.freeze(user);

user.name = "David"; // Fails in non-strict mode

console.log(user.name); // John
```

### **Comparison**

| Feature                     | preventExtensions    | seal             | freeze     |
| --------------------------- | -------------------- | ---------------- | ---------- |
| Add properties              | No                   | No               | No         |
| Delete properties           | Yes, if configurable | No               | No         |
| Change existing data values | Yes, if writable     | Yes, if writable | No         |
| Change property descriptors | Restricted           | Restricted       | Restricted |

**Important senior interview point: Object.freeze() is shallow.**

```javascript
const user = {
  name: "John",
  address: {
    city: "Pune"
  }
};

Object.freeze(user);

user.name = "David"; // Not changed

user.address.city = "Mumbai"; // Changed

console.log(user.address.city); // Mumbai
```

The nested `address` object was not frozen.

For nested structures, you need a deliberate deep-freeze strategy.

## **11. Make an object iterable using Symbol.iterator**

Objects are not iterable by default.

You can implement a custom iterator:

```javascript
const range = {
  start: 1,
  end: 5,

  [Symbol.iterator]() {
    let current = this.start;
    const end = this.end;

    return {
      next() {
        if (current <= end) {
          return {
            value: current++,
            done: false
          };
        }

        return { value: undefined, done: true };
      }
    };
  }
};

for (const value of range) {
  console.log(value);
}
```

Output:

```plaintext
1
2
3
4
5
```

**Interview question: Difference between for...in and for...of?**

| for...in                             | for...of                                       |
| ------------------------------------ | ---------------------------------------------- |
| Iterates enumerable property keys    | Iterates values from an iterable               |
| Works with ordinary objects          | Requires an iterable                           |
| Includes inherited enumerable keys   | Uses the object's iterator                     |
| Commonly used with object properties | Commonly used with arrays, strings, Maps, Sets |

## **12. Create a regular expression**

Two common ways:

```javascript
const regex1 = /ab+c/g;

const regex2 = new RegExp("ab+c", "g");
```

When should you use the constructor?

When the regular expression is generated dynamically.

```javascript
const searchText = "hello";

const regex = new RegExp(searchText, "i");

console.log(regex.test("Hello World")); // true
```

If user-provided text needs to be matched literally, escape regular-expression special characters before constructing the pattern.

## **13. Polyfill for Object.create()**

Your implementation has two main issues:

1. It rejects `null`, even though `Object.create(null)` is valid.
2. It ignores `propertiesObject`.

A simple best-effort implementation:

```javascript
if (typeof Object.create !== "function") {
  Object.create = function (proto, propertiesObject) {
    if (
      proto !== null &&
      typeof proto !== "object" &&
      typeof proto !== "function"
    ) {
      throw new TypeError("Invalid prototype");
    }

    const obj = {};

    if (proto === null) {
      // A true null prototype cannot be created using
      // this constructor technique in old environments.
      throw new TypeError(
        "Null prototype is not supported by this basic polyfill"
      );
    }

    function F() {}

    F.prototype = proto;

    const result = new F();

    if (propertiesObject !== undefined) {
      Object.defineProperties(result, propertiesObject);
    }

    return result;
  };
}
```

This is a limited compatibility example, not a complete standards-compliant polyfill. A fully compatible implementation must also support null prototypes and exact descriptor semantics.

For modern JavaScript, use native `Object.create()`.

## **14. Optional chaining**

Optional chaining safely accesses nested properties or calls optional functions.

```javascript
const user = {
  profile: {
    name: "John"
  },

  greet() {
    return "Hello";
  }
};

console.log(user.profile?.name); // John

console.log(user.address?.city); // undefined

console.log(user.greet?.()); // Hello
```

Dynamic property access:

```javascript
const key = "name";

console.log(user.profile?.[key]); // John
```

Important distinction:

```javascript
user.greet?.();
```

Checks whether `greet` is nullish before calling it. If it exists but is not a function, it still throws a TypeError.

## **15. Static variables and functions in a class**

Static properties belong to the class itself, not to individual instances.

```javascript
class Browser {
  static className = "Browser";

  constructor(os, browserName) {
    this.os = os;
    this.browserName = browserName;
  }

  static areTheySameBrowsers(browser1, browser2) {
    return browser1.browserName === browser2.browserName;
  }
}

const browser1 = new Browser("Windows", "Chrome");
const browser2 = new Browser("Linux", "Chrome");

console.log(Browser.className); // Browser

console.log(
  Browser.areTheySameBrowsers(browser1, browser2)
); // true
```

Remember:

```javascript
console.log(Browser.className); // Browser
console.log(browser1.className); // undefined
```

Static methods are generally called using the class name.

## **16. Private variables and functions in classes**

Your implementation is correct.

A cleaner version:

```javascript
class User {
  #privateVar = 0;

  #privateMethod() {
    this.#privateVar = 7;
  }

  publicMethod() {
    this.#privateMethod();

    return this.#privateVar;
  }
}

const user = new User();

console.log(user.publicMethod()); // 7

// console.log(user.#privateVar);
// SyntaxError outside the class
```

Private fields provide language-enforced access restrictions.

They are different from underscore conventions:

```javascript
this._name = "John"; // Not truly private
this.#name = "John"; // Private class field
```

## **17. Class inheritance and super keyword**

Your implementation is mostly correct. One detail: the parent `setState()` method calls `this.render()`, so the child class must provide `render()` before `setState()` is invoked.

```javascript
class BaseComponent {
  constructor(componentName) {
    this.componentName = componentName;
  }

  setState(obj) {
    this.state = obj;
    this.render();
  }

  addValues(values) {
    return values.reduce((a, b) => a + b, 0);
  }
}

class Component extends BaseComponent {
  constructor(name = "", props = {}) {
    super(name);

    this.state = { ...props };
  }

  render() {
    console.log(
      `Component ${this.componentName} state:`,
      this.state
    );
  }
}

const component = new Component("UI", {
  a: 1,
  b: 2
});

component.setState({ a: 10, b: 20 });
```

**Interview points:**

- `extends` establishes class inheritance.
- `super()` invokes the parent constructor.
- `super.method()` invokes a parent method.
- In a derived constructor, `super()` must execute before accessing `this`.

## **18. Proxy – Intercept object operations**

Your Proxy example has a parameter naming issue: the second argument of `get` and `set` is the property key, not a handler.

Corrected implementation:

```javascript
const obj = {
  key: "value"
};

const proxy = new Proxy(obj, {
  get(target, property, receiver) {
    console.log(`Getting ${String(property)}`);

    return Reflect.get(target, property, receiver);
  },

  set(target, property, value, receiver) {
    console.log(`Setting ${String(property)} to ${value}`);

    return Reflect.set(target, property, value, receiver);
  }
});

proxy.key = "new value";

console.log(proxy.key);
```

Output:

```plaintext
Setting key to new value
Getting key
new value
```

### **Important Proxy traps**

| Trap                     | Purpose                             |
| ------------------------ | ----------------------------------- |
| get                      | Intercepts property access          |
| set                      | Intercepts property assignment      |
| has                      | Intercepts `in` operator            |
| deleteProperty           | Intercepts delete                   |
| ownKeys                  | Intercepts property key enumeration |
| getOwnPropertyDescriptor | Intercepts descriptor retrieval     |
| defineProperty           | Intercepts property definition      |
| apply                    | Intercepts function calls           |
| construct                | Intercepts `new` operations         |

Real-world applications include validation, logging, reactive systems, and access control.

## **19. Range object with for...of**

Your second range example is also correct. It duplicates section 11, so I recommend keeping just one implementation in your notes.

A reusable range factory:

```javascript
function createRange(start, end) {
  return {
    start,
    end,

    *[Symbol.iterator]() {
      for (let i = this.start; i <= this.end; i++) {
        yield i;
      }
    }
  };
}

const range = createRange(1, 5);

console.log([...range]); // [1, 2, 3, 4, 5]
```

The generator syntax makes custom iterators simpler.

## **20. Private-looking variables using closures**

Your closure example is correct, but there is an important distinction: the private variable is not directly accessible. It can only be accessed through the functions that close over it.

```javascript
function ObjectCreator() {
  let privateVar = 0;

  this.getPrivateVar = function () {
    return privateVar;
  };

  this.setPrivateVar = function (value) {
    privateVar = value;
  };
}

const obj = new ObjectCreator();

console.log(obj.getPrivateVar()); // 0

obj.setPrivateVar(5);

console.log(obj.getPrivateVar()); // 5
```

You can pass the getter and setter functions elsewhere:

```javascript
const accessor = {
  get: obj.getPrivateVar,
  set: obj.setPrivateVar
};

accessor.set(100);

console.log(accessor.get()); // 100
```

The closure remains alive because the functions retain access to the lexical environment.

**Senior interview question: Closure vs private class field**

| Closure                                           | Private class field                                                      |
| ------------------------------------------------- | ------------------------------------------------------------------------ |
| Uses lexical scope                                | Uses `#` syntax                                                          |
| Private state can be shared by returned functions | Private state belongs to an instance or class                            |
| Can be used without classes                       | Requires class syntax                                                    |
| Functions can retain access to variables          | Private fields are accessible only within the class's private-name scope |

# **Additional senior-level object concepts**

These are important topics missing from your notes.

## **21. Object.assign() vs spread operator**

Both can create shallow copies.

```javascript
const user = {
  name: "John",
  age: 30
};

const copy1 = Object.assign({}, user);
const copy2 = { ...user };
```

Both produce new objects, but nested objects remain shared.

```javascript
const user = {
  address: {
    city: "Pune"
  }
};

const copy = { ...user };

copy.address.city = "Mumbai";

console.log(user.address.city); // Mumbai
```

## **22. Shallow copy vs deep copy**

**Shallow copy:**

```javascript
const original = {
  name: "John",
  address: {
    city: "Pune"
  }
};

const copy = { ...original };

console.log(copy === original); // false
console.log(copy.address === original.address); // true
```

**Deep copy:**

```javascript
const original = {
  name: "John",
  address: {
    city: "Pune"
  }
};

const copy = structuredClone(original);

console.log(copy === original); // false
console.log(copy.address === original.address); // false
```

`structuredClone()` supports many built-in types and circular references, but does not clone functions.

## **23. Object.hasOwn() vs in operator**

```javascript
const parent = {
  city: "Pune"
};

const child = Object.create(parent);

child.name = "John";

console.log(Object.hasOwn(child, "name")); // true
console.log(Object.hasOwn(child, "city")); // false

console.log("name" in child); // true
console.log("city" in child); // true
```

- `Object.hasOwn()` checks only own properties.
- `in` checks both own and inherited properties.

# **Senior JavaScript interview questions**

Use these questions to test your understanding.

**15 interview questions**

0/15 revealed

**1. What is the difference between Object.create() and new Constructor()?**

Reveal answer

**2. What is the difference between Object.keys() and Reflect.ownKeys()?**

Reveal answer

**3. Why is Object.create(null) useful?**

Reveal answer

**4. What is the difference between for...in and for...of?**

Reveal answer

**5. Does Object.freeze() deep-freeze nested objects?**

Reveal answer

**6. What happens when Object.setPrototypeOf() is used?**

Reveal answer

**7. What is the difference between writable and configurable?**

Reveal answer

**8. Can an ordinary object be used with for...of?**

Reveal answer

**9. What is the difference between a getter and a normal method?**

Reveal answer

**10. What is a Proxy?**

Reveal answer

**11. What is the difference between a closure and a private class field?**

Reveal answer

**12. What is the difference between Object.assign() and structuredClone()?**

Reveal answer

**13. Why should hasOwnProperty() sometimes be avoided?**

Reveal answer

**14. What happens if two objects have the same properties but different references?**

Reveal answer

**15. How do you implement a custom iterable object?**

Reveal answer

Reveal all answers

## **Recommended study order**

For a senior JavaScript interview, prioritize these concepts:

| Priority | Topics                                        |
| -------- | --------------------------------------------- |
| High     | Prototype chain, Object.create, descriptors   |
| High     | Object.keys, values, entries, Reflect.ownKeys |
| High     | Shallow copy vs deep copy                     |
| High     | Object.freeze, seal, preventExtensions        |
| High     | Closures, private fields, getters and setters |
| High     | Proxy and Reflect                             |
| Medium   | Custom iterators and generators               |
| Medium   | Object.assign and Object.fromEntries          |
| Medium   | Optional chaining and static class members    |

**Most important correction in your notes:** `Object.keys()` and `for...in` do not inspect the same set of properties, and `Object.freeze()` does not make nested objects immutable. These are common senior-level interview traps.
