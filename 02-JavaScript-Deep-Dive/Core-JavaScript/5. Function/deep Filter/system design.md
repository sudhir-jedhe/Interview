***system design.md***

n this question, you must implement a function that takes two arguments object and filter function, then returns a filtered object.

To filter an object recursively based on a callback function, we need to:

1. Iterate over the properties of the object.
2. Check if each property satisfies the callback function.
3. Retain nested structures that meet the condition or contain elements that meet the condition.

Here's how to implement the `filter` function:

---

### Implementation

```javascript
function filter(collection, callback) {
  if (typeof collection !== 'object' || collection === null) {
    // Base case: if the element is not an object, check with the callback
    return callback(collection) ? collection : undefined;
  }

  // Recursively filter properties
  const result = Array.isArray(collection) ? [] : {};

  for (const key in collection) {
    if (collection.hasOwnProperty(key)) {
      const filteredValue = filter(collection[key], callback);

      // Only include properties that pass the filter or contain nested valid elements
      if (filteredValue !== undefined) {
        result[key] = filteredValue;
      }
    }
  }

  // Return the object only if it contains properties
  return Object.keys(result).length > 0 ? result : undefined;
}

// Example 1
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
      j: 6,
    },
  },
};
const callback1 = (element) => element >= 0;
const filtered1 = filter(input1, callback1);
console.log(filtered1); // { a: 1, b: { c: 2, h: { i: 5, j: 6 } } }

// Example 2
const input2 = {
  a: 1,
  b: {
    c: "Hello World",
    d: 2,
    e: {
      f: {
        g: -4,
      },
    },
    h: "Good Night Moon",
  },
};
const callback2 = (element) => typeof element === "string";
const filtered2 = filter(input2, callback2);
console.log(filtered2); // { b: { c: 'Hello World', h: 'Good Night Moon' } }
```

---

### Explanation

1. **Base Case**:  
   If the `collection` is not an object or array (e.g., a primitive value), directly apply the `callback`. Return the value if it passes the callback, otherwise return `undefined`.

2. **Recursive Case**:  
   - Iterate through each property of the object.
   - Recursively apply `filter` to the property's value.
   - If the returned value is not `undefined`, add it to the result object.

3. **Return Value**:  
   - For objects: Return the filtered object if it contains any valid properties; otherwise return `undefined`.
   - For arrays: Same logic applies.

4. **Edge Cases**:  
   - Empty objects or arrays are handled naturally.
   - If all elements fail the `callback`, the result is an empty object/array.

This approach ensures a clean and recursive solution that works for deeply nested objects.

***********************

# `system design.md`**&#x20;– Recursive Object Filter**

This version introduces an important difference from the previous implementations: **the recursive function can process both objects and arrays, and it returns the filtered value itself rather than always returning an object.**

The overall approach is useful, but there are a few edge cases and one important design flaw to correct before considering it interview-ready.

## **1. Understand the implementation**

```javascript
function filter(collection, callback) {
  if (typeof collection !== "object" || collection === null) {
    return callback(collection) ? collection : undefined;
  }

  const result = Array.isArray(collection) ? [] : {};

  for (const key in collection) {
    if (collection.hasOwnProperty(key)) {
      const filteredValue = filter(collection[key], callback);

      if (filteredValue !== undefined) {
        result[key] = filteredValue;
      }
    }
  }

  return Object.keys(result).length > 0 ? result : undefined;
}
```

### **Execution flow**

1. **Base case:** If the value is a primitive or `null`, call the callback.
2. **Determine the container:** Create an array if the input is an array; otherwise create an object.
3. **Iterate:** Visit each own enumerable property.
4. **Recurse:** Process each property's value.
5. **Build result:** Include values whose recursive result is not `undefined`.
6. **Remove empty containers:** Return `undefined` when no properties remain.

## **2. Example execution**

### **Example 1: Filter positive numbers**

```javascript
const input = {
  a: 1,
  b: {
    c: 2,
    d: -3,
    e: {
      f: {
        g: -4
      }
    },
    h: {
      i: 5,
      j: 6
    }
  }
};

const callback = value =>
  typeof value === "number" && value >= 0;

console.log(filter(input, callback));
```

Output:

```javascript
{
  a: 1,
  b: {
    c: 2,
    h: {
      i: 5,
      j: 6
    }
  }
}
```

The nested `e` object is removed because all its descendants fail the callback.

### **Example 2: Filter strings**

```javascript
const input = {
  a: 1,
  b: {
    c: "Hello World",
    d: 2,
    e: {
      f: {
        g: -4
      }
    },
    h: "Good Night Moon"
  }
};

const callback = value => typeof value === "string";

console.log(filter(input, callback));
```

Output:

```javascript
{
  b: {
    c: "Hello World",
    h: "Good Night Moon"
  }
}
```

## **3. Important problems in the original implementation**

### **Problem 1:&#x20;**`undefined`**&#x20;is used as the removal marker**

This is the most important logical issue.

Consider:

```javascript
const input = {
  a: undefined,
  b: null
};

const callback = value => value === undefined || value === null;
```

The callback accepts both values. However, the function returns `undefined` for an accepted `undefined` value and then treats it as rejected:

```javascript
if (filteredValue !== undefined) {
  result[key] = filteredValue;
}
```

So the property `a` is lost.

**Solution:** Use a unique `Symbol` as the removal marker.

### **Problem 2:&#x20;**`hasOwnProperty()`**&#x20;can be overridden**

This can fail:

```javascript
const input = {
  hasOwnProperty: null,
  a: 10
};
```

Calling `collection.hasOwnProperty(key)` may throw an error.

Prefer:

```javascript
Object.hasOwn(collection, key);
```

Or, for compatibility with older JavaScript environments:

```javascript
Object.prototype.hasOwnProperty.call(collection, key);
```

### **Problem 3: Empty root containers return&#x20;**`undefined`

The original explanation says that an empty object or array is returned when all elements fail. That is not what the code does.

```javascript
console.log(filter({}, () => true));
// undefined

console.log(filter({ a: -1 }, () => false));
// undefined
```

The implementation returns `undefined` for an empty result, including at the root level.

This is a design decision, not necessarily a bug. The contract must specify whether an empty result should be `{}`, `[]`, or `undefined`.

### **Problem 4: Special JavaScript objects are not supported**

For example:

```javascript
const input = {
  createdAt: new Date(),
  values: new Map([["a", 10]])
};
```

`Date` and `Map` are objects, but their contents are not ordinary enumerable object properties. The recursive implementation may remove them as empty containers.

A better design distinguishes plain objects from special objects.

### **Problem 5: Circular references**

```javascript
const input = {
  name: "Alice"
};

input.self = input;
```

The function keeps calling itself through `self`, causing infinite recursion and eventually a stack overflow.

The implementation needs cycle detection if circular references are part of the requirements.

### **Problem 6: Array behavior needs a clear contract**

The implementation creates an array for array inputs, which is good. However, `for...in` can also visit custom enumerable properties added to arrays.

A numeric-index loop or `for...of` is more appropriate when filtering array elements.

## **4. Improved interview-ready implementation**

This version addresses the `undefined` issue, preserves arrays, validates inputs, and distinguishes plain objects from special objects.

**Contract:** It filters primitive values using the callback, recursively processes arrays and plain objects, removes empty nested containers, and returns `undefined` if the root object becomes empty. It assumes an acyclic tree-shaped input.

```javascript
function filter(collection, callback) {
  "use strict";

  if (
    collection === null ||
    typeof collection !== "object" ||
    Array.isArray(collection) ||
    Object.getPrototypeOf(collection) !== Object.prototype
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

  function filterValue(value, key, parent) {
    if (Array.isArray(value)) {
      const result = [];

      for (const item of value) {
        const filtered = filterValue(item, undefined, value);

        if (filtered !== REMOVE) {
          result.push(filtered);
        }
      }

      return result.length > 0 ? result : REMOVE;
    }

    if (isPlainObject(value)) {
      const result = Object.create(Object.getPrototypeOf(value));

      for (const [childKey, childValue] of Object.entries(value)) {
        const filtered = filterValue(
          childValue,
          childKey,
          value
        );

        if (filtered !== REMOVE) {
          Object.defineProperty(result, childKey, {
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

    // Date, Map, Set and other non-plain objects are leaf values.
    return callback(value, key, parent) ? value : REMOVE;
  }

  const result = filterValue(collection, undefined, undefined);

  return result === REMOVE ? undefined : result;
}
```

### **Test the improved implementation**

```javascript
const input = {
  name: "Alice",
  age: 30,
  scores: [10, -5, 20],
  details: {
    city: "Pune",
    salary: -100
  },
  optional: undefined
};

const result = filter(input, value => {
  return (
    typeof value === "string" ||
    typeof value === "undefined" ||
    (typeof value === "number" && value > 0)
  );
});

console.log(result);
```

Output:

```javascript
{
  name: "Alice",
  age: 30,
  scores: [10, 20],
  details: {
    city: "Pune"
  },
  optional: undefined
}
```

Notice that `optional` is preserved because `undefined` is an accepted value, not the removal marker.

## **5. Comparison with previous implementations**

| Feature                        | `5.md` | `system design.md` |
| ------------------------------ | ------ | ------------------ |
| Recursive filtering            | Yes    | Yes                |
| Supports nested objects        | Yes    | Yes                |
| Preserves arrays               | No     | Yes                |
| Callback on primitive values   | Yes    | Yes                |
| Callback on `null`             | Yes    | Yes                |
| Removes empty nested objects   | Yes    | Yes                |
| Non-mutating                   | Yes    | Yes                |
| Preserves accepted `undefined` | No     | No                 |
| Circular reference support     | No     | No                 |
| Special object support         | No     | No                 |

## **6. Senior interview questions**

**Q1. Why is recursion suitable for this problem?**

Because nested objects can contain other nested objects at arbitrary depths. Recursion allows us to apply the same filtering logic at every level.

**Q2. Why use&#x20;**`Array.isArray()`**?**

Because `typeof []` returns `"object"`. We need to distinguish arrays from ordinary objects to preserve their structure.

**Q3. Why use&#x20;**`Symbol`**&#x20;instead of&#x20;**`undefined`**?**

Because `undefined` is a valid JavaScript value. A unique symbol provides an unambiguous signal that a value should be removed.

**Q4. What is the difference between&#x20;**`Object.keys()`**&#x20;and&#x20;**`for...in`**?**

- `Object.keys()` returns an array of an object's own enumerable string keys.
- `for...in` iterates over enumerable string keys, including inherited ones.

**Q5. How would you support circular references?**

Use a `WeakMap` to track previously visited objects and their corresponding filtered results. The implementation must also define how empty objects and shared references should behave.

**Q6. How would you use this in React?**

For filtering nested API response data, create a new result rather than modifying the original state. This helps maintain React's immutable state-update pattern.

## **7. System design considerations**

Before implementing this function in a production application, clarify these requirements:

| Requirement         | Design decision                                |
| ------------------- | ---------------------------------------------- |
| Empty nested object | Remove or preserve?                            |
| Empty root object   | Return `{}` or `undefined`?                    |
| Arrays              | Preserve, compact, or retain original indexes? |
| `undefined` values  | Valid values or removal?                       |
| `null` values       | Pass to callback or always remove?             |
| Date, Map, Set      | Treat as leaf values or recursively process?   |
| Circular references | Support or reject?                             |
| Mutation            | Modify original or return a new object?        |
| Deep nesting        | Recursive or iterative implementation?         |

**Key interview takeaway:** The challenge is not simply writing a recursive function. It is defining the behavior for different JavaScript data types, empty containers, mutation, and object references. A senior developer should clarify these requirements before choosing the implementation.
