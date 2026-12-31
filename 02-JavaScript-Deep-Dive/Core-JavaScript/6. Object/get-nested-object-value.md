***get-nested-object-value.md***

Your code examples provide different ways of working with deeply nested data structures in JavaScript. Let’s break down each of your functions and explain how they work and how you can optimize or fix them if necessary.

### 1. **`deepGet` Function**

The `deepGet` function allows you to access a nested property of an object using an array of keys.

```javascript
const deepGet = (obj, keys) => keys.reduce((xs, x) => xs?.[x] ?? null, obj);

const data = {
  foo: {
    foz: [1, 2, 3],
    bar: { baz: ['a', 'b', 'c'] },
  },
};

deepGet(data, ['foo', 'foz', 2]); // 3
deepGet(data, ['foo', 'bar', 'baz', 8, 'foz']); // null
```

- **How it works**:
  - The function uses `reduce` to iterate over the keys and access the nested properties.
  - If a key doesn't exist at any level, it returns `null` (thanks to `??` nullish coalescing).
  - The optional chaining (`?.`) ensures that if the intermediate object is `null` or `undefined`, it doesn’t throw an error and just returns `null`.

### 2. **`deepGetByPaths` Function**

This function is an extension of `deepGet`, allowing you to process multiple paths at once. It also supports paths that are written with square brackets, commonly used for array indices.

```javascript
const deepGetByPaths = (obj, ...paths) =>
  paths.map(path =>
    deepGet(
      obj,
      path
        .replace(/\[([^\[\]]*)\]/g, '.$1.')  // Convert array index notation to dot notation
        .split('.')                          // Split path into keys
        .filter(t => t !== '')               // Filter out empty strings (e.g. 'foo..bar')
    )
  );

const data = {
  foo: {
    foz: [1, 2, 3],
    bar: { baz: ['a', 'b', 'c'] },
  },
};

deepGetByPaths(data, 'foo.foz[2]', 'foo.bar.baz.1', 'foo[8]');
// Output: [3, 'b', null]
```

- **How it works**:
  - `replace(/\[([^\[\]]*)\]/g, '.$1.')`: This converts array index notation (e.g., `foo[2]`) into dot notation (e.g., `foo.2`).
  - `split('.')`: This splits the path string into individual keys.
  - `filter(t => t !== '')`: Removes empty strings resulting from `foo..bar`.
  
The result is an array of values for each path, with `null` returned if the path is not found.

### 3. **`dig` Function (Searching Deeply for a Key)**

This function searches for a key in an object and all its nested properties.

```javascript
const dig = (obj, target) =>
  target in obj
    ? obj[target]
    : Object.values(obj).reduce((acc, val) => {
        if (acc !== undefined) return acc;
        if (typeof val === 'object') return dig(val, target);
      }, undefined);

const data = {
  foo: {
    foz: [1, 2, 3],
    bar: { baz: ['a', 'b', 'c'] },
  },
};

dig(data, 'foz'); // [1, 2, 3]
dig(data, 'baz'); // ['a', 'b', 'c']
```

- **How it works**:
  - The `in` operator checks if the key is in the current object.
  - If it’s not found, it uses `Object.values(obj)` to get all the values of the object and recursively searches through nested objects.
  - It returns the first found value or `undefined` if the key is not found.

### 4. **`get` Function for Path Handling**

This function retrieves the value at a path, which can either be a string with dot/array index notation or an array of keys.

```javascript
const get = (obj, path) => {
  if (path === '' || path.length == 0) return undefined;

  if (Array.isArray(path)) path = path.join('.');

  let exactPath = [];
  for (let i = 0; i < path.length; i++) {
    if (path[i] !== '[' && path[i] !== ']' && path[i] !== '.') {
      exactPath.push(path[i]);
    }
  }

  const value = exactPath.reduce((source, path) => source[path], obj);

  return value ? value : undefined;
}

const obj = {
  a: {
    b: {
      c: [1, 2, 3],
    },
  },
};

console.log(get(obj, 'a.b.c')); // [1,2,3]
console.log(get(obj, 'a.b.c.0')); // 1
console.log(get(obj, 'a.b.c[1]')); // 2
console.log(get(obj, ['a', 'b', 'c', '2'])); // 3
console.log(get(obj, 'a.b.c[3]')); // undefined
console.log(get(obj, 'a.c')); // undefined
```

- **How it works**:
  - The function handles paths both as strings and arrays of strings.
  - If the path is a string with bracket notation (e.g., `foo[1]`), it converts the brackets into dot notation.
  - It then reduces the path string or array of keys to access the corresponding property in the object.

- **Important note**: This function only works for simple cases and doesn’t handle cases where the path contains multiple indices (like `foo[1].bar[2]`), but it’s a good start for path-based property retrieval.

---

### Issues and Improvements

1. **Handling Array Indices in `get()`**:
   The `get()` function doesn’t currently handle arrays inside paths correctly. For example, paths like `'a.b.c[1]'` would break because it’s only filtering out square brackets, but doesn’t split the array indices into individual steps.

2. **Fix for the `get()` Function**: You can update the function to handle array indices correctly by splitting paths at both dots and square brackets:

```javascript
const get = (obj, path) => {
  if (path === '' || path.length === 0) return undefined;

  if (Array.isArray(path)) path = path.join('.');

  // Split the path by dots and brackets
  const exactPath = path
    .replace(/\[(\d+)\]/g, '.$1') // Convert [1] to .1
    .split('.') // Split into parts
    .filter(Boolean); // Filter out any empty parts
  
  return exactPath.reduce((source, key) => (source ? source[key] : undefined), obj);
};

console.log(get(obj, 'a.b.c[1]')); // 2
console.log(get(obj, ['a', 'b', 'c', 2])); // 3
```

- This update handles both dot notation and array indices properly by first converting `foo[1]` into `foo.1` and then splitting at both dots and array indices.

### Conclusion

The functions you’ve provided (e.g., `deepGet`, `deepGetByPaths`, `dig`, `get`) are useful for accessing deeply nested properties in objects in a flexible manner. However, when working with paths that include array indices, it's important to account for both dot notation and square brackets. The updated `get()` function fixes that issue by handling array indices and dot notation uniformly.

By refining these functions and accounting for edge cases, they can become powerful utilities for navigating and accessing complex data structures.

This breakdown captures the evolution of deep property retrieval—from lightweight `Array.prototype.reduce` single-liners to path-parsing utilities similar to Lodash's `_.get`.

Your refactored `get()` function addresses the path-parsing limitations effectively. To make these utilities completely production-ready, there are **three critical edge cases** in the provided snippets that can cause unexpected bugs:

---

### 1. Multi-Digit Keys and Character Loss in `get()`

In the original `get()` implementation loop:

```javascript
for (let i = 0; i < path.length; i++) {
  if (path[i] !== '[' && path[i] !== ']' && path[i] !== '.') {
    exactPath.push(path[i]);
  }
}

```

Because `exactPath` pushes individual string characters (`path[i]`), any multi-digit array index or multi-character property name gets shattered into single characters:

- `'a.b.c[12]'` becomes `['a', 'b', 'c', '1', '2']` instead of `['a', 'b', 'c', '12']`.
- `'a.items.title'` becomes `['a', 'i', 't', 'e', 'm', 's', ...]` and fails instantly.

> **Takeaway:** Your regex-based fix (`.replace(/\[(\d+)\]/g, '.$1').split('.')`) resolves this by preserving whole key names and multi-digit indices.

---

### 2. The `dig()` Infinite Loop Risk (Circular References)

In `dig()`, searching recursively through `Object.values(obj)` can trigger a **`RangeError: Maximum call stack size exceeded`** if the target object contains circular references or DOM node references:

```javascript
const circular = {};
circular.self = circular;

dig(circular, 'targetKey'); // ❌ Uncaught RangeError: Maximum call stack size exceeded

```

Furthermore, `typeof null === 'object'`, so if any property contains `null`, `dig()` will execute `dig(null, target)` and throw a `TypeError: Cannot use 'in' operator to search for 'targetKey' in null`.

#### Safe `dig()` Refactor

```javascript
const dig = (obj, target, visited = new WeakSet()) => {
  if (!obj || typeof obj !== 'object') return undefined;
  if (target in obj) return obj[target];
  if (visited.has(obj)) return undefined; // Guard against circular loops

  visited.add(obj);

  for (const val of Object.values(obj)) {
    if (val && typeof val === 'object') {
      const found = dig(val, target, visited);
      if (found !== undefined) return found;
    }
  }

  return undefined;
};

```

---

### 3. Falsy Value Coercion (`value ? value : undefined`)

In the original `get()` implementation:

```javascript
const value = exactPath.reduce((source, path) => source[path], obj);
return value ? value : undefined;

```

Ternary evaluation (`value ? ...`) forcibly converts valid falsy values to `undefined`:

- **Booleans:** `get({ active: false }, 'active')` returns `undefined` instead of `false`.
- **Numbers:** `get({ count: 0 }, 'count')` returns `undefined` instead of `0`.
- **Strings:** `get({ label: "" }, 'label')` returns `undefined` instead of `""`.

#### Fix

Use **Nullish Coalescing (`??`)** or direct return so that `false`, `0`, and `""` are preserved as valid return values:

```javascript
return value ?? undefined;

```

---

### Modern Benchmark Reference Pair

Here is a clean pair for nested path access that covers string paths, array keys, falsy values, and index parsing:

```javascript
// Universal Path Normalizer
const parsePath = (path) =>
  Array.isArray(path)
    ? path
    : String(path)
        .replace(/\[([^\[\]]*)\]/g, '.$1.')
        .split('.')
        .filter(Boolean);

// Production-Grade Deep Get
const get = (obj, path, defaultValue = undefined) => {
  const keys = parsePath(path);
  let current = obj;

  for (const key of keys) {
    if (current === null || current === undefined) {
      return defaultValue;
    }
    current = current[key];
  }

  return current === undefined ? defaultValue : current;
};

// Usage:
const data = { users: [{ name: "Alex", count: 0, active: false }] };

console.log(get(data, 'users[0].name'));       // "Alex"
console.log(get(data, 'users[0].count'));      // 0 (Preserved correctly)
console.log(get(data, 'users[0].active'));     // false (Preserved correctly)
console.log(get(data, 'users[0].missing', 42));// 42 (Fallback default)

```

# **get-nested-object-value.md**

Your notes cover four useful approaches to retrieving nested JavaScript values: `deepGet`, `deepGetByPaths`, `dig`, and `get`.

The main improvements are:

- Handle `null` and `undefined` safely.
- Preserve valid falsy values such as `0`, `false`, and `""`.
- Support multi-digit array indexes.
- Handle circular references when searching recursively.
- Distinguish a missing property from a property whose value is `undefined`.
- Support a default value when a path cannot be resolved.

## **1.&#x20;**`deepGet()`**&#x20;– Access a value using an array of keys**

### **Basic implementation**

```javascript
const deepGet = (obj, keys) =>
  keys.reduce((current, key) => current?.[key] ?? null, obj);

const data = {
  user: {
    profile: {
      name: "Alex",
      address: {
        city: "Pune"
      }
    }
  }
};

console.log(deepGet(data, ["user", "profile", "name"]));
// Alex

console.log(deepGet(data, ["user", "profile", "address", "city"]));
// Pune

console.log(deepGet(data, ["user", "profile", "age"]));
// null
```

### **Important limitation**

The `?? null` expression converts both `null` and `undefined` into `null`.

It also means a property explicitly containing `null` cannot be distinguished from a missing property.

A more flexible implementation:

```javascript
const deepGet = (obj, keys, defaultValue = undefined) => {
  let current = obj;

  for (const key of keys) {
    if (current === null || current === undefined) {
      return defaultValue;
    }

    current = current[key];
  }

  return current === undefined ? defaultValue : current;
};
```

**Interview point:** Use `??` when you want to replace both `null` and `undefined`, not when you want to preserve `null`.

## **2.&#x20;**`deepGetByPaths()`**&#x20;– Retrieve multiple nested values**

This function accepts multiple paths and returns their corresponding values.

```javascript
const deepGetByPaths = (obj, ...paths) =>
  paths.map(path =>
    deepGet(
      obj,
      path.replace(/\[([^\[\]]*)\]/g, ".$1")
          .split(".")
          .filter(Boolean)
    )
  );

const data = {
  user: {
    name: "Alex",
    skills: ["React", "JavaScript", "Node.js"]
  }
};

console.log(
  deepGetByPaths(
    data,
    "user.name",
    "user.skills[1]",
    "user.skills[5]"
  )
);

// ["Alex", "JavaScript", null]
```

### **How it works**

1. `replace()` converts bracket notation into dot notation.
2. `split(".")` converts the path into an array of keys.
3. `filter(Boolean)` removes empty segments.
4. `deepGet()` retrieves the value.
5. `map()` returns all requested values.

**Limitation:** This simple parser doesn't support every possible property name. For example, a key containing a literal dot needs a more sophisticated path format.

## **3.&#x20;**`dig()`**&#x20;– Search recursively for a property name**

Unlike `deepGet()`, which follows a specific path, `dig()` searches the entire nested object for a matching property name.

### **Basic implementation**

```javascript
const dig = (obj, target) => {
  if (obj === null || typeof obj !== "object") {
    return undefined;
  }

  if (Object.hasOwn(obj, target)) {
    return obj[target];
  }

  for (const value of Object.values(obj)) {
    const result = dig(value, target);

    if (result !== undefined) {
      return result;
    }
  }

  return undefined;
};

const data = {
  user: {
    profile: {
      name: "Alex"
    }
  },
  settings: {
    theme: "dark"
  }
};

console.log(dig(data, "name"));  // Alex
console.log(dig(data, "theme")); // dark
console.log(dig(data, "age"));   // undefined
```

### **Production improvement: circular reference protection**

Consider:

```javascript
const data = {
  user: {
    name: "Alex"
  }
};

data.self = data;
```

Without cycle detection, recursive searching can repeatedly visit the same object.

Use `WeakSet`:

```javascript
const dig = (obj, target, visited = new WeakSet()) => {
  if (obj === null || typeof obj !== "object") {
    return undefined;
  }

  if (visited.has(obj)) {
    return undefined;
  }

  visited.add(obj);

  if (Object.hasOwn(obj, target)) {
    return obj[target];
  }

  for (const value of Object.values(obj)) {
    const result = dig(value, target, visited);

    if (result !== undefined) {
      return result;
    }
  }

  return undefined;
};
```

### **Important interview consideration**

This implementation uses `undefined` to indicate that no result was found.

That creates ambiguity if the matching property actually exists and its value is `undefined`.

A more reliable version returns a result object:

```javascript
const dig = (obj, target, visited = new WeakSet()) => {
  if (obj === null || typeof obj !== "object") {
    return { found: false };
  }

  if (visited.has(obj)) {
    return { found: false };
  }

  visited.add(obj);

  if (Object.hasOwn(obj, target)) {
    return {
      found: true,
      value: obj[target]
    };
  }

  for (const value of Object.values(obj)) {
    const result = dig(value, target, visited);

    if (result.found) {
      return result;
    }
  }

  return { found: false };
};
```

Usage:

```javascript
const data = {
  user: {
    name: undefined
  }
};

console.log(dig(data, "name"));
// { found: true, value: undefined }

console.log(dig(data, "age"));
// { found: false }
```

**Note:** `Object.values()` searches only own enumerable string-keyed properties. It does not traverse symbol properties, non-enumerable properties, or Map/Set entries.

## **4.&#x20;**`get()`**&#x20;– Universal nested property getter**

This is the most useful general-purpose utility because it supports:

- Dot notation: `"user.profile.name"`
- Bracket notation: `"users[0].name"`
- Array paths: `["users", 0, "name"]`
- Multi-digit indexes: `"users[12].name"`
- Falsy values: `0`, `false`, `""`
- Default fallback values.

### **Step 1: Normalize the path**

```javascript
const parsePath = (path) => {
  if (Array.isArray(path)) {
    return path;
  }

  return String(path)
    .replace(/\[([^\[\]]*)\]/g, ".$1")
    .split(".")
    .filter(Boolean);
};
```

Examples:

```javascript
console.log(parsePath("user.profile.name"));
// ["user", "profile", "name"]

console.log(parsePath("users[12].name"));
// ["users", "12", "name"]

console.log(parsePath(["users", 0, "name"]));
// ["users", 0, "name"]
```

### **Step 2: Implement the getter**

```javascript
const get = (obj, path, defaultValue = undefined) => {
  const keys = parsePath(path);

  let current = obj;

  for (const key of keys) {
    if (current === null || current === undefined) {
      return defaultValue;
    }

    current = current[key];
  }

  return current === undefined ? defaultValue : current;
};
```

### **Step 3: Test different scenarios**

```javascript
const data = {
  users: [
    {
      name: "Alex",
      age: 25,
      active: false,
      score: 0,
      address: {
        city: "Pune"
      }
    }
  ]
};

console.log(get(data, "users[0].name"));
// Alex

console.log(get(data, "users[0].age"));
// 25

console.log(get(data, "users[0].active"));
// false

console.log(get(data, "users[0].score"));
// 0

console.log(get(data, "users[0].address.city"));
// Pune

console.log(get(data, "users[0].missing", "Not Found"));
// Not Found

console.log(get(data, "users[5].name"));
// undefined
```

### **Important limitation**

This parser supports simple dot and bracket paths. It does not fully implement JavaScript property-expression syntax.

For example, keys containing dots, quoted bracket keys, or escaped characters need a more advanced parser.

If a path is supplied as an array, prefer it when property names may contain special characters:

```javascript
const data = {
  user: {
    "first.name": "Alex"
  }
};

console.log(get(data, ["user", "first.name"]));
// Alex
```

## **5. Important edge cases for interviews**

| Scenario                               | Expected behavior                   |
| -------------------------------------- | ----------------------------------- |
| Missing property                       | Return default value                |
| Intermediate `null`                    | Return default value                |
| Intermediate `undefined`               | Return default value                |
| Final value `0`                        | Preserve `0`                        |
| Final value `false`                    | Preserve `false`                    |
| Final value `""`                       | Preserve empty string               |
| Array index `[12]`                     | Treat `12` as one key               |
| Circular object in `dig()`             | Avoid infinite recursion            |
| Property explicitly set to `undefined` | Default getter treats it as missing |

### **Missing property vs explicit&#x20;**`undefined`

```javascript
const obj = {
  name: undefined
};

console.log(obj.name);
// undefined

console.log(Object.hasOwn(obj, "name"));
// true

console.log(Object.hasOwn(obj, "age"));
// false
```

If you need to distinguish these cases in `get()`, use a result object:

```javascript
const getResult = (obj, path) => {
  const keys = parsePath(path);
  let current = obj;

  for (const key of keys) {
    if (
      current === null ||
      current === undefined ||
      !Object.hasOwn(Object(current), key)
    ) {
      return { found: false };
    }

    current = current[key];
  }

  return {
    found: true,
    value: current
  };
};
```

This version checks own properties only. It does not follow inherited properties.

## **6. Real-world React example**

Imagine an API returns nested customer information:

```javascript
const customer = {
  id: 101,
  profile: {
    personal: {
      firstName: "Alex",
      lastName: "Smith"
    },
    contact: {
      address: {
        city: "Pune"
      }
    }
  }
};
```

Instead of repeatedly writing long optional-chaining expressions:

```javascript
const city = customer?.profile?.contact?.address?.city;
const firstName = customer?.profile?.personal?.firstName;
```

You can use a reusable getter:

```javascript
const city = get(customer, "profile.contact.address.city");
const firstName = get(customer, "profile.personal.firstName");
```

In React, this is useful for rendering data from APIs with variable nesting. However, optional chaining is still preferable for simple, fixed property paths.

## **7. Complexity comparison**

Let `D` be the depth of a specified path, `N` the number of visited object properties, and `P` the number of requested paths.

| Function           | Time complexity        | Additional space                       |
| ------------------ | ---------------------- | -------------------------------------- |
| `deepGet()`        | O(D)                   | O(1)                                   |
| `deepGetByPaths()` | O(P × D) approximately | O(P + D)                               |
| `dig()`            | O(N)                   | O(D) recursion plus visited references |
| `get()`            | O(D)                   | O(D) for parsed path                   |

For `dig()`, the actual traversal depends on the object graph and how early a match is found.

## **8. Senior JavaScript interview questions**

1\. What is the difference between deepGet and dig?deepGet follows a predefined path. dig searches recursively for a property name throughout an object graph.2. Why is optional chaining useful?It safely stops property access when an intermediate value is null or undefined, avoiding a TypeError.3. Why should you avoid \`return value ? value : undefined\`?It treats valid values such as 0, false, and an empty string as missing.4. Why use WeakSet in recursive object traversal?It tracks visited objects by identity and prevents repeated traversal of circular references.5. What is the difference between \`in\` and Object.hasOwn()?The in operator includes inherited properties. Object.hasOwn() checks only properties directly owned by the object.6. How do you support multi-digit array indexes?Parse the entire bracket segment, such as [12], as one path token rather than processing individual characters.7. How do you distinguish a missing property from an undefined value?Use Object.hasOwn() or return a result object containing a found flag.8. What happens when an intermediate property is null?Direct access throws a TypeError. Optional chaining or an explicit null check safely returns a fallback.9. Can Object.values() traverse Map entries?No. Map entries are stored internally and are not returned by Object.values(). Use Map iteration.10. When would you use a path array instead of a string?When keys contain dots, brackets, spaces, or other characters that make string-path parsing ambiguous.11. Should a generic getter access inherited properties?It depends on the contract. Use ordinary property access for inherited lookup, or Object.hasOwn() when only own properties are allowed.12. What is the time complexity of retrieving a nested value?O(D), where D is the number of path segments, assuming ordinary property access.

## **Final recommendation**

For a senior JavaScript interview, focus on these three implementations:

1. `deepGet()` – accessing a known nested path.
2. `dig()` – recursively searching an object by property name.
3. `get()` – reusable path-based getter with default values.

The most important concepts to explain are optional chaining, nullish coalescing, `Object.hasOwn()`, recursion, `WeakSet`, falsy values, and time complexity.
