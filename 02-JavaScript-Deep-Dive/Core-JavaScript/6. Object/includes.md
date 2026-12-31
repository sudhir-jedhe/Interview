***includes.md***

To check for a given key or value, including in nested objects, we need to create a more recursive approach. In the case of **nested keys**, we would need to traverse the object and check if the key exists at any level within the nested structure.

Here are the updated functions that account for nested keys or values:

### 1. **Check if an Object has a Given Value (Including Nested Objects)**

To check for a value in an object, including its nested objects, we can recursively check if the value is in the current object or any of its sub-objects.

```js
// Recursive function to check if a value exists in an object, including nested ones
const hasValueDeep = (obj, value) => {
  return Object.values(obj).some(val => 
    val === value || (typeof val === 'object' && val !== null && hasValueDeep(val, value))
  );
};

const obj = { 
  a: 100, 
  b: 200, 
  c: { d: 300, e: { f: 400 } }
};

console.log(hasValueDeep(obj, 100));  // true
console.log(hasValueDeep(obj, 400));  // true (nested value)
console.log(hasValueDeep(obj, 999));  // false
```

### Explanation

- **`Object.values(obj)`**: This retrieves all values of the object.
- **`.some()`**: This method checks if any of the values is the target value.
- **Recursive Check**: If the value is an object, we call `hasValueDeep` recursively to check if the value exists within that object.

### 2. **Check if an Object has a Given Key (Including Nested Keys)**

Similarly, to check if a key exists at any level in a nested object, we can recursively search through the object’s keys.

```js
// Recursive function to check if a key exists in an object, including nested ones
const hasKeyDeep = (obj, key) => {
  return Object.keys(obj).some(k => 
    k === key || (typeof obj[k] === 'object' && obj[k] !== null && hasKeyDeep(obj[k], key))
  );
};

const obj = { 
  a: 100, 
  b: 200, 
  c: { d: 300, e: { f: 400 } }
};

console.log(hasKeyDeep(obj, 'a'));  // true
console.log(hasKeyDeep(obj, 'e'));  // true (nested key)
console.log(hasKeyDeep(obj, 'z'));  // false
```

### Explanation

- **`Object.keys(obj)`**: This retrieves all keys of the object.
- **`.some()`**: This checks if any of the keys match the target key.
- **Recursive Check**: If a key points to an object, we recursively call `hasKeyDeep` to search within that object.

### Example Usage

Let's put everything together and test both `hasValueDeep` and `hasKeyDeep` with a complex object:

```js
const obj = { 
  a: 100, 
  b: { x: 50, y: 60 }, 
  c: { 
    d: 200, 
    e: { 
      f: 300, 
      g: 400 
    }
  }
};

console.log(hasValueDeep(obj, 100)); // true (top level)
console.log(hasValueDeep(obj, 400)); // true (nested value)
console.log(hasValueDeep(obj, 999)); // false (value doesn't exist)

console.log(hasKeyDeep(obj, 'a'));   // true (top level)
console.log(hasKeyDeep(obj, 'g'));   // true (nested key)
console.log(hasKeyDeep(obj, 'z'));   // false (key doesn't exist)
```

### Summary

- **`hasValueDeep`**: Recursively checks if a value exists anywhere in the object, including within nested objects.
- **`hasKeyDeep`**: Recursively checks if a key exists anywhere in the object, including within nested objects.

Both of these functions will help you navigate deeply nested structures and check for keys or values efficiently.

Both implementations are clean, idiomatic, and correctly handle deep search using recursion alongside `Array.prototype.some()`.

There are a few edge cases and optimizations worth keeping in mind when using these pattern in production environments:

### Edge Cases & Pitfalls

1. **Circular References Cause Call-Stack Overflow**
If an object references itself, both functions will cause an infinite loop and throw a `RangeError: Maximum call stack size exceeded`.

```javascript
const circularObj = { a: 1 };
circularObj.self = circularObj;

hasKeyDeep(circularObj, 'a'); // RangeError!

```

*Fix:* Pass a `WeakSet` (or `Set`) through recursive calls to track visited objects.
2. **Arrays are Treated as Objects**
In JavaScript, `typeof [] === 'object'`. Your current logic will traverse arrays, treating array indices (`'0'`, `'1'`) as keys for `hasKeyDeep`.

- For `hasValueDeep`, this is usually desirable (searching values inside arrays).
- For `hasKeyDeep`, searching for key `'0'` might return `true` if an array exists anywhere in the object tree.

1. **Value Comparison (`===`)**
Strict equality (`===`) works well for primitives, but fails for `NaN` (since `NaN === NaN` is `false`) or object/array references unless exact reference matches are passed. Consider using `Object.is(val, value)` if `NaN` checks are needed.

---

### Hardened Implementations (Production-Ready)

If you need protection against circular structures and non-object inputs, here is how you can safeguard both functions:

```javascript
// Safely search values with circular reference handling
const hasValueDeep = (obj, value, visited = new WeakSet()) => {
  if (obj === null || typeof obj !== 'object') return false;
  if (visited.has(obj)) return false; // Prevent infinite loops
  visited.add(obj);

  return Object.values(obj).some(val => 
    Object.is(val, value) || (typeof val === 'object' && val !== null && hasValueDeep(val, value, visited))
  );
};

// Safely search keys with circular reference handling
const hasKeyDeep = (obj, targetKey, visited = new WeakSet()) => {
  if (obj === null || typeof obj !== 'object') return false;
  if (visited.has(obj)) return false; // Prevent infinite loops
  visited.add(obj);

  return Object.keys(obj).some(k => 
    k === targetKey || (typeof obj[k] === 'object' && obj[k] !== null && hasKeyDeep(obj[k], targetKey, visited))
  );
};

```

How can I modify these recursive functions to return the key path (e.g., 'c.e.f') instead of just a boolean?

To return the key path (like `'c.e.f'`), you need to build up the path string during recursion and return the accumulated string when a match is found instead of a boolean.

### 1. **Find Path to a Key (`findKeyPath`)**

When searching for a key, track the current path by appending the current key `k` to the parent path.

```js
const findKeyPath = (obj, targetKey, currentPath = '', visited = new WeakSet()) => {
  if (obj === null || typeof obj !== 'object') return null;
  if (visited.has(obj)) return null;
  visited.add(obj);

  for (const k of Object.keys(obj)) {
    const newPath = currentPath ? `${currentPath}.${k}` : k;

    // Found the key
    if (k === targetKey) {
      return newPath;
    }

    // Traverse sub-objects
    if (typeof obj[k] === 'object' && obj[k] !== null) {
      const result = findKeyPath(obj[k], targetKey, newPath, visited);
      if (result) return result;
    }
  }

  return null; // Not found
};

const obj = { 
  a: 100, 
  b: { x: 50, y: 60 }, 
  c: { 
    d: 200, 
    e: { f: 300, g: 400 } 
  }
};

console.log(findKeyPath(obj, 'f')); // "c.e.f"
console.log(findKeyPath(obj, 'x')); // "b.x"
console.log(findKeyPath(obj, 'z')); // null

```

---

### 2. **Find Path to a Value (`findValuePath`)**

When searching for a value, check if the current property's value matches `targetValue`. If not, recurse into sub-objects.

```js
const findValuePath = (obj, targetValue, currentPath = '', visited = new WeakSet()) => {
  if (obj === null || typeof obj !== 'object') return null;
  if (visited.has(obj)) return null;
  visited.add(obj);

  for (const k of Object.keys(obj)) {
    const val = obj[k];
    const newPath = currentPath ? `${currentPath}.${k}` : k;

    // Found the value
    if (Object.is(val, targetValue)) {
      return newPath;
    }

    // Traverse sub-objects
    if (typeof val === 'object' && val !== null) {
      const result = findValuePath(val, targetValue, newPath, visited);
      if (result) return result;
    }
  }

  return null; // Not found
};

console.log(findValuePath(obj, 300)); // "c.e.f"
console.log(findValuePath(obj, 50));  // "b.x"
console.log(findValuePath(obj, 999)); // null

```

---

### Key Adjustments Made

1. **`for...of` Loop instead of `.some()**`: `.some()` only returns `true` or `false`. Switching to a loop allows returning the path string immediately when a branch produces a result.
2. **Path Accumulation**: `currentPath ?`${currentPath}.${k}`: k` ensures top-level keys don't start with a leading dot.
3. **`null` Fallback**: If a key or value doesn't exist anywhere in the object, the function cleanly returns `null`.

How can I modify findKeyPath and findValuePath to return an array of all matching paths if duplicates exist?

To modify `findKeyPath` and `findValuePath` so they return **all** matching paths rather than stopping at the first match, you need to:

1. **Remove early returns** when a match is found.
2. **Collect paths** in an array and pass that array through your recursive calls (or aggregate results returned from recursive calls).
3. **Continue traversing** the rest of the object/array structure even after finding a match.

Here is a clean implementation using standard JavaScript recursive helpers that return an array of path arrays (or array of formatted string paths).

---

### 1. `findKeyPath` (Returns Array of Paths)

```javascript
function findKeyPaths(obj, targetKey, currentPath = []) {
  let results = [];

  if (obj === null || typeof obj !== 'object') {
    return results;
  }

  // Handle Arrays
  if (Array.isArray(obj)) {
    for (let i = 0; i < obj.length; i++) {
      results.push(...findKeyPaths(obj[i], targetKey, [...currentPath, i]));
    }
    return results;
  }

  // Handle Objects
  for (const [key, value] of Object.entries(obj)) {
    const newPath = [...currentPath, key];

    // If key matches, record this path
    if (key === targetKey) {
      results.push(newPath);
    }

    // Continue searching inside child objects/arrays
    if (typeof value === 'object' && value !== null) {
      results.push(...findKeyPaths(value, targetKey, newPath));
    }
  }

  return results;
}

```

---

### 2. `findValuePath` (Returns Array of Paths)

```javascript
function findValuePaths(obj, targetValue, currentPath = []) {
  let results = [];

  if (obj === null || typeof obj !== 'object') {
    return results;
  }

  for (const [key, value] of Object.entries(obj)) {
    // Determine path segment depending on whether container is Array or Object
    const pathSegment = Array.isArray(obj) ? Number(key) : key;
    const newPath = [...currentPath, pathSegment];

    // Direct value match
    if (value === targetValue) {
      results.push(newPath);
    } 
    // Recurse into nested objects/arrays
    else if (typeof value === 'object' && value !== null) {
      results.push(...findValuePaths(value, targetValue, newPath));
    }
  }

  return results;
}

```

---

### Example Usage

```javascript
const data = {
  id: 1,
  name: "item",
  id: 2, // Duplicate key handling in JS objects overrides early keys, but nested duplicates work:
  nested: {
    id: 3,
    status: "active",
    list: [
      { id: 4, status: "active" },
      { name: "sub-item", status: "inactive" }
    ]
  }
};

// 1. Finding all paths for key 'id'
console.log(findKeyPaths(data, "id"));
// Output:
// [
//   ["id"],
//   ["nested", "id"],
//   ["nested", "list", 0, "id"]
// ]

// 2. Finding all paths for value 'active'
console.log(findValuePaths(data, "active"));
// Output:
// [
//   ["nested", "status"],
//   ["nested", "list", 0, "status"]
// ]

```

---

### Key Adjustments Made

- **Result Aggregation:** Instead of `return currentPath`, results are gathered with `results.push(...)` and returned at the end of the function scope.
- **Array Flattening (`...` spread operator):** Spreading recursive calls (`results.push(...findPaths(...))`) flattens nested arrays so you get a clean 2D array of paths (`[['a', 'b'], ['a', 'c']]`).
- **Dot Notation Formatting (Optional):** If you prefer formatted string paths like `"nested.list[0].id"` instead of path arrays (`["nested", "list", 0, "id"]`), you can map the final result:

```javascript
const paths = findValuePaths(data, "active");
const formatted = paths.map(p => p.reduce((acc, k) => 
  typeof k === 'number' ? `${acc}[${k}]` : acc ? `${acc}.${k}` : k, ""
));
// Returns: ["nested.status", "nested.list[0].status"]

```

How can I write a helper function getByPath(obj, 'c.e.f') that uses a path string to retrieve the actual value from an object?

You can implement `getByPath` using `String.prototype.split()` to turn the path string into an array of keys, and `Array.prototype.reduce()` to iteratively walk down the object.

Here is the helper function along with handling for missing keys, array indices, and custom fallback values:

```javascript
function getByPath(obj, path, defaultValue = undefined) {
  if (obj === null || typeof obj !== 'object' || !path) {
    return defaultValue;
  }

  // Normalize array notation like 'c.e[0].f' to 'c.e.0.f' and split by dot
  const keys = path.replace(/\[(\d+)\]/g, '.$1').split('.');

  const result = keys.reduce((current, key) => {
    if (current !== null && typeof current === 'object' && key in current) {
      return current[key];
    }
    return undefined;
  }, obj);

  return result !== undefined ? result : defaultValue;
}

```

---

### Example Usage

```javascript
const data = {
  a: 1,
  c: {
    e: {
      f: "Hello World",
      list: [{ name: "Item 1" }, { name: "Item 2" }]
    }
  }
};

// Basic nested lookup
console.log(getByPath(data, 'c.e.f')); 
// Output: "Hello World"

// Path with array indexing
console.log(getByPath(data, 'c.e.list[1].name')); 
// Output: "Item 2"

// Non-existent path returns default value
console.log(getByPath(data, 'c.x.y', 'Not Found')); 
// Output: "Not Found"

```

---

### Key Features

- **Array Syntax Support:** The regex `.replace(/\[(\d+)\]/g, '.$1')` automatically handles array paths like `'a.b[0].c'`, converting them to `'a.b.0.c'`.
- **Safe Property Checks:** Using `key in current` prevents runtime errors (`TypeError: Cannot read properties of undefined`) if a segment of the path does not exist.
- **Default Value Support:** Accepts an optional third argument that acts as a fallback if the path resolves to `undefined`.

# **JavaScript&#x20;**`includes()`**&#x20;– Deep Object Key, Value and Path Searching**

Your notes cover several useful interview problems:

1. Check whether a value exists anywhere in a nested object.
2. Check whether a key exists anywhere in a nested object.
3. Find the first matching key or value path.
4. Find all matching paths.
5. Retrieve a value using a path string.

The overall approach is correct, but there are some important edge cases to fix before using these implementations in production.

## **1. Important corrections to your implementations**

| Issue               | Explanation                                                                             |
| ------------------- | --------------------------------------------------------------------------------------- |
| Circular references | Recursive traversal needs cycle detection.                                              |
| Arrays              | Must be traversed using their indices.                                                  |
| `NaN`               | Use `Object.is()` instead of `===` if you want `NaN` to match itself.                   |
| Duplicate keys      | An object cannot contain duplicate own keys, but nested objects can have the same key.  |
| `WeakSet`           | Use one shared visited set for the traversal, not a new set for every recursive call.   |
| `getByPath`         | `key in current` includes inherited properties.                                         |
| Default value       | The original `getByPath` treats an existing property with value `undefined` as missing. |

Let's implement each problem in a reusable way.

## **2. Check whether a value exists in a nested object**

Recommended implementation

```javascript
function hasValueDeep(obj, targetValue, visited = new WeakSet()) {
  if (obj === null || typeof obj !== "object") {
    return false;
  }

  if (visited.has(obj)) {
    return false;
  }

  visited.add(obj);

  for (const key of Reflect.ownKeys(obj)) {
    const value = obj[key];

    if (Object.is(value, targetValue)) {
      return true;
    }

    if (
      value !== null &&
      typeof value === "object" &&
      hasValueDeep(value, targetValue, visited)
    ) {
      return true;
    }
  }

  return false;
}
```

### **Example**

```javascript
const data = {
  a: 100,
  b: {
    x: 200,
    y: {
      z: 300
    }
  },
  c: [400, 500]
};

console.log(hasValueDeep(data, 100)); // true
console.log(hasValueDeep(data, 300)); // true
console.log(hasValueDeep(data, 500)); // true
console.log(hasValueDeep(data, NaN)); // false if NaN isn't present
```

**Why&#x20;**`Reflect.ownKeys()`**?**

Unlike `Object.keys()`, it includes:

- Enumerable string keys.
- Non-enumerable string keys.
- Symbol keys.

This makes the search more comprehensive.

## **3. Check whether a key exists in a nested object**

```javascript
function hasKeyDeep(obj, targetKey, visited = new WeakSet()) {
  if (obj === null || typeof obj !== "object") {
    return false;
  }

  if (visited.has(obj)) {
    return false;
  }

  visited.add(obj);

  for (const key of Reflect.ownKeys(obj)) {
    if (key === targetKey) {
      return true;
    }

    const value = obj[key];

    if (
      value !== null &&
      typeof value === "object" &&
      hasKeyDeep(value, targetKey, visited)
    ) {
      return true;
    }
  }

  return false;
}
```

### **Example**

```javascript
const data = {
  user: {
    profile: {
      name: "Alex"
    }
  },
  orders: [
    {
      orderId: 101
    }
  ]
};

console.log(hasKeyDeep(data, "name"));    // true
console.log(hasKeyDeep(data, "orderId")); // true
console.log(hasKeyDeep(data, "address")); // false
```

Notice that searching for `"0"` will not match an array's index because `Reflect.ownKeys()` returns array indices as strings, so it actually will match `"0"` if an array element exists.

## **4. Find the first matching key path**

Instead of returning a boolean, return the path of the first matching key.

```javascript
function findKeyPath(obj, targetKey, currentPath = [], visited = new WeakSet()) {
  if (obj === null || typeof obj !== "object") {
    return null;
  }

  if (visited.has(obj)) {
    return null;
  }

  visited.add(obj);

  for (const key of Reflect.ownKeys(obj)) {
    const newPath = [...currentPath, key];

    if (key === targetKey) {
      return newPath;
    }

    const value = obj[key];

    if (
      value !== null &&
      typeof value === "object"
    ) {
      const result = findKeyPath(
        value,
        targetKey,
        newPath,
        visited
      );

      if (result !== null) {
        return result;
      }
    }
  }

  return null;
}
```

### **Example**

```javascript
const data = {
  a: 100,
  b: {
    x: 200
  },
  c: {
    e: {
      f: 300
    }
  }
};

console.log(findKeyPath(data, "f"));
// ["c", "e", "f"]

console.log(findKeyPath(data, "x"));
// ["b", "x"]

console.log(findKeyPath(data, "z"));
// null
```

## **5. Find the first matching value path**

```javascript
function findValuePath(
  obj,
  targetValue,
  currentPath = [],
  visited = new WeakSet()
) {
  if (obj === null || typeof obj !== "object") {
    return null;
  }

  if (visited.has(obj)) {
    return null;
  }

  visited.add(obj);

  for (const key of Reflect.ownKeys(obj)) {
    const value = obj[key];
    const newPath = [...currentPath, key];

    if (Object.is(value, targetValue)) {
      return newPath;
    }

    if (
      value !== null &&
      typeof value === "object"
    ) {
      const result = findValuePath(
        value,
        targetValue,
        newPath,
        visited
      );

      if (result !== null) {
        return result;
      }
    }
  }

  return null;
}
```

### **Example**

```javascript
const data = {
  a: 100,
  b: {
    x: 200
  },
  c: {
    e: {
      f: 300
    }
  }
};

console.log(findValuePath(data, 300));
// ["c", "e", "f"]

console.log(findValuePath(data, 200));
// ["b", "x"]

console.log(findValuePath(data, 999));
// null
```

## **6. Find all matching key paths**

This version returns every matching path, including paths inside arrays.

```javascript
function findKeyPaths(
  obj,
  targetKey,
  currentPath = [],
  visited = new WeakSet(),
  results = []
) {
  if (obj === null || typeof obj !== "object") {
    return results;
  }

  if (visited.has(obj)) {
    return results;
  }

  visited.add(obj);

  for (const key of Reflect.ownKeys(obj)) {
    const value = obj[key];
    const newPath = [...currentPath, key];

    if (key === targetKey) {
      results.push(newPath);
    }

    if (value !== null && typeof value === "object") {
      findKeyPaths(
        value,
        targetKey,
        newPath,
        visited,
        results
      );
    }
  }

  return results;
}
```

### **Example**

```javascript
const data = {
  id: 1,
  nested: {
    id: 2,
    list: [
      { id: 3 },
      { id: 4 }
    ]
  }
};

console.log(findKeyPaths(data, "id"));
```

Output:

```javascript
[
  ["id"],
  ["nested", "id"],
  ["nested", "list", "0", "id"],
  ["nested", "list", "1", "id"]
]
```

## **7. Find all matching value paths**

```javascript
function findValuePaths(
  obj,
  targetValue,
  currentPath = [],
  visited = new WeakSet(),
  results = []
) {
  if (obj === null || typeof obj !== "object") {
    return results;
  }

  if (visited.has(obj)) {
    return results;
  }

  visited.add(obj);

  for (const key of Reflect.ownKeys(obj)) {
    const value = obj[key];
    const newPath = [...currentPath, key];

    if (Object.is(value, targetValue)) {
      results.push(newPath);
    }

    if (value !== null && typeof value === "object") {
      findValuePaths(
        value,
        targetValue,
        newPath,
        visited,
        results
      );
    }
  }

  return results;
}
```

### **Example**

```javascript
const data = {
  status: "active",
  user: {
    status: "active"
  },
  orders: [
    { status: "active" },
    { status: "inactive" }
  ]
};

console.log(findValuePaths(data, "active"));
```

Output:

```javascript
[
  ["status"],
  ["user", "status"],
  ["orders", "0", "status"]
]
```

**Important circular-reference nuance:** A shared `WeakSet` prevents revisiting the same object. If two different paths point to the same object, this implementation reports only the first path through that shared object. If you need every possible path through shared references, use a recursion-stack set instead of a global visited set. Be aware that cyclic graphs can have infinitely many possible paths.

## **8. Convert path arrays into readable strings**

It is better to store paths as arrays internally because object keys can contain dots.

```javascript
function formatPath(path) {
  return path.reduce((result, key) => {
    if (typeof key === "symbol") {
      return `${result}[${String(key)}]`;
    }

    const segment = String(key);

    if (/^(0|[1-9]\d*)$/.test(segment)) {
      return `${result}[${segment}]`;
    }

    return result
      ? `${result}.${segment}`
      : segment;
  }, "");
}
```

Example:

```javascript
const paths = findValuePaths(data, "active");

console.log(paths.map(formatPath));
```

Output:

```javascript
[
  "status",
  "user.status",
  "orders[0].status"
]
```

For arbitrary string keys containing dots, brackets, or special characters, this formatter is only a convenient display format, not a fully reversible path encoding. Use the original path arrays for reliable lookup.

## **9.&#x20;**`getByPath()`**&#x20;– Retrieve nested object values**

Your original implementation is close, but this line needs attention:

```javascript
key in current
```

The `in` operator checks both own and inherited properties. For data lookup, you may want to restrict access to own properties.

Here is a safer implementation supporting dot notation, array notation, and a default value.

```javascript
function getByPath(obj, path, defaultValue = undefined) {
  if (
    obj === null ||
    typeof obj !== "object" ||
    typeof path !== "string" ||
    path === ""
  ) {
    return defaultValue;
  }

  const keys = path
    .replace(/\[(\d+)\]/g, ".$1")
    .split(".");

  let current = obj;

  for (const key of keys) {
    if (
      current === null ||
      (typeof current !== "object" &&
       typeof current !== "function") ||
      !Object.hasOwn(current, key)
    ) {
      return defaultValue;
    }

    current = current[key];
  }

  return current === undefined ? defaultValue : current;
}
```

### **Example**

```javascript
const data = {
  c: {
    e: {
      f: "Hello World",
      list: [
        { name: "Item 1" },
        { name: "Item 2" }
      ]
    }
  }
};

console.log(getByPath(data, "c.e.f"));
// Hello World

console.log(getByPath(data, "c.e.list[1].name"));
// Item 2

console.log(getByPath(data, "c.e.missing", "Not Found"));
// Not Found
```

### **One more important improvement: distinguish missing from undefined**

The implementation above returns the default when a property exists but its value is `undefined`.

If you want to distinguish between an existing `undefined` property and a missing property, use this version:

```javascript
function getByPath(obj, path, defaultValue = undefined) {
  if (
    obj === null ||
    (typeof obj !== "object" && typeof obj !== "function") ||
    typeof path !== "string" ||
    path === ""
  ) {
    return defaultValue;
  }

  const keys = path.replace(/\[(\d+)\]/g, ".$1").split(".");

  let current = obj;

  for (const key of keys) {
    if (
      current === null ||
      (typeof current !== "object" &&
       typeof current !== "function") ||
      !Object.hasOwn(current, key)
    ) {
      return defaultValue;
    }

    current = current[key];
  }

  return current;
}
```

Now an existing property with `undefined` returns `undefined`, while a missing property returns the fallback.

## **10. Time and space complexity**

Let:

- \\(N\\) = total number of visited properties.
- \\(D\\) = maximum nesting depth.
- \\(P\\) = number of matching paths.

| Function         | Time complexity            | Additional space     |
| ---------------- | -------------------------- | -------------------- |
| `hasValueDeep`   | O(N)                       | O(D)                 |
| `hasKeyDeep`     | O(N)                       | O(D)                 |
| `findKeyPath`    | O(N) worst case            | O(D)                 |
| `findValuePath`  | O(N) worst case            | O(D)                 |
| `findKeyPaths`   | O(N × D) with path copying | O(N × D) worst case  |
| `findValuePaths` | O(N × D) with path copying | O(N × D) worst case  |
| `getByPath`      | O(D)                       | O(D) for parsed path |

The all-path implementations copy path arrays at every visited property. For very large objects, you can optimize them by using a mutable path array with `push()` and `pop()`.

## **11. Senior React interview scenario**

**Scenario:** You receive a nested API response containing user profiles, permissions, and orders. You need to determine whether any user has the permission `"EDIT_USER"` and return the exact path where it occurs.

```javascript
const response = {
  users: [
    {
      id: 1,
      permissions: ["READ_USER"]
    },
    {
      id: 2,
      permissions: ["READ_USER", "EDIT_USER"]
    }
  ]
};
```

Expected result:

```javascript
["users", "1", "permissions", "1"]
```

You can solve this using `findValuePath()`:

```javascript
const path = findValuePath(response, "EDIT_USER");

console.log(path);
// ["users", "1", "permissions", "1"]

console.log(formatPath(path));
// users[1].permissions[1]
```

In a real application, permission checks should also be enforced by the backend; finding a permission in frontend data is not authorization.

## **12. Interview questions to practise**

1. What is the difference between `Object.keys()` and `Reflect.ownKeys()`?
2. Why does `Object.is(NaN, NaN)` return true while `NaN === NaN` returns false?
3. How do you prevent infinite recursion in a circular object?
4. What is the difference between a `WeakSet` and a `Set`?
5. How would you search nested arrays and objects together?
6. How do you return all matching paths instead of the first path?
7. Why is `in` different from `Object.hasOwn()`?
8. How would you implement `getByPath()` without using `reduce()`?
9. How would you handle keys containing dots, such as `"user.first.name"`?
10. How would you optimize recursive traversal for a very large API response?

**Senior-level takeaway:** Use path arrays internally, `Object.is()` for robust value comparisons, `Reflect.ownKeys()` when all own properties matter, and cycle detection for recursive traversal. Use an iterative traversal instead of recursion if deeply nested or untrusted input could exceed the JavaScript call-stack limit.

# **Senior JavaScript Interview Questions – Deep Object Traversal**

These 10 questions cover important JavaScript concepts involving object properties, recursion, circular references, arrays, path traversal, and performance optimization.

## **1. What is the difference between&#x20;**`Object.keys()`**&#x20;and&#x20;**`Reflect.ownKeys()`**?**

Both methods retrieve an object's own property keys, but they return different sets of keys.

| Feature                   | `Object.keys()` | `Reflect.ownKeys()` |
| ------------------------- | --------------- | ------------------- |
| Own string keys           | Yes             | Yes                 |
| Own symbol keys           | No              | Yes                 |
| Enumerable properties     | Yes             | Yes                 |
| Non-enumerable properties | No              | Yes                 |
| Inherited properties      | No              | No                  |

### **Example**

```javascript
const id = Symbol("id");

const user = {
  name: "Alex",
  age: 30
};

user[id] = 101;

Object.defineProperty(user, "secret", {
  value: "hidden",
  enumerable: false
});

console.log(Object.keys(user));
// ["name", "age"]

console.log(Reflect.ownKeys(user));
// ["name", "age", "secret", Symbol(id)]
```

**When to use:**

- `Object.keys()` when you need enumerable string properties.
- `Reflect.ownKeys()` when you need every own property, including symbols and non-enumerable properties.

**Senior interview point:** Neither method returns inherited properties. Use `for...in` if you specifically need enumerable string properties from the prototype chain.

## **2. Why does&#x20;**`Object.is(NaN, NaN)`**&#x20;return true while&#x20;**`NaN === NaN`**&#x20;returns false?**

JavaScript has two different equality comparison behaviors here.

```javascript
console.log(NaN === NaN);
// false

console.log(Object.is(NaN, NaN));
// true
```

### **Explanation**

The strict equality operator (`===`) follows the ECMAScript strict equality comparison algorithm. `NaN` is considered unequal to every value, including itself.

`Object.is()` uses SameValue comparison, which considers two `NaN` values equal.

### **More differences**

```javascript
console.log(5 === 5);
// true

console.log(Object.is(5, 5));
// true

console.log(0 === -0);
// true

console.log(Object.is(0, -0));
// false
```

| Comparison       | `===` | `Object.is()` |
| ---------------- | ----- | ------------- |
| `NaN`, `NaN`     | false | true          |
| `0`, `-0`        | true  | false         |
| `10`, `10`       | true  | true          |
| `"abc"`, `"abc"` | true  | true          |

### **Real-world use case**

When searching for a value in a nested object:

```javascript
const data = {
  first: 10,
  second: NaN
};

console.log(
  Object.values(data).some(value => Object.is(value, NaN))
);
// true
```

**Interview takeaway:** Use `Object.is()` when you need precise SameValue comparison, especially for `NaN` and signed zero.

## **3. How do you prevent infinite recursion in a circular object?**

A circular reference occurs when an object refers to itself directly or indirectly.

### **Example**

```javascript
const user = {
  name: "Alex"
};

user.self = user;

console.log(user.self === user);
// true
```

A recursive function without cycle detection can run indefinitely until the call stack overflows.

### **Solution: WeakSet**

```javascript
function traverse(obj, visited = new WeakSet()) {
  if (obj === null || typeof obj !== "object") {
    return;
  }

  if (visited.has(obj)) {
    return;
  }

  visited.add(obj);

  for (const key of Reflect.ownKeys(obj)) {
    const value = obj[key];

    console.log(key, value);

    if (value !== null && typeof value === "object") {
      traverse(value, visited);
    }
  }
}

const user = {
  name: "Alex"
};

user.self = user;

traverse(user);
```

### **How it works**

1. Check whether the current object was already visited.
2. If yes, stop traversing that object.
3. Otherwise, add it to the `WeakSet`.
4. Continue traversing its properties.

**Interview takeaway:** Cycle detection prevents repeated traversal of the same object. For very deeply nested structures, consider iterative traversal to avoid call-stack overflow.

## **4. What is the difference between&#x20;**`WeakSet`**&#x20;and&#x20;**`Set`**?**

Both store unique values, but their behavior and supported values differ.

| Feature                 | Set | WeakSet |
| ----------------------- | --- | ------- |
| Stores objects          | Yes | Yes     |
| Stores primitive values | Yes | No      |
| Iterable                | Yes | No      |
| Has `size`              | Yes | No      |
| Supports `forEach()`    | Yes | No      |
| Supports `add()`        | Yes | Yes     |
| Supports `has()`        | Yes | Yes     |
| Supports `delete()`     | Yes | Yes     |
| Holds objects weakly    | No  | Yes     |

### **Set example**

```javascript
const set = new Set();

set.add(10);
set.add("hello");

const user = { name: "Alex" };
set.add(user);

console.log(set.size);
// 3

console.log([...set]);
// [10, "hello", { name: "Alex" }]
```

### **WeakSet example**

```javascript
const weakSet = new WeakSet();

const user = { name: "Alex" };

weakSet.add(user);

console.log(weakSet.has(user));
// true

// weakSet.add(10);
// TypeError: Invalid value used in weak set
```

### **What does weak reference mean?**

A `WeakSet` does not keep an object alive just because the object is stored in it. If there are no other strong references to that object, it can become eligible for garbage collection.

You cannot iterate over a `WeakSet` because its contents are intentionally not exposed as a stable collection.

**When to use:**

- `Set`: When you need to store, iterate, count, or manage unique values.
- `WeakSet`: When you need to track objects without keeping them alive solely through the collection, such as tracking visited objects during recursive traversal.

## **5. How would you search nested arrays and objects together?**

The important thing is to remember that arrays are also objects in JavaScript.

```javascript
typeof []; // "object"
```

We can use one recursive function to traverse both.

### **Implementation**

```javascript
function findValuePaths(obj, targetValue, path = [], results = []) {
  if (obj === null || typeof obj !== "object") {
    return results;
  }

  for (const key of Reflect.ownKeys(obj)) {
    const value = obj[key];
    const currentPath = [...path, key];

    if (Object.is(value, targetValue)) {
      results.push(currentPath);
    }

    if (value !== null && typeof value === "object") {
      findValuePaths(
        value,
        targetValue,
        currentPath,
        results
      );
    }
  }

  return results;
}
```

### **Example**

```javascript
const data = {
  user: {
    name: "Alex",
    addresses: [
      {
        city: "Pune"
      },
      {
        city: "Mumbai"
      }
    ]
  }
};

console.log(findValuePaths(data, "Pune"));
```

Output:

```javascript
[
  ["user", "addresses", "0", "city"]
]
```

This basic version assumes an acyclic input. For potentially circular input, add cycle detection.

**Senior interview point:** Arrays have numeric indices, but `Reflect.ownKeys()` returns those indices as strings. Convert them to numbers when building typed path arrays if that is your desired API.

## **6. How do you return all matching paths instead of the first path?**

For the first match, we use `return` immediately.

For all matches, we collect results and continue traversing the remaining properties.

### **Implementation**

```javascript
function findAllPaths(
  obj,
  targetKey,
  path = [],
  results = [],
  visited = new WeakSet()
) {
  if (obj === null || typeof obj !== "object") {
    return results;
  }

  if (visited.has(obj)) {
    return results;
  }

  visited.add(obj);

  for (const key of Reflect.ownKeys(obj)) {
    const value = obj[key];
    const currentPath = [...path, key];

    if (key === targetKey) {
      results.push(currentPath);
    }

    if (value !== null && typeof value === "object") {
      findAllPaths(
        value,
        targetKey,
        currentPath,
        results,
        visited
      );
    }
  }

  return results;
}
```

### **Example**

```javascript
const data = {
  id: 1,
  user: {
    id: 2
  },
  orders: [
    { id: 3 },
    { id: 4 }
  ]
};

console.log(findAllPaths(data, "id"));
```

Output:

```javascript
[
  ["id"],
  ["user", "id"],
  ["orders", "0", "id"],
  ["orders", "1", "id"]
]
```

### **Important distinction**

A global `WeakSet` visits each object only once. If the same object is referenced through multiple branches, this function reports paths only through the first branch that reaches it.

If you want every path through shared references, use a recursion-stack `Set` that removes objects when returning from a branch. This prevents cycles while allowing the same object to be visited through another branch.

## **7. Why is&#x20;**`in`**&#x20;different from&#x20;**`Object.hasOwn()`**?**

The main difference is whether inherited properties are included.

### **Example**

```javascript
const user = {
  name: "Alex"
};

console.log("name" in user);
// true

console.log(Object.hasOwn(user, "name"));
// true

console.log("toString" in user);
// true

console.log(Object.hasOwn(user, "toString"));
// false
```

`toString` is inherited from `Object.prototype`.

### **Comparison**

| Feature                                   | `in` | `Object.hasOwn()` |
| ----------------------------------------- | ---- | ----------------- |
| Own properties                            | Yes  | Yes               |
| Inherited properties                      | Yes  | No                |
| Checks existence                          | Yes  | Yes               |
| Works with null-prototype objects         | Yes  | Yes               |
| Checks properties with `undefined` values | Yes  | Yes               |

### **Special example**

```javascript
const obj = Object.create(null);

obj.name = undefined;

console.log("name" in obj);
// true

console.log(Object.hasOwn(obj, "name"));
// true

console.log("age" in obj);
// false
```

**When to use:**

- Use `in` when inherited properties should count.
- Use `Object.hasOwn()` when you only want the object's own properties.

For most nested API data checks, `Object.hasOwn()` is usually the better choice.

## **8. How would you implement&#x20;**`getByPath()`**&#x20;without using&#x20;**`reduce()`**?**

Use a normal `for...of` loop to traverse the path one segment at a time.

### **Implementation**

```javascript
function getByPath(obj, path, defaultValue = undefined) {
  if (
    obj === null ||
    typeof obj !== "object" ||
    typeof path !== "string" ||
    !path
  ) {
    return defaultValue;
  }

  const keys = path.replace(/\[(\d+)\]/g, ".$1").split(".");

  let current = obj;

  for (const key of keys) {
    if (
      current === null ||
      (typeof current !== "object" &&
       typeof current !== "function") ||
      !Object.hasOwn(current, key)
    ) {
      return defaultValue;
    }

    current = current[key];
  }

  return current;
}
```

### **Example**

```javascript
const data = {
  user: {
    profile: {
      name: "Alex"
    },
    orders: [
      { id: 101 },
      { id: 102 }
    ]
  }
};

console.log(getByPath(data, "user.profile.name"));
// Alex

console.log(getByPath(data, "user.orders[1].id"));
// 102

console.log(getByPath(data, "user.address.city", "Unknown"));
// Unknown
```

### **Why use a loop instead of&#x20;**`reduce()`**?**

A loop makes it easier to:

- Stop immediately when a path is invalid.
- Debug the current path segment.
- Handle custom validation.
- Return a fallback value.
- Add logging or access restrictions.

Both approaches have O(D) traversal complexity, where D is the number of path segments.

## **9. How would you handle keys containing dots?**

This is an important edge case.

Consider:

```javascript
const user = {
  "first.name": "Alex",
  first: {
    name: "John"
  }
};
```

If we call:

```javascript
getByPath(user, "first.name");
```

Which value should we return?

- `"Alex"` from the literal key `"first.name"`?
- `"John"` from the nested property `first.name`?

A dot-notation string alone is ambiguous.

### **Recommended solution: Accept an array of path segments**

```javascript
function getByPath(obj, path, defaultValue = undefined) {
  const keys = Array.isArray(path) ? path : path.split(".");

  let current = obj;

  for (const key of keys) {
    if (
      current === null ||
      (typeof current !== "object" &&
       typeof current !== "function") ||
      !Object.hasOwn(current, key)
    ) {
      return defaultValue;
    }

    current = current[key];
  }

  return current;
}
```

### **Example**

```javascript
const user = {
  "first.name": "Alex",
  first: {
    name: "John"
  }
};

console.log(getByPath(user, ["first.name"]));
// Alex

console.log(getByPath(user, ["first", "name"]));
// John
```

This is unambiguous.

### **Alternative: Escaped path syntax**

You can also define a custom syntax:

```plaintext
user.first\.name
```

But then you need a proper path parser that understands escaping. A simple `.split(".")` is not sufficient.

**Senior interview takeaway:** Prefer an array of path segments for reliable access to arbitrary JavaScript property names.

## **10. How would you optimize recursive traversal for a very large API response?**

There are several improvements worth considering.

### **A. Use iterative traversal instead of recursion**

Deeply nested objects can exceed the JavaScript call-stack limit.

An explicit stack avoids recursive function calls.

```javascript
function findValuePathsIterative(obj, targetValue) {
  const results = [];
  const visited = new WeakSet();

  const stack = [
    {
      value: obj,
      path: []
    }
  ];

  while (stack.length > 0) {
    const { value, path } = stack.pop();

    if (value === null || typeof value !== "object") {
      continue;
    }

    if (visited.has(value)) {
      continue;
    }

    visited.add(value);

    for (const key of Reflect.ownKeys(value)) {
      const child = value[key];
      const childPath = [...path, key];

      if (Object.is(child, targetValue)) {
        results.push(childPath);
      }

      if (child !== null && typeof child === "object") {
        stack.push({
          value: child,
          path: childPath
        });
      }
    }
  }

  return results;
}
```

### **B. Avoid unnecessary path copying**

This expression creates a new array for every property:

```javascript
const childPath = [...path, key];
```

For very large objects, this can create substantial allocation overhead.

You can instead use a mutable path stack in a depth-first recursive traversal:

```javascript
function findValuePathsOptimized(
  obj,
  targetValue,
  path = [],
  results = [],
  ancestors = new WeakSet()
) {
  if (obj === null || typeof obj !== "object") {
    return results;
  }

  if (ancestors.has(obj)) {
    return results;
  }

  ancestors.add(obj);

  for (const key of Reflect.ownKeys(obj)) {
    const value = obj[key];

    path.push(key);

    if (Object.is(value, targetValue)) {
      results.push([...path]);
    }

    if (value !== null && typeof value === "object") {
      findValuePathsOptimized(
        value,
        targetValue,
        path,
        results,
        ancestors
      );
    }

    path.pop();
  }

  ancestors.delete(obj);

  return results;
}
```

This version:

- Uses a mutable path array.
- Copies the path only when a match is found.
- Uses an ancestor set to prevent cycles.
- Allows shared objects to be visited through different branches.

It still uses recursion, so for extreme nesting, prefer the iterative implementation.

### **C. Stop searching when you find the first match**

If you only need a boolean, use `.some()` or return immediately from a loop.

```javascript
function hasValueDeep(obj, target) {
  const visited = new WeakSet();

  function search(current) {
    if (current === null || typeof current !== "object") {
      return false;
    }

    if (visited.has(current)) {
      return false;
    }

    visited.add(current);

    for (const key of Reflect.ownKeys(current)) {
      const value = current[key];

      if (Object.is(value, target)) {
        return true;
      }

      if (value !== null && typeof value === "object") {
        if (search(value)) {
          return true;
        }
      }
    }

    return false;
  }

  return search(obj);
}
```

### **D. Avoid traversing unnecessary properties**

If your API response has a known structure, search only the relevant fields instead of traversing the entire object.

For example:

```javascript
const usersWithPermission = response.users.filter(user =>
  user.permissions.includes("EDIT_USER")
);
```

This is often much simpler and more efficient than a generic deep traversal.

### **E. Consider large-data processing strategies**

| Technique             | Benefit                                                   |
| --------------------- | --------------------------------------------------------- |
| Iterative traversal   | Avoids call-stack overflow                                |
| Early exit            | Avoids unnecessary work                                   |
| Mutable path array    | Reduces temporary allocations                             |
| Targeted field search | Avoids scanning irrelevant data                           |
| Pagination            | Limits the amount of data processed                       |
| Web Workers           | Moves CPU-heavy processing off the main UI thread         |
| Memoization           | Reuses results when the same input is searched repeatedly |

**Important:** Do not assume every object is ordinary JSON data. Real JavaScript objects can contain getters, proxies, functions, symbols, dates, maps, and sets. Reading properties may execute getters or proxy traps. For untrusted API responses, validate and normalize the data before traversal.

# **Final interview revision sheet**

| Question                               | Key concept to remember                        |
| -------------------------------------- | ---------------------------------------------- |
| `Object.keys()` vs `Reflect.ownKeys()` | Enumerable strings vs all own keys             |
| `Object.is()` vs `===`                 | SameValue vs strict equality                   |
| Circular references                    | Cycle detection with WeakSet                   |
| WeakSet vs Set                         | Weak object references vs iterable collection  |
| Nested arrays and objects              | Recursive or iterative traversal               |
| All matching paths                     | Collect results instead of early return        |
| `in` vs `Object.hasOwn()`              | Own and inherited vs own only                  |
| `getByPath()` without reduce           | Use a `for...of` loop                          |
| Keys containing dots                   | Use an array of path segments                  |
| Large object traversal                 | Iteration, early exit, and reduced allocations |

## **Senior-level practice challenge**

Try implementing this without looking at the solutions:

Coding interview challenge

**Build a&#x20;**`deepSearch()`**&#x20;utility**

Given a nested object, implement:

1. Search by property key.
2. Search by property value.
3. Return all matching paths.
4. Support nested arrays.
5. Handle circular references.
6. Support symbol keys.
7. Avoid call-stack overflow.
8. Allow the caller to search only own enumerable properties or all own properties.

**Expected API:**

```javascript
deepSearch(data, {
  type: "value",
  target: "active",
  includeSymbols: true,
  enumerableOnly: false
});
```

Expected result:

```javascript
[
  ["user", "status"],
  ["orders", "0", "status"],
  ["orders", "1", "status"]
]
```

This is a strong senior-level exercise because it combines recursion, object internals, equality, data structures, and performance optimization.
