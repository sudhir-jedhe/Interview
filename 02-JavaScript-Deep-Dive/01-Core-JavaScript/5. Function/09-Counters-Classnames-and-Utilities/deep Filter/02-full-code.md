Here is the `filter` function implementation using recursion, along with the helper function `filterByRecursion`. This approach modifies the original object by filtering out unwanted values and works recursively for nested objects.

### Full Code

```javascript
// DO NOT CHANGE FUNCTION NAMES

function filter(collection, callback) {
  // DO NOT REMOVE
  "use strict";

  // Write your code below
  return filterByRecursion(collection, callback);
}

const filterByRecursion = (collection, callback) => {
  // Iterate over the keys of the collection
  Object.keys(collection).forEach((key) => {
    if (typeof collection[key] === "object") {
      // Recursively process nested objects
      const filteredValue = filterByRecursion(collection[key], callback);
      
      // If the filtered object is empty, delete the key
      if (Object.keys(filteredValue).length === 0 && filteredValue.constructor === Object) {
        delete collection[key];
      }
    } else {
      // Apply the callback to non-object values
      if (!callback(collection[key])) {
        delete collection[key];
      }
    }
  });

  // Return the filtered collection
  return collection;
};
```

### Key Features

1. **Recursion**:
   - The function `filterByRecursion` is called recursively to handle nested objects.
   - For each key in the object, if the value is an object, it is further processed recursively.

2. **Callback Application**:
   - For non-object values, the `callback` function is applied to decide whether to keep or delete the key-value pair.

3. **Deletion of Empty Objects**:
   - If the result of processing a nested object is empty, that key is removed from the parent object.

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

const callback = (value) => value !== null && value !== undefined; // Exclude null and undefined values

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

### Explanation

- The `filterByRecursion` function processes each key of the `collection`.
- If a key's value is an object, the function is called recursively for that object.
- If a key's value is not an object, the `callback` function determines whether the key-value pair should remain in the collection.
- Empty objects are deleted from the parent object.

### Advantages

- **In-place Modification**: Modifies the original object directly, reducing memory usage.
- **Scalable**: Handles deeply nested objects gracefully.
- **Flexible**: Can use different callback functions for various filtering criteria.

********************

# `4.md`** – Recursive Filter Using In-Place Modification**

This implementation uses recursion to filter nested objects by **modifying the original object directly**.

Unlike `3.md`, which creates a new filtered object using `reduce()`, this implementation uses `delete` to remove unwanted properties.

The approach is simple, but it has several important JavaScript edge cases.

## **1. Understand the implementation**

There are two functions:

| Function              | Responsibility                                    |
| --------------------- | ------------------------------------------------- |
| `filter()`            | Main entry point                                  |
| `filterByRecursion()` | Recursively traverses and modifies nested objects |

### **How the code works**

Consider this input:

```javascript
const collection = {
  name: "John",
  age: 30,
  address: {
    city: "New York",
    country: "USA",
    postalCode: null
  },
  job: null
};

const callback = value => value !== null && value !== undefined;
```

Execution flow:

1. `filter()` calls `filterByRecursion()`.
2. `Object.keys()` retrieves the object's own enumerable string keys.
3. Primitive values are passed to the callback.
4. Nested objects are processed recursively.
5. Properties that fail the callback are deleted.
6. Empty nested objects are removed from their parent.
7. The modified original object is returned.

## **2. Important JavaScript concepts**

### **A. Why use **`delete`**?**

The `delete` operator removes an object's own property.

```javascript
const user = {
  name: "John",
  age: 30
};

delete user.age;

console.log(user);
```

Output:

```javascript
{
  name: "John"
}
```

Important: `delete` removes a property, not the variable itself.

### **B. Why use **`Object.keys()`**?**

```javascript
const user = {
  name: "John",
  age: 30
};

console.log(Object.keys(user));
```

Output:

```javascript
["name", "age"]
```

It returns an array containing the object's own enumerable string-keyed property names.

### **C. Why use **`constructor === Object`**?**

Your implementation uses:

```javascript
filteredValue.constructor === Object
```

The intention is to determine whether the value is a plain object.

However, this is not a reliable plain-object check:

- Objects can override their `constructor` property.
- Objects created using `Object.create(null)` have no constructor.
- It does not reliably distinguish all special objects.

A better check is:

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

## **3. Problems in the original implementation**

### **Problem 1: **`null`** is treated as an object**

Your condition:

```javascript
if (typeof collection[key] === "object")
```

For `null`:

```javascript
console.log(typeof null); // "object"
```

Therefore, the function attempts:

```javascript
filterByRecursion(null, callback);
```

Then `Object.keys(null)` throws a `TypeError`.

**Correction:**

```javascript
if (
  collection[key] !== null &&
  typeof collection[key] === "object"
) {
  // Recursive processing
}
```

### **Problem 2: Arrays are processed incorrectly**

Arrays also return `"object"` from `typeof`.

```javascript
const hobbies = ["reading", "gaming"];
```

Your implementation processes the array using `Object.keys()`.

It may appear to work for simple arrays, but it deletes array indexes instead of using normal filtering semantics.

For example:

```javascript
const hobbies = ["reading", null, "gaming"];

delete hobbies[1];

console.log(hobbies);
console.log(hobbies.length);
console.log(1 in hobbies);
```

Output:

```javascript
["reading", empty, "gaming"]
3
false
```

The array has a hole instead of being compacted.

**Correction:** Handle arrays separately and decide whether to preserve indexes or compact the array.

### **Problem 3: Original object is modified**

Consider:

```javascript
const user = {
  name: "John",
  age: 30
};

const result = filter(user, value => value !== 30);

console.log(user === result); // true
```

Because the implementation modifies the original object, both variables reference the same object.

This can create side effects if other components or functions use that object.

### **Problem 4: Dates can be deleted accidentally**

```javascript
const data = {
  joiningDate: new Date("2020-01-01")
};
```

A date has no ordinary enumerable own properties.

The recursive function can treat it as an empty object and delete it.

Dates should generally be handled separately.

### **Problem 5: Circular references cause infinite recursion**

```javascript
const employee = {
  name: "John"
};

employee.manager = employee;
```

The function repeatedly processes `manager`, eventually causing:

```plaintext
RangeError: Maximum call stack size exceeded
```

Use `WeakSet` to track visited objects when modifying the original object in place.

## **4. Improved implementation – In-place recursive filter**

This version preserves your original function names and supports:

- Nested plain objects.
- Nested arrays.
- `null` and `undefined` filtering through the callback.
- Empty object removal.
- Empty array preservation.
- Date preservation.
- Circular reference detection using `WeakSet`.
- Callback arguments `(value, key, parent)`.

```javascript
// DO NOT CHANGE FUNCTION NAMES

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

function filter(collection, callback) {
  "use strict";

  if (
    collection === null ||
    typeof collection !== "object"
  ) {
    throw new TypeError("Collection must be an object or array");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const visited = new WeakSet();

  return filterByRecursion(
    collection,
    callback,
    visited,
    null
  );
}

const filterByRecursion = (
  collection,
  callback,
  visited = new WeakSet(),
  parent = null
) => {
  if (
    collection === null ||
    typeof collection !== "object"
  ) {
    return collection;
  }

  // Preserve Date objects
  if (collection instanceof Date) {
    return collection;
  }

  // Prevent circular recursion
  if (visited.has(collection)) {
    return collection;
  }

  visited.add(collection);

  // Handle arrays
  if (Array.isArray(collection)) {
    for (let i = 0; i < collection.length; i++) {
      if (!(i in collection)) {
        continue;
      }

      const value = collection[i];

      if (
        value !== null &&
        typeof value === "object"
      ) {
        filterByRecursion(
          value,
          callback,
          visited,
          collection
        );
      } else if (!callback(value, i, collection)) {
        delete collection[i];
      }
    }

    return collection;
  }

  // Handle plain objects
  if (isPlainObject(collection)) {
    for (const key of Object.keys(collection)) {
      const value = collection[key];

      if (
        value !== null &&
        typeof value === "object"
      ) {
        filterByRecursion(
          value,
          callback,
          visited,
          collection
        );

        // Remove empty nested plain objects
        if (
          isPlainObject(value) &&
          Object.keys(value).length === 0
        ) {
          delete collection[key];
        }
      } else if (!callback(value, key, collection)) {
        delete collection[key];
      }
    }
  }

  return collection;
};
```

### **Important limitations of this version**

This is an educational implementation, not a universal recursive filtering library.

1. It modifies the original input.
2. Arrays retain their original indexes, potentially creating holes.
3. Empty arrays are preserved.
4. Dates are preserved without invoking the callback.
5. Circular references are not recursively processed again.
6. Shared references are preserved because the original object is reused.
7. A shared object that becomes empty can be deleted from one parent while another parent still references it.
8. `Map`, `Set`, and class instances are not recursively filtered.
9. Very deeply nested structures can still overflow the call stack.

**Important distinction:** This implementation preserves the original circular references because it mutates the original object. It does not create cloned objects.

## **5. Example execution**

```javascript
const collection = {
  name: "John",
  age: 30,

  address: {
    city: "New York",
    country: "USA",
    postalCode: null
  },

  hobbies: [
    "reading",
    "gaming",
    null
  ],

  emptyArray: [],

  job: null,

  joiningDate: new Date("2020-01-01")
};

const callback = (value, key, parent) => {
  return value !== null && value !== undefined;
};

const result = filter(collection, callback);

console.log(result);
```

Expected output:

```javascript
{
  name: "John",
  age: 30,

  address: {
    city: "New York",
    country: "USA"
  },

  hobbies: [
    "reading",
    "gaming",
    empty
  ],

  emptyArray: [],

  joiningDate: Date
}
```

Notice that `hobbies` contains a hole because the implementation uses `delete` rather than `splice()`.

## **6. In-place modification vs creating a new object**

This is an important interview distinction.

| Feature             | In-place filtering                    | Non-mutating filtering |
| ------------------- | ------------------------------------- | ---------------------- |
| Original object     | Modified                              | Unchanged              |
| Memory usage        | Generally lower additional allocation | Creates new objects    |
| Side effects        | Possible                              | Avoids modifying input |
| React state         | Can cause problems                    | Usually preferable     |
| Circular references | Can preserve existing references      | Requires `WeakMap`     |
| Implementation      | Uses `delete`                         | Builds a new result    |

### **React real-world scenario**

Consider:

```javascript
const [user, setUser] = useState({
  name: "John",
  age: 30
});
```

Avoid modifying React state directly:

```javascript
delete user.age;

setUser(user);
```

The reference remains unchanged, so React may not detect a meaningful state change.

Prefer immutable updates:

```javascript
setUser(previous => ({
  ...previous,
  age: undefined
}));
```

Or remove the property explicitly:

```javascript
setUser(previous => {
  const { age, ...rest } = previous;

  return rest;
});
```

## **7. Senior-level interview questions**

| Question                                     | Expected concept                                 |
| -------------------------------------------- | ------------------------------------------------ |
| Why use `delete`?                            | Remove object properties                         |
| Does `delete` change array length?           | No, it creates a hole                            |
| Why handle `null` separately?                | `typeof null === "object"`                       |
| Why use `WeakSet`?                           | Track visited objects                            |
| Why use `WeakMap` for cloning?               | Track original-to-clone relationships            |
| Why handle arrays separately?                | Preserve array semantics                         |
| Why preserve dates?                          | Internal date state is not enumerable            |
| Does in-place filtering create a new object? | No                                               |
| What happens with circular references?       | Recursive traversal must stop revisiting objects |
| Can this approach overflow the call stack?   | Yes, with deeply nested input                    |

## **8. Comparison with **`3.md`

| Feature                 | `3.md`                             | `4.md`                             |
| ----------------------- | ---------------------------------- | ---------------------------------- |
| Main technique          | `reduce()`                         | `forEach()` and `delete`           |
| Creates new object      | Yes                                | No                                 |
| Modifies original       | No                                 | Yes                                |
| Memory allocation       | Higher                             | Lower additional allocation        |
| Arrays                  | Incorrect without special handling | Incorrect without special handling |
| Circular references     | Not supported                      | Not supported originally           |
| Empty object removal    | Yes                                | Yes                                |
| React state suitability | Better starting point              | Risky due to mutation              |

**Senior interview takeaway:** In-place recursion is useful when mutation is explicitly required and ownership of the input is clear. For React applications and shared application state, immutable transformations are generally safer.
