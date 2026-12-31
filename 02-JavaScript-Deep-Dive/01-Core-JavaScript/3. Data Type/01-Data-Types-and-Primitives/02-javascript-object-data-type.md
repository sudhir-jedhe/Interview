In JavaScript, the **Object** data type is a fundamental master type. Practically everything in JavaScript that is not a primitive is an Object.

Because objects are reference types and can be extended, JavaScript includes built-in specialized **object types** (structural instances, standard built-in constructors, and collections) that all inherit from `Object.prototype`.

Here are 3 concrete code examples for each primary built-in object type in JavaScript.

---

## 1. Plain Object (`Object`)

*A basic collection of key-value pairs used to store structured data.*

```javascript
// Example 1: Object literal syntax
const user = { name: "Alice", role: "Admin" };
console.log(user.name); 
// Output: "Alice"

// Example 2: Dynamic property access and assignment
const settings = {};
settings["theme"] = "dark";
console.log(settings.theme); 
// Output: "dark"

// Example 3: Creating objects with Object.create()
const proto = { greet() { return "Hello"; } };
const obj = Object.create(proto);
console.log(obj.greet()); 
// Output: "Hello"

```

---
Here is a complete guide to **Built-In JavaScript Object Types** matching your table reference, complete with 3 concrete code examples for each object type.

---

## 1. Array

*An ordered collection of values accessed by a numerical index.*

```javascript
// Example 1: Basic array creation and indexing
const fruits = ["apple", "banana", "cherry"];
console.log(fruits[1]); 
// Output: "banana"

// Example 2: Array mutation using push and pop
const stack = [1, 2];
stack.push(3);
console.log(stack.pop()); 
// Output: 3

// Example 3: Higher-order array operations
const doubled = [1, 2, 3].map(num => num * 2);
console.log(doubled); 
// Output: [2, 4, 6]

```

---

## 2. Map

*An ordered collection of key-value pairs where the keys can be of any data type (including objects or functions).*

```javascript
// Example 1: Basic key-value operations
const map = new Map();
map.set("status", 200);
console.log(map.get("status")); 
// Output: 200

// Example 2: Using an object as a Map key
const userKey = { id: 42 };
const userMap = new Map();
userMap.set(userKey, "Alice");
console.log(userMap.get(userKey)); 
// Output: "Alice"

// Example 3: Checking size and entry existence
const roles = new Map([["admin", true]]);
console.log(roles.has("admin"), roles.size); 
// Output: true 1

```

---

## 3. Set

*A collection of unique values where duplicate entries are automatically discarded.*

```javascript
// Example 1: Eliminating duplicates from an array
const numbers = new Set([1, 2, 2, 3, 3, 4]);
console.log([...numbers]); 
// Output: [1, 2, 3, 4]

// Example 2: Adding and deleting items
const tags = new Set();
tags.add("js").add("web").add("js");
console.log(tags.size); 
// Output: 2

// Example 3: Fast value lookup using has()
const allowed = new Set(["read", "write"]);
console.log(allowed.has("execute")); 
// Output: false

```

---

## 4. WeakMap

*A collection of key-value pairs where keys **must be objects or non-registered symbols**, holding weak references so keys can be garbage collected when no longer used elsewhere.*

```javascript
// Example 1: Associating private metadata with DOM elements or objects
let element = { id: "button1" };
const metaData = new WeakMap();
metaData.set(element, { clicks: 10 });
console.log(metaData.get(element)); 
// Output: { clicks: 10 }

// Example 2: Automatic cleanup on garbage collection
let user = { name: "Bob" };
const activeSessions = new WeakMap();
activeSessions.set(user, "Session_123");
user = null; // 'user' object is now eligible for garbage collection

// Example 3: Checking membership with has()
const tracker = new WeakMap();
const obj = {};
tracker.set(obj, true);
console.log(tracker.has(obj)); 
// Output: true

```

---

## 5. WeakSet

*A collection of unique **objects or non-registered symbols** held weakly, preventing memory leaks if the stored references are removed elsewhere.*

```javascript
// Example 1: Tracking object states without preventing garbage collection
let visitedObj = { path: "/home" };
const visited = new WeakSet();
visited.add(visitedObj);
console.log(visited.has(visitedObj)); 
// Output: true

// Example 2: Preventing duplicate execution or infinite cycles
const processed = new WeakSet();
function process(item) {
  if (processed.has(item)) return "Already processed";
  processed.add(item);
  return "Processing item";
}
const data = {};
process(data);
console.log(process(data)); 
// Output: "Already processed"

// Example 3: Attempting to add primitives throws a TypeError
try {
  new WeakSet().add(123);
} catch (e) {
  console.log(e.name); 
  // Output: "TypeError"
}

```

---

## 6. Math

*A built-in namespace object that provides mathematical constants and functions (cannot be instantiated with `new`).*

```javascript
// Example 1: Math constants
console.log(Math.PI); 
// Output: 3.141592653589793

// Example 2: Generating random numbers within a range
const randomNum = Math.floor(Math.random() * 10) + 1;
console.log(randomNum >= 1 && randomNum <= 10); 
// Output: true

// Example 3: Rounding and finding minimum/maximum values
console.log(Math.max(5, 10, 15), Math.round(4.7)); 
// Output: 15 5

```

---

## 7. Date

*An object for working with dates, times, and timestamps.*

```javascript
// Example 1: Getting current year and month
const now = new Date();
console.log(now.getFullYear()); 
// Output: 2026

// Example 2: Formatting date strings
const eventDate = new Date("2026-12-31T00:00:00");
console.log(eventDate.toISOString()); 
// Output: "2026-12-31T00:00:00.000Z"

// Example 3: Measuring execution time in milliseconds
const start = Date.now();
// ... computation ...
const elapsed = Date.now() - start;
console.log(typeof elapsed); 
// Output: "number"

```

---

## 8. RegExp

*An object that holds pattern rules for searching and replacing text.*

```javascript
// Example 1: Matching patterns with literal syntax
const isDigit = /^\d+$/.test("12345");
console.log(isDigit); 
// Output: true

// Example 2: Constructing dynamic expressions
const keyword = "cat";
const pattern = new RegExp(`\\b${keyword}\\b`, "i");
console.log(pattern.test("The Cat in the hat")); 
// Output: true

// Example 3: Executing pattern matches with groups
const match = /(\w+)-(\d+)/.exec("Code-2026");
console.log(match[1], match[2]); 
// Output: "Code" "2026"

```

---

## 9. Error

*Represents runtime or standard error conditions during program execution.*

```javascript
// Example 1: Throwing and catching custom errors
try {
  throw new Error("Connection failed");
} catch (err) {
  console.log(err.message); 
  // Output: "Connection failed"
}

// Example 2: Specific error types (e.g., TypeError)
const err = new TypeError("Expected an array");
console.log(err.name); 
// Output: "TypeError"

// Example 3: Inspecting error stack trace
const runtimeErr = new Error("Data parsing error");
console.log(typeof runtimeErr.stack); 
// Output: "string"

```

---

## 10. JSON

*A static built-in object providing methods to parse and convert data between JSON strings and JavaScript values.*

```javascript
// Example 1: Converting JS object to JSON string
const user = { id: 1, name: "Alice" };
const jsonString = JSON.stringify(user);
console.log(jsonString); 
// Output: '{"id":1,"name":"Alice"}'

// Example 2: Parsing JSON string into a JS object
const data = JSON.parse('{"status": "ok", "code": 200}');
console.log(data.status); 
// Output: "ok"

// Example 3: Formatting JSON string with indentation
const formatted = JSON.stringify({ a: 1 }, null, 2);
console.log(formatted.includes("\n")); 
// Output: true

```

---

## 11. Promise

*An object representing the eventual completion or failure of an asynchronous operation.*

```javascript
// Example 1: Creating a basic resolved promise
const asyncTask = new Promise((resolve) => resolve("Task complete"));
asyncTask.then((res) => console.log(res)); 
// Output: "Task complete"

// Example 2: Using Promise.all() for concurrent tasks
const p1 = Promise.resolve(10);
const p2 = Promise.resolve(20);
Promise.all([p1, p2]).then((values) => console.log(values)); 
// Output: [10, 20]

// Example 3: Handling promise rejections
Promise.reject(new Error("Operation failed"))
  .catch((err) => console.log(err.message)); 
// Output: "Operation failed"

```

---

## 12. Int8Array

*A typed array storing fixed-size 8-bit signed integer values (-128 to 127).*

```javascript
// Example 1: Initializing and assigning values
const int8 = new Int8Array(2);
int8[0] = 100;
console.log(int8[0]); 
// Output: 100

// Example 2: Integer overflow behavior (wraps around)
const int8Wrap = new Int8Array([127]);
int8Wrap[0] += 1;
console.log(int8Wrap[0]); 
// Output: -128

// Example 3: Reading bytes length
const arr = new Int8Array([1, 2, 3]);
console.log(arr.byteLength); 
// Output: 3

```

---

## 13. Int16Array

*A typed array storing fixed-size 16-bit signed integer values (-32,768 to 32,767).*

```javascript
// Example 1: Creating Int16Array from standard array
const int16 = new Int16Array([1000, 2000, 3000]);
console.log(int16[1]); 
// Output: 2000

// Example 2: Measuring byte allocation
const buffer = new Int16Array(4);
console.log(buffer.byteLength); 
// Output: 8 (4 elements * 2 bytes each)

// Example 3: Setting element value
const numbers = new Int16Array(2);
numbers.set([32000, -32000]);
console.log(numbers[0]); 
// Output: 32000

```

---

## 14. Int32Array

*A typed array storing fixed-size 32-bit signed integer values (-2,147,483,648 to 2,147,483,647).*

```javascript
// Example 1: Storing large 32-bit integers
const int32 = new Int32Array([100000, 200000]);
console.log(int32[0]); 
// Output: 100000

// Example 2: Array length vs byte length
const data = new Int32Array(5);
console.log(data.length, data.byteLength); 
// Output: 5 20

// Example 3: Iterating with map
const tripled = new Int32Array([1, 2, 3]).map((v) => v * 3);
console.log(tripled[2]); 
// Output: 9

```

---

## 15. Float16Array

*A typed array storing fixed-size 16-bit half-precision floating-point numbers.*

```javascript
// Example 1: Storing 16-bit float values
const float16 = new Float16Array([1.5, 2.25, 3.125]);
console.log(float16[0]); 
// Output: 1.5

// Example 2: Memory footprint checking
const buffer = new Float16Array(10);
console.log(buffer.byteLength); 
// Output: 20 (10 elements * 2 bytes each)

// Example 3: Precision limitation handling
const f16 = new Float16Array([3.1415926535]);
console.log(f16[0].toFixed(3)); 
// Output: "3.141"

```

---

## 16. Float32Array

*A typed array storing fixed-size 32-bit single-precision floating-point numbers.*

```javascript
// Example 1: Creating a Float32Array for WebGL or vector data
const vectors = new Float32Array([0.5, -0.25, 1.0]);
console.log(vectors[1]); 
// Output: -0.25

// Example 2: Single-precision float truncation
const f32 = new Float32Array([0.123456789012345]);
console.log(f32[0]); 
// Output: 0.12345679104328155 (truncated to 32-bit precision)

// Example 3: Byte length calculation
const positions = new Float32Array(3);
console.log(positions.byteLength); 
// Output: 12 (3 elements * 4 bytes each)

```

---

## 17. Float64Array

*A typed array storing fixed-size 64-bit double-precision floating-point numbers (equivalent to standard JS numbers).*

```javascript
// Example 1: Storing high-precision numbers
const float64 = new Float64Array([Math.PI, Math.E]);
console.log(float64[0]); 
// Output: 3.141592653589793

// Example 2: Memory allocation per item
const matrix = new Float64Array(2);
console.log(matrix.byteLength); 
// Output: 16 (2 elements * 8 bytes each)

// Example 3: Modifying float elements
const values = new Float64Array([10.5]);
values[0] *= 2;
console.log(values[0]); 
// Output: 21

```

---

## 18. BigInt64Array

*A typed array storing fixed-size 64-bit signed BigInt values.*

```javascript
// Example 1: Storing BigInt primitives
const big64 = new BigInt64Array([9007199254740995n, 100n]);
console.log(big64[0]); 
// Output: 9007199254740995n

// Example 2: Memory footprint verification
const bigArray = new BigInt64Array(5);
console.log(bigArray.byteLength); 
// Output: 40 (5 elements * 8 bytes each)

// Example 3: Performing BigInt operations within the array
const bigInts = new BigInt64Array([10n, 20n]);
console.log(bigInts[0] + bigInts[1]); 
// Output: 30n

```

Here is a clean, structured overview of JavaScript's **Built-In Object Types**, organized by their primary purpose.

While primitive types (like strings and numbers) hold single values, **Objects** are used to store collections of data or more complex entities. JavaScript provides a rich set of pre-built objects to handle everything from complex mathematics to asynchronous network requests.

*(Note: The original text referred to Maps and Sets as "Arrays". In JavaScript, they are actually distinct "Collections," not arrays. The descriptions below have been updated for technical accuracy).*

## Data Structures & Collections

These objects are used to store, organize, and iterate over multiple values.

| Object        | Description                                                                                                                                                                                 |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`Array`**   | An ordered collection of values accessed by a numerical index (e.g., `[1, 2, 3]`).                                                                                                          |
| **`Map`**     | A collection of key-value pairs where the keys can be of *any* data type (unlike standard objects, which require string/symbol keys).                                                       |
| **`Set`**     | A collection of unique values where each value can only appear exactly once.                                                                                                                |
| **`WeakMap`** | A variation of a Map where the keys must be objects. It holds "weak references" to those objects, allowing them to be garbage-collected from memory if they are no longer needed elsewhere. |
| **`WeakSet`** | A variation of a Set that only stores objects, also utilizing weak memory references.                                                                                                       |

## Utility Objects

These built-in objects act as toolboxes, providing static methods and properties to perform specific tasks.

| Object       | Description                                                                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`Math`**   | Provides mathematical constants and functions, such as `Math.PI`, `Math.random()`, and `Math.round()`.                                            |
| **`Date`**   | Used for creating, formatting, and manipulating dates and times.                                                                                  |
| **`RegExp`** | Represents Regular Expressions, used for complex pattern-matching and search-and-replace functions within text.                                   |
| **`JSON`**   | Provides two methods (`JSON.parse()` and `JSON.stringify()`) for converting data back and forth between JavaScript objects and JSON text formats. |

## Control Flow & Execution

These objects handle the execution state of your program, including asynchronous tasks and failures.

| Object        | Description                                                                                                                                 |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **`Promise`** | Represents the eventual completion (or failure) of an asynchronous operation and its resulting value.                                       |
| **`Error`**   | Represents error conditions during program execution. You can create custom errors (e.g., `new Error("Invalid input")`) to throw and catch. |

## Typed Arrays (Binary Data)

Standard JavaScript Arrays can hold any mix of data types and resize dynamically. **Typed Arrays**, however, provide a mechanism for reading and writing raw binary data in memory. They are highly efficient and have fixed sizes, commonly used for manipulating audio, video, or WebGL graphics.

| Object              | Description                                                |
| ------------------- | ---------------------------------------------------------- |
| **`Int8Array`**     | Array for storing fixed-size 8-bit signed integer values.  |
| **`Int16Array`**    | Array for storing fixed-size 16-bit signed integer values. |
| **`Int32Array`**    | Array for storing fixed-size 32-bit signed integer values. |
| **`Float16Array`**  | Array for storing fixed-size 16-bit floating-point values. |
| **`Float32Array`**  | Array for storing fixed-size 32-bit floating-point values. |
| **`Float64Array`**  | Array for storing fixed-size 64-bit floating-point values. |
| **`BigInt64Array`** | Array for storing fixed-size 64-bit big integer values.    |

**************************

# **3.3. JavaScript Object Data Type**

Your notes cover the major JavaScript built-in objects and collections. For senior React developer interviews, it is important to understand not only their definitions but also **when to use them, how they work internally, and their practical applications in React applications.**

First, one important correction:

**Not everything that is non-primitive directly inherits from **`Object.prototype`**.**

For example:

- `Object.create(null)` creates an object without a prototype.
- Objects created with `Object.create(customPrototype)` inherit from the specified prototype.
- `Object.prototype` is not the direct prototype of every object.
- Functions are callable objects, and arrays are specialized objects.

Also, `Math` and `JSON` are built-in namespace objects, not constructor-based object types.

## **1. JavaScript object classification**

| Category                | Built-in types                                                                             |
| ----------------------- | ------------------------------------------------------------------------------------------ |
| Plain objects           | Object                                                                                     |
| Collections             | Array, Map, Set, WeakMap, WeakSet                                                          |
| Utility objects         | Math, Date, RegExp, JSON                                                                   |
| Execution objects       | Promise, Error                                                                             |
| Typed arrays            | Int8Array, Int16Array, Int32Array, Float16Array, Float32Array, Float64Array, BigInt64Array |
| Binary data             | ArrayBuffer, SharedArrayBuffer, DataView                                                   |
| Other important objects | Function, String, Number, Boolean, Symbol, BigInt                                          |

## **2. Important technical corrections**

### **A. WeakMap and WeakSet**

Modern JavaScript supports non-registered symbols as weak keys in WeakMap and WeakSet, in addition to objects.

```
const weakMap = new WeakMap();

const user = { id: 101 };

weakMap.set(user, "Sudhir");

console.log(weakMap.get(user)); // Sudhir
```

Important characteristics:

- Keys must be objects or eligible non-registered symbols.
- They do not prevent eligible keys from being garbage-collected.
- They are not iterable.
- They do not expose a `size` property.

### **B. Float16Array**

`Float16Array` is a relatively modern typed array. Verify runtime support before using it in applications that target older browsers or environments.

### **C. BigInt64Array**

Its values are signed 64-bit BigInts. Values outside the signed 64-bit range wrap around when stored.

```
const values = new BigInt64Array([10n, 20n]);

console.log(values[0] + values[1]); // 30n
```

### **D. Date formatting**

Avoid assuming that a date-only string represents local midnight.

```
const date = new Date("2026-12-31");

console.log(date.toISOString());
// 2026-12-31T00:00:00.000Z
```

ISO date-only strings are interpreted as UTC.

## **3. Practical use cases in enterprise React applications**

These are important examples to understand for real-world development.

| Object     | Practical React application                       |
| ---------- | ------------------------------------------------- |
| Object     | Store user profiles, API responses, configuration |
| Array      | Render lists, tables, dropdown options            |
| Map        | Manage key-value lookup and cached data           |
| Set        | Remove duplicate IDs, permissions, selected items |
| WeakMap    | Associate metadata with DOM elements              |
| WeakSet    | Track processed objects                           |
| Math       | Calculate discounts, percentages, pagination      |
| Date       | Display transaction dates, schedules              |
| RegExp     | Validate email formats, search fields             |
| JSON       | Serialize and deserialize API data                |
| Promise    | Handle asynchronous API requests                  |
| Error      | Handle application and API failures               |
| TypedArray | Process audio, images and binary data             |

### **Example 1: Using Set to remove duplicate records**

```
const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 1, name: "Alice" },
];

const uniqueUsers = [
  ...new Map(users.map(user => [user.id, user])).values(),
];

console.log(uniqueUsers);
```

Output:

```
[
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
]
```

### **Example 2: Using Map for efficient lookup**

```
const permissions = new Map([
  ["admin", ["read", "write", "delete"]],
  ["user", ["read"]],
]);

const userRole = "admin";

console.log(permissions.get(userRole));
// ["read", "write", "delete"]
```

### **Example 3: Using Date for financial transactions**

```
const transaction = {
  amount: 5000,
  date: new Date(),
};

console.log(transaction.date.toLocaleDateString("en-IN"));
```

### **Example 4: Using RegExp for form validation**

```
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

console.log(emailRegex.test("user@gmail.com"));
// true

console.log(emailRegex.test("invalid-email"));
// false
```

### **Example 5: Using Promise for API integration**

```
function fetchUsers() {
  return fetch("/api/users")
    .then(response => {
      if (!response.ok) {
        throw new Error("API request failed");
      }

      return response.json();
    })
    .then(data => data);
}
```

## **4. Important differences for interviews**

| Comparison             | Key difference                                                        |
| ---------------------- | --------------------------------------------------------------------- |
| Object vs Array        | Key-value collection vs indexed collection                            |
| Object vs Map          | String/symbol keys vs keys of any type                                |
| Map vs WeakMap         | Iterable vs non-iterable weak-key collection                          |
| Set vs Array           | Unique values vs duplicate values allowed                             |
| Set vs WeakSet         | Iterable vs non-iterable weak collection                              |
| Promise vs Async/Await | Promise is an object; async/await is syntax for working with promises |
| Array vs TypedArray    | Dynamic general-purpose collection vs fixed-type binary data view     |
| JSON vs Object         | JSON is a text data format; Object is a JavaScript data structure     |

## **5. Senior JavaScript interview questions**

Here are 20 scenario-based questions to prepare from this topic.

**Interview practice**

20/20 reviewed

1.Why is an array considered an object in JavaScript?

<details><summary>Show Answer</summary>


Arrays inherit array-specific methods from Array.prototype, which ultimately inherits from Object.prototype.

2.What is the difference between Object and Map?

**ANSWER**

Object keys are strings or symbols, whereas Map supports keys of any type.

3.When would you use Map instead of a plain object?

**ANSWER**

When keys are dynamic, non-string values, or frequent additions and deletions are required.

4.How do you remove duplicate objects from an array?

**ANSWER**

Use Map or a Set of unique identifiers, depending on the requirement.

5.Why can't you iterate over WeakMap?

**ANSWER**

Weak references do not guarantee stable membership because garbage collection can remove keys.

6.What is the difference between Set and WeakSet?

**ANSWER**

Set stores iterable unique values; WeakSet stores weakly held objects and eligible symbols.

7.Why is Math not a constructor?

**ANSWER**

Math is a static namespace object containing mathematical functions and constants.

8.What is the difference between Date.now() and new Date()?

**ANSWER**

Date.now() returns a timestamp number; new Date() returns a Date object.

9.What is the difference between RegExp.test() and exec()?

**ANSWER**

test() returns a boolean; exec() returns match information or null.

10.What happens when JSON.stringify encounters undefined?

**ANSWER**

Undefined object properties are omitted; undefined array elements become null.

11.What is the difference between Promise.all() and Promise.allSettled()?

**ANSWER**

Promise.all rejects when an input rejects; Promise.allSettled waits for every input to settle.

12.How do you create a custom error class?

**ANSWER**

Extend the built-in Error class.

13.Why are typed arrays useful?

**ANSWER**

They provide fixed-type access to binary data with predictable element sizes.

14.What happens when an Int8Array exceeds its numeric range?

**ANSWER**

The assigned integer wraps according to 8-bit signed integer conversion.

15.What is the difference between ArrayBuffer and DataView?

**ANSWER**

ArrayBuffer represents binary memory; DataView provides flexible reading and writing of its contents.

16.Why is BigInt64Array different from Float64Array?

**ANSWER**

BigInt64Array stores signed 64-bit integers as BigInt; Float64Array stores 64-bit floating-point numbers.

17.Can Map use an object as a key?

**ANSWER**

Yes. Object keys are compared by identity.

18.What is the difference between shallow copy and deep copy?

**ANSWER**

Shallow copies retain nested references; deep copies recursively copy supported nested values.

19.How do you prevent accidental object mutation in React?

**ANSWER**

Use immutable updates, spread syntax, or suitable immutable state-management techniques.

20.Why should you avoid using JSON.parse(JSON.stringify()) as a universal deep-copy solution?

**ANSWER**

It loses or changes values such as undefined, functions, symbols, Dates and BigInts, and fails on circular references.


</details>

## **6. Additional built-in objects you should not miss**

Your original notes cover many important objects, but these are also worth adding to your JavaScript syllabus:

| Object                 | Purpose                                                 |
| ---------------------- | ------------------------------------------------------- |
| `ArrayBuffer`          | Manage raw binary memory                                |
| `DataView`             | Read/write binary data with different numeric formats   |
| `Uint8Array`           | Store unsigned 8-bit integers                           |
| `Uint8ClampedArray`    | Store clamped 8-bit integers                            |
| `Uint16Array`          | Store unsigned 16-bit integers                          |
| `Uint32Array`          | Store unsigned 32-bit integers                          |
| `BigUint64Array`       | Store unsigned 64-bit BigInts                           |
| `Function`             | Represent executable functions                          |
| `Reflect`              | Provide methods for object operations                   |
| `Proxy`                | Intercept and customize object operations               |
| `WeakRef`              | Hold weak references to objects                         |
| `FinalizationRegistry` | Register cleanup notifications after garbage collection |

**Recommended learning sequence:** Plain Objects → Arrays → Map and Set → WeakMap and WeakSet → Date and RegExp → JSON → Promise → Error → Typed Arrays → Proxy and Reflect.

This sequence builds a strong foundation for advanced JavaScript and enterprise React development.
