***deepOmit_removeKeys.md***

If you'd like to preserve the original object and not modify it directly while removing the specified keys, you can create a deep copy of the object first. This way, any modifications are made on the copy, leaving the original object unchanged.

Here's an updated version of your `removeKeys` function that makes a deep copy of the object before performing the key removal. This ensures that the original object remains unchanged:

### Updated `removeKeys` Function (with Deep Copy)

```javascript
function deepCopy(obj) {
  if (typeof obj !== 'object' || obj === null) {
    return obj; // return primitive value as is
  }

  // Create a new object or array based on the type of obj
  const copy = Array.isArray(obj) ? [] : {};

  // Recurse for each key of the object or array
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      copy[key] = deepCopy(obj[key]);
    }
  }

  return copy;
}

function removeKeys(obj, keys) {
  // Make a deep copy to ensure the original object remains unmodified
  const newObj = deepCopy(obj);

  // Recursively iterate over the new object
  function recurse(obj) {
    if (Array.isArray(obj)) {
      // If it's an array, iterate over its elements and apply removeKeys recursively
      obj.forEach((item) => recurse(item));
    } else if (typeof obj === 'object' && obj !== null) {
      // If it's an object, iterate over its keys
      Object.keys(obj).forEach((key) => {
        if (keys.includes(key)) {
          delete obj[key]; // Delete the key if it matches the keys array
        } else {
          recurse(obj[key]); // Recursively call removeKeys for nested objects or arrays
        }
      });
    }
  }

  recurse(newObj); // Start recursion on the copied object
  return newObj; // Return the modified copy
}

// Example usage:
const obj = {
  name: "John Doe",
  age: 30,
  address: {
    street: "123 Main Street",
    city: "San Francisco",
    state: "CA",
  },
  hobbies: ["coding", "reading", "hiking"],
};

const keysToRemove = ["age", "hobbies"];

const modifiedObj = removeKeys(obj, keysToRemove);

console.log(modifiedObj);
// Output: { name: "John Doe", address: { street: "123 Main Street", city: "San Francisco", state: "CA" } }

console.log(obj);
// Original object is unchanged:
// { name: "John Doe", age: 30, address: { street: "123 Main Street", city: "San Francisco", state: "CA" }, hobbies: ["coding", "reading", "hiking"] }
```

### Key Points

1. **Deep Copy:**
   The `deepCopy` function creates a deep copy of the input object. This way, the original object remains unchanged, and all modifications (like deleting keys) are done on the copy.

2. **Recursive Removal:**
   The `removeKeys` function recursively traverses the object, checking each key and removing it if it matches any of the keys specified in the `keys` array. It handles nested objects and arrays.

3. **Preserving Original Object:**
   The original `obj` is preserved as it is. All modifications are done to the deep copy (`newObj`), which is returned after the specified keys are removed.

### Example with Nested Objects

```javascript
const obj = {
  name: "Alice",
  age: 25,
  address: {
    street: "456 Elm St",
    city: "Los Angeles",
    state: "CA",
  },
  hobbies: [
    { type: "sport", name: "basketball" },
    { type: "reading", name: "novels" },
  ],
};

const keysToRemove = ["age", "name"];

const modifiedObj = removeKeys(obj, keysToRemove);

console.log(modifiedObj);
// Output:
// {
//   address: { street: "456 Elm St", city: "Los Angeles", state: "CA" },
//   hobbies: [ { type: "sport" }, { type: "reading" } ]
// }

console.log(obj);
// Output: Original object remains unchanged:
// {
//   name: "Alice",
//   age: 25,
//   address: { street: "456 Elm St", city: "Los Angeles", state: "CA" },
//   hobbies: [ { type: "sport", name: "basketball" }, { type: "reading", name: "novels" } ]
// }
```

### Explanation

- **Deep Copy Function:**  
   The `deepCopy` function ensures that nested objects and arrays are also copied recursively. This prevents any reference to the original object from being shared with the copy.
  
- **No Direct Modification of Original Object:**  
   By operating on a deep copy (`newObj`), the original object (`obj`) remains untouched and unchanged, which is crucial when you need immutability in your data.

- **Removing Keys from Nested Objects/Arrays:**  
   The recursion ensures that if a nested object or array contains the specified keys, those are removed as well.

### Conclusion

This version of the `removeKeys` function ensures that the original object remains intact while performing the removal of specified keys on a new deep copy. This approach is useful when you want to maintain immutability or preserve the original data structure.

The implementation effectively demonstrates the core concepts of immutability and deep recursion. However, a few optimization and edge-case improvements are worth pointing out for production JavaScript:

### Key Edge Cases & Modern Alternatives

1. **Modern Built-in Deep Copy (`structuredClone`)**
In modern JavaScript environments (Node.js 17+, modern browsers), custom recursive deep clone functions can be replaced with the native `structuredClone` API. It handles dates, regular expressions, and circular references automatically.
2. **Array Index/Key Edge Case**
In JavaScript, `keys.includes(key)` treats array indices as strings (e.g., `"0"`, `"1"`). If `keys` contains numbers or string representations of indices, keys inside arrays might be deleted unexpectedly when iterating over array keys.
3. **Combined Single-Pass Approach**
Rather than cloning the full tree first and then making a second pass to delete keys, you can prune the keys **during** the clone operation in a single traversal.

---

### Optimized Single-Pass Implementation

Here is a cleaner implementation that filters keys while copying, avoiding unnecessary allocations and double traversals:

```javascript
function removeKeys(obj, keysToRemove) {
  const keysSet = new Set(keysToRemove);

  function clean(item) {
    if (item === null || typeof item !== 'object') {
      return item;
    }

    if (Array.isArray(item)) {
      return item.map(clean);
    }

    const copy = {};
    for (const [key, value] of Object.entries(item)) {
      if (!keysSet.has(key)) {
        copy[key] = clean(value);
      }
    }
    return copy;
  }

  return clean(obj);
}

```

### Improvements in the Single-Pass Version

- **Single Traversal:** Performs cloning and key deletion simultaneously, cutting execution steps roughly in half.
- **$\mathcal{O}(1)$ Lookup Time:** Converting `keysToRemove` to a `Set` makes matching checks $O(1)$ instead of $O(n)$ array scans on every key.
- **Array Preservation:** Ensures array elements are recursively cleaned without accidentally deleting numeric array indexes.

# **JavaScript – Deep Omit / Remove Keys from Nested Objects**

Your single-pass implementation is a better approach than cloning the entire object first and then traversing it again.

However, there are some important senior-level interview considerations:

1. Preserve the original object (immutability).
2. Remove keys at every nesting level.
3. Handle arrays containing objects.
4. Handle circular references.
5. Preserve shared references.
6. Handle `Date`, `Map`, and `Set`.
7. Avoid recursion stack overflow.
8. Preserve object prototypes when required.

Let's build this step by step.

## **1. Recommended implementation – Single-pass recursive solution**

```javascript
function removeKeys(obj, keysToRemove) {
    const keysSet = new Set(keysToRemove);

    function clean(value) {
        if (value === null || typeof value !== "object") {
            return value;
        }

        if (Array.isArray(value)) {
            return value.map(clean);
        }

        const result = {};

        for (const [key, val] of Object.entries(value)) {
            if (!keysSet.has(key)) {
                result[key] = clean(val);
            }
        }

        return result;
    }

    return clean(obj);
}
```

### **Example**

```javascript
const input = {
    name: "John",
    age: 30,
    address: {
        city: "Pune",
        state: "Maharashtra",
        pin: 411001
    },
    hobbies: [
        {
            name: "Coding",
            type: "Technical"
        },
        {
            name: "Reading",
            type: "Personal"
        }
    ]
};

const result = removeKeys(input, ["age", "type"]);
```

Output:

```javascript
{
    name: "John",
    address: {
        city: "Pune",
        state: "Maharashtra",
        pin: 411001
    },
    hobbies: [
        { name: "Coding" },
        { name: "Reading" }
    ]
}
```

Original input remains unchanged.

**Complexity:**

- Time: O(n + k), where n is the number of properties/elements and k is the number of keys to remove.
- Space: O(n) for the output and O(d) recursion stack, where d is nesting depth.

## **2. Iterative DFS – Without recursion**

Useful when the input has deeply nested objects.

```javascript
function removeKeys(root, keysToRemove) {
    const keysSet = new Set(keysToRemove);

    if (root === null || typeof root !== "object") {
        return root;
    }

    const result = Array.isArray(root) ? [] : {};

    const stack = [{
        source: root,
        target: result
    }];

    while (stack.length) {
        const { source, target } = stack.pop();

        if (Array.isArray(source)) {
            for (const value of source) {
                if (value !== null && typeof value === "object") {
                    const child = Array.isArray(value) ? [] : {};

                    target.push(child);

                    stack.push({
                        source: value,
                        target: child
                    });
                } else {
                    target.push(value);
                }
            }
        } else {
            for (const key of Object.keys(source)) {
                if (keysSet.has(key)) continue;

                const value = source[key];

                if (value !== null && typeof value === "object") {
                    const child = Array.isArray(value) ? [] : {};

                    target[key] = child;

                    stack.push({
                        source: value,
                        target: child
                    });
                } else {
                    target[key] = value;
                }
            }
        }
    }

    return result;
}
```

**Complexity:**

- Time: O(n + k)
- Space: O(n)

This avoids recursive call-stack limitations.

## **3. Handle circular references and shared references**

Consider:

```javascript
const shared = {
    name: "React",
    password: "secret"
};

const input = {
    user1: shared,
    user2: shared
};

input.self = input;
```

We want to:

- Remove `password`.
- Preserve shared references.
- Preserve circular references.
- Avoid modifying the original input.

### **Solution using WeakMap**

```javascript
function removeKeys(root, keysToRemove) {
    const keysSet = new Set(keysToRemove);
    const seen = new WeakMap();

    function clone(value) {
        if (value === null || typeof value !== "object") {
            return value;
        }

        if (seen.has(value)) {
            return seen.get(value);
        }

        const result = Array.isArray(value) ? [] : {};

        seen.set(value, result);

        if (Array.isArray(value)) {
            for (const item of value) {
                result.push(clone(item));
            }
        } else {
            for (const key of Object.keys(value)) {
                if (!keysSet.has(key)) {
                    result[key] = clone(value[key]);
                }
            }
        }

        return result;
    }

    return clone(root);
}
```

### **Test**

```javascript
const shared = {
    name: "React",
    password: "secret"
};

const input = {
    user1: shared,
    user2: shared
};

input.self = input;

const result = removeKeys(input, ["password"]);

console.log(result.user1);
// { name: "React" }

console.log(result.user1 === result.user2);
// true

console.log(result.self === result);
// true
```

This implementation preserves object identity and handles circular references.

## **4. Handle Date, Map, and Set**

The normal implementation treats every non-null object as a plain object. This can cause special objects to lose their internal data.

Use explicit handling:

```javascript
function removeKeys(root, keysToRemove) {
    const keysSet = new Set(keysToRemove);
    const seen = new WeakMap();

    function clone(value) {
        if (value === null || typeof value !== "object") {
            return value;
        }

        if (seen.has(value)) {
            return seen.get(value);
        }

        if (value instanceof Date) {
            const result = new Date(value.getTime());
            seen.set(value, result);
            return result;
        }

        if (value instanceof Map) {
            const result = new Map();
            seen.set(value, result);

            for (const [key, val] of value) {
                result.set(clone(key), clone(val));
            }

            return result;
        }

        if (value instanceof Set) {
            const result = new Set();
            seen.set(value, result);

            for (const item of value) {
                result.add(clone(item));
            }

            return result;
        }

        const result = Array.isArray(value) ? [] : {};

        seen.set(value, result);

        if (Array.isArray(value)) {
            for (const item of value) {
                result.push(clone(item));
            }
        } else {
            for (const key of Object.keys(value)) {
                if (!keysSet.has(key)) {
                    result[key] = clone(value[key]);
                }
            }
        }

        return result;
    }

    return clone(root);
}
```

Note: This is a specialized clone for these supported types, not a complete replacement for every JavaScript object type.

## **5. Important interview concepts**

| JavaScript concept | Why it matters                                       |
| ------------------ | ---------------------------------------------------- |
| `Object.entries()` | Iterates over own enumerable string-keyed properties |
| `Object.keys()`    | Retrieves property names                             |
| `Set`              | Efficient key lookup                                 |
| `WeakMap`          | Handles circular references and shared objects       |
| `Array.isArray()`  | Distinguishes arrays from objects                    |
| Recursion          | Processes nested structures                          |
| Iterative DFS      | Handles extreme nesting                              |
| Immutability       | Preserves original input                             |

## **6. Unit testing with Jest**

```javascript
describe("removeKeys", () => {

    test("removes top-level keys", () => {
        const input = {
            name: "John",
            age: 30
        };

        expect(removeKeys(input, ["age"])).toEqual({
            name: "John"
        });
    });

    test("removes nested keys", () => {
        const input = {
            user: {
                name: "John",
                password: "123"
            }
        };

        expect(removeKeys(input, ["password"])).toEqual({
            user: {
                name: "John"
            }
        });
    });

    test("handles arrays containing objects", () => {
        const input = {
            users: [
                { name: "John", password: "123" },
                { name: "Alex", password: "456" }
            ]
        };

        expect(removeKeys(input, ["password"])).toEqual({
            users: [
                { name: "John" },
                { name: "Alex" }
            ]
        });
    });

    test("does not mutate original object", () => {
        const input = {
            name: "John",
            age: 30
        };

        removeKeys(input, ["age"]);

        expect(input.age).toBe(30);
    });

    test("preserves empty objects and arrays", () => {
        expect(removeKeys({
            a: {},
            b: []
        }, ["age"])).toEqual({
            a: {},
            b: []
        });
    });

});
```

## **7. Senior-level interview follow-up challenges**

**Coding practice**

8/8 hints viewed

**1. Remove keys only at the first level, not nested objects.**

Hide hint

Do not recursively traverse child objects.

**2. Remove keys based on their values instead of their names.**

Hide hint

Use a predicate function for each property.

**3. Support nested property paths such as user.address.city.**

Hide hint

Split the path and traverse each segment.

**4. Remove keys from objects but preserve array indexes.**

Hide hint

Treat arrays as containers and don't apply the removal set to their indexes.

**5. Implement removeKeys using TypeScript generics.**

Hide hint

Use mapped types, but remember runtime removal cannot always be represented exactly.

**6. Handle circular references without recursion.**

Hide hint

Combine an explicit stack with WeakMap.

**7. Preserve prototypes and non-enumerable properties.**

Hide hint

Consider Object.getPrototypeOf(), Reflect.ownKeys(), and property descriptors.

**8. Compare structuredClone() with a custom deep clone.**

Hide hint

Consider supported types, circular references, functions, and custom prototypes.

**Senior interview recommendation:** Focus especially on Questions 2, 3, and 7. They test iterative traversal, reference identity, circular dependencies, and JavaScript property descriptors—concepts that distinguish basic coding knowledge from deeper JavaScript expertise.

# **JavaScript Deep Omit – 8 Advanced Coding Challenges with Solutions**

Let's solve all 8 challenges with practical JavaScript implementations, explanations, and interview considerations.

## **1. Remove keys only at the first level, not nested objects**

**Requirement:** Remove specified properties only from the root object. Do not modify nested objects.

### **Solution**

```javascript
function removeKeys(obj, keysToRemove) {
    const keysSet = new Set(keysToRemove);
    const result = {};

    for (const [key, value] of Object.entries(obj)) {
        if (!keysSet.has(key)) {
            result[key] = value;
        }
    }

    return result;
}
```

### **Example**

```javascript
const input = {
    name: "John",
    age: 30,
    address: {
        city: "Pune",
        password: "123"
    }
};

const result = removeKeys(input, ["age", "password"]);

console.log(result);
```

Output:

```javascript
{
    name: "John",
    address: {
        city: "Pune",
        password: "123"
    }
}
```

Notice that the nested `password` property remains.

**Complexity:**

- Time: O(n + k)
- Space: O(n)

**Interview concept:** Shallow copy versus deep copy.

## **2. Remove keys based on their values instead of their names**

**Requirement:** Remove properties based on a condition or predicate function.

For example, remove:

- `null`
- `undefined`
- Empty strings
- Zero values

### **Solution**

```javascript
function removeByValue(obj, predicate) {
    if (obj === null || typeof obj !== "object") {
        return obj;
    }

    if (Array.isArray(obj)) {
        return obj
            .filter(value => !predicate(value))
            .map(value => removeByValue(value, predicate));
    }

    const result = {};

    for (const [key, value] of Object.entries(obj)) {
        if (!predicate(value, key)) {
            result[key] = removeByValue(value, predicate);
        }
    }

    return result;
}
```

### **Example 1: Remove falsy values**

```javascript
const input = {
    name: "John",
    age: 0,
    email: "",
    active: false,
    address: {
        city: "Pune",
        pin: null
    }
};

const result = removeByValue(
    input,
    value => !value
);

console.log(result);
```

Output:

```javascript
{
    name: "John",
    address: {
        city: "Pune"
    }
}
```

### **Example 2: Remove values greater than 100**

```javascript
const input = {
    a: 10,
    b: 200,
    c: 50
};

const result = removeByValue(
    input,
    value => typeof value === "number" && value > 100
);

console.log(result);

// { a: 10, c: 50 }
```

**Interview concept:** Higher-order functions and predicate-based filtering.

## **3. Support nested property paths such as&#x20;**`user.address.city`

**Requirement:** Remove a specific nested property using a dot-separated path.

### **Solution**

```javascript
function removeByPath(obj, paths) {
    const result = structuredClone(obj);

    for (const path of paths) {
        const keys = path.split(".");
        let current = result;

        for (let i = 0; i < keys.length - 1; i++) {
            if (
                current === null ||
                typeof current !== "object" ||
                !Object.hasOwn(current, keys[i])
            ) {
                current = null;
                break;
            }

            current = current[keys[i]];
        }

        if (
            current !== null &&
            typeof current === "object"
        ) {
            delete current[keys[keys.length - 1]];
        }
    }

    return result;
}
```

### **Example**

```javascript
const input = {
    user: {
        name: "John",
        address: {
            city: "Pune",
            state: "Maharashtra",
            pin: 411001
        }
    }
};

const result = removeByPath(input, [
    "user.address.city",
    "user.name"
]);

console.log(result);
```

Output:

```javascript
{
    user: {
        address: {
            state: "Maharashtra",
            pin: 411001
        }
    }
}
```

**Complexity:**

If there are `p` paths and maximum path depth is `d`:

- Time: O(n + p × d), including cloning.
- Space: O(n) for the cloned structure.

**Interview consideration:** This implementation assumes modern JavaScript with `structuredClone()` and ordinary dot-separated paths. More advanced implementations must handle escaped dots, array indexes, and special objects.

## **4. Remove keys from objects but preserve array indexes**

**Requirement:** Remove matching property names from objects, but never remove array elements merely because their index matches a removal key.

### **Solution**

```javascript
function removeKeys(obj, keysToRemove) {
    const keysSet = new Set(keysToRemove);

    function clean(value) {
        if (value === null || typeof value !== "object") {
            return value;
        }

        if (Array.isArray(value)) {
            const result = [];

            for (let i = 0; i < value.length; i++) {
                result.push(clean(value[i]));
            }

            return result;
        }

        const result = {};

        for (const key of Object.keys(value)) {
            if (keysSet.has(key)) {
                continue;
            }

            result[key] = clean(value[key]);
        }

        return result;
    }

    return clean(obj);
}
```

### **Example**

```javascript
const input = {
    users: [
        {
            name: "John",
            password: "123"
        },
        {
            name: "Alex",
            password: "456"
        }
    ]
};

const result = removeKeys(input, ["password", "0"]);

console.log(result);
```

Output:

```javascript
{
    users: [
        { name: "John" },
        { name: "Alex" }
    ]
}
```

The array elements remain in their original order.

**Important:** Array indexes are not passed through the key-removal condition. Only object property names are checked.

## **5. Implement removeKeys using TypeScript generics**

**Requirement:** Create a reusable generic function that removes specified keys from nested objects.

### **TypeScript implementation**

```typescript
type DeepOmit<T, K extends PropertyKey> =
    T extends readonly (infer U)[]
        ? DeepOmit<U, K>[]
        : T extends object
            ? {
                [P in keyof T as P extends K ? never : P]:
                    DeepOmit<T[P], K>
            }
            : T;
```

Implementation:

```typescript
function removeKeys<
    T,
    const K extends readonly PropertyKey[]
>(
    obj: T,
    keys: K
): DeepOmit<T, K[number]> {

    const keySet = new Set<PropertyKey>(keys);

    function clean(value: unknown): unknown {
        if (value === null || typeof value !== "object") {
            return value;
        }

        if (Array.isArray(value)) {
            const result = [];

            for (const item of value) {
                result.push(clean(item));
            }

            return result;
        }

        const result: Record<string, unknown> = {};

        for (const key of Object.keys(value)) {
            if (keySet.has(key)) continue;

            result[key] = clean(
                (value as Record<string, unknown>)[key]
            );
        }

        return result;
    }

    return clean(obj) as DeepOmit<T, K[number]>;
}
```

### **Example**

```typescript
const input = {
    id: 1,
    name: "John",
    password: "secret",
    address: {
        city: "Pune",
        password: "hidden"
    }
};

const result = removeKeys(input, ["password"] as const);
```

Output:

```typescript
{
    id: 1,
    name: "John",
    address: {
        city: "Pune"
    }
}
```

The resulting inferred type excludes the `password` property.

**Senior interview consideration:** Mapped types operate on declared types, not actual runtime values. Also, this generic implementation is intended for JSON-like structures; class instances and special built-in types require additional handling.

## **6. Handle circular references without recursion**

**Requirement:** Remove keys while preserving circular references and shared references without using recursive function calls.

### **Solution – Iterative DFS + WeakMap**

```javascript
function removeKeys(root, keysToRemove) {
    const keysSet = new Set(keysToRemove);

    if (root === null || typeof root !== "object") {
        return root;
    }

    const seen = new WeakMap();

    function createContainer(value) {
        return Array.isArray(value) ? [] : {};
    }

    const result = createContainer(root);

    seen.set(root, result);

    const stack = [{
        source: root,
        target: result
    }];

    while (stack.length > 0) {
        const { source, target } = stack.pop();

        if (Array.isArray(source)) {
            for (const value of source) {
                if (value === null || typeof value !== "object") {
                    target.push(value);
                    continue;
                }

                if (seen.has(value)) {
                    target.push(seen.get(value));
                    continue;
                }

                const child = createContainer(value);

                seen.set(value, child);
                target.push(child);

                stack.push({
                    source: value,
                    target: child
                });
            }
        } else {
            for (const key of Object.keys(source)) {
                if (keysSet.has(key)) continue;

                const value = source[key];

                if (value === null || typeof value !== "object") {
                    target[key] = value;
                    continue;
                }

                if (seen.has(value)) {
                    target[key] = seen.get(value);
                    continue;
                }

                const child = createContainer(value);

                seen.set(value, child);
                target[key] = child;

                stack.push({
                    source: value,
                    target: child
                });
            }
        }
    }

    return result;
}
```

### **Test**

```javascript
const shared = {
    name: "React",
    password: "secret"
};

const input = {
    first: shared,
    second: shared
};

input.self = input;

const result = removeKeys(input, ["password"]);

console.log(result.first === result.second);
// true

console.log(result.self === result);
// true

console.log(result.first);
// { name: "React" }
```

**Complexity:**

- Time: O(n + k)
- Space: O(n)

**Interview concept:** Graph traversal, identity preservation, cycle detection, and iterative algorithms.

## **7. Preserve prototypes and non-enumerable properties**

**Requirement:** Preserve:

- Original prototype.
- Enumerable properties.
- Non-enumerable properties.
- Symbol properties.
- Property descriptors.

For this scenario, use `Reflect.ownKeys()` and `Object.getOwnPropertyDescriptor()`.

### **Solution**

```javascript
function removeKeys(obj, keysToRemove) {
    const keysSet = new Set(keysToRemove);
    const seen = new WeakMap();

    function clone(value) {
        if (value === null || typeof value !== "object") {
            return value;
        }

        if (seen.has(value)) {
            return seen.get(value);
        }

        const result = Array.isArray(value)
            ? []
            : Object.create(Object.getPrototypeOf(value));

        seen.set(value, result);

        for (const key of Reflect.ownKeys(value)) {
            if (typeof key === "string" && keysSet.has(key)) {
                continue;
            }

            const descriptor =
                Object.getOwnPropertyDescriptor(value, key);

            if ("value" in descriptor) {
                descriptor.value = clone(descriptor.value);
            }

            Object.defineProperty(result, key, descriptor);
        }

        return result;
    }

    return clone(obj);
}
```

### **Example**

```javascript
const input = {};

Object.defineProperty(input, "secret", {
    value: "hidden",
    enumerable: false,
    writable: true,
    configurable: true
});

input.name = "React";

const result = removeKeys(input, ["name"]);

console.log(Object.keys(result));
// []

console.log(result.secret);
// hidden

console.log(
    Object.getOwnPropertyDescriptor(result, "secret")
);
```

**Important:** This descriptor-based implementation is a general approach for ordinary objects and arrays. It does not correctly clone all built-in internal-slot objects such as `Date`, `Map`, and `Set`. It also requires special handling for array `length` descriptors and some exotic objects.

**Interview concept:** Property descriptors, prototype chains, symbols, and reflection APIs.

## **8. Compare structuredClone() with a custom deep clone**

This is a very common modern JavaScript interview question.

### **A. Using structuredClone()**

```javascript
const original = {
    name: "React",
    date: new Date(),
    numbers: [1, 2, 3]
};

const cloned = structuredClone(original);

console.log(cloned);
```

### **B. Custom deep clone**

```javascript
function deepClone(value, seen = new WeakMap()) {
    if (value === null || typeof value !== "object") {
        return value;
    }

    if (seen.has(value)) {
        return seen.get(value);
    }

    if (value instanceof Date) {
        return new Date(value.getTime());
    }

    if (value instanceof RegExp) {
        return new RegExp(value.source, value.flags);
    }

    const result = Array.isArray(value) ? [] : {};

    seen.set(value, result);

    for (const key of Object.keys(value)) {
        result[key] = deepClone(value[key], seen);
    }

    return result;
}
```

### **Comparison**

| Feature                 | structuredClone         | Custom deep clone         |
| ----------------------- | ----------------------- | ------------------------- |
| Nested objects          | Yes                     | Yes                       |
| Arrays                  | Yes                     | Yes                       |
| Circular references     | Yes                     | Yes, with WeakMap         |
| Date                    | Yes                     | Explicit handling         |
| RegExp                  | Yes                     | Explicit handling         |
| Map                     | Yes                     | Needs implementation      |
| Set                     | Yes                     | Needs implementation      |
| Functions               | Not supported           | Can preserve by reference |
| Custom prototypes       | Generally not preserved | Can be implemented        |
| Property descriptors    | Not preserved           | Can be implemented        |
| Symbol-keyed properties | Not preserved           | Can be implemented        |

**Important:** The custom implementation above is only a basic example. It does not preserve custom prototypes, property descriptors, Map, Set, or symbol-keyed properties.

# **Final interview revision**

## **8 concepts to master**

| 1   | Shallow copy vs deep copy                      |
| --- | ---------------------------------------------- |
| 2   | Predicate functions and higher-order functions |
| 3   | Nested property traversal                      |
| 4   | Array and object distinction                   |
| 5   | TypeScript mapped and conditional types        |
| 6   | WeakMap and circular references                |
| 7   | Property descriptors and prototypes            |
| 8   | structuredClone vs custom cloning              |

**Senior developer interview tip:** The most challenging questions here are 6, 7, and 8. Be ready to explain not just how to remove properties, but how JavaScript handles object identity, prototypes, descriptors, and circular references.
