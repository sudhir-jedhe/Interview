***detectDataType.md***

```js
function detectType(data) {
  if (data instanceof FileReader) return "object";
  return Object.prototype.toString
    .call(data)
    .slice(1, -1)
    .split(" ")[1]
    .toLowerCase();
}

```

```js
function detectType(data) {
  // your code here
  if (data instanceof FileReader) return typeof data;
  return typeof data === "object"
    ? data === null
      ? "null"
      : data.constructor.name.toLowerCase()
    : typeof data;
}

/********************************** */

/**
 * @param {any} data
 * @return {string}
 */

let mapTypeToName = new Map([
  [Map, "map"],
  [Array, "array"],
  [ArrayBuffer, "arraybuffer"],
  [Set, "set"],
  [Date, "date"],
  [Function, "function"],
  [Number, "number"],
  [String, "string"],
  [Boolean, "boolean"],
]);

function detectType(data) {
  if (typeof data !== "object") {
    return typeof data;
  } else {
    if (data === null) return "null";
    for ([type, name] of mapTypeToName) {
      if (data instanceof type) return name;
    }
    return "object";
  }
}

/************************************************* */

/**
 * @param {any} data
 * @return {string}
 */
function detectType(data) {
  let dataT = data;
  if (dataT === null) return "null";
  if (dataT === undefined) return "undefined";
  if (dataT.constructor && dataTypes[dataT.constructor.name])
    return dataTypes[dataT.constructor.name];
  // your code here
}

const dataTypes = {
  Number: "number",
  Map: "map",
  Set: "set",
  Array: "array",
  Date: "date",
  Function: "function",
  ArrayBuffer: "arraybuffer",
  String: "string",
  Boolean: "boolean",
  Symbol: "symbol",
  FileReader: "object",
  BigInt: "bigint",
};

/***************************** */

/**
 * @param {any} data
 * @return {string}
 */
function detectType(data) {
  if (typeof data == FileReader) return "object ";
  return Object.prototype.toString
    .call(data)
    .slice(1, -1)
    .split(" ")[1]
    .toLowerCase();
}

// you can use constructor.name to print the constructor of the data but it has below issue

class ExampleClass {
  constructor() {
    // constructor logic
  }
}

const exampleObj = new ExampleClass();
const myData = "Hello";

console.log(myData.constructor.name.toLowerCase()); // string ✅ but below is incorrect,
console.log(exampleObj.constructor.name.toLowerCase()); // exampleclass ❌, logging constructor class
console.log(detectType(exampleObj)); // 'object' ✅



/**
 * @param {any} data
 * @return {string}
 */
const dataTypes = {
  Number: "number",
  Map: "map",
  Set: "set",
  Array: "array",
  Date: "date",
  Function: "function",
  ArrayBuffer: "arraybuffer",
  String: "string",
  Boolean: "boolean",
  Symbol: "symbol",
  FileReader: "object",
  BigInt: "bigint",
};

function detectType(data) {
  // Check for null explicitly
  if (data === null) return "null";
  
  // Check for undefined explicitly
  if (data === undefined) return "undefined";
  
  // Use constructor name for known types
  if (data.constructor && dataTypes[data.constructor.name]) {
    return dataTypes[data.constructor.name];
  }

  // Use toString for types like Object, ArrayBuffer, etc.
  return Object.prototype.toString
    .call(data)
    .slice(8, -1)
    .toLowerCase();
}

// Examples:

console.log(detectType("Hello")); // string
console.log(detectType(100)); // number
console.log(detectType([1, 2, 3])); // array
console.log(detectType({ a: 1 })); // object
console.log(detectType(null)); // null
console.log(detectType(undefined)); // undefined
console.log(detectType(new Map())); // map
console.log(detectType(new Set())); // set
console.log(detectType(new Date())); // date
console.log(detectType(new FileReader())); // object
console.log(detectType(BigInt(10))); // bigint
console.log(detectType(function () {})); // function
console.log(detectType(Symbol('foo'))); // symbol
console.log(detectType(new ExampleClass())); // object



******************

# **detectDataType.md – JavaScript Data Type Detection**

This problem asks you to implement a `detectType(data)` function that identifies the actual data type of a JavaScript value.

The challenge is that JavaScript's `typeof` operator does not correctly distinguish all data types.

For example:

```javascript
console.log(typeof "Hello");       // string
console.log(typeof 100);           // number
console.log(typeof []);            // object
console.log(typeof {});            // object
console.log(typeof null);          // object
console.log(typeof new Map());     // object
console.log(typeof new Set());     // object
console.log(typeof new Date());    // object
console.log(typeof function() {}); // function
```

We want more descriptive results:

| Input                | Expected output |
| -------------------- | --------------- |
| `"Hello"`            | `"string"`      |
| `100`                | `"number"`      |
| `true`               | `"boolean"`     |
| `[]`                 | `"array"`       |
| `{}`                 | `"object"`      |
| `null`               | `"null"`        |
| `undefined`          | `"undefined"`   |
| `new Map()`          | `"map"`         |
| `new Set()`          | `"set"`         |
| `new Date()`         | `"date"`        |
| `new ArrayBuffer(8)` | `"arraybuffer"` |
| `10n`                | `"bigint"`      |
| `Symbol("foo")`      | `"symbol"`      |
| `function() {}`      | `"function"`    |
| `new FileReader()`   | `"object"`      |

## **1. Understanding the first implementation**

```javascript
function detectType(data) {
  if (data instanceof FileReader) return "object";

  return Object.prototype.toString
    .call(data)
    .slice(1, -1)
    .split(" ")[1]
    .toLowerCase();
}
```

Let's break it down.

**Step 1: Check FileReader**

```javascript
if (data instanceof FileReader) return "object";
```

Checks whether the supplied value is an instance of `FileReader`.

`FileReader` is a browser API used to read files asynchronously.

**Step 2: Object.prototype.toString.call()**

```javascript
Object.prototype.toString.call(data)
```

This is the most important part.

It returns a string containing the internal object tag.

Examples:

```javascript
console.log(Object.prototype.toString.call("Hello"));
// [object String]

console.log(Object.prototype.toString.call([]));
// [object Array]

console.log(Object.prototype.toString.call(new Map()));
// [object Map]

console.log(Object.prototype.toString.call(new Date()));
// [object Date]

console.log(Object.prototype.toString.call(null));
// [object Null]
```

Why use `.call(data)`?

Because `Object.prototype.toString` is a generic method. Calling it explicitly allows us to inspect different values.

**Step 3: Extract the type**

```javascript
.slice(1, -1)
```

Removes the first and last characters.

```plaintext
[object Array]
       ↓
object Array
```

**Step 4: Split the string**

```javascript
.split(" ")[1]
```

Splits the string using a space and extracts the second element.

```javascript
"object Array".split(" ");

// ["object", "Array"]
```

**Step 5: Convert to lowercase**

```javascript
.toLowerCase();
```

Converts `"Array"` into `"array"`.

Final result:

```javascript
detectType([]); // "array"
```

## **2. Understanding the second implementation**

```javascript
function detectType(data) {
  if (data instanceof FileReader) return typeof data;

  return typeof data === "object"
    ? data === null
      ? "null"
      : data.constructor.name.toLowerCase()
    : typeof data;
}
```

This implementation uses three concepts:

1. `instanceof`
2. `typeof`
3. `constructor.name`

**Problem with this approach:**

```javascript
console.log(detectType(new ExampleClass()));
// exampleclass
```

But the expected result is:

```plaintext
object
```

Why?

Because `constructor.name` returns the class name, not the generic JavaScript data type.

Another issue is that `data.constructor` may not exist, for example:

```javascript
const obj = Object.create(null);
```

Accessing `obj.constructor.name` will fail.

## **3. Understanding the Map-based implementation**

```javascript
let mapTypeToName = new Map([
  [Map, "map"],
  [Array, "array"],
  [ArrayBuffer, "arraybuffer"],
  [Set, "set"],
  [Date, "date"],
  [Function, "function"],
  [Number, "number"],
  [String, "string"],
  [Boolean, "boolean"],
]);

function detectType(data) {
  if (typeof data !== "object") {
    return typeof data;
  } else {
    if (data === null) return "null";

    for ([type, name] of mapTypeToName) {
      if (data instanceof type) return name;
    }

    return "object";
  }
}
```

**How it works:**

The Map stores constructors as keys and their corresponding type names as values.

```javascript
[Map, "map"]
[Array, "array"]
[Date, "date"]
```

Then:

```javascript
if (data instanceof type) return name;
```

Checks whether the supplied value is an instance of the constructor.

Example:

```javascript
console.log([] instanceof Array);          // true
console.log(new Map() instanceof Map);      // true
console.log(new Date() instanceof Date);    // true
```

**Issues to fix:**

- `for ([type, name] of mapTypeToName)` should use `const` to avoid creating global variables.
- `instanceof` can fail for objects created in another JavaScript realm, such as another iframe.
- It does not handle all built-in types.
- `FileReader` is missing from the Map.

## **4. Understanding the constructor-name mapping**

```javascript
const dataTypes = {
  Number: "number",
  Map: "map",
  Set: "set",
  Array: "array",
  Date: "date",
  Function: "function",
  ArrayBuffer: "arraybuffer",
  String: "string",
  Boolean: "boolean",
  Symbol: "symbol",
  FileReader: "object",
  BigInt: "bigint",
};
```

The function:

```javascript
function detectType(data) {
  if (data === null) return "null";

  if (data === undefined) return "undefined";

  if (data.constructor && dataTypes[data.constructor.name]) {
    return dataTypes[data.constructor.name];
  }
}
```

Here, we use `constructor.name` to look up the corresponding type.

For example:

```javascript
const data = new Map();

console.log(data.constructor.name);
// Map

console.log(dataTypes[data.constructor.name]);
// map
```

**Important problem:**

This approach can fail for:

```javascript
const data = Object.create(null);
```

Because:

```javascript
data.constructor // undefined
```

It also does not reliably identify custom objects, and constructor properties can be overridden.

## **5. Understanding the incorrect FileReader implementation**

You provided:

```javascript
if (typeof data == FileReader) return "object ";
```

This is incorrect.

Why?

`typeof data` returns a string, such as `"object"`.

`FileReader` refers to a constructor function.

Therefore, you are comparing a string with a constructor.

Correct approach:

```javascript
if (data instanceof FileReader) {
  return "object";
}
```

However, even this requires `FileReader` to exist in the current environment.

In Node.js, browser APIs such as `FileReader` may not be available.

## **6. Recommended Implementation**

For this problem, I recommend using `Object.prototype.toString.call()` with a type mapping.

It avoids depending on constructor names and supports many built-in JavaScript types.

```javascript
function detectType(data) {
  // Handle primitive types
  if (data === null) return "null";

  const primitiveType = typeof data;

  if (
    primitiveType !== "object" &&
    primitiveType !== "function"
  ) {
    return primitiveType;
  }

  // Get the internal type tag
  const tag = Object.prototype.toString
    .call(data)
    .slice(8, -1)
    .toLowerCase();

  // Handle special types
  const typeMap = {
    array: "array",
    map: "map",
    set: "set",
    date: "date",
    arraybuffer: "arraybuffer",
    filereader: "object",
    object: "object",
  };

  return typeMap[tag] || tag;
}
```

### **Test cases**

```javascript
console.log(detectType("Hello"));          // string
console.log(detectType(100));              // number
console.log(detectType(true));             // boolean
console.log(detectType(null));             // null
console.log(detectType(undefined));        // undefined

console.log(detectType([]));               // array
console.log(detectType({}));               // object
console.log(detectType(new Map()));        // map
console.log(detectType(new Set()));        // set
console.log(detectType(new Date()));       // date
console.log(detectType(new ArrayBuffer(8)));// arraybuffer

console.log(detectType(10n));              // bigint
console.log(detectType(Symbol("foo")));    // symbol
console.log(detectType(function () {}));   // function

class ExampleClass {}

console.log(detectType(new ExampleClass())); // object
```

One caveat: `Object.prototype.toString` can be influenced by `Symbol.toStringTag`, so this is a practical type-detection approach, not an unforgeable security check.

## **7. Important JavaScript Concepts for Interviews**

| Concept                            | Purpose                                  |
| ---------------------------------- | ---------------------------------------- |
| `typeof`                           | Identifies primitive types and functions |
| `instanceof`                       | Checks prototype-chain membership        |
| `constructor.name`                 | Returns the constructor's name           |
| `Object.prototype.toString.call()` | Identifies built-in object tags          |
| `Array.isArray()`                  | Reliably identifies arrays               |
| `Symbol.toStringTag`               | Customizes the object tag                |
| `Object.getPrototypeOf()`          | Retrieves an object's prototype          |
| `Map`                              | Stores key-value pairs                   |

## **8. Senior JavaScript Interview Questions**

Try answering these questions:

1. Why does `typeof null` return `"object"`?
2. What is the difference between `typeof` and `instanceof`?
3. Why is `Array.isArray([])` preferable to `[] instanceof Array`?
4. Why does `Object.prototype.toString.call([])` return `[object Array]`?
5. What happens when we call `Object.prototype.toString.call(null)`?
6. Why can `constructor.name` fail for `Object.create(null)`?
7. What is `Symbol.toStringTag`?
8. How does `instanceof` work internally?
9. What is the difference between primitive values and wrapper objects, such as `10` and `new Number(10)`?
10. How would you detect typed arrays such as `Int8Array`, `Uint8Array`, and `Float32Array`?

**My recommendation:** Pay special attention to `typeof`, `instanceof`, `Object.prototype.toString.call()`, and `Symbol.toStringTag`. These are frequently tested in senior JavaScript interviews because they reveal how well you understand JavaScript's type system.

# **JavaScript Data Type Detection – 10 Senior Interview Questions**

These questions focus on JavaScript's type system, object prototypes, built-in methods, and type detection techniques.

Let's understand each with practical examples and interview-ready answers.

## **1. Why does&#x20;**`typeof null`**&#x20;return&#x20;**`"object"`**?**

This is a historical JavaScript bug that has been retained for backward compatibility.

```javascript
console.log(typeof null); // "object"
```

In early JavaScript implementations, values were represented internally using type tags. The `null` value was represented in a way that caused it to be identified as an object.

Changing this behavior would potentially break existing JavaScript applications.

**Correct way to detect null:**

```javascript
const value = null;

if (value === null) {
  console.log("Null value");
}
```

**Interview answer:** `typeof null` returns `"object"` because of a historical JavaScript implementation bug. It remains unchanged for backward compatibility. We should use strict equality (`=== null`) to identify null values.

## **2. What is the difference between&#x20;**`typeof`**&#x20;and&#x20;**`instanceof`**?**

Both operators are used for type checking, but they serve different purposes.

### **typeof**

Identifies the primitive type of a value and identifies functions.

```javascript
console.log(typeof "Hello");       // string
console.log(typeof 100);           // number
console.log(typeof true);          // boolean
console.log(typeof undefined);     // undefined
console.log(typeof 10n);            // bigint
console.log(typeof Symbol());      // symbol
console.log(typeof function() {}); // function
console.log(typeof []);            // object
```

### **instanceof**

Checks whether an object's prototype chain contains the prototype of a particular constructor.

```javascript
console.log([] instanceof Array);       // true
console.log({} instanceof Object);     // true
console.log(new Date() instanceof Date); // true
console.log(new Map() instanceof Map);  // true
```

### **Comparison**

| typeof                     | instanceof                        |
| -------------------------- | --------------------------------- |
| JavaScript operator        | JavaScript operator               |
| Identifies primitive types | Checks prototype-chain membership |
| Works with primitives      | Generally used with objects       |
| Returns a string           | Returns boolean                   |
| `typeof []` → object       | `[] instanceof Array` → true      |

**Real-world example:**

Suppose an API accepts either a Date object or a string.

```javascript
function processDate(value) {
  if (value instanceof Date) {
    return value.toISOString();
  }

  if (typeof value === "string") {
    return new Date(value).toISOString();
  }

  throw new Error("Invalid date");
}
```

**Interview answer:** `typeof` identifies the JavaScript type category, whereas `instanceof` checks whether an object's prototype chain contains a specified constructor's prototype.

## **3. Why is&#x20;**`Array.isArray([])`**&#x20;preferable to&#x20;**`[] instanceof Array`**?**

Because `Array.isArray()` reliably identifies arrays, including arrays created in different JavaScript execution contexts.

Consider:

```javascript
const arr = [];

console.log(Array.isArray(arr));       // true
console.log(arr instanceof Array);     // true
```

Both work in the same JavaScript environment.

However, consider two different browser windows or iframes.

Each window has its own `Array` constructor.

An array created in one window may fail this check in another:

```javascript
foreignArray instanceof Array; // false
```

But:

```javascript
Array.isArray(foreignArray); // true
```

**Comparison:**

| Array.isArray()                  | instanceof Array                  |
| -------------------------------- | --------------------------------- |
| Checks whether value is an array | Checks prototype-chain membership |
| Works across realms              | Can fail across realms            |
| Recommended for array detection  | Useful for prototype checks       |

**Interview answer:** `Array.isArray()` is preferable because it reliably identifies arrays regardless of which JavaScript realm created them.

## **4. Why does&#x20;**`Object.prototype.toString.call([])`**&#x20;return&#x20;**`[object Array]`**?**

JavaScript provides an internal object-tagging mechanism through `Object.prototype.toString()`.

It identifies the object's internal tag rather than simply returning `typeof`.

```javascript
console.log(Object.prototype.toString.call([]));
// [object Array]

console.log(Object.prototype.toString.call({}));
// [object Object]

console.log(Object.prototype.toString.call(new Map()));
// [object Map]

console.log(Object.prototype.toString.call(new Date()));
// [object Date]
```

### **Why use&#x20;**`.call()`**?**

Normally, `toString()` is inherited from `Object.prototype`.

We explicitly call it with another value as its `this` context:

```javascript
Object.prototype.toString.call(data);
```

This allows us to inspect different values using the same method.

**Execution flow:**

```javascript
const result = Object.prototype.toString.call([]);

console.log(result); // [object Array]

console.log(result.slice(8, -1)); // Array

console.log(result.slice(8, -1).toLowerCase());
// array
```

**Interview answer:** `Object.prototype.toString.call()` returns an object tag based on the value's internal type information. It helps distinguish built-in types such as Array, Map, Set and Date.

One caveat: this result can be customized using `Symbol.toStringTag`, so it should not be treated as a security-grade type check.

## **5. What happens when we call&#x20;**`Object.prototype.toString.call(null)`**?**

It returns:

```javascript
console.log(Object.prototype.toString.call(null));

// [object Null]
```

Similarly:

```javascript
console.log(Object.prototype.toString.call(undefined));

// [object Undefined]
```

Notice the difference:

```javascript
console.log(typeof null); // object

console.log(
  Object.prototype.toString.call(null)
); // [object Null]
```

The `typeof` operator has the historical null behavior, whereas `Object.prototype.toString()` identifies the Null tag.

**Interview answer:** It returns `[object Null]`. This is useful when distinguishing null from ordinary objects.

## **6. Why can&#x20;**`constructor.name`**&#x20;fail for&#x20;**`Object.create(null)`**?**

Because `Object.create(null)` creates an object without a prototype.

Normally:

```javascript
const obj = {};

console.log(obj.constructor.name);
// Object
```

Why does this work?

Because ordinary objects inherit `constructor` through their prototype chain.

But:

```javascript
const obj = Object.create(null);

console.log(obj.constructor);
// undefined
```

There is no inherited `constructor` property.

Therefore:

```javascript
console.log(obj.constructor.name);
// TypeError
```

### **How do we handle this?**

Use a safe type-detection approach:

```javascript
function detectType(value) {
  if (value === null) return "null";

  if (Array.isArray(value)) return "array";

  return typeof value === "object"
    ? "object"
    : typeof value;
}

const obj = Object.create(null);

console.log(detectType(obj)); // object
```

**Interview answer:** `Object.create(null)` creates an object without `Object.prototype` in its prototype chain. Therefore, it does not inherit the `constructor` property, making `constructor.name` unsafe.

## **7. What is&#x20;**`Symbol.toStringTag`**?**

`Symbol.toStringTag` is a built-in symbol that allows objects to customize the tag returned by `Object.prototype.toString()`.

### **Example 1: Custom object**

```javascript
const user = {
  [Symbol.toStringTag]: "User"
};

console.log(
  Object.prototype.toString.call(user)
);

// [object User]
```

Normally:

```javascript
const user = {};

console.log(
  Object.prototype.toString.call(user)
);

// [object Object]
```

### **Example 2: Custom class**

```javascript
class Employee {
  get [Symbol.toStringTag]() {
    return "Employee";
  }
}

const employee = new Employee();

console.log(
  Object.prototype.toString.call(employee)
);

// [object Employee]
```

### **Why is this important for type detection?**

Consider:

```javascript
const fakeArray = {
  [Symbol.toStringTag]: "Array"
};

console.log(
  Object.prototype.toString.call(fakeArray)
);

// [object Array]
```

Although `fakeArray` is not an actual array, the result says `[object Array]`.

But:

```javascript
console.log(Array.isArray(fakeArray));
// false
```

This demonstrates why `Object.prototype.toString()` is not always reliable for security-sensitive type validation.

**Interview answer:** `Symbol.toStringTag` allows developers to customize the object tag returned by `Object.prototype.toString()`. It is commonly used for custom objects and built-in object identification.

## **8. How does&#x20;**`instanceof`**&#x20;work internally?**

The `instanceof` operator checks whether the prototype of a constructor exists anywhere in an object's prototype chain.

Example:

```javascript
function Person(name) {
  this.name = name;
}

const user = new Person("John");

console.log(user instanceof Person);
// true

console.log(user instanceof Object);
// true
```

Why is the second result also true?

Because the prototype chain looks like this:

**Prototype chain**

**user**

Instance

[[Prototype]]

**Person.prototype**

Contains constructor: Person

[[Prototype]]

**Object.prototype**

**null**

End of prototype chain

Therefore:

```javascript
console.log(user instanceof Person); // true
console.log(user instanceof Object); // true
```

### **Can we implement a simplified instanceof check manually?**

Yes.

```javascript
function myInstanceOf(obj, constructor) {
  if (
    obj === null ||
    (typeof obj !== "object" && typeof obj !== "function")
  ) {
    return false;
  }

  let prototype = Object.getPrototypeOf(obj);

  while (prototype !== null) {
    if (prototype === constructor.prototype) {
      return true;
    }

    prototype = Object.getPrototypeOf(prototype);
  }

  return false;
}
```

Example:

```javascript
function Person() {}

const user = new Person();

console.log(myInstanceOf(user, Person));  // true
console.log(myInstanceOf(user, Object)); // true
console.log(myInstanceOf(user, Array));  // false
```

**Important:** This is a simplified implementation. The actual `instanceof` operator also supports custom behavior through `Symbol.hasInstance`.

For example:

```javascript
class EvenNumber {
  static [Symbol.hasInstance](value) {
    return typeof value === "number" && value % 2 === 0;
  }
}

console.log(2 instanceof EvenNumber); // true
console.log(3 instanceof EvenNumber); // false
```

**Interview answer:** `instanceof` checks whether a constructor's prototype exists in an object's prototype chain. Custom behavior can be implemented through `Symbol.hasInstance`.

## **9. What is the difference between primitive values and wrapper objects, such as&#x20;**`10`**&#x20;and&#x20;**`new Number(10)`**?**

JavaScript has primitive values and their corresponding wrapper objects.

Example:

```javascript
const a = 10;
const b = new Number(10);

console.log(typeof a); // number
console.log(typeof b); // object
```

Although both represent the numeric value `10`, they are different types.

### **Comparison**

| Primitive                              | Wrapper object            |
| -------------------------------------- | ------------------------- |
| `10`                                   | `new Number(10)`          |
| `"Hello"`                              | `new String("Hello")`     |
| `true`                                 | `new Boolean(true)`       |
| `typeof` returns number/string/boolean | `typeof` returns object   |
| Immutable primitive value              | Mutable object properties |

### **Important example**

```javascript
const a = 10;
const b = new Number(10);

console.log(a == b);  // true
console.log(a === b); // false
```

Why?

- `==` performs type coercion.
- `===` compares without type coercion.

Another surprising example:

```javascript
const value = new Boolean(false);

if (value) {
  console.log("Executed");
}
```

Output:

```plaintext
Executed
```

Why?

Because every ordinary object is truthy, including a Boolean wrapper containing `false`.

### **Primitive autoboxing**

JavaScript automatically wraps primitives temporarily when accessing their methods.

```javascript
const name = "Sudhir";

console.log(name.toUpperCase());
// SUDHIR
```

You don't need to create:

```javascript
const name = new String("Sudhir");
```

**Interview answer:** Primitive values are actual JavaScript primitive types, whereas wrapper objects are objects that encapsulate primitive values. Wrapper objects should generally be avoided because they can cause unexpected type coercion and truthiness behavior.

## **10. How would you detect typed arrays such as&#x20;**`Int8Array`**,&#x20;**`Uint8Array`**, and&#x20;**`Float32Array`**?**

First, understand that typed arrays are specialized objects used to work with binary data.

JavaScript provides several typed array constructors.

COMMON TYPED ARRAYS

**Int8Array**

8-bit signed integers

**Uint8Array**

8-bit unsigned integers

**Int16Array**

16-bit signed integers

**Uint16Array**

16-bit unsigned integers

**Int32Array**

32-bit signed integers

**Uint32Array**

32-bit unsigned integers

**Float32Array**

32-bit floating point

**Float64Array**

64-bit floating point

### **Approach 1: Using&#x20;**`instanceof`

```javascript
const data = new Int8Array([10, 20, 30]);

console.log(data instanceof Int8Array);   // true
console.log(data instanceof Uint8Array);  // false
console.log(data instanceof Float32Array); // false
```

This works when checking a specific typed array in the same JavaScript realm.

### **Approach 2: Using Object.prototype.toString()**

```javascript
const int8 = new Int8Array([10, 20]);
const uint8 = new Uint8Array([10, 20]);
const float32 = new Float32Array([10, 20]);

console.log(Object.prototype.toString.call(int8));
// [object Int8Array]

console.log(Object.prototype.toString.call(uint8));
// [object Uint8Array]

console.log(Object.prototype.toString.call(float32));
// [object Float32Array]
```

### **Approach 3: Recommended detection using ArrayBuffer.isView()**

JavaScript provides a built-in method:

```javascript
ArrayBuffer.isView(value);
```

It identifies typed arrays and DataView objects.

Example:

```javascript
const int8 = new Int8Array([10, 20]);
const uint8 = new Uint8Array([10, 20]);
const dataView = new DataView(new ArrayBuffer(8));

console.log(ArrayBuffer.isView(int8));     // true
console.log(ArrayBuffer.isView(uint8));    // true
console.log(ArrayBuffer.isView(dataView)); // true
console.log(ArrayBuffer.isView([]));       // false
```

Notice that `DataView` is also considered a view, but it is not a typed array.

### **Complete implementation**

```javascript
function detectTypedArray(data) {
  if (!ArrayBuffer.isView(data)) {
    return "not a typed array";
  }

  if (Object.prototype.toString.call(data) === "[object DataView]") {
    return "dataview";
  }

  return Object.prototype.toString
    .call(data)
    .slice(8, -1)
    .toLowerCase();
}
```

**Test cases:**

```javascript
console.log(
  detectTypedArray(new Int8Array([1, 2]))
);
// int8array

console.log(
  detectTypedArray(new Uint8Array([1, 2]))
);
// uint8array

console.log(
  detectTypedArray(new Float32Array([1.5, 2.5]))
);
// float32array

console.log(
  detectTypedArray(new DataView(new ArrayBuffer(8)))
);
// dataview

console.log(detectTypedArray([]));
// not a typed array
```

**Interview answer:** `ArrayBuffer.isView()` identifies whether a value is a typed array or DataView. We can then distinguish the specific typed array using its object tag. This is more suitable than relying only on `instanceof`, particularly when working across JavaScript realms.

Note that object tags can be customized using `Symbol.toStringTag`, so additional validation may be needed for untrusted inputs.

## **11. Quick Senior JavaScript Interview Revision**

| JavaScript concept            | Key takeaway                         |
| ----------------------------- | ------------------------------------ |
| `typeof null`                 | Historical JavaScript behavior       |
| `typeof`                      | Identifies primitive type categories |
| `instanceof`                  | Checks prototype chain               |
| `Array.isArray()`             | Reliable array detection             |
| `Object.prototype.toString()` | Returns object tag                   |
| `Symbol.toStringTag`          | Customizes object tag                |
| `constructor.name`            | Returns constructor name             |
| `Object.create(null)`         | Creates object without a prototype   |
| Wrapper objects               | Objects encapsulating primitives     |
| `ArrayBuffer.isView()`        | Detects typed arrays and DataView    |

## **12. Practical Coding Challenges**

These are good follow-up exercises for a senior JavaScript interview.

1. Implement your own `typeof` function that distinguishes arrays, null, objects and primitive values.
2. Implement a custom `instanceof` function.
3. Detect whether a value is a primitive or an object.
4. Detect all JavaScript typed arrays.
5. Implement a function that distinguishes `Object.create(null)` from ordinary objects.
6. Detect wrapper objects such as `new Number(10)`, `new String("Hello")` and `new Boolean(false)`.
7. Explain and demonstrate how `Symbol.toStringTag` can affect type detection.
8. Implement a deep type-detection utility that identifies nested arrays, objects, dates, maps and sets.

**My recommendation:** Practice challenges 1, 2, 4 and 6 by writing the code yourself. They combine several important JavaScript concepts and are particularly useful for senior React/JavaScript developer interviews.

# **8 Advanced JavaScript Coding Challenges – Solutions**

These exercises cover important senior JavaScript interview concepts: `typeof`, prototype chains, primitive values, typed arrays, wrapper objects, symbols, recursion, and deep object inspection.

I'll explain each problem with:

- Problem understanding
- Implementation
- Example usage and output
- Important interview concepts

## **1. Implement your own&#x20;**`typeof`**&#x20;function**

**Requirement:** Implement `myTypeof()` that distinguishes:

- Arrays
- Null
- Objects
- Primitive values
- Functions

### **Solution**

```javascript
function myTypeof(value) {
  if (value === null) {
    return "null";
  }

  if (Array.isArray(value)) {
    return "array";
  }

  const type = typeof value;

  if (type === "object") {
    return "object";
  }

  return type;
}
```

### **Test cases**

```javascript
console.log(myTypeof("Hello"));       // string
console.log(myTypeof(100));           // number
console.log(myTypeof(true));          // boolean
console.log(myTypeof(undefined));     // undefined
console.log(myTypeof(null));          // null
console.log(myTypeof([]));            // array
console.log(myTypeof({}));            // object
console.log(myTypeof(() => {}));      // function
console.log(myTypeof(Symbol("id")));  // symbol
console.log(myTypeof(10n));           // bigint
```

### **Explanation**

**Why check null first?**

```javascript
typeof null; // object
```

We need to handle this historical JavaScript behavior manually.

**Why use Array.isArray()?**

```javascript
typeof []; // object
```

`Array.isArray()` correctly identifies arrays, including arrays created in different JavaScript realms.

**Interview takeaway:** `typeof` alone is insufficient for complete JavaScript type detection.

## **2. Implement a custom&#x20;**`instanceof`**&#x20;function**

**Requirement:** Implement `myInstanceOf()` that checks whether a constructor's prototype exists in an object's prototype chain.

### **Solution**

```javascript
function myInstanceOf(obj, constructor) {
  if (
    obj === null ||
    (typeof obj !== "object" && typeof obj !== "function")
  ) {
    return false;
  }

  if (typeof constructor !== "function") {
    throw new TypeError("Constructor must be a function");
  }

  if (
    constructor.prototype === null ||
    (typeof constructor.prototype !== "object" &&
     typeof constructor.prototype !== "function")
  ) {
    throw new TypeError("Constructor has an invalid prototype");
  }

  let prototype = Object.getPrototypeOf(obj);

  while (prototype !== null) {
    if (prototype === constructor.prototype) {
      return true;
    }

    prototype = Object.getPrototypeOf(prototype);
  }

  return false;
}
```

### **Test cases**

```javascript
function Person(name) {
  this.name = name;
}

const user = new Person("John");

console.log(myInstanceOf(user, Person));  // true
console.log(myInstanceOf(user, Object)); // true
console.log(myInstanceOf(user, Array));  // false

console.log(myInstanceOf([], Array));    // true
console.log(myInstanceOf({}, Object));   // true
console.log(myInstanceOf(10, Number));   // false
```

### **How it works**

Consider:

```javascript
function Person() {}

const user = new Person();
```

The prototype chain:

**user**

Instance

**Person.prototype**

Person constructor prototype

**Object.prototype**

Base object prototype

**null**

End of chain

The function traverses the prototype chain until it finds the constructor's prototype or reaches `null`.

**Interview takeaway:** `instanceof` is fundamentally a prototype-chain check. The native operator additionally supports `Symbol.hasInstance` and other specification-defined behavior, which this simplified implementation does not reproduce.

## **3. Detect whether a value is a primitive or an object**

**Requirement:** Implement `isPrimitive()` and `isObject()`.

First, understand JavaScript's classification:

| Value           | Classification           |
| --------------- | ------------------------ |
| `"Hello"`       | Primitive                |
| `100`           | Primitive                |
| `true`          | Primitive                |
| `undefined`     | Primitive                |
| `null`          | Primitive                |
| `10n`           | Primitive                |
| `Symbol()`      | Primitive                |
| `{}`            | Object                   |
| `[]`            | Object                   |
| `new Date()`    | Object                   |
| `function() {}` | Object (callable object) |

### **Solution**

```javascript
function isPrimitive(value) {
  return value === null ||
    (typeof value !== "object" &&
     typeof value !== "function");
}

function isObject(value) {
  return (
    (typeof value === "object" && value !== null) ||
    typeof value === "function"
  );
}
```

### **Test cases**

```javascript
console.log(isPrimitive(10));          // true
console.log(isPrimitive("Hello"));     // true
console.log(isPrimitive(true));        // true
console.log(isPrimitive(null));        // true
console.log(isPrimitive(undefined));   // true
console.log(isPrimitive(Symbol()));    // true
console.log(isPrimitive(10n));         // true

console.log(isObject({}));             // true
console.log(isObject([]));             // true
console.log(isObject(new Date()));     // true
console.log(isObject(() => {}));       // true
console.log(isObject(null));           // false
console.log(isObject(10));             // false
```

### **Important interview concept**

Functions are technically objects in JavaScript, even though:

```javascript
typeof function() {}; // function
```

They can have properties:

```javascript
function greet() {}

greet.message = "Hello";

console.log(greet.message); // Hello
```

**Interview takeaway:** JavaScript has seven primitive types: string, number, boolean, undefined, null, symbol and bigint. Everything else, including functions, is an object.

## **4. Detect all JavaScript typed arrays**

**Requirement:** Identify whether a value is a typed array and return its specific type.

JavaScript provides several typed arrays:

- Int8Array
- Uint8Array
- Uint8ClampedArray
- Int16Array
- Uint16Array
- Int32Array
- Uint32Array
- Float32Array
- Float64Array
- BigInt64Array
- BigUint64Array

### **Solution**

```javascript
function detectTypedArray(value) {
  if (!ArrayBuffer.isView(value)) {
    return "not a typed array";
  }

  // DataView is also an ArrayBuffer view,
  // but it is not a typed array.
  if (value instanceof DataView) {
    return "dataview";
  }

  return Object.prototype.toString
    .call(value)
    .slice(8, -1)
    .toLowerCase();
}
```

### **Test cases**

```javascript
console.log(
  detectTypedArray(new Int8Array([1, 2]))
);
// int8array

console.log(
  detectTypedArray(new Uint8Array([1, 2]))
);
// uint8array

console.log(
  detectTypedArray(new Float32Array([1.5, 2.5]))
);
// float32array

console.log(
  detectTypedArray(new BigInt64Array([10n, 20n]))
);
// bigint64array

console.log(
  detectTypedArray(new DataView(new ArrayBuffer(8)))
);
// dataview

console.log(detectTypedArray([]));
// not a typed array
```

### **Explanation**

**Step 1: Check whether the value is an ArrayBuffer view.**

```javascript
ArrayBuffer.isView(value);
```

Returns `true` for typed arrays and DataView.

**Step 2: Exclude DataView.**

```javascript
if (value instanceof DataView) {
  return "dataview";
}
```

**Step 3: Identify the specific typed array.**

```javascript
Object.prototype.toString.call(value);
```

For example:

```plaintext
[object Int8Array]
[object Float32Array]
[object BigInt64Array]
```

**Interview takeaway:** `ArrayBuffer.isView()` identifies binary data views, while the object tag can distinguish their specific types. For cross-realm DataView detection, use its intrinsic tag or a more specialized brand check rather than relying solely on `instanceof`.

## **5. Distinguish&#x20;**`Object.create(null)`**&#x20;from ordinary objects**

**Requirement:** Detect whether an object has a prototype or was created without one.

### **Understanding the difference**

Ordinary object:

```javascript
const obj = {};

console.log(Object.getPrototypeOf(obj) === Object.prototype);
// true
```

Object created without a prototype:

```javascript
const obj = Object.create(null);

console.log(Object.getPrototypeOf(obj));
// null
```

### **Solution**

```javascript
function detectObjectKind(value) {
  if (value === null || typeof value !== "object") {
    return "not an object";
  }

  const prototype = Object.getPrototypeOf(value);

  if (prototype === null) {
    return "null-prototype object";
  }

  if (prototype === Object.prototype) {
    return "ordinary object";
  }

  return "custom or specialized object";
}
```

### **Test cases**

```javascript
const obj1 = {};
const obj2 = Object.create(null);

class Employee {}

const obj3 = new Employee();

console.log(detectObjectKind(obj1));
// ordinary object

console.log(detectObjectKind(obj2));
// null-prototype object

console.log(detectObjectKind(obj3));
// custom or specialized object

console.log(detectObjectKind([]));
// custom or specialized object
```

### **Why is&#x20;**`Object.create(null)`**&#x20;useful?**

It creates an object without inherited properties such as:

```javascript
toString
constructor
hasOwnProperty
```

Example:

```javascript
const dictionary = Object.create(null);

dictionary.name = "John";
dictionary.age = 30;

console.log(dictionary.name); // John
console.log(dictionary.toString); // undefined
```

This can be useful for dictionary-like objects where you don't want inherited object properties.

**Interview takeaway:** `Object.getPrototypeOf()` lets us inspect an object's direct prototype. If it returns `null`, the object has no prototype.

## **6. Detect wrapper objects such as&#x20;**`new Number(10)`**,&#x20;**`new String("Hello")`**&#x20;and&#x20;**`new Boolean(false)`

**Requirement:** Distinguish primitive values from their corresponding wrapper objects.

### **Understanding the difference**

```javascript
const a = 10;
const b = new Number(10);

console.log(typeof a); // number
console.log(typeof b); // object
```

Similarly:

```javascript
const str1 = "Hello";
const str2 = new String("Hello");

const bool1 = true;
const bool2 = new Boolean(false);

console.log(typeof str1); // string
console.log(typeof str2); // object

console.log(typeof bool1); // boolean
console.log(typeof bool2); // object
```

### **Solution using instanceof**

```javascript
function detectWrapper(value) {
  if (value instanceof Number) {
    return "Number wrapper";
  }

  if (value instanceof String) {
    return "String wrapper";
  }

  if (value instanceof Boolean) {
    return "Boolean wrapper";
  }

  return "Not a wrapper object";
}
```

### **Test cases**

```javascript
console.log(detectWrapper(10));
// Not a wrapper object

console.log(detectWrapper(new Number(10)));
// Number wrapper

console.log(detectWrapper("Hello"));
// Not a wrapper object

console.log(detectWrapper(new String("Hello")));
// String wrapper

console.log(detectWrapper(new Boolean(false)));
// Boolean wrapper

console.log(detectWrapper(true));
// Not a wrapper object
```

### **Alternative using Object.prototype.toString**

```javascript
function detectWrapper(value) {
  const tag = Object.prototype.toString.call(value);

  const wrappers = {
    "[object Number]": "Number wrapper",
    "[object String]": "String wrapper",
    "[object Boolean]": "Boolean wrapper"
  };

  return wrappers[tag] || "Not a wrapper object";
}
```

**Important:** Both approaches have limitations. `instanceof` can fail across realms, while `Symbol.toStringTag` can spoof the object tag. For strict validation of untrusted values, use the built-in wrapper prototype methods as brand checks.

**Interview takeaway:** Primitive values and wrapper objects may represent the same underlying data, but their JavaScript types and behavior are different. Avoid explicitly creating wrapper objects in normal application code.

## **7. Explain and demonstrate how&#x20;**`Symbol.toStringTag`**&#x20;affects type detection**

**Requirement:** Understand how JavaScript allows objects to customize their reported type.

`Symbol.toStringTag` is a built-in symbol used by `Object.prototype.toString()` to determine the object's tag.

### **Example 1: Default behavior**

```javascript
const user = {};

console.log(Object.prototype.toString.call(user));
// [object Object]
```

### **Example 2: Customize the type**

```javascript
const user = {
  [Symbol.toStringTag]: "Employee"
};

console.log(Object.prototype.toString.call(user));
// [object Employee]
```

We have changed the reported object tag without changing the object's actual prototype or type.

### **Example 3: Custom class**

```javascript
class Employee {
  get [Symbol.toStringTag]() {
    return "Employee";
  }
}

const employee = new Employee();

console.log(Object.prototype.toString.call(employee));
// [object Employee]
```

### **Example 4: Impact on type detection**

```javascript
function detectType(value) {
  return Object.prototype.toString
    .call(value)
    .slice(8, -1)
    .toLowerCase();
}

const fakeArray = {
  [Symbol.toStringTag]: "Array"
};

console.log(detectType(fakeArray));
// array

console.log(Array.isArray(fakeArray));
// false
```

This demonstrates an important limitation of `Object.prototype.toString()`.

It can report a customized tag rather than the actual built-in type.

### **Interview takeaway**

`Symbol.toStringTag` allows developers to customize the tag returned by `Object.prototype.toString()`. Therefore, never depend exclusively on that method for security-sensitive type validation.

## **8. Implement a deep type-detection utility**

Advanced coding challenge

**Requirement:** Implement a recursive function that identifies nested:

- Arrays
- Objects
- Dates
- Maps
- Sets
- Primitive values
- Circular references

### **Step 1: Understand the input**

```javascript
const data = {
  name: "John",
  age: 30,
  hobbies: ["Reading", "Coding"],
  address: {
    city: "Pune"
  },
  joiningDate: new Date(),
  skills: new Set(["React", "JavaScript"]),
  scores: new Map([
    ["math", 90],
    ["science", 85]
  ])
};
```

We want the function to identify the type of every nested value.

### **Step 2: Implementation**

```javascript
function deepDetectType(value, ancestors = new WeakSet()) {

  // 1. Handle primitive values
  if (value === null) {
    return {
      type: "null"
    };
  }

  const primitiveType = typeof value;

  if (
    primitiveType !== "object" &&
    primitiveType !== "function"
  ) {
    return {
      type: primitiveType,
      value
    };
  }

  // 2. Detect circular references
  if (ancestors.has(value)) {
    return {
      type: "circular"
    };
  }

  ancestors.add(value);

  try {

    // 3. Handle Date
    if (value instanceof Date) {
      return {
        type: "date",
        value: value.toISOString()
      };
    }

    // 4. Handle Map
    if (value instanceof Map) {
      return {
        type: "map",
        entries: Array.from(value, ([key, val]) => ({
          key: deepDetectType(key, ancestors),
          value: deepDetectType(val, ancestors)
        }))
      };
    }

    // 5. Handle Set
    if (value instanceof Set) {
      return {
        type: "set",
        values: Array.from(value, item =>
          deepDetectType(item, ancestors)
        )
      };
    }

    // 6. Handle Array
    if (Array.isArray(value)) {
      return {
        type: "array",
        values: value.map(item =>
          deepDetectType(item, ancestors)
        )
      };
    }

    // 7. Handle Function
    if (typeof value === "function") {
      return {
        type: "function",
        name: value.name
      };
    }

    // 8. Handle ordinary/custom objects
    const entries = {};

    for (const key of Reflect.ownKeys(value)) {
      const descriptor = Object.getOwnPropertyDescriptor(
        value,
        key
      );

      // Avoid executing getters during inspection
      if (descriptor && "value" in descriptor) {
        entries[String(key)] = deepDetectType(
          descriptor.value,
          ancestors
        );
      } else {
        entries[String(key)] = {
          type: "accessor"
        };
      }
    }

    return {
      type: "object",
      entries
    };

  } finally {
    // Remove after finishing this branch.
    // This allows shared references in separate branches.
    ancestors.delete(value);
  }
}
```

### **Step 3: Test the implementation**

```javascript
const data = {
  name: "John",
  age: 30,

  hobbies: [
    "Reading",
    "Coding"
  ],

  address: {
    city: "Pune",
    country: "India"
  },

  joiningDate: new Date("2025-01-01"),

  skills: new Set([
    "React",
    "JavaScript"
  ]),

  scores: new Map([
    ["math", 90],
    ["science", 85]
  ])
};

console.log(
  deepDetectType(data)
);
```

### **Expected output (simplified)**

```javascript
{
  type: "object",
  entries: {
    name: {
      type: "string",
      value: "John"
    },
    age: {
      type: "number",
      value: 30
    },
    hobbies: {
      type: "array",
      values: [
        { type: "string", value: "Reading" },
        { type: "string", value: "Coding" }
      ]
    },
    address: {
      type: "object",
      entries: {
        city: { type: "string", value: "Pune" },
        country: { type: "string", value: "India" }
      }
    },
    joiningDate: {
      type: "date",
      value: "2025-01-01T00:00:00.000Z"
    },
    skills: {
      type: "set",
      values: ["..."]
    },
    scores: {
      type: "map",
      entries: ["..."]
    }
  }
}
```

### **Step 4: Understand circular reference handling**

Consider:

```javascript
const user = {
  name: "John"
};

user.self = user;

console.log(deepDetectType(user));
```

The function detects that `self` points back to an object currently being inspected.

Expected structure:

```javascript
{
  type: "object",
  entries: {
    name: {
      type: "string",
      value: "John"
    },
    self: {
      type: "circular"
    }
  }
}
```

### **Step 5: Understand why we use WeakSet**

```javascript
const ancestors = new WeakSet();
```

A WeakSet tracks objects without keeping strong references to them.

We use it to identify objects that are already present in the current recursive path.

An important distinction:

```javascript
const shared = { value: 10 };

const data = {
  first: shared,
  second: shared
};
```

This is a shared reference, not a circular reference.

Our implementation correctly processes both branches because it removes an object from `ancestors` after finishing that branch.

**Technical note:** This implementation is a practical recursive inspector. For cross-realm Map, Set and Date objects, and hostile objects with custom prototypes or proxies, additional brand checks and error handling may be required.

## **9. Summary of all 8 challenges**

| #   | Challenge                | Main concept           |
| --- | ------------------------ | ---------------------- |
| 1   | Custom typeof            | Type checking          |
| 2   | Custom instanceof        | Prototype chain        |
| 3   | Primitive vs object      | JavaScript type system |
| 4   | Typed array detection    | ArrayBuffer            |
| 5   | Object.create(null)      | Object prototypes      |
| 6   | Wrapper object detection | Boxing and unboxing    |
| 7   | Symbol.toStringTag       | Symbols                |
| 8   | Deep type detection      | Recursion and WeakSet  |

## **10. Additional senior-level practice questions**

After completing these eight exercises, try these more challenging scenarios:

1. Implement `deepClone()` supporting Date, Map, Set, Array and circular references.
2. Implement `deepEqual()` to compare two nested objects.
3. Implement a custom `Array.isArray()` equivalent using prototype information.
4. Detect whether an object is a plain object or a class instance.
5. Implement a function that detects all primitive wrapper objects.
6. Write a recursive function that returns the complete type hierarchy of a nested object.
7. Implement a safe type detector that handles getters, proxies and custom `Symbol.toStringTag`.
8. Explain the difference between `Object.getPrototypeOf()`, `Object.prototype` and `__proto__`.

**Recommended preparation order:** Master challenges 1–3 first, then 4–7, and finally spend time on challenge 8. Deep recursion, circular references and object identity are especially valuable concepts for senior JavaScript and React developer interviews.

# **Advanced JavaScript Interview Challenges – Solutions**

These are senior-level JavaScript questions covering object cloning, deep comparison, prototypes, type detection, recursion, and defensive programming.

## **1. Implement&#x20;**`deepClone()`**&#x20;supporting Date, Map, Set, Array and circular references**

**Solution:**

```javascript
function deepClone(value, seen = new WeakMap()) {
  // Primitive values and functions
  if (value === null || typeof value !== "object") {
    return value;
  }

  // Return an already cloned object to handle circular references
  if (seen.has(value)) {
    return seen.get(value);
  }

  // Date
  if (value instanceof Date) {
    return new Date(value.getTime());
  }

  // Map
  if (value instanceof Map) {
    const clonedMap = new Map();
    seen.set(value, clonedMap);

    for (const [key, val] of value) {
      clonedMap.set(
        deepClone(key, seen),
        deepClone(val, seen)
      );
    }

    return clonedMap;
  }

  // Set
  if (value instanceof Set) {
    const clonedSet = new Set();
    seen.set(value, clonedSet);

    for (const item of value) {
      clonedSet.add(deepClone(item, seen));
    }

    return clonedSet;
  }

  // Array
  if (Array.isArray(value)) {
    const clonedArray = [];
    seen.set(value, clonedArray);

    for (const item of value) {
      clonedArray.push(deepClone(item, seen));
    }

    return clonedArray;
  }

  // Ordinary object
  const clonedObject = Object.create(
    Object.getPrototypeOf(value)
  );

  seen.set(value, clonedObject);

  for (const key of Reflect.ownKeys(value)) {
    const descriptor = Object.getOwnPropertyDescriptor(value, key);

    if ("value" in descriptor) {
      descriptor.value = deepClone(descriptor.value, seen);
    }

    Object.defineProperty(clonedObject, key, descriptor);
  }

  return clonedObject;
}
```

**Example:**

```javascript
const original = {
  name: "Sudhir",
  date: new Date(),
  skills: ["JavaScript", "React"],
  map: new Map([["role", "Developer"]]),
  set: new Set([1, 2, 3])
};

// Circular reference
original.self = original;

const cloned = deepClone(original);

console.log(cloned !== original);           // true
console.log(cloned.name);                   // "Sudhir"
console.log(cloned.date instanceof Date);   // true
console.log(cloned.skills !== original.skills); // true
console.log(cloned.self === cloned);        // true
```

**Important concepts:**

- `WeakMap` remembers the relationship between original and cloned objects.
- Circular references are handled by checking `seen.has(value)`.
- `Reflect.ownKeys()` includes string and symbol keys.
- Property descriptors preserve getters, setters, enumerability and writability.
- The prototype is preserved using `Object.create()`.

**Interview limitation:** This is not a complete production-grade clone for every JavaScript value. Functions are returned by reference; DOM nodes, WeakMap, WeakSet, private class fields and certain built-in objects need special handling. Cross-realm built-ins also need additional care. `structuredClone()` is a useful native alternative, but it has different support and semantics.

## **2. Implement&#x20;**`deepEqual()`**&#x20;to compare two nested objects**

**Solution:**

```javascript
function deepEqual(a, b, seen = new WeakMap()) {
  // Same value, including NaN
  if (Object.is(a, b)) {
    return true;
  }

  // Different types or null values
  if (
    a === null ||
    b === null ||
    typeof a !== "object" ||
    typeof b !== "object"
  ) {
    return false;
  }

  // Handle circular references
  if (seen.has(a)) {
    return seen.get(a) === b;
  }

  seen.set(a, b);

  // Different prototypes
  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) {
    return false;
  }

  // Date
  if (a instanceof Date) {
    return a.getTime() === b.getTime();
  }

  // RegExp
  if (a instanceof RegExp) {
    return a.source === b.source && a.flags === b.flags;
  }

  // Array
  if (Array.isArray(a)) {
    if (a.length !== b.length) return false;

    for (let i = 0; i < a.length; i++) {
      if (!deepEqual(a[i], b[i], seen)) {
        return false;
      }
    }

    return true;
  }

  // Map
  if (a instanceof Map) {
    if (a.size !== b.size) return false;

    for (const [key, value] of a) {
      if (!b.has(key)) return false;

      if (!deepEqual(value, b.get(key), seen)) {
        return false;
      }
    }

    return true;
  }

  // Set
  if (a instanceof Set) {
    if (a.size !== b.size) return false;

    for (const value of a) {
      if (!b.has(value)) return false;
    }

    return true;
  }

  // Objects
  const keysA = Reflect.ownKeys(a);
  const keysB = Reflect.ownKeys(b);

  if (keysA.length !== keysB.length) {
    return false;
  }

  for (const key of keysA) {
    if (!Object.prototype.hasOwnProperty.call(b, key)) {
      return false;
    }

    const descA = Object.getOwnPropertyDescriptor(a, key);
    const descB = Object.getOwnPropertyDescriptor(b, key);

    if (descA.enumerable !== descB.enumerable ||
        descA.configurable !== descB.configurable) {
      return false;
    }

    if ("value" in descA && "value" in descB) {
      if (
        descA.writable !== descB.writable ||
        !deepEqual(descA.value, descB.value, seen)
      ) {
        return false;
      }
    } else if (
      descA.get !== descB.get ||
      descA.set !== descB.set
    ) {
      return false;
    }
  }

  return true;
}
```

**Example:**

```javascript
const obj1 = {
  name: "John",
  address: {
    city: "Pune",
    country: "India"
  }
};

const obj2 = {
  name: "John",
  address: {
    city: "Pune",
    country: "India"
  }
};

console.log(deepEqual(obj1, obj2)); // true
```

Circular reference example:

```javascript
const a = { name: "A" };
const b = { name: "A" };

a.self = a;
b.self = b;

console.log(deepEqual(a, b)); // true
```

**Important:** This implementation is a teaching implementation, not a universal equality library. Map keys and Set members are compared using native identity semantics, so two structurally equal but separately created object keys will not match. It also does not fully compare every built-in type or handle hostile proxies.

## **3. Implement a custom&#x20;**`Array.isArray()`**&#x20;equivalent using prototype information**

**Solution:**

```javascript
function myIsArray(value) {
  if (value === null || typeof value !== "object") {
    return false;
  }

  let prototype = Object.getPrototypeOf(value);

  while (prototype !== null) {
    if (prototype === Array.prototype) {
      return true;
    }

    prototype = Object.getPrototypeOf(prototype);
  }

  return false;
}
```

**Example:**

```javascript
console.log(myIsArray([]));           // true
console.log(myIsArray([1, 2, 3]));     // true
console.log(myIsArray({}));           // false
console.log(myIsArray("hello"));      // false
console.log(myIsArray(null));         // false

class MyArray extends Array {}

console.log(myIsArray(new MyArray())); // true
```

**How it works:**

1. Rejects primitives and `null`.
2. Gets the object's prototype using `Object.getPrototypeOf()`.
3. Traverses up the prototype chain.
4. Returns `true` if it finds `Array.prototype`.

**Important interview point:** This is not exactly equivalent to native `Array.isArray()`.

```javascript
const fakeArray = Object.create(Array.prototype);

console.log(myIsArray(fakeArray));       // true
console.log(Array.isArray(fakeArray));   // false
```

The custom implementation checks the prototype chain. Native `Array.isArray()` checks the object's internal array identity, so it cannot be fooled simply by assigning an array prototype.

Also, `Array.isArray()` works across JavaScript realms, such as arrays created inside iframes.

## **4. Detect whether an object is a plain object or a class instance**

A plain object is generally created using `{}`, `new Object()`, or `Object.create(null)`.

A class instance is created using a class constructor.

**Solution:**

```javascript
function detectObjectKind(value) {
  if (
    value === null ||
    typeof value !== "object"
  ) {
    return "not an object";
  }

  const prototype = Object.getPrototypeOf(value);

  if (
    prototype === Object.prototype ||
    prototype === null
  ) {
    return "plain object";
  }

  return "class instance or specialized object";
}
```

**Example:**

```javascript
class Employee {
  constructor(name) {
    this.name = name;
  }
}

const obj1 = { name: "John" };
const obj2 = new Employee("John");
const obj3 = Object.create(null);
const obj4 = new Date();

console.log(detectObjectKind(obj1));
// plain object

console.log(detectObjectKind(obj2));
// class instance or specialized object

console.log(detectObjectKind(obj3));
// plain object

console.log(detectObjectKind(obj4));
// class instance or specialized object
```

**Why check&#x20;**`Object.getPrototypeOf()`**?**

```javascript
console.log(Object.getPrototypeOf({}) === Object.prototype);
// true

console.log(Object.getPrototypeOf(new Employee("John")) === Employee.prototype);
// true

console.log(Object.getPrototypeOf(Object.create(null)));
// null
```

**Interview limitation:** The function groups built-in objects such as `Date`, `Map`, and `Set` with class instances. It also assumes the current realm's `Object.prototype`; cross-realm plain objects may need additional handling.

## **5. Implement a function that detects all primitive wrapper objects**

JavaScript has wrapper objects for these primitive types:

| Primitive | Wrapper object         |
| --------- | ---------------------- |
| `Number`  | `new Number(10)`       |
| `String`  | `new String("hello")`  |
| `Boolean` | `new Boolean(true)`    |
| `BigInt`  | `Object(10n)`          |
| `Symbol`  | `Object(Symbol("id"))` |

**Solution:**

```javascript
function detectWrapperObject(value) {
  if (value === null || typeof value !== "object") {
    return "not a wrapper object";
  }

  const checks = [
    ["Number", Number.prototype.valueOf],
    ["String", String.prototype.valueOf],
    ["Boolean", Boolean.prototype.valueOf],
    ["BigInt", BigInt.prototype.valueOf],
    ["Symbol", Symbol.prototype.valueOf]
  ];

  for (const [type, method] of checks) {
    try {
      method.call(value);
      return `${type} wrapper`;
    } catch {
      // This intrinsic does not recognize the object's internal brand.
    }
  }

  return "not a wrapper object";
}
```

**Example:**

```javascript
console.log(detectWrapperObject(new Number(10)));
// Number wrapper

console.log(detectWrapperObject(new String("hello")));
// String wrapper

console.log(detectWrapperObject(new Boolean(false)));
// Boolean wrapper

console.log(detectWrapperObject(Object(10n)));
// BigInt wrapper

console.log(detectWrapperObject(Object(Symbol("id"))));
// Symbol wrapper

console.log(detectWrapperObject(10));
// not a wrapper object
```

**Why use&#x20;**`valueOf()`**?**

Each built-in prototype's `valueOf()` method checks for the appropriate internal brand.

For example:

```javascript
Number.prototype.valueOf.call(new Number(10));
// 10

Number.prototype.valueOf.call("10");
// TypeError
```

This is more reliable than checking `constructor.name` or `Object.prototype.toString()`, because those approaches can be affected by custom properties and `Symbol.toStringTag`.

**Interview takeaway:** Primitive values and wrapper objects are different:

```javascript
console.log(typeof 10);              // "number"
console.log(typeof new Number(10));  // "object"

console.log(Boolean(false));         // false
console.log(Boolean(new Boolean(false))); // true
```

Avoid creating wrapper objects in normal application code.

## **6. Write a recursive function that returns the complete type hierarchy of a nested object**

Suppose the input is:

```javascript
const data = {
  name: "John",
  age: 30,
  active: true,
  address: {
    city: "Pune",
    pin: 411001
  },
  skills: ["React", "JavaScript"]
};
```

We want a recursive structure describing each property's type.

**Solution:**

```javascript
function getTypeHierarchy(value, ancestors = new WeakSet()) {
  if (value === null) {
    return { type: "null" };
  }

  const type = typeof value;

  if (type !== "object") {
    return { type };
  }

  if (ancestors.has(value)) {
    return { type: "circular reference" };
  }

  if (value instanceof Date) {
    return { type: "date" };
  }

  if (value instanceof Map) {
    ancestors.add(value);

    const entries = [];

    for (const [key, val] of value) {
      entries.push({
        key: getTypeHierarchy(key, ancestors),
        value: getTypeHierarchy(val, ancestors)
      });
    }

    ancestors.delete(value);

    return { type: "map", entries };
  }

  if (value instanceof Set) {
    ancestors.add(value);

    const values = [...value].map(item =>
      getTypeHierarchy(item, ancestors)
    );

    ancestors.delete(value);

    return { type: "set", values };
  }

  ancestors.add(value);

  const result = {
    type: Array.isArray(value) ? "array" : "object",
    properties: {}
  };

  for (const key of Reflect.ownKeys(value)) {
    const descriptor = Object.getOwnPropertyDescriptor(value, key);

    if (!descriptor) continue;

    if ("value" in descriptor) {
      result.properties[String(key)] =
        getTypeHierarchy(descriptor.value, ancestors);
    } else {
      result.properties[String(key)] = {
        type: "accessor"
      };
    }
  }

  ancestors.delete(value);

  return result;
}
```

**Example:**

```javascript
const data = {
  name: "John",
  age: 30,
  active: true,
  address: {
    city: "Pune"
  },
  skills: ["React", "JavaScript"]
};

console.log(getTypeHierarchy(data));
```

**Expected output (simplified):**

```javascript
{
  type: "object",
  properties: {
    name: { type: "string" },
    age: { type: "number" },
    active: { type: "boolean" },
    address: {
      type: "object",
      properties: {
        city: { type: "string" }
      }
    },
    skills: {
      type: "array",
      properties: {
        "0": { type: "string" },
        "1": { type: "string" }
      }
    }
  }
}
```

**Circular reference example:**

```javascript
const obj = {
  name: "John"
};

obj.self = obj;

console.log(getTypeHierarchy(obj));
```

The `self` property is reported as:

```javascript
{
  type: "circular reference"
}
```

**Important concepts:**

- Recursion explores nested values.
- `WeakSet` tracks objects currently being explored.
- Removing an object from `ancestors` after exploring it allows shared references that are not circular to be explored normally.
- Property descriptors prevent getters from executing during traversal.

This is a simplified hierarchy detector. Production code should also account for cross-realm built-ins, proxies, typed arrays, functions and errors.

## **7. Implement a safe type detector that handles getters, proxies and custom&#x20;**`Symbol.toStringTag`

This is a particularly important senior JavaScript interview question.

### **Problem 1: Custom&#x20;**`Symbol.toStringTag`

```javascript
const obj = {
  [Symbol.toStringTag]: "Array"
};

console.log(Object.prototype.toString.call(obj));
// [object Array]

console.log(Array.isArray(obj));
// false
```

`Object.prototype.toString()` can return misleading results because `Symbol.toStringTag` customizes the displayed tag.

### **Problem 2: Getters**

```javascript
const obj = {
  get name() {
    throw new Error("Getter executed!");
  }
};
```

Reading `obj.name` executes the getter and throws an error.

### **Problem 3: Proxies**

```javascript
const proxy = new Proxy({}, {
  getPrototypeOf() {
    throw new Error("Access denied");
  }
});

Object.getPrototypeOf(proxy); // Throws!
```

Even prototype inspection can execute proxy traps.

### **Safer implementation**

```javascript
function safeDetectType(value) {
  if (value === null) {
    return "null";
  }

  const primitiveType = typeof value;

  if (primitiveType !== "object") {
    return primitiveType;
  }

  try {
    // Array brand check
    if (Array.isArray(value)) {
      return "array";
    }

    // Date brand check
    try {
      Date.prototype.getTime.call(value);
      return "date";
    } catch {}

    // Map brand check
    try {
      Map.prototype.has.call(value, Symbol());
      return "map";
    } catch {}

    // Set brand check
    try {
      Set.prototype.has.call(value, Symbol());
      return "set";
    } catch {}

    // RegExp brand check
    try {
      Object.getOwnPropertyDescriptor(
        RegExp.prototype,
        "source"
      ).get.call(value);

      return "regexp";
    } catch {}

    // Plain or custom object
    const prototype = Object.getPrototypeOf(value);

    if (
      prototype === Object.prototype ||
      prototype === null
    ) {
      return "plain object";
    }

    return "object";
  } catch {
    return "unknown (proxy or inaccessible object)";
  }
}
```

**Example:**

```javascript
console.log(safeDetectType(null));
// null

console.log(safeDetectType([]));
// array

console.log(safeDetectType(new Date()));
// date

console.log(safeDetectType(new Map()));
// map

console.log(safeDetectType(new Set()));
// set

console.log(safeDetectType({}));
// plain object

console.log(safeDetectType("hello"));
// string
```

Custom tag example:

```javascript
const fakeArray = {
  [Symbol.toStringTag]: "Array"
};

console.log(safeDetectType(fakeArray));
// plain object
```

Getter example:

```javascript
const obj = {
  get data() {
    throw new Error("Getter executed");
  }
};

console.log(safeDetectType(obj));
// plain object
```

The detector does not read `obj.data`, so the getter is not executed.

Proxy example:

```javascript
const proxy = new Proxy({}, {
  getPrototypeOf() {
    throw new Error("Blocked");
  }
});

console.log(safeDetectType(proxy));
// unknown (proxy or inaccessible object)
```

**Important limitations:**

- JavaScript has no standard, completely reliable way to identify every Proxy.
- `Array.isArray()` can itself throw for a revoked Proxy.
- Proxy traps can execute during prototype and property inspection.
- A Proxy wrapping a built-in object may fail its built-in internal brand checks.
- Catching errors prevents the detector from crashing, but cannot make arbitrary hostile objects completely safe.

**Senior interview takeaway:** Prefer built-in brand checks over `constructor.name` and `Object.prototype.toString()` when correctness matters. Avoid executing getters by using property descriptors.

## **8. Explain the difference between&#x20;**`Object.getPrototypeOf()`**,&#x20;**`Object.prototype`**&#x20;and&#x20;**`__proto__`

These three concepts are related, but they serve different purposes.

### **A.&#x20;**`Object.getPrototypeOf()`

It is a static method that returns the prototype of an object.

```javascript
const user = {
  name: "John"
};

console.log(Object.getPrototypeOf(user) === Object.prototype);
// true
```

Another example:

```javascript
const arr = [];

console.log(Object.getPrototypeOf(arr) === Array.prototype);
// true
```

Think of it as:

**"Give me the prototype of this object."**

### **B.&#x20;**`Object.prototype`

It is the prototype object inherited by ordinary objects created using `{}` or `new Object()`.

```javascript
const user = {};

console.log(user.toString());
// [object Object]

console.log(user.hasOwnProperty("name"));
// false
```

Why do these methods exist?

Because they are inherited from `Object.prototype`.

```javascript
console.log(
  Object.getPrototypeOf(user) === Object.prototype
);
// true
```

Think of it as:

**"The shared prototype object containing common methods."**

### **C.&#x20;**`__proto__`

It is a legacy accessor that gets or sets an object's prototype.

```javascript
const user = {};

console.log(user.__proto__ === Object.prototype);
// true
```

You can also change the prototype:

```javascript
const parent = {
  greet() {
    return "Hello!";
  }
};

const child = {};

child.__proto__ = parent;

console.log(child.greet());
// Hello!
```

However, prefer modern APIs such as `Object.getPrototypeOf()` and `Object.setPrototypeOf()`.

### **Comparison table**

| Feature           | `Object.getPrototypeOf()` | `Object.prototype` | `__proto__`            |
| ----------------- | ------------------------- | ------------------ | ---------------------- |
| Type              | Static method             | Object             | Legacy accessor        |
| Purpose           | Gets prototype            | Shared prototype   | Gets or sets prototype |
| Reads prototype   | Yes                       | No                 | Yes                    |
| Changes prototype | No                        | No                 | Yes                    |
| Recommended       | Yes                       | Yes                | Avoid                  |

### **Visual explanation**

## **JavaScript prototype chain**

**user object**

name: "John"

Object.getPrototypeOf(user)

**Object.prototype**

toString(), hasOwnProperty(), valueOf()

Prototype chain ends

**null**

### **Practical example**

```javascript
const parent = {
  role: "Developer"
};

const child = Object.create(parent);

child.name = "John";

console.log(child.name);
// John

console.log(child.role);
// Developer

console.log(Object.getPrototypeOf(child) === parent);
// true

console.log(child.__proto__ === parent);
// true
```

Notice:

- `name` belongs directly to `child`.
- `role` is inherited from `parent`.
- `Object.getPrototypeOf(child)` returns `parent`.
- `__proto__` accesses the same prototype.

**One important distinction:**

`Object.prototype` is not the prototype of every JavaScript object.

```javascript
console.log(Object.getPrototypeOf([]) === Object.prototype);
// false

console.log(Object.getPrototypeOf([]) === Array.prototype);
// true

console.log(Object.getPrototypeOf(Array.prototype) === Object.prototype);
// true
```

## **Final interview revision**

| Question              | Most important concept                              |
| --------------------- | --------------------------------------------------- |
| 1. Deep clone         | `WeakMap`, recursion, circular references           |
| 2. Deep equality      | Recursive comparison, identity, circular references |
| 3. Custom isArray     | Prototype chain vs internal array identity          |
| 4. Plain vs class     | `Object.getPrototypeOf()`                           |
| 5. Wrapper detection  | Built-in `valueOf()` brand checks                   |
| 6. Type hierarchy     | Recursion, `WeakSet`, property descriptors          |
| 7. Safe type detector | Proxy traps, getters, internal brands               |
| 8. Prototype concepts | Prototype chain and inheritance                     |

**My recommendation for senior React/JavaScript interviews:** Pay particular attention to questions 1, 2, 6 and 7. They test your understanding of closures, recursion, object identity, memory references, and JavaScript internals—not just syntax.
