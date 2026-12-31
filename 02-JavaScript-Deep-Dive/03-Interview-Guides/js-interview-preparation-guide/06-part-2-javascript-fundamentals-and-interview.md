# **Part 2 — JavaScript fundamentals and interview questions**

This section covers the JavaScript concepts that frequently appear in senior frontend and full-stack interviews, including the theory behind the coding problems.

## **1. What is JavaScript?**

JavaScript is a high-level, dynamically typed programming language primarily used to build interactive applications.

It runs in:

- Browsers through JavaScript engines.
- Servers through Node.js and other runtimes.
- Mobile and desktop application environments.

Example:

```javascript
const user = {
  name: "Alex",
  role: "Developer",
};

function greet(user) {
  return `Hello ${user.name}`;
}

console.log(greet(user));
```

JavaScript is:

- Dynamically typed.
- Prototype-based.
- Single-threaded at the language execution level.
- Event-driven.
- Supports synchronous and asynchronous programming.
- Supports functional and object-oriented programming styles.

**Interview follow-up:** Is JavaScript single-threaded?

JavaScript code in a typical execution context runs on one main thread, but runtimes can use background threads for I/O, timers, workers, and other operations.

## **2. Difference between **`var`**, **`let`**, and **`const`

| Feature                     | `var`       | `let`          | `const`        |
| --------------------------- | ----------- | -------------- | -------------- |
| Scope                       | Function    | Block          | Block          |
| Redeclaration in same scope | Yes         | No             | No             |
| Reassignment                | Yes         | Yes            | No             |
| Hoisted                     | Yes         | Yes            | Yes            |
| Access before declaration   | `undefined` | ReferenceError | ReferenceError |

Example:

```javascript
function example() {
  var a = 10;
  let b = 20;
  const c = 30;

  if (true) {
    var x = 100;
    let y = 200;
    const z = 300;
  }

  console.log(x); // 100
  // console.log(y); // ReferenceError
  // console.log(z); // ReferenceError
}

example();
```

**Important:** `const` prevents reassignment of the variable binding. It does not make objects immutable.

```javascript
const user = { name: "Alex" };

user.name = "John"; // Allowed

// user = {}; // TypeError
```

## **3. What is hoisting?**

Hoisting describes how declarations are processed before code execution within their scope.

```javascript
console.log(a); // undefined

var a = 10;
```

Conceptually, the declaration is processed before the assignment.

```javascript
var a;
console.log(a);
a = 10;
```

With `let` and `const`:

```javascript
console.log(value); // ReferenceError

let value = 10;
```

They are also hoisted, but remain inaccessible in the temporal dead zone (TDZ) until initialization.

Function declarations:

```javascript
greet();

function greet() {
  console.log("Hello");
}
```

Function expressions:

```javascript
// greet(); // TypeError if declared with var

var greet = function () {
  console.log("Hello");
};
```

**Senior interview point:** Function declarations and variable declarations have different initialization behavior. Don't explain hoisting simply as JavaScript physically moving source code.

## **4. What is scope?**

Scope determines where a variable can be accessed.

There are four commonly discussed types:

1. Global scope.
2. Function scope.
3. Block scope.
4. Module scope.

```javascript
const globalValue = 100;

function test() {
  const functionValue = 200;

  if (true) {
    const blockValue = 300;

    console.log(globalValue);
    console.log(functionValue);
    console.log(blockValue);
  }

  // console.log(blockValue); // ReferenceError
}
```

**Lexical scope:** A function can access variables from the scope in which it was defined.

```javascript
function outer() {
  const message = "Hello";

  function inner() {
    console.log(message);
  }

  inner();
}

outer();
```

## **5. What is a closure?**

A closure occurs when a function retains access to variables from its lexical environment, even after the outer function has finished executing.

```javascript
function createCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
```

The returned function retains access to `count`.

**Real-world use cases:**

- Private state.
- Function factories.
- Event handlers.
- Memoization.
- Debouncing and throttling.
- Module patterns.

**Interview follow-up:** Why does this work?

```javascript
function createFunctions() {
  const result = [];

  for (let i = 0; i < 3; i++) {
    result.push(() => i);
  }

  return result;
}

console.log(createFunctions().map((fn) => fn()));
// [0, 1, 2]
```

`let` creates a separate binding for each loop iteration.

With `var`, all three functions would share one function-scoped binding and return `3`.

## **6. What is the difference between **`==`** and **`===`**?**

`==` performs type coercion before comparison in many cases.

`===` compares without coercing types.

```javascript
console.log(5 == "5"); // true
console.log(5 === "5"); // false

console.log(null == undefined); // true
console.log(null === undefined); // false

console.log(false == 0); // true
console.log(false === 0); // false
```

Prefer `===` in application code unless coercion is explicitly intended.

## **7. Difference between **`null`** and **`undefined`

| `undefined`                                    | `null`                                     |
| ---------------------------------------------- | ------------------------------------------ |
| Usually means a value hasn't been assigned     | Represents an intentional absence of value |
| Default value of uninitialized local variables | Assigned explicitly                        |
| Type is `"undefined"`                          | `typeof null` returns `"object"`           |

```javascript
let a;

const b = null;

console.log(a); // undefined
console.log(b); // null
console.log(typeof a); // undefined
console.log(typeof b); // object
```

The `typeof null` result is a historical JavaScript behavior.

## **8. Primitive and reference types**

**Primitive types:**

- String
- Number
- Boolean
- Undefined
- Null
- Symbol
- BigInt

**Objects (reference types):**

- Objects
- Arrays
- Functions
- Dates
- Maps
- Sets

Example:

```javascript
let a = 10;
let b = a;

b = 20;

console.log(a); // 10
console.log(b); // 20
```

Object example:

```javascript
const user1 = { name: "Alex" };
const user2 = user1;

user2.name = "John";

console.log(user1.name); // John
```

Both variables refer to the same object.

## **9. What is the difference between shallow copy and deep copy?**

A shallow copy creates a new outer object but keeps nested object references.

```javascript
const original = {
  name: "Alex",
  address: {
    city: "Pune",
  },
};

const shallow = { ...original };

shallow.name = "John";
shallow.address.city = "Mumbai";

console.log(original.name); // Alex
console.log(original.address.city); // Mumbai
```

A deep copy creates independent nested structures for supported values.

```javascript
const deep = structuredClone(original);

deep.address.city = "Delhi";

console.log(original.address.city); // Mumbai
console.log(deep.address.city); // Delhi
```

`structuredClone()` supports many built-in data types, including circular references, but does not clone functions or preserve every custom prototype behavior.

## **10. Difference between **`slice()`** and **`splice()`

| `slice()`                      | `splice()`                 |
| ------------------------------ | -------------------------- |
| Does not mutate original array | Mutates original array     |
| Returns selected portion       | Returns removed elements   |
| Used to copy/extract           | Used to add/remove/replace |

```javascript
const arr = [10, 20, 30, 40];

console.log(arr.slice(1, 3)); // [20, 30]
console.log(arr); // [10, 20, 30, 40]

console.log(arr.splice(1, 2)); // [20, 30]
console.log(arr); // [10, 40]
```

Modern alternative:

```javascript
const numbers = [1, 2, 3, 4];

const updated = numbers.toSpliced(1, 2);

console.log(updated); // [1, 4]
console.log(numbers); // [1, 2, 3, 4]
```

## **11. Difference between **`map()`**, **`filter()`**, and **`reduce()`

```javascript
const numbers = [1, 2, 3, 4, 5];

// Transform every item
const doubled = numbers.map((num) => num * 2);

// Select matching items
const even = numbers.filter((num) => num % 2 === 0);

// Accumulate a result
const total = numbers.reduce((sum, num) => sum + num, 0);

console.log(doubled); // [2, 4, 6, 8, 10]
console.log(even); // [2, 4]
console.log(total); // 15
```

| Method     | Purpose    | Return    |
| ---------- | ---------- | --------- |
| `map()`    | Transform  | New array |
| `filter()` | Select     | New array |
| `reduce()` | Accumulate | Any value |

## **12. Difference between **`for...in`** and **`for...of`

`for...in` iterates over enumerable property keys.

`for...of` iterates over values from an iterable.

```javascript
const arr = ["a", "b", "c"];

for (const index in arr) {
  console.log(index);
}
// 0, 1, 2

for (const value of arr) {
  console.log(value);
}
// a, b, c
```

Use `for...of` for arrays, strings, Sets, Maps, and other iterables.

Use `for...in` when you specifically need enumerable object keys, and be aware of inherited enumerable properties.

## **13. What is **`this`** in JavaScript?**

`this` depends primarily on how a function is called, not simply where it is defined.

```javascript
const user = {
  name: "Alex",

  greet() {
    console.log(this.name);
  },
};

user.greet(); // Alex
```

Standalone regular function:

```javascript
function showThis() {
  console.log(this);
}

showThis();
```

In strict mode, `this` is `undefined` for a plain function call. In a browser's non-strict script, it may be the global object.

Arrow function:

```javascript
const user = {
  name: "Alex",

  greet: () => {
    console.log(this.name);
  },
};

user.greet();
```

An arrow function doesn't create its own `this`; it captures `this` lexically. It is generally not suitable as an object method when you need the object as `this`.

## **14. Difference between **`call()`**, **`apply()`**, and **`bind()`

All three allow explicit control over `this`.

```javascript
const user = {
  name: "Alex",
};

function greet(city, country) {
  return `${this.name} from ${city}, ${country}`;
}
```

**call()** — invokes immediately with individual arguments.

```javascript
console.log(greet.call(user, "Pune", "India"));
// Alex from Pune, India
```

**apply()** — invokes immediately with arguments in an array.

```javascript
console.log(greet.apply(user, ["Pune", "India"]));
// Alex from Pune, India
```

**bind()** — returns a new function with bound `this` and optionally preset arguments.

```javascript
const boundGreet = greet.bind(user, "Pune");

console.log(boundGreet("India"));
// Alex from Pune, India
```

| Method    | Executes immediately? | Arguments                    |
| --------- | --------------------- | ---------------------------- |
| `call()`  | Yes                   | Individual                   |
| `apply()` | Yes                   | Array-like                   |
| `bind()`  | No                    | Individual; returns function |

## **15. What is prototypal inheritance?**

JavaScript objects can inherit properties and methods from other objects through their prototype chain.

```javascript
const animal = {
  eat() {
    console.log("Eating");
  },
};

const dog = Object.create(animal);

dog.bark = function () {
  console.log("Barking");
};

dog.eat(); // Eating
dog.bark(); // Barking
```

Prototype chain:

```plaintext
dog
  |
  v
animal
  |
  v
Object.prototype
  |
  v
null
```

Check inheritance:

```javascript
console.log(Object.getPrototypeOf(dog) === animal); // true
console.log("eat" in dog); // true
console.log(Object.hasOwn(dog, "eat")); // false
```

## **16. Difference between **`Object.create()`** and **`{}`

```javascript
const obj1 = {};

const obj2 = Object.create(null);

const obj3 = Object.create({
  greet() {
    return "Hello";
  },
});
```

- `{}` creates an object inheriting from `Object.prototype`.
- `Object.create(null)` creates a dictionary-like object without a prototype.
- `Object.create(proto)` creates an object with the specified prototype.

A null-prototype object can be useful for dictionaries, but it doesn't have methods such as `toString()`.

## **17. Difference between **`Map`** and **`Object`

| Map                                | Object                           |
| ---------------------------------- | -------------------------------- |
| Keys can be any value              | Keys are strings or symbols      |
| Has `size`                         | No built-in size property        |
| Direct iteration                   | Not directly iterable            |
| Dedicated `set/get/delete`         | Property assignment/access       |
| Preserves insertion order          | Has defined property-order rules |
| Designed for key-value collections | General-purpose structured data  |

```javascript
const map = new Map();

const key = { id: 1 };

map.set(key, "User");

console.log(map.get(key)); // User
console.log(map.size); // 1
```

Objects are often a natural choice for records with known property names. Maps are useful for dynamic key-value collections.

## **18. Difference between **`Set`** and **`WeakSet`

**Set:**

```javascript
const set = new Set();

set.add(10);
set.add(20);
set.add(10);

console.log(set.size); // 2
```

**WeakSet:**

```javascript
const weakSet = new WeakSet();

const user = { name: "Alex" };

weakSet.add(user);

console.log(weakSet.has(user)); // true
```

| Set               | WeakSet                                                  |
| ----------------- | -------------------------------------------------------- |
| Holds any values  | Holds objects and non-registered symbols where supported |
| Iterable          | Not iterable                                             |
| Has `size`        | No `size`                                                |
| Strong references | Weak references                                          |
| Can be cleared    | No clear method                                          |

Weak collections don't keep their object keys alive solely because they are stored in the collection.

## **19. What is destructuring?**

Destructuring extracts values from arrays or properties from objects.

```javascript
const user = {
  name: "Alex",
  age: 25,
};

const { name, age } = user;

console.log(name, age);
```

Array destructuring:

```javascript
const numbers = [10, 20, 30];

const [first, second] = numbers;

console.log(first, second); // 10 20
```

Default values:

```javascript
const { role = "User" } = user;

console.log(role); // User
```

Renaming:

```javascript
const { name: userName } = user;

console.log(userName); // Alex
```

## **20. What are spread and rest operators?**

Both use `...`, but their purposes differ.

**Spread expands values:**

```javascript
const a = [1, 2];
const b = [3, 4];

const combined = [...a, ...b];

console.log(combined); // [1, 2, 3, 4]
```

**Rest collects values:**

```javascript
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(10, 20, 30)); // 60
```

Object spread:

```javascript
const user = { name: "Alex", age: 25 };

const updatedUser = {
  ...user,
  age: 26,
};
```

Remember that spread performs a shallow copy.

## **21. What are template literals?**

Template literals use backticks and support interpolation and multiline strings.

```javascript
const name = "Alex";
const age = 25;

const message = `My name is ${name} and I am ${age} years old.`;

console.log(message);
```

They can also create multiline strings and tagged templates.

## **22. What are optional chaining and nullish coalescing?**

**Optional chaining (**`?.`**)** safely accesses nested properties.

```javascript
const user = {
  profile: {
    address: {
      city: "Pune",
    },
  },
};

console.log(user.profile?.address?.city); // Pune
console.log(user.account?.number); // undefined
```

**Nullish coalescing (**`??`**)** uses the fallback only when the left side is `null` or `undefined`.

```javascript
const count = 0;

console.log(count || 10); // 10
console.log(count ?? 10); // 0
```

This difference is important when zero, false, or an empty string is a valid value.

## **23. Difference between **`||`** and **`??`

\| `||` | `??` |\
\|---|---|\
\| Uses fallback for any falsy value | Uses fallback only for null/undefined |\
\| `0`, `false`, `""` trigger fallback | They are preserved |

```javascript
console.log("" || "Default"); // Default
console.log("" ?? "Default"); // ""

console.log(false || true); // true
console.log(false ?? true); // false
```

## **24. What is JSON?**

JSON stands for JavaScript Object Notation. It is a text format for exchanging structured data.

```javascript
const user = {
  name: "Alex",
  age: 25,
};

const json = JSON.stringify(user);

console.log(json);
// {"name":"Alex","age":25}

const parsed = JSON.parse(json);

console.log(parsed.name); // Alex
```

Important differences:

- JSON property names and strings use double quotes.
- JSON doesn't support functions, `undefined`, Symbols, or BigInt.
- JSON does not preserve object prototypes.
- `JSON.stringify()` omits certain object properties whose values are `undefined`, functions, or Symbols.
- Invalid JSON causes `JSON.parse()` to throw.

Safe parsing:

```javascript
function safeParse(json) {
  try {
    return JSON.parse(json);
  } catch {
    return null;
  }
}
```

## **25. What are higher-order functions?**

A higher-order function accepts another function as an argument, returns a function, or both.

```javascript
function calculate(a, b, operation) {
  return operation(a, b);
}

const add = (a, b) => a + b;

console.log(calculate(10, 20, add)); // 30
```

Examples in JavaScript:

- `map()`
- `filter()`
- `reduce()`
- `sort()`
- `setTimeout()`

A common React example is a higher-order component (HOC), which receives a component and returns an enhanced component.

## **26. What is a pure function?**

A pure function:

1. Returns the same output for the same input.
2. Has no observable side effects.

```javascript
function add(a, b) {
  return a + b;
}
```

Impure example:

```javascript
let total = 0;

function addToTotal(value) {
  total += value;
  return total;
}
```

Pure functions are easier to test, reason about, reuse, and optimize.

## **27. What is immutability?**

Immutability means not modifying existing data directly; instead, create updated values.

```javascript
const user = {
  name: "Alex",
  age: 25,
};

const updatedUser = {
  ...user,
  age: 26,
};

console.log(user.age); // 25
console.log(updatedUser.age); // 26
```

Array example:

```javascript
const numbers = [1, 2, 3];

const updated = [...numbers, 4];

console.log(numbers); // [1, 2, 3]
console.log(updated); // [1, 2, 3, 4]
```

This is especially important in React state management because React relies on state identity comparisons to detect changes.

## **28. What is event delegation?**

Event delegation attaches one listener to a common parent instead of adding listeners to every child.

```html
<ul id="users">
  <li data-id="1">Alex</li>
  <li data-id="2">John</li>
  <li data-id="3">Sam</li>
</ul>
```

```javascript
const users = document.getElementById("users");

users.addEventListener("click", (event) => {
  const item = event.target.closest("li[data-id]");

  if (!item || !users.contains(item)) return;

  console.log("Selected:", item.dataset.id);
});
```

Advantages:

- Fewer event listeners.
- Supports dynamically created children.
- Centralized event handling.

