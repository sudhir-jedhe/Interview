***default-values-for-object-properties.md***

The goal here is to assign default values to properties in an object that are undefined, using `Object.assign()` and the spread operator, while keeping key order intact. Let's break it down step-by-step.

### Steps in the Solution

1. **Use `Object.assign()`** to copy the original object and maintain key order.
2. **Use `Array.prototype.reverse()`** to reverse the order of the `defs` arguments, so that default values come from right to left, with the last one having the highest priority.
3. **Overwrite properties** that originally have a value (from the `obj`), effectively giving the object its original values where they exist, and using defaults where they don't.

### Function Definition

```javascript
const defaults = (obj, ...defs) =>
  Object.assign({}, obj, ...defs.reverse(), obj);
```

### Explanation of the Code

1. **`Object.assign({}, obj, ...defs.reverse(), obj)`**:
   - `{}`: Create an empty object as the target for merging.
   - `obj`: Copy all properties from the original object.
   - `...defs.reverse()`: Use the spread operator to unpack and reverse the array of default objects (`defs`). The last object in the list will overwrite properties from earlier ones.
   - `obj` (again at the end): This ensures that any properties already present in the original object are kept, even if the default objects contain `undefined` values.

2. **`defaults({ a: 1 }, { b: 2 }, { b: 6 }, { a: 3 })`**:
   - This will return `{ a: 1, b: 2 }`. Here's the logic:
     - The first object is `{ a: 1 }`, which is merged.
     - The second object is `{ b: 2 }`, so `b` is set to 2.
     - The third object is `{ b: 6 }`, so `b` is overwritten with 6.
     - The last object is `{ a: 3 }`, so `a` is overwritten with 3, but since the first object is already merged, `a` remains 1.

### Example Breakdown

Let's walk through the example:

```javascript
const result = defaults({ a: 1 }, { b: 2 }, { b: 6 }, { a: 3 });
console.log(result);
```

1. **`defaults({ a: 1 }, { b: 2 }, { b: 6 }, { a: 3 })`**:
   - `obj = { a: 1 }`
   - `defs = [{ b: 2 }, { b: 6 }, { a: 3 }]`

2. **`defs.reverse()`** gives `[{ a: 3 }, { b: 6 }, { b: 2 }]`.

3. **`Object.assign({}, obj, { a: 3 }, { b: 6 }, { b: 2 }, obj)`**:
   - `obj = { a: 1 }`
   - Merging `{ a: 1 }` with `{ a: 3 }` results in `{ a: 3 }`.
   - Merging `{ a: 3 }` with `{ b: 6 }` results in `{ a: 3, b: 6 }`.
   - Merging `{ a: 3, b: 6 }` with `{ b: 2 }` results in `{ a: 3, b: 2 }`.
   - Finally, merging `{ a: 3, b: 2 }` with `{ a: 1 }` results in `{ a: 1, b: 2 }`.

### Final Result

```javascript
console.log(result); // { a: 1, b: 2 }
```

- **Explanation**:
  - Property `a` was initially `1`, but the default `{ a: 3 }` didn't overwrite it because the first value `1` was already set.
  - Property `b` started off as `undefined` but was assigned the default value `2` from `{ b: 2 }`.

### Conclusion

This approach works well for assigning default values to properties in an object. It ensures that:

- Properties already defined in `obj` are retained.
- Undefined properties are filled with values from the `defs` objects in the order they are passed (reversed using `reverse()`).
Your explanation does a good job breaking down the mechanics of chaining `Object.assign()` and array reversal. However, there are **two critical logical errors** in this implementation:

---

### Critical Issues

#### 1. It Does NOT Ignore `undefined` Values in `obj`

The primary goal stated is to assign defaults when properties in `obj` are `undefined`.

Because `Object.assign()` copies **all** own enumerable properties (even if their value is `undefined`), placing `obj` at the end of `Object.assign()` will overwrite any defaults with `undefined` if `obj` explicitly contains `a: undefined`.

```javascript
const obj = { a: undefined };
const result = defaults(obj, { a: 10 });

// Expected: { a: 10 }
// Actual:   { a: undefined }

```

Because `obj` is spread last, `{ a: undefined }` overwrites `{ a: 10 }`.

#### 2. Misleading Explanation of Parameter Priority

In your walkthrough, you state:

> *"The third object is `{ b: 6 }`, so `b` is overwritten with 6... The second object is `{ b: 2 }`, so `b` is set to 2."*

In standard JavaScript utility functions (like Lodash's `_.defaults`), defaults defined **earlier** in the argument list take precedence over default objects passed **later**. Reversing `defs` makes the *earliest* default object apply last, overriding later ones.

However, performing `Object.assign({}, obj, ...defs.reverse(), obj)` is redundant. In JavaScript, `Object.assign(A, B)` causes properties in `B` to overwrite properties in `A`.

---

### Modern Corrected Implementation

To properly fill in `undefined` values while preserving key order and priority, you must inspect properties and only assign values when the existing property is strictly `undefined`.

#### Solution 1: Clean Functional Approach (Single Pass)

```javascript
const defaults = (obj, ...defs) => {
  // Merge defaults from left-to-right into a single baseline
  const mergedDefs = Object.assign({}, ...defs);

  // Re-assign missing or undefined values onto a copy of the target object
  const result = Object.assign({}, obj);

  for (const key of Object.keys({ ...mergedDefs, ...obj })) {
    if (result[key] === undefined) {
      result[key] = mergedDefs[key];
    }
  }

  return result;
};

```

#### Solution 2: Using `Object.assign` & Modern `Object.fromEntries`

If you prefer concise syntax:

```javascript
const defaults = (obj, ...defs) => {
  const mergedBaseline = Object.assign({}, ...defs, obj);
  
  // Filter out explicit `undefined` values from `obj` before merging
  const definedObj = Object.fromEntries(
    Object.entries(obj).filter(([_, val]) => val !== undefined)
  );

  return Object.assign({}, mergedBaseline, definedObj);
};

```

---

### Comparison of Behavior

```javascript
const userSettings = { theme: 'dark', timeout: undefined };
const defaultSettings = { theme: 'light', timeout: 3000, retries: 3 };

// Your original implementation:
// Output: { theme: 'dark', timeout: undefined, retries: 3 } ❌ (Failed to default timeout)

// Corrected implementation:
// Output: { theme: 'dark', timeout: 3000, retries: 3 } ✅

```

# **Default Values for Object Properties — JavaScript**

Your correction identifies the main issue correctly: **a property explicitly set to&#x20;**`undefined`**&#x20;should receive a default value**, while properties containing `null`, `false`, `0`, or `""` should remain unchanged.

There is also an important distinction between default-value priority and merge priority.

## **1. Recommended implementation**

If the intended behavior is similar to Lodash's `_.defaults`, where the original object has the highest priority and earlier default objects take priority over later ones:

```javascript
function defaults(obj, ...defs) {
  const result = { ...obj };

  for (const def of defs) {
    for (const key of Object.keys(def)) {
      if (result[key] === undefined) {
        result[key] = def[key];
      }
    }
  }

  return result;
}
```

### **Example**

```javascript
const result = defaults(
  { a: 1, b: undefined, c: null },
  { a: 10, b: 20, d: 30 },
  { b: 40, d: 50, e: 60 }
);

console.log(result);
```

Output:

```javascript
{
  a: 1,
  b: 20,
  c: null,
  d: 30,
  e: 60
}
```

**Why?**

- `a`: Original value `1` is preserved.
- `b`: Original value is `undefined`, so the first default (`20`) is applied.
- `c`: `null` is not `undefined`, so it remains `null`.
- `d`: First default (`30`) wins over the second (`50`).
- `e`: Added from the second defaults object.

## **2. Important: Object key ordering**

JavaScript generally preserves insertion order for string keys, with an exception for integer-index-like keys, which are enumerated first in ascending order.

When an existing property is overwritten, its position does not change.

For example:

```javascript
const obj = { a: undefined, b: 2 };

obj.a = 10;

console.log(Object.keys(obj));
// ["a", "b"]
```

The implementation above preserves the original object's property order and appends newly introduced default properties.

## **3. Alternative: concise implementation**

For a simpler implementation, use a loop with `Object.hasOwn` if you want to distinguish an absent property from an explicitly undefined property.

However, because both should receive defaults in this problem, checking `result[key] === undefined` is sufficient.

```javascript
const defaults = (obj, ...defs) =>
  defs.reduce(
    (result, def) => {
      for (const key of Object.keys(def)) {
        if (result[key] === undefined) {
          result[key] = def[key];
        }
      }
      return result;
    },
    { ...obj }
  );
```

## **4. Important interview edge cases**

| Input value in original object | Should default apply? |
| ------------------------------ | --------------------- |
| `undefined`                    | Yes                   |
| Missing property               | Yes                   |
| `null`                         | No                    |
| `false`                        | No                    |
| `0`                            | No                    |
| `""`                           | No                    |

## **5. Senior JavaScript interview questions**

1. What is the difference between `undefined` and a missing property?
2. How does `Object.assign()` determine which property value wins?
3. Why does `Array.prototype.reverse()` mutate the original array?
4. How would you implement defaults without mutating the input object?
5. How would you support nested default values?
6. How would you handle `null` as a value that should also receive defaults?
7. How would you preserve symbol-keyed properties?
8. What is the difference between Lodash `_.defaults()` and `_.defaultsDeep()`?
9. How would you handle getters and setters in default objects?
10. How would you write a TypeScript generic version of this function?

**Interview takeaway:** Use `result[key] === undefined` when the requirement is to fill both missing and explicitly undefined properties. Use `Object.hasOwn()` when property existence itself matters.

# **10 Senior JavaScript Interview Questions: Default Object Properties**

## **1. What is the difference between&#x20;**`undefined`**&#x20;and a missing property?**

A property can have a value of `undefined` explicitly, or it may not exist on the object at all.

```javascript
const obj = {
  name: undefined
};

console.log(obj.name); // undefined
console.log(obj.age);  // undefined

console.log("name" in obj); // true
console.log("age" in obj);  // false

console.log(Object.hasOwn(obj, "name")); // true
console.log(Object.hasOwn(obj, "age"));  // false
```

**Key differences:**

| Check             | Explicit undefined | Missing property |
| ----------------- | ------------------ | ---------------- |
| `obj.key`         | `undefined`        | `undefined`      |
| `"key" in obj`    | `true`             | `false`          |
| `Object.hasOwn()` | `true`             | `false`          |
| `Object.keys()`   | Included           | Not included     |

**Interview takeaway:** Property access alone cannot distinguish a missing property from one explicitly assigned `undefined`.

## **2. How does&#x20;**`Object.assign()`**&#x20;determine which property value wins?**

`Object.assign()` copies properties from source objects to the target object from left to right.

If multiple objects contain the same property, the last source object's value wins.

```javascript
const obj1 = { name: "Sudhir", age: 25 };
const obj2 = { name: "John", city: "Pune" };
const obj3 = { name: "David" };

const result = Object.assign({}, obj1, obj2, obj3);

console.log(result);
```

Output:

```javascript
{
  name: "David",
  age: 25,
  city: "Pune"
}
```

The spread operator behaves similarly:

```javascript
const result = {
  ...obj1,
  ...obj2,
  ...obj3
};
```

**Important points:**

- Later values overwrite earlier values.
- It performs a shallow copy.
- It copies own enumerable properties, including enumerable symbol properties.
- It does not recursively merge nested objects.
- It invokes getters on source objects and uses setters on the target.

## **3. Why does&#x20;**`Array.prototype.reverse()`**&#x20;mutate the original array?**

`reverse()` reverses the elements of an array in place and returns the same array reference.

```javascript
const defs = [
  { a: 1 },
  { b: 2 },
  { c: 3 }
];

const reversed = defs.reverse();

console.log(defs === reversed); // true
console.log(defs);
```

Output:

```javascript
[
  { c: 3 },
  { b: 2 },
  { a: 1 }
]
```

This can cause unexpected side effects when the original array is reused.

**Solution 1: Use spread**

```javascript
const reversed = [...defs].reverse();
```

**Solution 2: Use&#x20;**`toReversed()`

```javascript
const reversed = defs.toReversed();
```

`toReversed()` returns a new array and does not mutate the original. It is available in modern JavaScript environments.

## **4. How would you implement defaults without mutating the input object?**

Use a shallow copy and assign defaults only when the existing value is `undefined`.

```javascript
function defaults(obj, ...defs) {
  const result = { ...obj };

  for (const def of defs) {
    for (const key of Object.keys(def)) {
      if (result[key] === undefined) {
        result[key] = def[key];
      }
    }
  }

  return result;
}
```

Example:

```javascript
const user = {
  name: "Sudhir",
  age: undefined
};

const defaultUser = {
  name: "Guest",
  age: 25,
  city: "Pune"
};

const result = defaults(user, defaultUser);

console.log(result);
// { name: "Sudhir", age: 25, city: "Pune" }

console.log(user);
// { name: "Sudhir", age: undefined }
```

**Complexity:**

- Time: O(n + k), where n is the total number of properties inspected and k is the number of defaults objects.
- Space: O(m), where m is the number of properties in the resulting object.

The input object is not mutated, but nested objects are still shared because this is a shallow copy.

## **5. How would you support nested default values?**

For nested defaults, recursively merge objects instead of simply overwriting them.

```javascript
function defaultsDeep(obj, ...defs) {
  const result = { ...obj };

  for (const def of defs) {
    for (const key of Object.keys(def)) {
      const current = result[key];
      const fallback = def[key];

      if (current === undefined) {
        result[key] = fallback;
      } else if (
        isPlainObject(current) &&
        isPlainObject(fallback)
      ) {
        result[key] = defaultsDeep(current, fallback);
      }
    }
  }

  return result;
}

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

Example:

```javascript
const user = {
  name: "Sudhir",
  settings: {
    theme: "dark",
    notifications: undefined
  }
};

const defaults = {
  name: "Guest",
  settings: {
    theme: "light",
    notifications: true,
    language: "English"
  }
};

console.log(defaultsDeep(user, defaults));
```

Output:

```javascript
{
  name: "Sudhir",
  settings: {
    theme: "dark",
    notifications: true,
    language: "English"
  }
}
```

**Important:** This example handles plain objects, not arrays, Maps, Sets, or circular references. A production deep-default utility needs explicit rules for those types.

## **6. How would you handle&#x20;**`null`**&#x20;as a value that should also receive defaults?**

The original implementation only checks `undefined`.

If both `null` and `undefined` should receive defaults, use a nullish check.

```javascript
function defaults(obj, ...defs) {
  const result = { ...obj };

  for (const def of defs) {
    for (const key of Object.keys(def)) {
      if (result[key] == null) {
        result[key] = def[key];
      }
    }
  }

  return result;
}
```

Example:

```javascript
const user = {
  name: null,
  age: undefined,
  active: false,
  score: 0
};

const result = defaults(user, {
  name: "Guest",
  age: 25,
  active: true,
  score: 100
});

console.log(result);
```

Output:

```javascript
{
  name: "Guest",
  age: 25,
  active: false,
  score: 0
}
```

Comparison:

| Condition             | `undefined` | `null` | `false` | `0` |
| --------------------- | ----------- | ------ | ------- | --- |
| `value === undefined` | Yes         | No     | No      | No  |
| `value == null`       | Yes         | Yes    | No      | No  |
| `!value`              | Yes         | Yes    | Yes     | Yes |

**Interview takeaway:** Use `== null` intentionally when both `null` and `undefined` should trigger a default. It does not treat other falsy values as missing.

## **7. How would you preserve symbol-keyed properties?**

`Object.keys()` only returns enumerable string-keyed properties. It ignores symbol keys.

Use `Reflect.ownKeys()` to retrieve all own string and symbol keys, including non-enumerable keys.

```javascript
function defaults(obj, ...defs) {
  const result = { ...obj };

  for (const def of defs) {
    for (const key of Reflect.ownKeys(def)) {
      const descriptor = Object.getOwnPropertyDescriptor(def, key);

      if (!descriptor.enumerable) continue;

      if (result[key] === undefined) {
        result[key] = def[key];
      }
    }
  }

  return result;
}
```

Example:

```javascript
const secret = Symbol("secret");

const user = {
  name: "Sudhir"
};

const def = {
  age: 25,
  [secret]: "hidden"
};

const result = defaults(user, def);

console.log(result.age);       // 25
console.log(result[secret]);   // hidden
```

**Important distinction:**

| Method                           | Own string keys | Own symbol keys | Non-enumerable |
| -------------------------------- | --------------- | --------------- | -------------- |
| `Object.keys()`                  | Yes             | No              | No             |
| `Object.getOwnPropertyNames()`   | Yes             | No              | Yes            |
| `Object.getOwnPropertySymbols()` | No              | Yes             | Yes            |
| `Reflect.ownKeys()`              | Yes             | Yes             | Yes            |

## **8. What is the difference between Lodash&#x20;**`_.defaults()`**&#x20;and&#x20;**`_.defaultsDeep()`**?**

Both functions fill missing values, but they differ in nested object handling.

`_.defaults()`**&#x20;— shallow defaults**

```javascript
const user = {
  settings: {
    theme: "dark"
  }
};

const defaultUser = {
  settings: {
    theme: "light",
    language: "English"
  }
};

_.defaults(user, defaultUser);
```

Result:

```javascript
{
  settings: {
    theme: "dark"
  }
}
```

The existing `settings` object is retained as a whole.

`_.defaultsDeep()`**&#x20;— recursive defaults**

```javascript
_.defaultsDeep(user, defaultUser);
```

Result:

```javascript
{
  settings: {
    theme: "dark",
    language: "English"
  }
}
```

| Feature                   | `_.defaults()` | `_.defaultsDeep()` |
| ------------------------- | -------------- | ------------------ |
| Top-level defaults        | Yes            | Yes                |
| Nested defaults           | No             | Yes                |
| Existing values preserved | Yes            | Yes                |
| Mutates destination       | Yes            | Yes                |
| Recursive merge           | No             | Yes                |

Both mutate the destination object. Make a copy first if you need to preserve the original.

## **9. How would you handle getters and setters in default objects?**

JavaScript getters and setters are special property accessors.

Consider:

```javascript
const defaults = {
  get name() {
    console.log("Getter called");
    return "Guest";
  }
};

console.log(defaults.name);
```

Accessing `defaults.name` invokes the getter.

When using `Object.assign()`, source getters are invoked, and target setters may also be invoked.

Example:

```javascript
const source = {
  get name() {
    return "Sudhir";
  }
};

const target = {};

Object.assign(target, source);

console.log(target);
// { name: "Sudhir" }
```

The getter's returned value is copied as a normal data property. The getter itself is not preserved.

If you want to preserve property descriptors, use:

```javascript
const result = Object.defineProperties(
  {},
  Object.getOwnPropertyDescriptors(source)
);
```

This preserves getters, setters, enumerability, and writability for the copied properties.

**Senior interview point:** Decide whether your utility should copy property values or preserve property descriptors. These are different requirements.

## **10. How would you write a TypeScript generic version of this function?**

We can use generics and mapped types to describe the resulting object.

```typescript
type DefaultsResult<T, D> =
  Omit<D, keyof T> & T;

function defaults<T extends object>(
  obj: T,
  ...defs: object[]
): T & Record<PropertyKey, unknown> {
  const result: Record<PropertyKey, unknown> = { ...obj };

  for (const def of defs) {
    for (const key of Reflect.ownKeys(def)) {
      const descriptor = Object.getOwnPropertyDescriptor(def, key);

      if (
        descriptor?.enumerable &&
        result[key] === undefined
      ) {
        result[key] = (def as Record<PropertyKey, unknown>)[key];
      }
    }
  }

  return result as T & Record<PropertyKey, unknown>;
}
```

Example:

```typescript
const user = {
  name: "Sudhir",
  age: undefined as number | undefined
};

const result = defaults(user, {
  age: 25,
  city: "Pune"
});

console.log(result);
```

Output:

```javascript
{
  name: "Sudhir",
  age: 25,
  city: "Pune"
}
```

**TypeScript caveat:** The return type above is intentionally broad. A fully precise type for runtime defaults is difficult because TypeScript cannot know which properties will actually contain `undefined` at runtime.

## **Final interview revision**

| Question | Main concept             |
| -------- | ------------------------ |
| 1        | Property existence       |
| 2        | Object merging           |
| 3        | Array mutation           |
| 4        | Immutability             |
| 5        | Recursion and deep merge |
| 6        | Nullish coalescing       |
| 7        | Symbol properties        |
| 8        | Shallow vs deep defaults |
| 9        | Property descriptors     |
| 10       | TypeScript generics      |

**Most important senior-level concepts:** `Object.assign()`, spread syntax, `Reflect.ownKeys()`, `Object.hasOwn()`, property descriptors, recursion, shallow vs deep cloning, and TypeScript mapped types.
