# **3.2.6. JavaScript — Convert **`undefined`** to **`null`** in Nested Objects and Arrays**

This is a common JavaScript coding interview problem, especially for senior frontend developers.

**Problem statement:** Write a recursive function that replaces every `undefined` value with `null` inside a nested object or array while preserving all other values.

Your implementation has the right approach, but there are some important improvements and edge cases to understand.

## **1. Understand the problem**

Consider this input:

```js
const input = {
  name: "Sudhir",
  age: undefined,
  address: {
    city: "Pune",
    state: undefined
  },
  skills: ["React", undefined, "JavaScript"],
  experience: undefined
};
```

Expected output:

```text
{
  name: "Sudhir",
  age: null,
  address: {
    city: "Pune",
    state: null
  },
  skills: ["React", null, "JavaScript"],
  experience: null
}
```

Requirements:

1. Replace `undefined` with `null`.
2. Support nested objects.
3. Support nested arrays.
4. Preserve strings, numbers, booleans, and existing null values.
5. Decide whether the original input should be mutated or preserved.

## **2. Approach — Recursion**

The solution has three main conditions:

**undefinedToNull(value)**

**Is value undefined?**

Yes

Return `null`

No

Check type

**Is value an array?**

Yes → map each element recursively.

**Is value a non-null object?**

Yes → process each own property recursively.

**Otherwise**

Return the original primitive value.

## **3. Recommended implementation — Immutable version**

For React applications, I generally recommend an immutable implementation because it avoids modifying existing state or API response objects.

```js
function undefinedToNull(value) {
  // Base case
  if (value === undefined) {
    return null;
  }

  // Handle null and primitive values
  if (value === null || typeof value !== "object") {
    return value;
  }

  // Handle arrays
  if (Array.isArray(value)) {
    return value.map((item) => undefinedToNull(item));
  }

  // Handle objects
  const result = {};

  for (const key of Object.keys(value)) {
    result[key] = undefinedToNull(value[key]);
  }

  return result;
}
```

### **Test cases**

```js
console.log(
  undefinedToNull({ a: undefined, b: "BFE.dev" })
);
// { a: null, b: "BFE.dev" }

console.log(
  undefinedToNull(["React", undefined, "JavaScript"])
);
// ["React", null, "JavaScript"]

console.log(
  undefinedToNull({
    a: undefined,
    b: { c: undefined }
  })
);
// { a: null, b: { c: null } }

console.log(
  undefinedToNull({
    user: {
      name: "Sudhir",
      skills: ["React", undefined]
    }
  })
);
// { user: { name: "Sudhir", skills: ["React", null] } }
```

**Complexity:**

- Time: O(n), where n is the number of visited properties and array elements.
- Space: O(n) for the resulting structure, plus recursion stack space proportional to nesting depth.

## **4. Mutable vs immutable implementation**

Your original implementation modifies the existing object.

Let's compare both approaches.

### **A. Mutable version**

```js
function undefinedToNullMutable(value) {
  if (value === undefined) {
    return null;
  }

  if (value === null || typeof value !== "object") {
    return value;
  }

  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i++) {
      value[i] = undefinedToNullMutable(value[i]);
    }

    return value;
  }

  for (const key of Object.keys(value)) {
    value[key] = undefinedToNullMutable(value[key]);
  }

  return value;
}
```

Example:

```js
const original = {
  name: "Sudhir",
  age: undefined
};

const result = undefinedToNullMutable(original);

console.log(result);
// { name: "Sudhir", age: null }

console.log(original === result);
// true
```

The original object is modified.

### **B. Immutable version**

```js
function undefinedToNullImmutable(value) {
  if (value === undefined) {
    return null;
  }

  if (value === null || typeof value !== "object") {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map(undefinedToNullImmutable);
  }

  return Object.fromEntries(
    Object.entries(value).map(([key, val]) => [
      key,
      undefinedToNullImmutable(val)
    ])
  );
}
```

Example:

```js
const original = {
  name: "Sudhir",
  age: undefined
};

const result = undefinedToNullImmutable(original);

console.log(result);
// { name: "Sudhir", age: null }

console.log(original.age);
// undefined

console.log(original === result);
// false
```

The original object remains unchanged.

| Feature              | Mutable                         | Immutable                                   |
| -------------------- | ------------------------------- | ------------------------------------------- |
| Modifies original    | Yes                             | No                                          |
| Creates new objects  | No, for existing objects        | Yes                                         |
| React state friendly | Not recommended                 | Recommended                                 |
| Memory usage         | Generally lower                 | Generally higher                            |
| Side effects         | Possible                        | Avoids mutation of input                    |
| Suitable for         | Controlled data transformations | React state and predictable transformations |

## **5. Important interview edge cases**

A senior-level solution should consider more than ordinary nested JSON-like objects.

### **Edge case 1: Null should remain null**

```js
console.log(undefinedToNull(null));
// null
```

This is why checking `value === null` before treating the value as an object is important.

### **Edge case 2: Nested arrays**

```js
const data = [
  undefined,
  ["React", undefined],
  {
    skills: [undefined, "JavaScript"]
  }
];

console.log(undefinedToNull(data));

// [
//   null,
//   ["React", null],
//   { skills: [null, "JavaScript"] }
// ]
```

### **Edge case 3: Sparse arrays**

A sparse array contains missing indexes, called holes.

```js
const arr = [];

arr[0] = "React";
arr[2] = "JavaScript";

console.log(arr);
// ["React", empty, "JavaScript"]
```

The `map()` method skips holes.

Therefore:

```js
console.log(undefinedToNull(arr));
// ["React", empty, "JavaScript"]
```

If the requirement is to convert both explicit undefined values and array holes into null, use an indexed loop:

```js
function undefinedToNull(value) {
  if (value === undefined) return null;

  if (value === null || typeof value !== "object") {
    return value;
  }

  if (Array.isArray(value)) {
    const result = [];

    for (let i = 0; i < value.length; i++) {
      result[i] = undefinedToNull(value[i]);
    }

    return result;
  }

  const result = {};

  for (const key of Object.keys(value)) {
    result[key] = undefinedToNull(value[key]);
  }

  return result;
}

const arr = ["React", , "JavaScript"];

console.log(undefinedToNull(arr));
// ["React", null, "JavaScript"]
```

This version handles sparse array holes.

### **Edge case 4: Inherited properties**

```js
const parent = {
  inheritedValue: undefined
};

const child = Object.create(parent);

child.name = "Sudhir";
```

Using `Object.keys()` processes only own enumerable properties.

It will not process inherited properties.

This is generally desirable because the function should transform the object's own data rather than modify its prototype chain.

### **Edge case 5: Circular references**

Consider:

```js
const user = {
  name: "Sudhir"
};

user.self = user;
```

A basic recursive implementation will eventually throw:

```text
RangeError: Maximum call stack size exceeded
```

Why?

The function keeps recursively processing `user.self`, which points back to the same object.

For arbitrary object graphs, use a `WeakMap` to track previously visited objects.

```js
function undefinedToNull(value, seen = new WeakMap()) {
  if (value === undefined) return null;

  if (value === null || typeof value !== "object") {
    return value;
  }

  if (seen.has(value)) {
    return seen.get(value);
  }

  const result = Array.isArray(value) ? [] : {};

  seen.set(value, result);

  for (const key of Object.keys(value)) {
    result[key] = undefinedToNull(value[key], seen);
  }

  return result;
}
```

Example:

```js
const user = {
  name: "Sudhir",
  email: undefined
};

user.self = user;

const result = undefinedToNull(user);

console.log(result.email);
// null

console.log(result.self === result);
// true
```

This version preserves circular references and shared references for ordinary enumerable own properties.

## **6. Important limitations of the simple implementation**

The immutable implementation shown earlier is intended for plain JSON-like objects and arrays.

It is not a universal deep-cloning utility.

For example:

| JavaScript value          | Consideration                                                         |
| ------------------------- | --------------------------------------------------------------------- |
| Date                      | A Date object becomes an ordinary object in the simple implementation |
| Map                       | Entries are not processed                                             |
| Set                       | Elements are not processed                                            |
| RegExp                    | Special behavior is not preserved                                     |
| Class instance            | Prototype and class identity are lost                                 |
| Symbol properties         | `Object.keys()` does not include them                                 |
| Non-enumerable properties | Not included                                                          |
| Getter properties         | Reading them may execute code                                         |
| Circular references       | Require cycle tracking                                                |

For API payloads containing ordinary objects and arrays, the simple implementation is usually sufficient.

For arbitrary JavaScript objects, you need a more carefully designed transformation that handles the relevant built-in types and property descriptors.

## **7. Why is this useful in React and enterprise applications?**

Consider an API payload:

```js
const formData = {
  user: {
    name: "Sudhir",
    email: undefined
  },
  preferences: {
    notifications: undefined
  },
  address: null
};
```

When sending it to an API:

```text
JSON.stringify(formData);
```

The undefined object properties are omitted.

But your backend might require explicit null values.

Transform the payload first:

```js
const payload = undefinedToNull(formData);

console.log(JSON.stringify(payload));
```

Output:

```json
{
  "user": {
    "name": "Sudhir",
    "email": null
  },
  "preferences": {
    "notifications": null
  },
  "address": null
}
```

This can be useful when integrating frontend forms with backend APIs that expect explicit null values.

**Important:** Do not automatically convert every undefined value to null without checking the API contract. In PATCH requests, an omitted property and an explicit null may have different meanings.

## **8. Senior React interview questions**

**Q1. Why would you use recursion for this problem?**

Because objects and arrays can contain other objects and arrays at arbitrary nesting levels. Recursion allows the same transformation logic to process every nested value.

**Q2. Why should you check **`Array.isArray()`** before checking for an object?**

Because arrays are also objects according to `typeof`. The array check identifies their special structure and allows us to preserve them as arrays.

**Q3. Why should you check null explicitly?**

Because `typeof null === "object"`. Without a null check, the function may incorrectly try to iterate over null.

**Q4. Why use **`Object.keys()`** instead of **`for...in`**?**

`Object.keys()` returns an object's own enumerable string-keyed properties. `for...in` also traverses enumerable inherited properties.

**Q5. Why use immutable transformation in React?**

It avoids modifying existing state or props, which helps maintain predictable rendering and state updates.

**Q6. What is the difference between **`map()`** and a **`for`** loop for sparse arrays?**

`map()` skips holes. An indexed loop visits each index, allowing us to convert holes into explicit null values.

**Q7. How would you handle circular references?**

Use a `WeakMap` to track previously visited objects and reuse their transformed copies.

## **9. Practice exercises**

Try implementing these without referring to the solution.

**Coding practice**

**Exercise 1: Replace undefined in a simple object.**

Input

{ name: "React", version: undefined }

> **Expected Output:**

{ name: "React", version: null }

Hide answer

**Exercise 2: Handle a nested array.**

Input

[1, undefined, [2, undefined]]

**EXPECTED OUTPUT**

[1, null, [2, null]]

Hide answer

**Exercise 3: Preserve existing null values.**

Input

{ a: null, b: undefined }

**EXPECTED OUTPUT**

{ a: null, b: null }

Hide answer

**Exercise 4: Convert sparse array holes too.**

Input

["React", , "JavaScript"]

**EXPECTED OUTPUT**

["React", null, "JavaScript"]

Hide answer

## **10. Final revision**

Remember these points for your interview:

- Use recursion to handle nested objects and arrays.
- Use `Array.isArray()` to identify arrays.
- Explicitly handle `null`.
- Use `Object.keys()` to process own enumerable properties.
- Use immutable transformation when working with React state.
- Use indexed loops if sparse array holes must become null.
- Use `WeakMap` when circular references must be supported.
- Understand that converting undefined to null changes JSON serialization behavior.

**Recommended next topic:** JavaScript Deep Clone vs Shallow Clone — spread operator, `Object.assign()`, `structuredClone()`, JSON cloning, recursion, circular references, and React state immutability.

