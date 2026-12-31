***filter-object-keys.md***

The code you provided is a great way to filter object properties by key or conditionally based on values, and it leverages some powerful JavaScript methods (`Object.entries()`, `Object.fromEntries()`, and `Array.filter()`). Let's break down the logic of each function and the examples to understand how these utilities work.

### 1. **`pick` and `omit` Functions**

These two functions filter object properties based on an array of keys.

#### `pick` Function

The `pick` function filters an object to include only the properties whose keys are present in the specified array (`arr`).

```js
const pick = (obj, arr) =>
  Object.fromEntries(Object.entries(obj).filter(([k]) => arr.includes(k)));
```

- **`Object.entries(obj)`**: Converts the object `obj` into an array of key-value pairs (e.g., `[['a', 1], ['b', 2], ['c', 3]]`).
- **`filter(([k]) => arr.includes(k))`**: Filters the entries based on whether the key `k` is included in the array `arr`.
- **`Object.fromEntries()`**: Converts the filtered key-value pairs back into an object.

Example:

```js
const obj = { a: 1, b: '2', c: 3 };
pick(obj, ['a', 'c']); // { 'a': 1, 'c': 3 }
```

This will return a new object with only the keys `a` and `c`, and their corresponding values.

#### `omit` Function

The `omit` function is the reverse of `pick`. It filters the object to **omit** the properties whose keys are present in the specified array (`arr`).

```js
const omit = (obj, arr) =>
  Object.fromEntries(Object.entries(obj).filter(([k]) => !arr.includes(k)));
```

- **`Object.entries(obj)`**: Converts the object into an array of key-value pairs.
- **`filter(([k]) => !arr.includes(k))`**: Filters out the key-value pairs where the key `k` is in the array `arr`.
- **`Object.fromEntries()`**: Converts the filtered pairs back into an object.

Example:

```js
const obj = { a: 1, b: '2', c: 3 };
omit(obj, ['b']); // { 'a': 1, 'c': 3 }
```

This will return a new object with the key `b` omitted, leaving only `a` and `c`.

### 2. **`pickBy` and `omitBy` Functions**

These two functions allow you to filter object properties based on a condition, which is defined by a function.

#### `pickBy` Function

The `pickBy` function picks properties from the object based on whether a condition (provided in the form of a function `fn`) is satisfied for each key-value pair.

```js
const pickBy = (obj, fn) =>
  Object.fromEntries(Object.entries(obj).filter(([k, v]) => fn(v, k)));
```

- **`Object.entries(obj)`**: Converts the object into an array of key-value pairs.
- **`filter(([k, v]) => fn(v, k))`**: Filters the entries based on the result of the function `fn`, which is called with the value `v` and key `k` as arguments.
- **`Object.fromEntries()`**: Converts the filtered entries back into an object.

Example:

```js
const obj = { a: 1, b: '2', c: 3 };
pickBy(obj, x => typeof x === 'number'); // { a: 1, c: 3 }
```

This will return a new object that includes only the properties where the value is a number. The `b` key is excluded because its value is a string.

#### `omitBy` Function

The `omitBy` function is the reverse of `pickBy`. It filters the object to **omit** properties where the condition defined by the function `fn` is true.

```js
const omitBy = (obj, fn) =>
  Object.fromEntries(Object.entries(obj).filter(([k, v]) => !fn(v, k)));
```

- **`Object.entries(obj)`**: Converts the object into an array of key-value pairs.
- **`filter(([k, v]) => !fn(v, k))`**: Filters out the entries where the function `fn` returns `true`.
- **`Object.fromEntries()`**: Converts the filtered entries back into an object.

Example:

```js
const obj = { a: 1, b: '2', c: 3 };
omitBy(obj, x => typeof x !== 'number'); // { a: 1, c: 3 }
```

This will return a new object that excludes properties where the value is **not** a number, which means it omits the key `b`.

### Summary of Functions

| Function | Description                                      | Example Input                                          | Example Output   |
| -------- | ------------------------------------------------ | ------------------------------------------------------ | ---------------- |
| `pick`   | Pick properties by a list of keys.               | `{ a: 1, b: 2, c: 3 }`, `['a', 'c']`                   | `{ a: 1, c: 3 }` |
| `omit`   | Omit properties by a list of keys.               | `{ a: 1, b: 2, c: 3 }`, `['b']`                        | `{ a: 1, c: 3 }` |
| `pickBy` | Pick properties based on a condition (function). | `{ a: 1, b: '2', c: 3 }`, `x => typeof x === 'number'` | `{ a: 1, c: 3 }` |
| `omitBy` | Omit properties based on a condition (function). | `{ a: 1, b: '2', c: 3 }`, `x => typeof x !== 'number'` | `{ a: 1, c: 3 }` |

### Performance Considerations

- **Efficiency**: These functions use `Object.entries()` to convert the object into an array, which might not be the most performant for large objects, especially if you need to iterate over a very large number of properties. However, for most common use cases, the performance impact should be negligible.
  
- **Readability**: The code is clear and concise, and it leverages JavaScript's higher-order functions (`filter()`, `map()`) to create powerful abstractions. The use of `Object.fromEntries()` helps in creating the final object in a succinct way.

### Potential Improvements

- **Shallow Cloning**: In case the input object has nested objects, these functions only filter the top-level keys and values. If you want deep cloning or filtering, you might need to implement a deep copy mechanism.
- **Error Handling**: The functions assume that the inputs are always valid objects and arrays. Adding some basic error handling (e.g., checking for `null` or `undefined`) could make the functions more robust.

This is a very effective and readable way to filter object properties based on either keys or conditions!

Your breakdown of `pick`, `omit`, `pickBy`, and `omitBy` captures the essence of FP (Functional Programming) utilities popularized by libraries like Lodash and 30 Seconds of Code.

A few technical nuances worth pointing out enhance performance, edge cases, and type safety:

---

### 1. Performance Optimization: `Set` for `pick` and `omit`

In your implementations:

```js
const pick = (obj, arr) =>
  Object.fromEntries(Object.entries(obj).filter(([k]) => arr.includes(k)));

```

`arr.includes(k)` runs an $O(N)$ linear scan for every single property in the object. If `arr` contains 100 keys and `obj` has 1,000 properties, that results in up to 100,000 comparisons ($O(N \times M)$ time complexity).

Converting `arr` to a **`Set`** reduces lookup to $O(1)$:

```js
const pick = (obj, arr) => {
  const keySet = new Set(arr);
  return Object.fromEntries(Object.entries(obj).filter(([k]) => keySet.has(k)));
};

```

---

### 2. High-Performance imperative Alternative ($O(K)$)

`Object.entries()` creates an array of 2-element tuples in memory. For hot paths (e.g., rendering loop, streaming data), you can avoid array allocations altogether by iterating directly over the target keys:

```js
// Time Complexity: O(K) where K = number of keys in `arr`
// Allocates zero intermediate arrays
const pickFast = (obj, arr) => {
  const result = {};
  for (let i = 0; i < arr.length; i++) {
    const key = arr[i];
    if (key in obj) {
      result[key] = obj[key];
    }
  }
  return result;
};

```

---

### 3. Edge Cases & Prototype Hazards

When using `Object.entries()`, only an object's **own enumerable string properties** are processed. Inherited properties and `Symbol` keys are ignored:

```js
const sym = Symbol('id');
const obj = { [sym]: 123, a: 1 };

console.log(pick(obj, [sym])); // Output: {} (Symbol ignored by Object.entries)

```

To include `Symbol` properties, you would need `Reflect.ownKeys(obj)` instead of `Object.entries()`.

---

### 4. TypeScript Typing Signature

For projects using TypeScript, these utilities require careful generic typing so that the returned object preserves precise property types rather than returning generic `Record<string, any>`:

```ts
// Preserves exact key-value types from the source object
function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  const keySet = new Set<string | symbol>(keys as (string | symbol)[]);
  return Object.fromEntries(
    Object.entries(obj).filter(([k]) => keySet.has(k))
  ) as Pick<T, K>;
}

function omit<T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> {
  const keySet = new Set<string | symbol>(keys as (string | symbol)[]);
  return Object.fromEntries(
    Object.entries(obj).filter(([k]) => !keySet.has(k))
  ) as Omit<T, K>;
}

```

How can we implement recursive deepPick and deepOmit functions that filter nested object structures?

Implementing recursive `deepPick` and `deepOmit` functions requires traversing nested structures (objects and arrays) while carefully preserving basic primitives, dates, null values, and arrays without corrupting or stripping them.

Here is how to implement both functions in modern, robust JavaScript, followed by TypeScript implementations and edge-case considerations.

---

## 1. Implementation in Vanilla JavaScript

### `deepPick`

`deepPick` recursively includes specified keys. If a nested property is an object, it traverses inside and continues filtering.

```javascript
/**
 * Recursively picks properties from an object or array based on an array of keys.
 * @param {*} val - The target object, array, or primitive.
 * @param {Array<string>} keys - Array of keys to pick.
 * @returns {*}
 */
function deepPick(val, keys) {
  // Return non-object / null primitives directly
  if (val === null || typeof val !== 'object' || val instanceof Date || val instanceof RegExp) {
    return val;
  }

  // Handle Arrays: preserve array structure and process items recursively
  if (Array.isArray(val)) {
    return val.map((item) => deepPick(item, keys));
  }

  const keySet = new Set(keys);
  const result = {};

  for (const [key, value] of Object.entries(val)) {
    if (keySet.has(key)) {
      result[key] = deepPick(value, keys);
    } else if (value && typeof value === 'object' && !(value instanceof Date || value instanceof RegExp)) {
      // Traverse nested objects to check if sub-keys match
      const nested = deepPick(value, keys);
      // Keep nested structure if it contains matched properties
      if (typeof nested === 'object' && nested !== null && Object.keys(nested).length > 0) {
        result[key] = nested;
      }
    }
  }

  return result;
}

```

### `deepOmit`

`deepOmit` recursively strips specified keys wherever they appear at any depth in the object hierarchy.

```javascript
/**
 * Recursively omits properties from an object or array based on an array of keys.
 * @param {*} val - The target object, array, or primitive.
 * @param {Array<string>} keys - Array of keys to omit.
 * @returns {*}
 */
function deepOmit(val, keys) {
  // Return non-object / null primitives directly
  if (val === null || typeof val !== 'object' || val instanceof Date || val instanceof RegExp) {
    return val;
  }

  // Handle Arrays: process each item recursively
  if (Array.isArray(val)) {
    return val.map((item) => deepOmit(item, keys));
  }

  const keySet = new Set(keys);
  const result = {};

  for (const [key, value] of Object.entries(val)) {
    if (!keySet.has(key)) {
      result[key] = deepOmit(value, keys);
    }
  }

  return result;
}

```

---

## 2. Usage Examples

```javascript
const user = {
  id: 101,
  passwordHash: "secret_123",
  profile: {
    name: "sudhir",
    passwordResetToken: "tok_abc",
    address: {
      city: "badlapur",
      zip: 421503,
      secretNote: "Leave at door"
    }
  },
  roles: ["admin", "editor"]
};

// --- Deep Omit Example ---
const safeUser = deepOmit(user, ["passwordHash", "passwordResetToken", "secretNote"]);
console.log(safeUser);
/*
Output:
{
  id: 101,
  profile: {
    name: 'sudhir',
    address: { city: 'badlapur', zip: 421503 }
  },
  roles: [ 'admin', 'editor' ]
}
*/

// --- Deep Pick Example ---
const addressDetails = deepPick(user, ["name", "city", "zip"]);
console.log(addressDetails);
/*
Output:
{
  profile: {
    name: 'sudhir',
    address: { city: 'badlapur', zip: 421503 }
  }
}
*/

```

---

## 3. Alternative Pattern: Path-Based Deep Selection (`"a.b.c"`)

In real-world applications, you often want to target specific path locations rather than stripping a key globally at every depth level (e.g., omitting `profile.address.zip` without omitting a top-level `zip`).

Here is how path-based filtering works using dot-notation:

```javascript
function omitByPath(obj, path) {
  const parts = Array.isArray(path) ? path : path.split('.');
  
  if (obj === null || typeof obj !== 'object') return obj;
  
  const [head, ...tail] = parts;

  if (parts.length === 1) {
    const { [head]: _, ...rest } = obj;
    return rest;
  }

  if (!(head in obj)) return obj;

  return {
    ...obj,
    [head]: omitByPath(obj[head], tail)
  };
}

const data = { a: { b: { c: 1, d: 2 } } };
console.log(omitByPath(data, "a.b.c")); 
// Output: { a: { b: { d: 2 } } }

```

---

## 4. Key Implementation Nuances & Edge Cases

| Challenge               | Cause                                                                                                                 | Solution                                                                                     |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| **`null` Check Hazard** | `typeof null === 'object'` in JavaScript.                                                                             | Always explicitly guard with `if (val === null)` before handling as an object.               |
| **Built-in Objects**    | Objects like `Date`, `RegExp`, or `Map` are typeof `'object'` but shouldn't be iterated over as plain key-value maps. | Guard with `instanceof Date` or `instanceof RegExp` to return them as leaf values.           |
| **Array Preservation**  | `Object.entries([10, 20])` yields `[['0', 10], ['1', 20]]`. Plain iteration turns arrays into numeric key objects.    | Check `Array.isArray(val)` separately and use `.map()` to preserve array structure.          |
| **Circular References** | Objects pointing to themselves (e.g., `a.self = a`) cause infinite stack recursion calls.                             | Use a `WeakSet` to track visited objects if processing arbitrary user-supplied graph inputs. |

# `filter-object-keys.md`**&#x20;– JavaScript Pick, Omit, Deep Pick and Deep Omit**

Your notes cover four useful object utilities:

- `pick()` – select properties by key.
- `omit()` – remove properties by key.
- `deepPick()` – select matching properties recursively.
- `deepOmit()` – remove matching properties recursively.

There are some important corrections to make in the recursive implementations, particularly around circular references, arrays, built-in objects, and how `deepPick()` handles nested properties.

## **1. Shallow pick and omit**

### **A.&#x20;**`pick()`**&#x20;– Select specific properties**

```javascript
function pick(obj, keys) {
  const keySet = new Set(keys);
  const result = {};

  for (const key of keySet) {
    if (Object.hasOwn(obj, key)) {
      result[key] = obj[key];
    }
  }

  return result;
}

const user = {
  id: 101,
  name: "John",
  age: 30,
  city: "Pune",
};

console.log(pick(user, ["name", "age"]));
```

Output:

```javascript
{
  name: "John",
  age: 30
}
```

### **B.&#x20;**`omit()`**&#x20;– Exclude specific properties**

```javascript
function omit(obj, keys) {
  const keySet = new Set(keys);
  const result = {};

  for (const key of Reflect.ownKeys(obj)) {
    if (!keySet.has(key)) {
      const descriptor =
        Object.getOwnPropertyDescriptor(obj, key);

      if (descriptor.enumerable) {
        result[key] = obj[key];
      }
    }
  }

  return result;
}

const user = {
  id: 101,
  name: "John",
  password: "secret",
  city: "Pune",
};

console.log(omit(user, ["password"]));
```

Output:

```javascript
{
  id: 101,
  name: "John",
  city: "Pune"
}
```

This version considers symbol keys as well as string keys, but intentionally copies only enumerable properties.

## **2.&#x20;**`pickBy()`**&#x20;and&#x20;**`omitBy()`

These functions filter based on a callback rather than a predefined list of keys.

```javascript
function pickBy(obj, callback) {
  return Object.fromEntries(
    Object.entries(obj).filter(([key, value]) =>
      callback(value, key)
    )
  );
}

function omitBy(obj, callback) {
  return Object.fromEntries(
    Object.entries(obj).filter(([key, value]) =>
      !callback(value, key)
    )
  );
}
```

Example:

```javascript
const employee = {
  name: "John",
  age: 30,
  salary: 50000,
  active: true,
};

console.log(
  pickBy(employee, value => typeof value === "number")
);
```

Output:

```javascript
{
  age: 30,
  salary: 50000
}
```

**Performance tip:** `Set.has()` is generally preferable to repeatedly using `Array.includes()` when filtering many properties against a large key list.

## **3. Deep pick – Select properties recursively**

Consider this object:

```javascript
const user = {
  id: 101,
  password: "secret",
  profile: {
    name: "John",
    age: 30,
    address: {
      city: "Pune",
      zip: 411001,
      secretNote: "Private",
    },
  },
  settings: {
    theme: "dark",
    language: "English",
  },
};
```

Suppose you want to select `name`, `city`, and `zip`, regardless of their nesting level.

Expected result:

```javascript
{
  profile: {
    name: "John",
    address: {
      city: "Pune",
      zip: 411001
    }
  }
}
```

### **Implementation**

```javascript
function deepPick(value, keys) {
  const keySet = new Set(keys);

  function pickRecursive(current) {
    if (
      current === null ||
      typeof current !== "object" ||
      current instanceof Date ||
      current instanceof RegExp
    ) {
      return current;
    }

    if (Array.isArray(current)) {
      return current
        .map(pickRecursive)
        .filter(item => item !== EMPTY);
    }

    const result = {};

    for (const [key, child] of Object.entries(current)) {
      if (keySet.has(key)) {
        result[key] = child;
      } else if (
        child !== null &&
        typeof child === "object"
      ) {
        const nested = pickRecursive(child);

        if (nested !== EMPTY && hasSelectedProperties(nested)) {
          result[key] = nested;
        }
      }
    }

    return Object.keys(result).length ? result : EMPTY;
  }

  function hasSelectedProperties(value) {
    if (Array.isArray(value)) {
      return value.length > 0;
    }

    if (value !== null && typeof value === "object") {
      return Object.keys(value).length > 0;
    }

    return false;
  }

  const EMPTY = Symbol("empty");
  const result = pickRecursive(value);

  return result === EMPTY ? {} : result;
}
```

Usage:

```javascript
const result = deepPick(user, [
  "name",
  "city",
  "zip",
]);

console.log(result);
```

**Important behavior:** This implementation preserves a selected property as-is, including its nested value. When a key is not selected, it searches its nested objects for matching keys.

For example, selecting `profile` keeps the entire `profile` value rather than recursively filtering its children. This is a useful and deliberate distinction.

## **4. Deep omit – Remove properties recursively**

Unlike `omit()`, which only removes top-level properties, `deepOmit()` removes matching keys at every nesting level.

Example:

```javascript
const user = {
  id: 101,
  password: "secret",
  profile: {
    name: "John",
    password: "nested-secret",
    address: {
      city: "Pune",
      password: "another-secret",
    },
  },
};
```

Expected result after omitting `password`:

```javascript
{
  id: 101,
  profile: {
    name: "John",
    address: {
      city: "Pune"
    }
  }
}
```

### **Implementation**

```javascript
function deepOmit(value, keys) {
  const keySet = new Set(keys);
  const seen = new WeakMap();

  function omitRecursive(current) {
    if (
      current === null ||
      typeof current !== "object" ||
      current instanceof Date ||
      current instanceof RegExp
    ) {
      return current;
    }

    // Preserve circular references and shared references.
    if (seen.has(current)) {
      return seen.get(current);
    }

    if (Array.isArray(current)) {
      const result = [];
      seen.set(current, result);

      for (const item of current) {
        result.push(omitRecursive(item));
      }

      return result;
    }

    const result = {};
    seen.set(current, result);

    for (const [key, child] of Object.entries(current)) {
      if (!keySet.has(key)) {
        result[key] = omitRecursive(child);
      }
    }

    return result;
  }

  return omitRecursive(value);
}
```

Usage:

```javascript
const result = deepOmit(user, ["password"]);

console.log(result);
```

This implementation:

- Removes matching keys at every depth.
- Preserves arrays.
- Preserves `Date` and `RegExp` references.
- Handles circular references and shared references.
- Does not mutate the original object.

**Limitation:** This version is designed for ordinary objects, arrays, dates, and regular expressions. It does not recursively clone the contents of `Map` or `Set`, and it copies enumerable string-keyed properties rather than symbols or non-enumerable properties.

## **5. Important difference: Deep pick vs path-based pick**

There are two different interpretations of deep picking.

**Global key-based selection**

```javascript
deepPick(user, ["city"]);
```

Selects every matching `city` property, wherever it appears.

**Path-based selection**

```javascript
deepPickByPath(user, [
  "profile.address.city",
]);
```

Selects only the property at that exact path.

These are different requirements. For production utilities, path-based selection is often more precise.

### **Path-based deep pick**

```javascript
function deepPickByPath(obj, paths) {
  const result = {};

  for (const path of paths) {
    const parts = Array.isArray(path)
      ? path
      : path.split(".");

    if (!parts.length) continue;

    let source = obj;
    let target = result;
    let valid = true;

    for (let i = 0; i < parts.length; i++) {
      const key = parts[i];

      if (
        source === null ||
        typeof source !== "object" ||
        !Object.hasOwn(source, key)
      ) {
        valid = false;
        break;
      }

      if (i === parts.length - 1) {
        target[key] = source[key];
      } else {
        if (
          target[key] === undefined ||
          target[key] === null ||
          typeof target[key] !== "object"
        ) {
          target[key] = Array.isArray(source[key]) ? [] : {};
        }

        source = source[key];
        target = target[key];
      }
    }

    if (!valid) continue;
  }

  return result;
}
```

Example:

```javascript
const data = {
  id: 1,
  profile: {
    name: "John",
    address: {
      city: "Pune",
      zip: 411001,
    },
  },
  settings: {
    theme: "dark",
  },
};

console.log(
  deepPickByPath(data, [
    "profile.name",
    "profile.address.city",
  ])
);
```

Output:

```javascript
{
  profile: {
    name: "John",
    address: {
      city: "Pune"
    }
  }
}
```

This simple implementation assumes ordinary object paths and does not handle conflicting paths where a selected parent is also selected as a complete value. For property names containing dots or symbol keys, pass path segments as arrays rather than dot-separated strings.

## **6. Edge cases and implementation corrections**

| Edge case                 | What to consider                                                         |
| ------------------------- | ------------------------------------------------------------------------ |
| `null`                    | `typeof null` is `"object"`; handle it explicitly.                       |
| Arrays                    | Process separately to preserve array structure.                          |
| Date and RegExp           | Treat as special objects rather than ordinary records.                   |
| Circular references       | Use `WeakMap` to avoid infinite recursion and preserve cycles.           |
| Shared references         | Reuse the same cloned reference through `WeakMap`.                       |
| Symbol keys               | `Object.entries()` ignores symbols; use `Reflect.ownKeys()` if required. |
| Inherited properties      | `Object.entries()` ignores inherited properties.                         |
| Non-enumerable properties | Not copied by `Object.entries()`.                                        |
| Empty nested objects      | Decide whether to retain or remove branches with no selected properties. |
| Deep recursion            | Very deeply nested input can exceed the call stack.                      |

### **A correction to the original&#x20;**`deepPick()`

This pattern:

```javascript
const nested = deepPick(value, keys);

if (Object.keys(nested).length > 0) {
  result[key] = nested;
}
```

has a subtle issue: an array of primitive values can be considered nonempty even though none of its elements contain a matching key.

You should explicitly define whether arrays with no matching object properties should be retained or removed. The expected behavior depends on the utility's contract.

Also, a `WeakSet` alone is not enough to preserve circular references in a cloned result. A `WeakMap` is more appropriate because it maps each original object to its corresponding output object.

## **7. Time and space complexity**

Let:

- `N` = number of properties and array elements traversed.
- `K` = number of keys to pick or omit.

| Function          | Typical time complexity | Additional space |
| ----------------- | ----------------------- | ---------------- |
| `pick()` with Set | O(N + K)                | O(K)             |
| `omit()` with Set | O(N + K)                | O(N)             |
| `pickBy()`        | O(N)                    | O(N)             |
| `omitBy()`        | O(N)                    | O(N)             |
| `deepPick()`      | O(N + K)                | O(N) worst case  |
| `deepOmit()`      | O(N + K)                | O(N)             |

The recursive functions traverse the object graph. The `WeakMap` also requires memory proportional to the number of visited objects.

These estimates assume ordinary property access. Getters, proxies, and custom behavior can add costs or side effects.

## **8. Real-world React scenario**

**Scenario:** An API returns a user object containing private fields. You want to prepare a safe object for a profile component.

```javascript
const apiUser = {
  id: 101,
  name: "John",
  passwordHash: "secret",
  profile: {
    email: "john@example.com",
    phone: "1234567890",
    internalToken: "abc123",
  },
};
```

Use an allowlist with `pick()`:

```javascript
const profileData = pick(apiUser, [
  "id",
  "name",
  "profile",
]);

console.log(profileData);
```

For nested filtering, use an explicit nested selection:

```javascript
const safeProfile = {
  ...pick(apiUser, ["id", "name"]),
  profile: pick(apiUser.profile, ["email", "phone"]),
};
```

In React:

```javascript
function UserProfile({ user }) {
  const safeProfile = {
    ...pick(user, ["id", "name"]),
    profile: pick(user.profile ?? {}, ["email", "phone"]),
  };

  return (
    <div>
      <h2>{safeProfile.name}</h2>
      <p>{safeProfile.profile.email}</p>
      <p>{safeProfile.profile.phone}</p>
    </div>
  );
}
```

**Security recommendation:** Prefer allowlisting with `pick()` when preparing data for display or transmission. Do not rely on `omit()` alone to secure sensitive information, because new sensitive fields may be added to an API response later. Backend authorization and data filtering are still essential.

## **9. Senior JavaScript interview questions**

**Interview revision**

12/12 revealed

1\. What is the difference between pick and omit?

pick creates an object containing selected keys. omit creates an object excluding specified keys.

2\. What is the difference between shallow pick and deep pick?

Shallow pick checks only top-level keys. Deep pick recursively searches nested objects and arrays according to its defined selection rules.

3\. How would you remove a property at every nesting level?

Use recursive traversal with a Set of excluded keys and reconstruct each object and array.

4\. How do you handle circular references in deepOmit?

Use a WeakMap mapping each original object to its output clone. Register the clone before traversing its children.

5\. Why is WeakSet insufficient for cloning circular objects?

WeakSet only records whether an object was visited. It cannot tell you which output object corresponds to the original.

6\. How do you preserve arrays during recursive filtering?

Check Array.isArray() and recursively process each element into a new array.

7\. How do you preserve symbol keys?

Use Reflect.ownKeys() instead of Object.entries(), and decide whether non-enumerable properties should also be copied.

8\. What is the difference between deepPick by key and deepPick by path?

Key-based selection matches a key at any depth. Path-based selection matches only a specific property path.

9\. Does deepOmit automatically clone Date, Map and Set?

No. Each built-in type needs appropriate handling. Returning a Date unchanged preserves its reference, not an independent clone.

10\. How would you optimize pick for a large object?

Use a Set for key lookup, or iterate over the requested keys directly when the requested key list is smaller than the object.

11\. Why should an API response use allowlisting?

It ensures only explicitly approved fields are included, reducing the risk of accidentally exposing newly added sensitive fields.

12\. Can recursive deep filtering cause stack overflow?

Yes. Extremely deep structures can exceed the JavaScript call stack. An iterative traversal with an explicit stack can avoid recursive call-stack growth.

Hide all answers

## **10. Final interview cheat sheet**

```javascript
// Pick by keys
pick(obj, ["name", "age"]);

// Omit by keys
omit(obj, ["password"]);

// Pick by condition
pickBy(obj, value => typeof value === "number");

// Omit by condition
omitBy(obj, value => value === null);

// Pick recursively by matching key names
deepPick(obj, ["name", "city"]);

// Omit recursively by matching key names
deepOmit(obj, ["password", "token"]);

// Pick using exact paths
deepPickByPath(obj, ["profile.address.city"]);
```

**Senior interview takeaway:** The most important part of implementing these utilities is not just using `filter()` or recursion. It is defining the expected behavior for nested objects, arrays, circular references, symbols, built-in objects, and shared references before writing the implementation.
