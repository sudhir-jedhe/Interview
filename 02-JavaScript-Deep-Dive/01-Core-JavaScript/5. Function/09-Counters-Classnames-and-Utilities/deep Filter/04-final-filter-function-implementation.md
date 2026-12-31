Here’s the revised and detailed implementation of your `filter` function along with an example usage and explanation.

### Final `filter` Function Implementation

```javascript
function filter(collection, callback) {
  // DO NOT REMOVE
  "use strict";

  // Process each key in the collection using reduce
  return Object.keys(collection).reduce((acc, curr) => {
    const value = collection[curr];

    // Check if the current value is a nested object
    if (typeof value === "object" && value !== null) {
      // Recursively filter the nested object
      const subObject = filter(value, callback);

      // Include non-empty filtered nested objects in the result
      if (Object.keys(subObject).length > 0) {
        acc[curr] = subObject;
      }
    } 
    // Apply the callback to non-object values
    else if (callback(value)) {
      acc[curr] = value;
    }

    return acc;
  }, {}); // Start with an empty accumulator object
}
```

### Example Usage

#### Input 1: Filtering Positive Numbers

```javascript
const input1 = {
  a: 1,
  b: {
    c: 2,
    d: -3,
    e: {
      f: {
        g: -4,
      },
    },
    h: {
      i: 5,
      j: -6,
    },
  },
};

const isPositive = (num) => typeof num === "number" && num > 0;

console.log(filter(input1, isPositive));
```

<details><summary>Show Output</summary>


```javascript
{
  a: 1,
  b: {
    c: 2,
    h: {
      i: 5,
    },
  },
}
```

---


</details>

#### Input 2: Filtering Strings

```javascript
const input2 = {
  name: "Alice",
  age: 30,
  details: {
    address: "123 Main St",
    contact: {
      phone: "555-1234",
      email: null,
    },
  },
  active: true,
};

const isString = (value) => typeof value === "string";

console.log(filter(input2, isString));
```

<details><summary>Show Output</summary>


```javascript
{
  name: "Alice",
  details: {
    address: "123 Main St",
    contact: {
      phone: "555-1234",
    },
  },
}
```

---


</details>

### Explanation

1. **Recursive Filtering**:
   - If a value is an object, the function calls itself (`filter`) recursively.
   - Non-empty results from nested objects are added to the final result.

2. **Callback Check**:
   - For primitive values (e.g., strings, numbers, booleans), the `callback` function decides whether the key-value pair is included in the result.

3. **Empty Objects**:
   - If a nested object becomes empty after filtering, it is omitted from the final result.

---

### Benefits

- **Clean Filtering**:
  Only retains values that satisfy the `callback` and non-empty nested objects.

- **Flexibility**:
  Can handle a wide range of filtering conditions with custom `callback` functions.

- **Deep Nesting**:
  Works seamlessly with deeply nested objects.

This implementation is robust, efficient, and handles edge cases like `null` values and empty objects gracefully.

**************************

# `5.md`** – Recursive Filter Using **`reduce()`

This implementation is a **non-mutating recursive filter**. It creates a new object, checks each value, recursively processes nested objects, and keeps only values accepted by the callback.

The overall approach is good for nested plain objects, but the claim that it is fully robust is too strong. There are important edge cases to understand for a senior JavaScript interview.

## **1. How the implementation works**

```javascript
function filter(collection, callback) {
  "use strict";

  return Object.keys(collection).reduce((acc, curr) => {
    const value = collection[curr];

    if (typeof value === "object" && value !== null) {
      const subObject = filter(value, callback);

      if (Object.keys(subObject).length > 0) {
        acc[curr] = subObject;
      }
    } else if (callback(value)) {
      acc[curr] = value;
    }

    return acc;
  }, {});
}
```

| Code                                          | Explanation                                            |
| --------------------------------------------- | ------------------------------------------------------ |
| `Object.keys(collection)`                     | Gets the object's own enumerable string keys.          |
| `.reduce()`                                   | Builds a new result object.                            |
| `const value = collection[curr]`              | Reads the current property's value.                    |
| `typeof value === "object" && value !== null` | Identifies non-null objects for recursive processing.  |
| `filter(value, callback)`                     | Recursively filters nested objects.                    |
| `Object.keys(subObject).length > 0`           | Checks whether the nested result has properties.       |
| `callback(value)`                             | Decides whether a primitive value should be retained.  |
| `acc[curr] = value`                           | Adds an accepted value to the result.                  |
| `return acc`                                  | Returns the accumulated result for the next iteration. |

## **2. Execution walkthrough**

Consider this input:

```javascript
const input = {
  a: 10,
  b: {
    c: 20,
    d: -5,
    e: {
      f: 30,
      g: -10
    }
  },
  h: -15
};

const result = filter(
  input,
  value => typeof value === "number" && value > 0
);

console.log(result);
```

The recursive execution is:

1. At the root, `a` is `10`. The callback returns `true`, so `a` is included.
2. `b` is an object, so the function recursively processes it.
3. Inside `b`, `c` is `20`, so it is included.
4. `d` is `-5`, so it is excluded.
5. `e` is another object, so recursion continues.
6. Inside `e`, `f` is `30` and is included; `g` is `-10` and is excluded.
7. The filtered `e` is non-empty, so it is included in `b`.
8. The filtered `b` is non-empty, so it is included in the root.
9. `h` is `-15`, so it is excluded.

Output:

```javascript
{
  a: 10,
  b: {
    c: 20,
    e: {
      f: 30
    }
  }
}
```

## **3. Important limitations and edge cases**

Although the implementation handles `null` correctly, it does not handle every JavaScript object type.

| Case                       | Current implementation      | Why it matters                                                                       |
| -------------------------- | --------------------------- | ------------------------------------------------------------------------------------ |
| `null`                     | Handled as a primitive      | `null !== null` is false, so callback receives it.                                   |
| Nested plain objects       | Supported                   | This is the intended use case.                                                       |
| Arrays                     | Not correctly preserved     | Arrays are treated as objects and converted into ordinary objects with numeric keys. |
| Empty arrays               | Removed                     | They produce an empty recursive result.                                              |
| `Date`                     | Not handled correctly       | Its enumerable keys are usually empty, so it is removed.                             |
| `Map` / `Set`              | Not handled correctly       | Their entries are not enumerable through `Object.keys()`.                            |
| Root `null` or `undefined` | Throws an error             | `Object.keys()` cannot process these values.                                         |
| Invalid callback           | Throws eventually           | There is no explicit callback validation.                                            |
| Circular references        | Infinite recursion          | There is no cycle detection.                                                         |
| Very deep objects          | May overflow the call stack | Recursion consumes stack space.                                                      |

### **Important: Arrays become objects**

For example:

```javascript
const input = {
  scores: [10, -5, 20]
};

const result = filter(
  input,
  value => typeof value === "number" && value > 0
);

console.log(result);
```

The current implementation produces:

```javascript
{
  scores: {
    0: 10,
    2: 20
  }
}
```

It does not preserve the array as `[10, 20]`.

### **Important: The original object is not modified**

Unlike the previous in-place filtering approach, this implementation creates a new object through `reduce()`.

```javascript
const input = {
  age: 30,
  salary: -100
};

const result = filter(
  input,
  value => typeof value === "number" && value > 0
);

console.log(result); // { age: 30 }
console.log(input);  // { age: 30, salary: -100 }
console.log(result === input); // false
```

This is generally preferable when working with React state because it avoids mutating existing state objects.

## **4. Improved implementation**

The following version explicitly supports nested plain objects and arrays. It also validates the input and callback.

**Defined behavior:**

- Primitive values are checked by the callback.
- Nested plain objects are recursively filtered.
- Arrays are recursively filtered and remain arrays.
- Empty nested objects and arrays are omitted.
- Non-plain objects such as `Date`, `Map`, and `Set` are treated as leaf values and passed to the callback.

```javascript
function filter(collection, callback) {
  "use strict";

  if (
    collection === null ||
    typeof collection !== "object" ||
    Array.isArray(collection)
  ) {
    throw new TypeError("Collection must be a plain object");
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

  function filterValue(value) {
    // Handle arrays and preserve their array structure.
    if (Array.isArray(value)) {
      const result = [];

      for (const item of value) {
        const filtered = filterValue(item);

        if (filtered !== REMOVE) {
          result.push(filtered);
        }
      }

      return result.length > 0 ? result : REMOVE;
    }

    // Recursively process plain objects.
    if (isPlainObject(value)) {
      const result = {};

      for (const [key, item] of Object.entries(value)) {
        const filtered = filterValue(item);

        if (filtered !== REMOVE) {
          Object.defineProperty(result, key, {
            value: filtered,
            enumerable: true,
            writable: true,
            configurable: true
          });
        }
      }

      return Object.keys(result).length > 0
        ? result
        : REMOVE;
    }

    // Apply callback to leaf values.
    return callback(value) ? value : REMOVE;
  }

  const result = filterValue(collection);

  return result === REMOVE ? {} : result;
}
```

Example:

```javascript
const input = {
  name: "Alice",
  age: 30,
  scores: [10, -5, 20],
  address: {
    city: "Pune",
    pin: -1
  }
};

const result = filter(
  input,
  value => typeof value === "number"
    ? value > 0
    : typeof value === "string"
);

console.log(result);
```

Output:

```javascript
{
  name: "Alice",
  age: 30,
  scores: [10, 20],
  address: {
    city: "Pune"
  }
}
```

**Note:** This improved version does not handle circular references. Supporting circular and shared references requires an explicit object-graph policy, usually involving a `WeakMap`.

## **5. Time and space complexity**

Let:

- \\(n\\) = total number of properties/elements visited.
- \\(d\\) = maximum nesting depth.

| Complexity             | Explanation                                                                  |
| ---------------------- | ---------------------------------------------------------------------------- |
| Time                   | \\(O(n)\\) for a tree-shaped structure, assuming callback execution is O(1). |
| Auxiliary/result space | \\(O(n)\\) for the newly constructed result.                                 |
| Recursion stack        | \\(O(d)\\) for the maximum nesting depth.                                    |

The original implementation uses `reduce()` to construct a new object. The improved implementation uses loops, but both follow the same recursive filtering concept.

## **6. Senior React / JavaScript interview questions**

**Q1. Why use **`reduce()`** instead of **`forEach()`**?**

`reduce()` naturally builds and returns an accumulated result. `forEach()` can also do this, but requires declaring and modifying an accumulator outside the callback.

**Q2. Does this implementation mutate the original object?**

No. It creates new objects for the filtered structure. The original object remains unchanged.

**Q3. Why do we check **`value !== null`**?**

Because:

```javascript
typeof null === "object"; // true
```

Without the null check, the function would incorrectly try to recursively process `null`.

**Q4. Why use a **`Symbol`** as a removal marker?**

Because `undefined` can be a legitimate value. A unique `Symbol` distinguishes a removed value from a value that should be retained.

**Q5. Why is array handling different from object handling?**

Arrays are ordered collections. Filtering should generally preserve their array structure and compact the remaining elements. Ordinary object filtering retains property keys.

**Q6. How would you support circular references?**

Use a `WeakMap` to track original objects and their corresponding transformed objects. However, the implementation must define how empty objects and circular references should be handled before deciding whether to remove them.

**Q7. Why is immutable filtering useful in React?**

React commonly relies on reference equality to detect state changes. Returning a new object makes it easier for React and memoized components to recognize updates.

## **7. Comparison of the five implementations**

| Version | Main technique       | Mutates input? | Main concern                  |
| ------- | -------------------- | -------------- | ----------------------------- |
| `1.md`  | Recursive `forEach`  | No             | Null and array handling       |
| `2.md`  | Recursive `for...in` | No             | Inherited properties and null |
| `3.md`  | Recursive `reduce`   | No             | Repeated object spreading     |
| `4.md`  | Recursive `delete`   | Yes            | Mutates original object       |
| `5.md`  | Recursive `reduce`   | No             | Arrays and special objects    |

**Senior interview takeaway:** Before implementing a recursive filter, clarify whether the input can contain arrays, `null`, dates, empty objects, shared references, or circular references. Also clarify whether the function should mutate the original data or return a new structure.

These requirements determine the correct implementation—not whether you choose `reduce()`, `forEach()`, or `for...of`.
