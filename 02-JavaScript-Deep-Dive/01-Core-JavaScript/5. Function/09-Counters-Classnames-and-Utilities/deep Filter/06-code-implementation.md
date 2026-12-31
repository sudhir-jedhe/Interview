Sure! Here's the code you've provided along with an example usage. The `filter` function filters out values in a collection based on a callback function, and it supports nested objects as well.

### Code Implementation

```javascript
// DO NOT CHANGE FUNCTION NAMES

function filter(collection, callback) {
  // DO NOT REMOVE
  "use strict";

  if (!collection || typeof collection !== "object") throw new TypeError();

  return (function free(part) {
    const obj = {};

    // Iterating over the properties of the object
    for (const key in part) {
      // If the value is an object, recurse
      if (typeof part[key] === "object") {
        const yes = free(part[key]);

        // If the nested object is not empty, keep the key
        if (yes !== undefined && Object.keys(yes).length > 0) obj[key] = yes;
      } else if (callback(part[key])) {
        // If the value passes the callback function, keep the key
        obj[key] = part[key];
      }
    }

    return obj;
  })(collection);
}

// Example Usage:

const collection = {
  name: "John",
  age: 30,
  address: {
    city: "New York",
    country: "USA",
    postalCode: null,
  },
  hobbies: ["reading", "gaming"],
  job: null,
};

// Callback function to filter out null values
const callback = (value) => value !== null;

const filteredCollection = filter(collection, callback);

console.log(filteredCollection);
```

### Explanation

1. **Function Overview**:
   - The `filter` function accepts a `collection` (object) and a `callback` function.
   - It recursively filters the properties of the object using a helper function `free` to go through the properties of the object.
   - If the value of a property is an object, the function calls itself recursively to process nested objects.
   - If the value passes the condition defined in the callback function, it is kept in the result.

2. **Validation**:
   - The function checks if the `collection` is provided and if it's an object.
   - If not, it throws a `TypeError`.

3. **Recursion**:
   - The `free` function is responsible for iterating over the object's properties and recursively processing nested objects.
   - If a property is an object, the function calls itself again (`free(part[key])`) to filter nested properties.
   - After filtering, if the nested object is not empty, it gets included in the result.

4. **Callback**:
   - The `callback` function is used to determine if a value should be included in the result. In this case, the callback filters out `null` values.

### Example Usage

```javascript
const collection = {
  name: "John",
  age: 30,
  address: {
    city: "New York",
    country: "USA",
    postalCode: null,
  },
  hobbies: ["reading", "gaming"],
  job: null,
};

const callback = (value) => value !== null;

const filteredCollection = filter(collection, callback);

console.log(filteredCollection);
```

<details><summary>Show Output</summary>


```javascript
{
  name: "John",
  age: 30,
  address: {
    city: "New York",
    country: "USA"
  },
  hobbies: ["reading", "gaming"]
}
```


</details>

### Summary

- The `filter` function works recursively to handle nested objects.
- It filters out any properties based on the provided `callback` function, ensuring that only the values that pass the condition are retained.
- In the example, the `callback` removes `null` values, so the result doesn't include keys with `null` values.

*******************************

# **Recursive Filter Function — Implementation 2**

This is another implementation of the custom recursive `filter()` problem. It is shorter than your previous implementation, but it has several important JavaScript bugs.

The most important issues are:

1. `typeof null === "object"` causes recursion into `null`.
2. Arrays are treated as ordinary objects.
3. `for...in` can iterate over inherited enumerable properties.
4. The callback is not validated.
5. Empty nested objects are removed, but the behavior for arrays and special objects is not handled correctly.

Let's understand it step by step.

## **1. Understanding the original code**

```javascript
function filter(collection, callback) {
  "use strict";

  if (!collection || typeof collection !== "object") {
    throw new TypeError();
  }

  return (function free(part) {
    const obj = {};

    for (const key in part) {
      if (typeof part[key] === "object") {
        const yes = free(part[key]);

        if (
          yes !== undefined &&
          Object.keys(yes).length > 0
        ) {
          obj[key] = yes;
        }
      } else if (callback(part[key])) {
        obj[key] = part[key];
      }
    }

    return obj;
  })(collection);
}
```

### **A. Immediately invoked function expression (IIFE)**

```javascript
return (function free(part) {
  // Recursive logic
})(collection);
```

This is an IIFE: an Immediately Invoked Function Expression.

It means:

- Define a function named `free`.
- Immediately execute it.
- Pass `collection` as its argument.
- Return the result.

The function `free()` can call itself recursively to process nested objects.

### **B. **`for...in`** loop**

```javascript
for (const key in part) {
  // ...
}
```

This iterates over enumerable string properties, including inherited enumerable properties.

For filtering an object's own properties, prefer:

```javascript
for (const key of Object.keys(part)) {
  // ...
}
```

Or:

```javascript
for (const [key, value] of Object.entries(part)) {
  // ...
}
```

### **C. Recursive condition**

```javascript
if (typeof part[key] === "object") {
  const yes = free(part[key]);
}
```

This is the biggest issue.

Consider:

```javascript
const data = {
  name: "John",
  age: 30,
  job: null
};
```

For `job`:

```javascript
typeof null === "object"; // true
```

So the implementation calls:

```javascript
free(null);
```

Then `for...in` is executed on `null`. In strict mode, this causes a `TypeError`.

### **D. Array handling**

Consider:

```javascript
const data = {
  hobbies: ["reading", "gaming"]
};
```

Arrays are objects, so the code recursively processes their numeric indexes.

The output becomes:

```javascript
{
  hobbies: {
    "0": "reading",
    "1": "gaming"
  }
}
```

This is incorrect if the intention is to preserve the original array structure.

## **2. Corrected implementation**

This version preserves arrays, recursively processes nested plain objects, validates inputs, and avoids inherited properties.

```javascript
function filter(collection, callback) {
  "use strict";

  if (
    collection === null ||
    typeof collection !== "object" ||
    Array.isArray(collection)
  ) {
    throw new TypeError("Collection must be an object");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const REMOVE = Symbol("REMOVE");

  function isPlainObject(value) {
    if (value === null || typeof value !== "object") {
      return false;
    }

    const prototype = Object.getPrototypeOf(value);

    return (
      prototype === Object.prototype ||
      prototype === null
    );
  }

  function free(part, key, parent) {
    if (Array.isArray(part)) {
      const result = [];

      part.forEach((value, index) => {
        const filteredValue = free(value, index, part);

        if (filteredValue !== REMOVE) {
          result.push(filteredValue);
        }
      });

      return result.length ? result : REMOVE;
    }

    if (isPlainObject(part)) {
      const result = {};

      for (const [childKey, value] of Object.entries(part)) {
        const filteredValue = free(value, childKey, part);

        if (filteredValue !== REMOVE) {
          Object.defineProperty(result, childKey, {
            value: filteredValue,
            enumerable: true,
            writable: true,
            configurable: true
          });
        }
      }

      return Object.keys(result).length ? result : REMOVE;
    }

    return callback(part, key, parent) ? part : REMOVE;
  }

  const result = free(collection);

  return result === REMOVE ? {} : result;
}
```

### **Example**

```javascript
const collection = {
  name: "John",
  age: 30,
  address: {
    city: "New York",
    country: "USA",
    postalCode: null
  },
  hobbies: ["reading", null, "gaming"],
  job: null
};

const result = filter(
  collection,
  value => value !== null
);

console.log(result);
```

Output:

```javascript
{
  name: "John",
  age: 30,
  address: {
    city: "New York",
    country: "USA"
  },
  hobbies: ["reading", "gaming"]
}
```

This implementation also uses a `Symbol` as a removal marker so that a legitimate `undefined` value can be retained if the callback accepts it.

## **3. Difference between Implementation 1 and Implementation 2**

| Feature                      | Implementation 1               | Implementation 2       |
| ---------------------------- | ------------------------------ | ---------------------- |
| Recursion                    | Named helper function          | IIFE with named helper |
| Iteration                    | `Object.entries()`             | `for...in`             |
| Handles `null`               | No, without correction         | No                     |
| Handles arrays               | Incorrectly without correction | Incorrectly            |
| Callback validation          | Yes                            | No                     |
| Inherited properties         | Excluded                       | Included               |
| Removes empty nested objects | Yes                            | Yes                    |
| Preserves original object    | Yes                            | Yes                    |

**Which is better?**

Implementation 1 is a better starting point because it validates the callback and uses `Object.entries()`. Implementation 2 demonstrates an IIFE-based recursive approach, but it needs the same edge-case corrections.

## **4. Important interview questions**

**Q1. What is the difference between **`for...in`** and **`for...of`**?**

| `for...in`                                  | `for...of`                                   |
| ------------------------------------------- | -------------------------------------------- |
| Iterates over enumerable property keys      | Iterates over iterable values                |
| Works with objects                          | Works with arrays, strings, Maps, Sets, etc. |
| Can include inherited enumerable properties | Does not iterate object properties           |

Example:

```javascript
const arr = ["A", "B", "C"];

for (const index in arr) {
  console.log(index);
}

// 0, 1, 2

for (const value of arr) {
  console.log(value);
}

// A, B, C
```

**Q2. What is an IIFE?**

An Immediately Invoked Function Expression is a function that executes immediately after it is defined.

```javascript
(function () {
  console.log("Executed immediately");
})();
```

**Q3. Why use recursion?**

Because nested objects can have different levels of depth. Recursion allows the same logic to process every nested level without knowing the depth beforehand.

**Q4. Why use **`Object.entries()`** instead of **`for...in`**?**

`Object.entries()` processes only an object's own enumerable string-keyed properties, whereas `for...in` also includes inherited enumerable properties.

**Q5. What is the time complexity?**

For `n` total properties and array elements, the expected time complexity is O(n), excluding callback execution. The output requires O(n) space, with additional recursion stack space proportional to nesting depth.

## **5. Senior-level practice scenarios**

Try modifying this recursive filter to support:

1. Remove `null`, `undefined`, and empty strings.
2. Remove empty objects but preserve empty arrays.
3. Filter only numeric values greater than 100.
4. Preserve `Date` objects without recursively processing them.
5. Support nested arrays containing objects.
6. Handle circular references using `WeakMap`.
7. Support a callback receiving `(value, key, parent)`.

**Interview tip:** When asked to implement a recursive utility, first clarify whether arrays, dates, functions, `null`, empty objects, and inherited properties should be supported. These requirements can change the implementation significantly.

To support all seven requirements, we can build a **recursive deep-filter function** that handles plain objects, arrays, primitive values, dates, and circular references.

The key idea is to use:

- `Array.isArray()` to identify arrays.
- A plain-object check to avoid recursively processing special objects.
- `WeakMap` to track already-processed objects and preserve circular references.
- A `Symbol` sentinel to distinguish removed values from valid `undefined` values.
- A callback `(value, key, parent)` to apply custom filtering rules.

## **1. Complete implementation**

The default filtering rules will be:

| Value               | Behavior                   |
| ------------------- | -------------------------- |
| `null`              | Remove                     |
| `undefined`         | Remove                     |
| `""`                | Remove                     |
| Number `<= 100`     | Remove                     |
| Number `> 100`      | Keep                       |
| Non-empty string    | Keep                       |
| Boolean             | Keep                       |
| Empty object `{}`   | Remove                     |
| Empty array `[]`    | Preserve                   |
| `Date` object       | Preserve without recursion |
| Nested arrays       | Recursively process        |
| Circular references | Preserve using `WeakMap`   |

```javascript
function deepFilter(collection, callback = defaultFilter) {
  if (
    collection === null ||
    typeof collection !== "object"
  ) {
    throw new TypeError("Collection must be an object or array");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const visited = new WeakMap();
  const REMOVE = Symbol("REMOVE");

  function defaultFilter(value, key, parent) {
    if (
      value === null ||
      value === undefined ||
      value === ""
    ) {
      return false;
    }

    if (typeof value === "number") {
      return value > 100;
    }

    return true;
  }

  function isPlainObject(value) {
    if (
      value === null ||
      typeof value !== "object"
    ) {
      return false;
    }

    const prototype = Object.getPrototypeOf(value);

    return (
      prototype === Object.prototype ||
      prototype === null
    );
  }

  function filterRecursive(value, key, parent) {
    // 1. Remove null, undefined and empty strings
    if (
      value === null ||
      value === undefined ||
      value === ""
    ) {
      return REMOVE;
    }

    // 2. Preserve Date objects without recursion
    if (value instanceof Date) {
      return value;
    }

    // 3. Process arrays
    if (Array.isArray(value)) {
      // Handle circular references
      if (visited.has(value)) {
        return visited.get(value);
      }

      const result = [];

      // Store before recursion to handle circular references
      visited.set(value, result);

      for (let i = 0; i < value.length; i++) {
        const filteredValue = filterRecursive(
          value[i],
          i,
          value
        );

        if (filteredValue !== REMOVE) {
          result.push(filteredValue);
        }
      }

      // Preserve empty arrays
      return result;
    }

    // 4. Process plain objects
    if (isPlainObject(value)) {
      // Handle circular references
      if (visited.has(value)) {
        return visited.get(value);
      }

      const result = {};

      // Store before recursion
      visited.set(value, result);

      for (const [childKey, childValue] of Object.entries(value)) {
        const filteredValue = filterRecursive(
          childValue,
          childKey,
          value
        );

        if (filteredValue !== REMOVE) {
          Object.defineProperty(result, childKey, {
            value: filteredValue,
            enumerable: true,
            writable: true,
            configurable: true
          });
        }
      }

      // Remove empty objects
      if (Object.keys(result).length === 0) {
        return REMOVE;
      }

      return result;
    }

    // 5. Apply callback to primitive and other atomic values
    return callback(value, key, parent)
      ? value
      : REMOVE;
  }

  const result = filterRecursive(collection, null, null);

  return result === REMOVE
    ? Array.isArray(collection)
      ? []
      : {}
    : result;
}
```

## **2. Example input**

```javascript
const data = {
  name: "Sudhir",
  age: 35,
  salary: 150000,

  score: 90,
  bonus: 500,

  emptyString: "",
  nullValue: null,
  undefinedValue: undefined,

  address: {
    city: "Pune",
    pincode: 411001,
    landmark: null
  },

  emptyObject: {},

  emptyArray: [],

  skills: [
    "React",
    "JavaScript",
    "",
    null,
    150,
    50,
    {
      name: "Node.js",
      experience: 120,
      invalid: null
    },
    [
      200,
      80,
      {
        project: "Banking",
        budget: 500
      }
    ]
  ],

  joiningDate: new Date("2020-01-01")
};
```

## **3. Execute the function**

```javascript
const result = deepFilter(data);

console.log(result);
```

Expected result:

```javascript
{
  name: "Sudhir",
  age: 35,
  salary: 150000,
  bonus: 500,

  address: {
    city: "Pune",
    pincode: 411001
  },

  emptyArray: [],

  skills: [
    "React",
    "JavaScript",
    150,
    {
      experience: 120
    },
    [
      200,
      {
        budget: 500
      }
    ]
  ],

  joiningDate: Date
}
```

**Important:** The default callback removes numbers less than or equal to 100, but retains non-empty strings and booleans. Empty objects are removed after their children are processed. Empty arrays are preserved.

## **4. Circular reference example**

Consider an object that references itself.

```javascript
const employee = {
  name: "Sudhir",
  salary: 150000
};

employee.manager = employee;

const result = deepFilter(employee);

console.log(result.name); // "Sudhir"
console.log(result.salary); // 150000

console.log(result.manager === result); // true
```

Why does this work?

The important logic is:

```javascript
if (visited.has(value)) {
  return visited.get(value);
}

const result = {};

visited.set(value, result);
```

Execution:

1. The employee object is encountered.
2. A new result object is created.
3. The original object and result object are stored in `WeakMap`.
4. The `manager` property points back to the original employee object.
5. `WeakMap` recognizes that the object was already processed.
6. It returns the previously created result object.

Therefore, the circular relationship is preserved without infinite recursion.

## **5. Custom callback: **`(value, key, parent)`

You can override the default filtering logic.

For example, retain numbers greater than 500 instead of 100:

```javascript
const result = deepFilter(data, (value, key, parent) => {
  if (typeof value === "number") {
    return value > 500;
  }

  return true;
});
```

Another example: remove a particular property based on its key.

```javascript
const result = deepFilter(data, (value, key, parent) => {
  if (key === "salary") {
    return false;
  }

  if (typeof value === "number") {
    return value > 100;
  }

  return true;
});
```

The callback receives:

| Parameter | Meaning                              |
| --------- | ------------------------------------ |
| `value`   | Current primitive or atomic value    |
| `key`     | Current property name or array index |
| `parent`  | Original parent object or array      |

**Note:** In this implementation, the callback is applied to primitive and other atomic values, not to arrays or plain objects. Dates are preserved without invoking the callback.

## **6. Important senior-level interview concepts**

| Concept                   | Why it matters                                       |
| ------------------------- | ---------------------------------------------------- |
| Recursion                 | Processes nested objects and arrays                  |
| `WeakMap`                 | Prevents infinite recursion from circular references |
| `Array.isArray()`         | Differentiates arrays from objects                   |
| `Object.getPrototypeOf()` | Identifies plain objects                             |
| `Object.entries()`        | Iterates over own enumerable string-keyed properties |
| `Symbol()`                | Provides a unique removal marker                     |
| `Object.defineProperty()` | Safely creates properties, including `__proto__`     |
| `instanceof Date`         | Prevents dates from being treated as normal objects  |

### **Important edge cases to discuss in an interview**

1. **Circular references:** This implementation preserves circular references.
2. **Shared references:** If two properties reference the same object, the output properties reference the same cloned object.
3. **Empty circular objects:** An object containing only a self-reference is retained because its circular property remains in the result.
4. **Invalid dates:** Invalid `Date` objects are also preserved.
5. **Sparse arrays:** This implementation compacts arrays by pushing retained elements, so original indexes are not preserved.
6. **Special objects:** `Map`, `Set`, `RegExp`, and class instances are treated as atomic values and passed to the callback rather than recursively traversed.

## **7. Interview questions to practice**

1. Why do we need `WeakMap` instead of a normal object?
2. Why must we store the cloned object in `WeakMap` before recursion?
3. What happens if we store the object after processing its children?
4. How do you preserve circular references?
5. What is the difference between `Array.isArray()` and `typeof`?
6. Why does `typeof null` return `"object"`?
7. Why use a `Symbol` instead of `undefined` as a removal marker?
8. How would you preserve original array indexes?
9. How would you support `Map`, `Set`, and class instances?
10. What is the time and space complexity?

**Complexity:**

- Time: \\(O(n)\\), assuming each object or array is processed once.
- Space: \\(O(n)\\) for the output and `WeakMap`.
- Recursion stack: \\(O(d)\\), where \\(d\\) is the maximum nesting depth.

**Senior interview takeaway:** The challenging part is not writing recursive filtering. It is defining the behavior for arrays, special objects, empty containers, shared references, and circular references before implementing the recursion.

# **10 Senior JavaScript Interview Questions: Recursive Utilities**

These questions test your understanding of recursion, object references, JavaScript data types, memory management, and deep cloning.

## **1. Why do we need **`WeakMap`** instead of a normal object?**

<details><summary>Show Answer</summary>


We use `WeakMap` to track objects that have already been processed during recursive traversal.

It provides three important benefits:

1. Object references can be used directly as keys.
2. It prevents infinite recursion when circular references exist.
3. It does not strongly retain its object keys, so those keys can be garbage-collected when otherwise unreachable.

**Using a normal object:**

```javascript
const visited = {};

const obj = { name: "Sudhir" };

visited[obj] = true;

console.log(visited);
// { "[object Object]": true }
```

Problem: Normal object keys are converted to property keys, usually strings or symbols. Different objects can produce the same string key.

**Using WeakMap:**

```javascript
const visited = new WeakMap();

const obj1 = { name: "Sudhir" };
const obj2 = { name: "Rahul" };

visited.set(obj1, true);
visited.set(obj2, true);

console.log(visited.has(obj1)); // true
console.log(visited.has(obj2)); // true
```

Each object is tracked by its identity.

**Interview takeaway:** `WeakMap` is useful when tracking object references without creating unnecessary strong references that could prevent garbage collection.


</details>

## **2. Why must we store the cloned object in **`WeakMap`** before recursion?**

<details><summary>Show Answer</summary>


Because the object might reference itself or another object that eventually references it.

We must register the cloned object before processing its children.

**Correct implementation:**

```javascript
function deepClone(obj, visited = new WeakMap()) {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  if (visited.has(obj)) {
    return visited.get(obj);
  }

  const clone = Array.isArray(obj) ? [] : {};

  // Store before recursion
  visited.set(obj, clone);

  for (const key of Object.keys(obj)) {
    clone[key] = deepClone(obj[key], visited);
  }

  return clone;
}
```

Consider:

```javascript
const employee = {
  name: "Sudhir"
};

employee.manager = employee;

const cloned = deepClone(employee);

console.log(cloned.manager === cloned); // true
```

**Execution flow:**

1. The original employee object is received.
2. A new clone is created.
3. The original object and clone are registered in `WeakMap`.
4. The `manager` property is processed.
5. The manager points to the original employee object.
6. `WeakMap` finds the existing clone and returns it.
7. The circular reference is preserved.

**Interview takeaway:** Register the clone before recursion so that recursive references can find and reuse it.


</details>

## **3. What happens if we store the object after processing its children?**

<details><summary>Show Answer</summary>


The implementation can enter infinite recursion and eventually throw a `RangeError: Maximum call stack size exceeded`.

**Incorrect implementation:**

```javascript
function deepClone(obj, visited = new WeakMap()) {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  const clone = {};

  for (const key of Object.keys(obj)) {
    clone[key] = deepClone(obj[key], visited);
  }

  // Too late!
  visited.set(obj, clone);

  return clone;
}
```

Test:

```javascript
const employee = {
  name: "Sudhir"
};

employee.manager = employee;

deepClone(employee);
```

**Why does it fail?**

```plaintext
employee
   |
   v
Process manager
   |
   v
employee
   |
   v
Process manager
   |
   v
employee
   |
   v
Infinite recursion
```

The `WeakMap` does not contain the object when its child is processed.

**Correct sequence:**

```plaintext
Create clone
    |
    v
Store original -> clone in WeakMap
    |
    v
Process children recursively
    |
    v
Return clone
```


</details>

## **4. How do you preserve circular references?**

<details><summary>Show Answer</summary>


Use a `WeakMap` to maintain a mapping between original objects and their corresponding cloned objects.

```javascript
function deepClone(value, visited = new WeakMap()) {
  if (value === null || typeof value !== "object") {
    return value;
  }

  if (visited.has(value)) {
    return visited.get(value);
  }

  const clone = Array.isArray(value) ? [] : {};

  visited.set(value, clone);

  for (const key of Object.keys(value)) {
    clone[key] = deepClone(value[key], visited);
  }

  return clone;
}
```

**Example:**

```javascript
const user = {
  name: "Sudhir"
};

const address = {
  city: "Pune",
  user
};

user.address = address;

const clonedUser = deepClone(user);

console.log(clonedUser !== user); // true

console.log(
  clonedUser.address.user === clonedUser
); // true
```

This also preserves shared references.

```javascript
const shared = { city: "Pune" };

const data = {
  home: shared,
  office: shared
};

const cloned = deepClone(data);

console.log(cloned.home === cloned.office); // true
console.log(cloned.home !== shared); // true
```

**Important distinction:**

- Circular reference: an object eventually points back to itself.
- Shared reference: multiple properties point to the same object.

A `WeakMap` handles both.


</details>

## **5. What is the difference between **`Array.isArray()`** and **`typeof`**?**

<details><summary>Show Answer</summary>


`typeof` identifies broad JavaScript types, whereas `Array.isArray()` specifically checks whether a value is an array.

| Value        | `typeof`     | `Array.isArray()` |
| ------------ | ------------ | ----------------- |
| `{}`         | `"object"`   | `false`           |
| `[]`         | `"object"`   | `true`            |
| `null`       | `"object"`   | `false`           |
| `"Hello"`    | `"string"`   | `false`           |
| `100`        | `"number"`   | `false`           |
| `new Date()` | `"object"`   | `false`           |
| `() => {}`   | `"function"` | `false`           |

Example:

```javascript
const data = [10, 20, 30];

console.log(typeof data); // "object"

console.log(Array.isArray(data)); // true
```

**Why is this important in recursive utilities?**

Arrays and plain objects often require different processing.

```javascript
if (Array.isArray(value)) {
  // Process array
} else if (isPlainObject(value)) {
  // Process plain object
}
```

This prevents arrays from accidentally becoming objects with numeric keys.


</details>

## **6. Why does **`typeof null`** return **`"object"`**?**

<details><summary>Show Answer</summary>


This is a historical JavaScript behavior dating back to the language's early implementation.

It is a long-standing compatibility quirk and has not been changed because doing so could break existing JavaScript code.

```javascript
console.log(typeof null); // "object"
```

Therefore, never rely only on `typeof` to identify objects.

**Incorrect:**

```javascript
if (typeof value === "object") {
  Object.keys(value);
}
```

This can fail when `value` is `null`.

**Correct:**

```javascript
if (
  value !== null &&
  typeof value === "object"
) {
  console.log(Object.keys(value));
}
```

Or use a plain-object check:

```javascript
function isPlainObject(value) {
  if (value === null || typeof value !== "object") {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);

  return (
    prototype === Object.prototype ||
    prototype === null
  );
}
```

**Interview takeaway:** Always handle `null` explicitly before recursively processing objects.


</details>

## **7. Why use a **`Symbol`** instead of **`undefined`** as a removal marker?**

<details><summary>Show Answer</summary>


Because `undefined` can be a legitimate value in JavaScript.

Suppose the callback allows `undefined` to remain in the output.

If we use `undefined` to represent removal, we cannot distinguish between:

- A value that should be preserved.
- A value that should be removed.

**Problematic implementation:**

```javascript
function filterValue(value) {
  if (value === null) {
    return undefined;
  }

  return value;
}
```

Now consider:

```javascript
const value = undefined;
```

Is it a valid value or a removal instruction? The implementation cannot distinguish the two.

**Better implementation:**

```javascript
const REMOVE = Symbol("REMOVE");

function filterValue(value) {
  if (value === null) {
    return REMOVE;
  }

  return value;
}
```

Usage:

```javascript
const result = filterValue(null);

if (result === REMOVE) {
  console.log("Remove this value");
}
```

A `Symbol` provides a unique marker that cannot accidentally collide with normal application data.

**Interview takeaway:** Use a unique sentinel value when a function needs to distinguish a valid value from a control instruction.


</details>

## **8. How would you preserve original array indexes?**

<details><summary>Show Answer</summary>


The `push()` method compacts an array by assigning consecutive indexes.

For example:

```javascript
const input = [10, null, 200, undefined, 300];

const result = [];

input.forEach((value) => {
  if (value !== null && value !== undefined) {
    result.push(value);
  }
});

console.log(result);
// [10, 200, 300]
```

The original indexes are changed.

If we want to preserve the original indexes, assign values using their original index instead.

```javascript
function filterArrayPreserveIndexes(array) {
  const result = [];

  array.forEach((value, index) => {
    if (value !== null && value !== undefined) {
      result[index] = value;
    }
  });

  return result;
}
```

Example:

```javascript
const input = [10, null, 200, undefined, 300];

const result = filterArrayPreserveIndexes(input);

console.log(result);
// [10, empty, 200, empty, 300]

console.log(result.length); // 5

console.log(1 in result); // false
```

The removed positions become sparse array slots.

**Two possible approaches:**

| Approach                | Result                         | Behavior          |
| ----------------------- | ------------------------------ | ----------------- |
| `push()`                | `[10, 200, 300]`               | Compacts indexes  |
| `result[index] = value` | `[10, empty, 200, empty, 300]` | Preserves indexes |

**Interview takeaway:** Clarify whether the requirement is to remove array elements or preserve their original positions.


</details>

## **9. How would you support **`Map`**, **`Set`**, and class instances?**

<details><summary>Show Answer</summary>


We need to identify each data structure separately and implement its cloning or traversal behavior.

Treating every object as a plain object is incorrect because special objects have internal data that ordinary property iteration does not capture.


</details>

### **A. Support **`Map`

A `Map` stores key-value pairs.

```javascript
const map = new Map();

map.set("name", "Sudhir");
map.set("salary", 150000);
```

Implementation:

```javascript
function cloneMap(map, visited) {
  const result = new Map();

  visited.set(map, result);

  for (const [key, value] of map) {
    result.set(
      deepClone(key, visited),
      deepClone(value, visited)
    );
  }

  return result;
}
```

### **B. Support **`Set`

A `Set` stores unique values.

```javascript
const set = new Set([100, 200, 300]);
```

Implementation:

```javascript
function cloneSet(set, visited) {
  const result = new Set();

  visited.set(set, result);

  for (const value of set) {
    result.add(deepClone(value, visited));
  }

  return result;
}
```

### **C. Support class instances**

Consider:

```javascript
class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }

  getDetails() {
    return `${this.name}: ${this.salary}`;
  }
}
```

A class instance has a prototype containing its methods.

If we clone it into `{}`, the cloned object loses its class prototype.

One possible strategy for simple classes:

```javascript
function cloneClassInstance(instance, visited) {
  const result = Object.create(
    Object.getPrototypeOf(instance)
  );

  visited.set(instance, result);

  for (const key of Object.keys(instance)) {
    result[key] = deepClone(instance[key], visited);
  }

  return result;
}
```

This preserves the prototype, but it does not necessarily reproduce private fields, internal slots, constructor invariants, or non-enumerable properties.

### **D. Combined example**

A more complete clone implementation for these common types:

```javascript
function deepClone(value, visited = new WeakMap()) {
  if (value === null || typeof value !== "object") {
    return value;
  }

  if (visited.has(value)) {
    return visited.get(value);
  }

  // Date
  if (value instanceof Date) {
    const result = new Date(value.getTime());
    visited.set(value, result);
    return result;
  }

  // Map
  if (value instanceof Map) {
    const result = new Map();
    visited.set(value, result);

    for (const [key, val] of value) {
      result.set(
        deepClone(key, visited),
        deepClone(val, visited)
      );
    }

    return result;
  }

  // Set
  if (value instanceof Set) {
    const result = new Set();
    visited.set(value, result);

    for (const item of value) {
      result.add(deepClone(item, visited));
    }

    return result;
  }

  // Array
  if (Array.isArray(value)) {
    const result = [];
    visited.set(value, result);

    for (const item of value) {
      result.push(deepClone(item, visited));
    }

    return result;
  }

  // Plain objects and simple class instances
  const result = Object.create(
    Object.getPrototypeOf(value)
  );

  visited.set(value, result);

  for (const key of Object.keys(value)) {
    result[key] = deepClone(value[key], visited);
  }

  return result;
}
```

**Important limitations:**

This is an educational deep-clone implementation, not a complete replacement for a production cloning library.

- It does not preserve symbol-keyed or non-enumerable properties.
- It does not correctly handle all property descriptors or getters/setters.
- It does not support private class fields or every built-in type.
- Functions are returned by reference because they are not objects according to the `typeof value === "object"` check.
- Typed arrays, `RegExp`, `ArrayBuffer`, `DataView`, and other special types need additional handling.
- Cross-realm `instanceof` checks can fail.

For supported structured data, native `structuredClone()` is often a better option. It supports circular references, `Map`, `Set`, dates, and many other built-in data types, but does not clone functions or arbitrary custom class prototypes.

## **10. What is the time and space complexity?**

<details><summary>Show Answer</summary>


For a recursive utility that processes each unique object or array once using a `WeakMap`:

| Complexity      | Explanation |
| --------------- | ----------- |
| Time            | \\(O(n)\\)  |
| Output space    | \\(O(n)\\)  |
| WeakMap space   | \\(O(n)\\)  |
| Recursion stack | \\(O(d)\\)  |

Where:

- `n` = total number of unique objects, arrays, and values processed.
- `d` = maximum nesting depth.

**Example:**

```javascript
const data = {
  user: {
    name: "Sudhir",
    address: {
      city: "Pune"
    }
  }
};
```

The recursive depth is approximately 3 object levels.

For circular references:

```javascript
const obj = {
  name: "Sudhir"
};

obj.self = obj;
```

The `WeakMap` prevents the same object from being processed repeatedly.

Without tracking visited objects, recursion can continue indefinitely.

**Senior-level consideration:** Even with cycle detection, deeply nested acyclic input can exceed the JavaScript call-stack limit. For untrusted or extremely deep input, consider an iterative traversal using an explicit stack or queue.


</details>

## **Final revision sheet**

| Question                          | Key concept                                         |
| --------------------------------- | --------------------------------------------------- |
| 1. Why WeakMap?                   | Object identity and weak keys                       |
| 2. Store before recursion?        | Circular reference prevention                       |
| 3. Store after recursion?         | Infinite recursion                                  |
| 4. Preserve circular references?  | Original-to-clone mapping                           |
| 5. `Array.isArray()` vs `typeof`? | Array identification                                |
| 6. Why `typeof null`?             | Historical JavaScript quirk                         |
| 7. Why Symbol sentinel?           | Unique removal marker                               |
| 8. Preserve array indexes?        | Index assignment instead of `push()`                |
| 9. Support Map, Set, classes?     | Type-specific cloning                               |
| 10. Complexity?                   | \\(O(n)\\) time, \\(O(n)\\) space, \\(O(d)\\) stack |

### **Practice challenge**

Try implementing a single `deepClone()` utility that supports:

- Plain objects and nested arrays.
- `Date`, `Map`, and `Set`.
- Circular and shared references.
- Symbol-keyed properties.
- Property descriptors.
- Class prototypes.

This is a strong senior-level JavaScript coding exercise because it tests both language fundamentals and the ability to design around edge cases.
