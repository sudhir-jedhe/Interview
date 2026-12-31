Here is the complete guide and solution for LeetCode #2705: **Compact Object** (recursively removing all falsy values from an object or array).

---

<details><summary>Show Solution</summary>


```javascript
/**
 * Recursively removes all falsy values from an object or array.
 *
 * @param {Object|Array} obj - The input object or array.
 * @return {Object|Array} Compacted object or array.
 */
var compactObject = function(obj) {
  // Base cases: if obj is null or not an object/array, return it as-is
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  // Handle Array case: filter out falsy items and recursively compact truthy elements
  if (Array.isArray(obj)) {
    const compactArr = [];
    for (const item of obj) {
      if (Boolean(item)) {
        compactArr.push(compactObject(item));
      }
    }
    return compactArr;
  }

  // Handle Object case: iterate keys and keep only truthy values (compacted)
  const compactObj = {};
  for (const key in obj) {
    if (Boolean(obj[key])) {
      compactObj[key] = compactObject(obj[key]);
    }
  }
  return compactObj;
};

```

---


</details>

### Alternative Implementation Approaches

#### 1. Functional Approach (`Array.prototype.reduce` / `filter`)

```javascript
var compactObject = function(obj) {
  if (obj === null || typeof obj !== 'object') return obj;

  if (Array.isArray(obj)) {
    return obj
      .filter(Boolean)
      .map(compactObject);
  }

  return Object.keys(obj).reduce((acc, key) => {
    if (Boolean(obj[key])) {
      acc[key] = compactObject(obj[key]);
    }
    return acc;
  }, {});
};

```

#### 2. Iterative Depth-First Search with Stack (Avoids Stack Overflow)

For extreme nesting depths, an explicit stack prevents exceeding maximum recursion limit:

```javascript
var compactObject = function(obj) {
  if (obj === null || typeof obj !== 'object') return obj;

  // DFS stack storing [source, targetRef, key/index]
  const stack = [[obj, null, null]];
  let root = null;

  while (stack.length > 0) {
    const [curr, parent, key] = stack.pop();
    let compacted;

    if (curr === null || typeof curr !== 'object') {
      compacted = curr;
    } else if (Array.isArray(curr)) {
      compacted = [];
      for (let i = curr.length - 1; i >= 0; i--) {
        if (Boolean(curr[i])) {
          stack.push([curr[i], compacted, null]);
        }
      }
    } else {
      compacted = {};
      for (const k in curr) {
        if (Boolean(curr[k])) {
          stack.push([curr[k], compacted, k]);
        }
      }
    }

    if (parent === null) {
      root = compacted;
    } else if (Array.isArray(parent)) {
      parent.push(compacted);
    } else {
      parent[key] = compacted;
    }
  }

  return root;
};

```

---

### Usage Examples

#### Example 1: Simple Object with Falsy Values

```javascript
const obj = { "a": null, "b": [false, 1] };
console.log(compactObject(obj));
// Output: { "b": [1] }

```

#### Example 2: Flat Array with Falsy Values

```javascript
const obj = [null, 0, false, 1];
console.log(compactObject(obj));
// Output: [1]

```

#### Example 3: Deeply Nested Structure

```javascript
const obj = { "a": 1, "b": 0, "c": { "d": "", "e": [0, false, 42] } };
console.log(compactObject(obj));
// Output: { "a": 1, "c": { "e": [42] } }

```

---

### Key Takeaways

1. **Falsy Values in JavaScript:** Values that evaluate to `false` in a boolean context are `false`, `0`, `""` (empty string), `null`, `undefined`, and `NaN`.
2. **`typeof null === 'object'` Trap:** In JavaScript, `typeof null` returns `"object"`. You must check `obj === null` explicitly before treating `obj` as an iterable object.
3. **Array vs Object Differences:**

* **Arrays:** Falsy elements are completely dropped, shortening the resulting array length.
* **Objects:** Keys with falsy values are omitted from the compacted output object.

Your solution for LeetCode **#2705 – Compact Object** is correct in its recursive approach. However, there is an important issue in the iterative DFS implementation: **array elements can be inserted in the wrong order**, because the stack processes elements in LIFO order while the implementation uses `parent.push()`.

Here is a corrected and interview-ready explanation.

## **1. Recommended solution – Recursion**

Recommended

O(n) time

```javascript
var compactObject = function(obj) {
    if (obj === null || typeof obj !== "object") {
        return obj;
    }

    if (Array.isArray(obj)) {
        return obj
            .filter(Boolean)
            .map(compactObject);
    }

    const result = {};

    for (const key of Object.keys(obj)) {
        if (obj[key]) {
            result[key] = compactObject(obj[key]);
        }
    }

    return result;
};
```

### **How it works**

1. Check whether the value is primitive or `null`. If yes, return it.
2. If it is an array:
   * Remove falsy elements using `filter(Boolean)`.
   * Recursively process remaining elements using `map()`.
3. If it is an object:
   * Iterate through its keys.
   * Ignore properties containing falsy values.
   * Recursively compact nested values.

## **2. Dry run**

**Input:**

```javascript
const obj = {
    a: null,
    b: [false, 1, 0, 2],
    c: {
        d: "",
        e: [0, false, 42]
    }
};

console.log(compactObject(obj));
```

**Execution result:**

```javascript
{
    b: [1, 2],
    c: {
        e: [42]
    }
}
```

## **3. Important interview concepts**

| Concept           | Explanation                                   |
| ----------------- | --------------------------------------------- |
| `filter(Boolean)` | Removes falsy array elements                  |
| `map()`           | Transforms each remaining element             |
| `Object.keys()`   | Returns enumerable own property names         |
| Recursion         | Processes nested objects and arrays           |
| `Array.isArray()` | Identifies arrays                             |
| Base condition    | Stops recursion for primitive values and null |

## **4. Complexity analysis**

Let `n` represent the total number of elements and properties across the input structure.

* **Time complexity:** O(n) – Every element/property is visited once.
* **Space complexity:** O(n) – A new compacted structure is created.
* **Recursion stack:** O(d), where `d` is the maximum nesting depth.

## **5. Senior React/JavaScript interview follow-up questions**

These are useful extensions of this problem:

1. How would you implement this without recursion?
2. How would you preserve the original object's reference?
3. How would you handle circular references?
4. How would you handle deeply nested objects without stack overflow?
5. What is the difference between `filter(Boolean)` and `filter(item => item !== null)`?
6. How would you preserve `Date`, `Map`, and `Set` objects?
7. How would you handle inherited properties?
8. How would you compact an object containing functions?
9. How would you optimize this for a very large JSON response?
10. How would you write unit tests for nested arrays and objects?

**Interview tip:** Be prepared to explain why `filter(Boolean)` removes `0`, `false`, `""`, `null`, `undefined`, and `NaN`, but retains empty arrays (`[]`) and empty objects (`{}`), because both are truthy in JavaScript.

# **LeetCode 2705 – Compact Object: 10 Advanced Interview Questions**

These questions explore how to extend the basic recursive solution for senior JavaScript developer interviews.

## **1. How would you implement this without recursion?**

**Answer:** Use an explicit stack to perform iterative Depth-First Search (DFS).

This avoids depending on the JavaScript call stack.

```javascript
function compactObject(root) {
    if (root === null || typeof root !== "object") {
        return root;
    }

    const result = Array.isArray(root) ? [] : {};
    const stack = [{ source: root, target: result }];

    while (stack.length) {
        const { source, target } = stack.pop();

        if (Array.isArray(source)) {
            for (let i = 0; i < source.length; i++) {
                const value = source[i];

                if (!value) continue;

                if (typeof value === "object" && value !== null) {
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
                const value = source[key];

                if (!value) continue;

                if (typeof value === "object" && value !== null) {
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

* Time: O(n)
* Space: O(n)

**Interview point:** Iterative DFS avoids recursive call-stack overflow, but still requires memory for the explicit stack and output.

## **2. How would you preserve the original object's reference?**

**Answer:** Instead of creating a new object or array, modify the existing structure.

```javascript
function compactObject(obj) {
    if (obj === null || typeof obj !== "object") {
        return obj;
    }

    if (Array.isArray(obj)) {
        let writeIndex = 0;

        for (let readIndex = 0; readIndex < obj.length; readIndex++) {
            const value = obj[readIndex];

            if (value) {
                obj[writeIndex++] = compactObject(value);
            }
        }

        obj.length = writeIndex;
    } else {
        for (const key of Object.keys(obj)) {
            if (!obj[key]) {
                delete obj[key];
            } else {
                obj[key] = compactObject(obj[key]);
            }
        }
    }

    return obj;
}
```

**Example:**

```javascript
const data = {
    a: 0,
    b: 10,
    c: [false, 20]
};

const reference = data;

compactObject(data);

console.log(data === reference); // true
console.log(data); 
// { b: 10, c: [20] }
```

**Important:** This modifies the original object. It can also cause problems when the same nested object is referenced from multiple properties.

In React applications, avoid this approach when working with state because mutation can prevent expected re-rendering.

## **3. How would you handle circular references?**

**Answer:** Use a `WeakMap` to remember objects already processed and reuse their corresponding output objects.

A circular reference occurs when an object refers to itself directly or indirectly.

```javascript
function compactObject(root) {
    const seen = new WeakMap();

    function createContainer(value) {
        return Array.isArray(value) ? [] : {};
    }

    function clone(value) {
        if (value === null || typeof value !== "object") {
            return value;
        }

        if (seen.has(value)) {
            return seen.get(value);
        }

        const result = createContainer(value);
        seen.set(value, result);

        for (const key of Object.keys(value)) {
            const child = value[key];

            if (child) {
                result[key] = clone(child);
            }
        }

        return result;
    }

    return clone(root);
}
```

**Example:**

```javascript
const obj = {
    name: "React",
    empty: null
};

obj.self = obj;

const result = compactObject(obj);

console.log(result.self === result); // true
console.log(result.empty); // undefined
```

**Interview point:**

* `WeakMap` stores the relationship between original and cloned objects.
* It prevents infinite recursion caused by circular references.
* It also preserves shared references between different properties.

Note: This version handles ordinary objects and arrays, not special objects such as `Map` and `Date`.

## **4. How would you handle deeply nested objects without stack overflow?**

**Answer:** Use iterative DFS with an explicit stack instead of recursive function calls.

For example, consider an object nested thousands of levels deep:

```javascript
let obj = { value: 100 };

for (let i = 0; i < 50000; i++) {
    obj = { child: obj };
}
```

A recursive implementation may exceed the JavaScript call-stack limit.

Use the iterative solution from Question 1.

**Key differences:**

| Recursive DFS            | Iterative DFS                        |
| ------------------------ | ------------------------------------ |
| Uses function call stack | Uses explicit stack                  |
| Simple implementation    | Slightly more complex                |
| Can cause stack overflow | Avoids call-stack overflow           |
| O(d) call-stack space    | O(n) worst-case explicit stack space |

**Senior interview point:** Avoiding recursion does not mean avoiding memory consumption. The explicit stack still consumes heap memory.

## **5. Difference between **`filter(Boolean)`** and **`filter(item => item !== null)`**?**

**Answer:** They apply different filtering conditions.

```javascript
const arr = [
    null,
    undefined,
    false,
    0,
    "",
    NaN,
    10,
    "React",
    {},
    []
];

console.log(arr.filter(Boolean));
```

Output:

```javascript
[10, "React", {}, []]
```

Using null-only filtering:

```javascript
console.log(arr.filter(item => item !== null));
```

Output:

```javascript
[
    undefined,
    false,
    0,
    "",
    NaN,
    10,
    "React",
    {},
    []
]
```

**Comparison:**

| Value       | `filter(Boolean)` | `item !== null` |
| ----------- | ----------------- | --------------- |
| `null`      | Removed           | Removed         |
| `undefined` | Removed           | Kept            |
| `false`     | Removed           | Kept            |
| `0`         | Removed           | Kept            |
| `""`        | Removed           | Kept            |
| `NaN`       | Removed           | Kept            |
| `10`        | Kept              | Kept            |
| `{}`        | Kept              | Kept            |
| `[]`        | Kept              | Kept            |

**Interview point:** `filter(Boolean)` removes every falsy value, whereas the second approach removes only `null`.

## **6. How would you preserve Date, Map, and Set objects?**

**Answer:** Check the object's type before treating it as a normal object.

JavaScript special objects need special handling because their data is not necessarily stored in enumerable properties.

```javascript
function compactObject(value, seen = new WeakMap()) {
    if (value === null || typeof value !== "object") {
        return value;
    }

    if (seen.has(value)) {
        return seen.get(value);
    }

    // Date
    if (value instanceof Date) {
        const result = new Date(value.getTime());
        seen.set(value, result);
        return result;
    }

    // Map
    if (value instanceof Map) {
        const result = new Map();
        seen.set(value, result);

        for (const [key, item] of value) {
            if (item) {
                result.set(
                    compactObject(key, seen),
                    compactObject(item, seen)
                );
            }
        }

        return result;
    }

    // Set
    if (value instanceof Set) {
        const result = new Set();
        seen.set(value, result);

        for (const item of value) {
            if (item) {
                result.add(compactObject(item, seen));
            }
        }

        return result;
    }

    // Array
    const result = Array.isArray(value) ? [] : {};
    seen.set(value, result);

    if (Array.isArray(value)) {
        for (const item of value) {
            if (item) {
                result.push(compactObject(item, seen));
            }
        }
    } else {
        for (const key of Object.keys(value)) {
            if (value[key]) {
                result[key] = compactObject(value[key], seen);
            }
        }
    }

    return result;
}
```

**Example:**

```javascript
const data = {
    date: new Date(),
    map: new Map([
        ["a", 10],
        ["b", 0]
    ]),
    set: new Set([1, 0, false, 2])
};

const result = compactObject(data);

console.log(result.date instanceof Date); // true
console.log(result.map instanceof Map);   // true
console.log(result.set instanceof Set);   // true
```

**Important interview considerations:**

* `Date` should retain its timestamp.
* `Map` should retain its key-value structure.
* `Set` should retain unique values.
* `WeakMap` prevents circular-reference problems.
* The implementation above uses recursion for nested values; it would need an iterative traversal for extreme nesting.

This implementation also treats falsy Map values and Set elements as removable, which is an extension of the original problem's behavior.

## **7. How would you handle inherited properties?**

**Answer:** Understand the difference between `Object.keys()` and `for...in`.

Example:

```javascript
const parent = {
    inherited: 0,
    name: "Parent"
};

const child = Object.create(parent);

child.age = 25;
child.active = false;
```

Using `Object.keys()`:

```javascript
console.log(Object.keys(child));

// ["age", "active"]
```

Using `for...in`:

```javascript
for (const key in child) {
    console.log(key);
}

// age
// active
// inherited
// name
```

`Object.keys()` returns own enumerable properties.

`for...in` iterates over own and inherited enumerable properties.

**Recommended implementation:**

```javascript
function compactObject(obj) {
    const result = {};

    for (const key of Object.keys(obj)) {
        if (obj[key]) {
            result[key] = obj[key];
        }
    }

    return result;
}
```

If inherited properties must also be included:

```javascript
function compactObject(obj) {
    const result = {};

    for (const key in obj) {
        if (obj[key]) {
            result[key] = obj[key];
        }
    }

    return result;
}
```

**Interview point:** Always clarify whether the requirement includes inherited properties. For JSON-like objects, processing own enumerable properties is generally the expected behavior.

## **8. How would you compact an object containing functions?**

**Answer:** Functions are truthy values in JavaScript.

```javascript
const data = {
    name: "React",
    callback: function () {
        console.log("Hello");
    },
    empty: null,
    handler: () => "Success"
};
```

Using the normal compact implementation:

```javascript
const result = compactObject(data);

console.log(result);
```

Both functions remain because they are truthy.

```javascript
{
    name: "React",
    callback: function () {
        console.log("Hello");
    },
    handler: () => "Success"
}
```

Why?

```javascript
console.log(Boolean(function () {})); // true
console.log(typeof function () {});  // function
```

**Important distinction:**

```javascript
typeof function () {} === "function"
```

Functions are not objects according to the `typeof` result, so the original compact implementation returns them unchanged.

If you want to remove functions:

```javascript
if (
    !value ||
    typeof value === "function"
) {
    continue;
}
```

**Interview point:** Clarify whether functions should be preserved, removed, or recursively processed for their attached properties.

## **9. How would you optimize this for a very large JSON response?**

**Answer:** Focus on reducing unnecessary object creation, memory consumption, and repeated traversal.

Consider an API returning a large nested response:

```javascript
const response = {
    users: [
        {
            id: 1,
            name: "John",
            email: "",
            active: true
        },
        {
            id: 2,
            name: null,
            email: "john@example.com",
            active: false
        }
    ]
};
```

### **Optimization techniques**

**1. Use iterative traversal**

Avoid recursive function calls for deeply nested data.

**2. Avoid unnecessary cloning**

Only create output objects when required. If mutation is acceptable, consider in-place compaction.

**3. Avoid multiple iterations**

Prefer one traversal instead of repeatedly applying `filter()`, `map()`, and other transformations.

**4. Process large responses in chunks**

If data is an independent array of records, process batches rather than creating one huge intermediate array.

```javascript
function processInChunks(data, chunkSize) {
    const result = [];

    for (let i = 0; i < data.length; i += chunkSize) {
        const chunk = data.slice(i, i + chunkSize);

        result.push(
            ...chunk.map(compactObject)
        );
    }

    return result;
}
```

**5. Consider Web Workers**

For expensive processing, move computation to a Web Worker so the browser's main thread remains responsive.

**6. Avoid unnecessary JSON serialization**

Don't use this approach as a shortcut:

```javascript
JSON.parse(JSON.stringify(data));
```

It can lose information such as `undefined`, functions, special object types, and circular references.

### **Interview answer**

For a large API response, I would use iterative DFS, avoid unnecessary cloning, and process independent records in batches. If the operation is computationally expensive in a browser, I would consider Web Workers to avoid blocking the UI.

## **10. How would you write unit tests for nested arrays and objects?**

**Answer:** Use Jest or Vitest to validate normal cases, edge cases, and deeply nested structures.

### **Test cases**

| Test case      | Input               | Expected output |
| -------------- | ------------------- | --------------- |
| Null values    | `{a: null}`         | `{}`            |
| Zero values    | `[0, 1]`            | `[1]`           |
| Boolean values | `[false, true]`     | `[true]`        |
| Empty string   | `{a: ""}`           | `{}`            |
| Nested arrays  | `[[0, 1], false]`   | `[[1]]`         |
| Nested objects | `{a: {b: 0, c: 1}}` | `{a: {c: 1}}`   |
| Empty object   | `{a: {}}`           | `{a: {}}`       |
| Empty array    | `{a: []}`           | `{a: []}`       |

### **Jest implementation**

```javascript
describe("compactObject", () => {

    test("removes null values", () => {
        expect(compactObject({
            a: null,
            b: 10
        })).toEqual({
            b: 10
        });
    });

    test("removes falsy array elements", () => {
        expect(
            compactObject([0, false, null, 1, 2])
        ).toEqual([1, 2]);
    });

    test("handles nested objects", () => {
        const input = {
            a: 1,
            b: 0,
            c: {
                d: false,
                e: 10
            }
        };

        expect(compactObject(input)).toEqual({
            a: 1,
            c: {
                e: 10
            }
        });
    });

    test("handles nested arrays", () => {
        const input = [
            0,
            [false, 1, [null, 2]],
            null
        ];

        expect(compactObject(input)).toEqual([
            [1, [2]]
        ]);
    });

    test("preserves empty objects and arrays", () => {
        expect(compactObject({
            a: {},
            b: []
        })).toEqual({
            a: {},
            b: []
        });
    });

    test("preserves the original input", () => {
        const input = {
            a: 0,
            b: 10
        };

        compactObject(input);

        expect(input).toEqual({
            a: 0,
            b: 10
        });
    });

});
```

The last test verifies that the recommended non-mutating implementation doesn't modify the original input.

## **Final interview revision sheet**

These are the important concepts to remember from all 10 questions.

| Topic                | Key JavaScript concept                     |
| -------------------- | ------------------------------------------ |
| Without recursion    | Stack + DFS                                |
| Preserve reference   | In-place mutation                          |
| Circular references  | WeakMap                                    |
| Deep nesting         | Iterative traversal                        |
| Falsy filtering      | Boolean coercion                           |
| Special objects      | Date, Map, Set                             |
| Inherited properties | Object.keys vs for...in                    |
| Functions            | `typeof` and truthiness                    |
| Large JSON           | Batching, memory optimization, Web Workers |
| Unit testing         | Jest / Vitest                              |

## **Additional senior-level coding challenges**

Try these extensions without looking at the solutions.

**Practice challenges**

6/6 explored

**1. Implement compactObject using iterative BFS instead of DFS.**

Hide hint

Use a queue and process one nesting level at a time.

**2. Implement compactObject with TypeScript generics.**

Hide hint

Preserve useful input and output types while handling arrays and objects.

**3. Implement compactObject without using filter(), map(), or reduce().**

Hide hint

Use loops and an explicit traversal stack.

**4. Handle circular references and shared references together.**

Hide hint

Use WeakMap and verify reference identity.

**5. Implement a version that supports only plain objects and arrays.**

Hide hint

Consider Object.getPrototypeOf() when identifying plain objects.

**6. Benchmark recursive DFS against iterative DFS.**

Hide hint

Use performance.now() and test different data sizes.

**My recommendation:** For senior JavaScript interviews, pay particular attention to iterative DFS, circular references, object identity, immutability, and time/space complexity. These demonstrate deeper understanding beyond simply solving LeetCode #2705.

# **Advanced JavaScript Coding Solutions – Compact Object**

Below are solutions to all 6 challenges, with code, explanations, and complexity analysis. These are useful extensions for senior JavaScript and TypeScript interviews.

## **1. Implement compactObject using iterative BFS instead of DFS**

**Approach:** Use a Queue (FIFO) instead of a Stack (LIFO).

* BFS processes objects level by level.
* Each queue item stores the source object and destination object.
* Falsy values are skipped.
* Nested objects and arrays are added to the queue.

```javascript
function compactObject(root) {
    if (root === null || typeof root !== "object") {
        return root;
    }

    const result = Array.isArray(root) ? [] : {};
    const queue = [{
        source: root,
        target: result
    }];

    let head = 0;

    while (head < queue.length) {
        const { source, target } = queue[head++];

        if (Array.isArray(source)) {
            for (const value of source) {
                if (!value) continue;

                if (typeof value === "object" && value !== null) {
                    const child = Array.isArray(value) ? [] : {};

                    target.push(child);

                    queue.push({
                        source: value,
                        target: child
                    });
                } else {
                    target.push(value);
                }
            }
        } else {
            for (const key of Object.keys(source)) {
                const value = source[key];

                if (!value) continue;

                if (typeof value === "object" && value !== null) {
                    const child = Array.isArray(value) ? [] : {};

                    target[key] = child;

                    queue.push({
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

**Example:**

```javascript
const input = {
    a: 1,
    b: {
        c: 0,
        d: [false, 10]
    }
};

console.log(compactObject(input));
```

Output:

```javascript
{
    a: 1,
    b: {
        d: [10]
    }
}
```

**Complexity:**

* Time: O(n)
* Space: O(n)

**Interview difference:**

| DFS                                 | BFS                                 |
| ----------------------------------- | ----------------------------------- |
| Uses stack                          | Uses queue                          |
| Goes deep first                     | Goes level by level                 |
| Useful for depth-oriented traversal | Useful for level-oriented traversal |
| O(n) worst-case space               | O(n) worst-case space               |

Note: This version assumes acyclic JSON-like input. Circular references require additional tracking.

## **2. Implement compactObject with TypeScript generics**

**Approach:** Use a generic function and recursively define the output type.

First, define a recursive type:

```typescript
type Compact<T> =
    T extends readonly (infer U)[]
        ? Compact<U>[]
        : T extends object
            ? {
                [K in keyof T as
                    T[K] extends false | 0 | "" | null | undefined
                        ? never
                        : K
                ]: Compact<T[K]>
            }
            : T;
```

Now implement the function:

```typescript
function compactObject<T>(obj: T): Compact<T> {
    if (obj === null || typeof obj !== "object") {
        return obj as Compact<T>;
    }

    if (Array.isArray(obj)) {
        const result = [];

        for (const item of obj) {
            if (item) {
                result.push(compactObject(item));
            }
        }

        return result as Compact<T>;
    }

    const result: Record<string, unknown> = {};

    for (const key of Object.keys(obj)) {
        const value = (obj as Record<string, unknown>)[key];

        if (value) {
            result[key] = compactObject(value);
        }
    }

    return result as Compact<T>;
}
```

**Example:**

```typescript
const input = {
    name: "React",
    age: 0,
    active: true,
    skills: ["JavaScript", "", "TypeScript"],
    details: {
        experience: 0,
        role: "Developer"
    }
};

const output = compactObject(input);
```

Output:

```typescript
{
    name: "React",
    active: true,
    skills: ["JavaScript", "TypeScript"],
    details: {
        role: "Developer"
    }
}
```

**Important TypeScript interview point:**

The `Compact<T>` type above is an approximation, not a fully accurate representation of runtime truthiness.

For example:

* `number` can be either `0` or a truthy number.
* `string` can be either empty or non-empty.
* `boolean` can be either `true` or `false`.
* `NaN` is also falsy.

TypeScript cannot generally determine which runtime values will be removed. Therefore, the return type may need to be represented more broadly.

## **3. Implement compactObject without filter(), map(), or reduce()**

**Approach:** Use iterative DFS with an explicit stack and ordinary `for` loops.

This solution does not use `filter()`, `map()`, or `reduce()`.

```javascript
function compactObject(root) {
    if (root === null || typeof root !== "object") {
        return root;
    }

    const result = Array.isArray(root) ? [] : {};
    const stack = [{
        source: root,
        target: result
    }];

    while (stack.length > 0) {
        const { source, target } = stack.pop();

        if (Array.isArray(source)) {
            for (let i = 0; i < source.length; i++) {
                const value = source[i];

                if (!value) continue;

                if (typeof value === "object" && value !== null) {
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
                const value = source[key];

                if (!value) continue;

                if (typeof value === "object" && value !== null) {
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

**Example:**

```javascript
const input = {
    a: 0,
    b: [false, 1, {
        c: null,
        d: 2
    }]
};

console.log(compactObject(input));
```

Output:

```javascript
{
    b: [
        1,
        {
            d: 2
        }
    ]
}
```

**Why does this work?**

1. Create a new output container.
2. Push the source and target containers onto the stack.
3. Process each property using loops.
4. Skip falsy values.
5. Create nested containers immediately.
6. Push nested containers onto the stack for later processing.

**Complexity:**

* Time: O(n)
* Space: O(n)

## **4. Handle circular references and shared references together**

**Approach:** Use `WeakMap` to maintain a mapping between original objects and their compacted copies.

This is important because two different properties can point to the same object.

Consider:

```javascript
const shared = {
    name: "React",
    empty: null
};

const input = {
    first: shared,
    second: shared
};

input.self = input;
```

Expected behavior:

```javascript
result.first === result.second; // true
result.self === result;          // true
```

### **Solution using WeakMap and iterative DFS**

```javascript
function compactObject(root) {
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
                if (!value) continue;

                if (typeof value === "object") {
                    if (seen.has(value)) {
                        target.push(seen.get(value));
                    } else {
                        const child = createContainer(value);

                        seen.set(value, child);
                        target.push(child);

                        stack.push({
                            source: value,
                            target: child
                        });
                    }
                } else {
                    target.push(value);
                }
            }
        } else {
            for (const key of Object.keys(source)) {
                const value = source[key];

                if (!value) continue;

                if (typeof value === "object") {
                    if (seen.has(value)) {
                        target[key] = seen.get(value);
                    } else {
                        const child = createContainer(value);

                        seen.set(value, child);
                        target[key] = child;

                        stack.push({
                            source: value,
                            target: child
                        });
                    }
                } else {
                    target[key] = value;
                }
            }
        }
    }

    return result;
}
```

### **Test the implementation**

```javascript
const shared = {
    name: "React",
    empty: null
};

const input = {
    first: shared,
    second: shared
};

input.self = input;

const result = compactObject(input);

console.log(result.first === result.second);
// true

console.log(result.self === result);
// true

console.log(result.first);
// { name: "React" }

console.log(input.first === shared);
// true
```

**Complexity:**

* Time: O(n)
* Space: O(n)

**Important senior interview concepts:**

| Concept            | Purpose                        |
| ------------------ | ------------------------------ |
| WeakMap            | Tracks original objects        |
| Circular reference | Prevents infinite traversal    |
| Shared reference   | Preserves object identity      |
| Iterative DFS      | Avoids call-stack overflow     |
| Cloning            | Keeps original input unchanged |

This is a particularly important variation because it handles both circular references and shared references without recursion.

## **5. Implement a version that supports only plain objects and arrays**

**Approach:** Use `Object.getPrototypeOf()` to distinguish plain objects from special objects.

A plain object generally has either:

* `Object.prototype` as its prototype.
* `null` as its prototype.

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

### **Complete implementation**

```javascript
function compactObject(value) {
    if (Array.isArray(value)) {
        const result = [];

        for (const item of value) {
            if (!item) continue;

            result.push(
                compactObject(item)
            );
        }

        return result;
    }

    if (!isPlainObject(value)) {
        return value;
    }

    const result = Object.create(
        Object.getPrototypeOf(value)
    );

    for (const key of Object.keys(value)) {
        const item = value[key];

        if (item) {
            result[key] = compactObject(item);
        }
    }

    return result;
}
```

### **Test different object types**

```javascript
class User {
    constructor(name) {
        this.name = name;
        this.empty = null;
    }
}

const input = {
    normal: {
        a: 0,
        b: 10
    },

    array: [false, 1, 2],

    date: new Date(),

    user: new User("John")
};

const result = compactObject(input);

console.log(result.normal);
// { b: 10 }

console.log(result.array);
// [1, 2]

console.log(result.date instanceof Date);
// true

console.log(result.user instanceof User);
// true
```

**Important:** This implementation preserves non-plain objects by reference rather than cloning them. It also uses recursion, so it is not suitable for extreme nesting or circular structures without additional handling.

For production code, clarify the expected behavior for class instances, custom prototypes, and null-prototype objects.

## **6. Benchmark recursive DFS against iterative DFS**

**Approach:** Use `performance.now()` to measure execution time.

We will compare:

1. Recursive DFS.
2. Iterative DFS using a stack.

### **A. Recursive DFS**

```javascript
function compactRecursive(obj) {
    if (obj === null || typeof obj !== "object") {
        return obj;
    }

    if (Array.isArray(obj)) {
        const result = [];

        for (const item of obj) {
            if (item) {
                result.push(compactRecursive(item));
            }
        }

        return result;
    }

    const result = {};

    for (const key of Object.keys(obj)) {
        if (obj[key]) {
            result[key] = compactRecursive(obj[key]);
        }
    }

    return result;
}
```

### **B. Iterative DFS**

```javascript
function compactIterative(root) {
    if (root === null || typeof root !== "object") {
        return root;
    }

    const result = Array.isArray(root) ? [] : {};
    const stack = [{ source: root, target: result }];

    while (stack.length) {
        const { source, target } = stack.pop();

        if (Array.isArray(source)) {
            for (const value of source) {
                if (!value) continue;

                if (typeof value === "object" && value !== null) {
                    const child = Array.isArray(value) ? [] : {};

                    target.push(child);
                    stack.push({ source: value, target: child });
                } else {
                    target.push(value);
                }
            }
        } else {
            for (const key of Object.keys(source)) {
                const value = source[key];

                if (!value) continue;

                if (typeof value === "object" && value !== null) {
                    const child = Array.isArray(value) ? [] : {};

                    target[key] = child;
                    stack.push({ source: value, target: child });
                } else {
                    target[key] = value;
                }
            }
        }
    }

    return result;
}
```

### **C. Generate test data**

```javascript
function generateData(size) {
    const data = [];

    for (let i = 0; i < size; i++) {
        data.push({
            id: i,
            name: i % 2 === 0 ? "User" : "",
            active: i % 3 === 0,
            details: {
                age: i,
                empty: null,
                scores: [0, 10, false, 20]
            }
        });
    }

    return data;
}
```

### **D. Benchmark both implementations**

```javascript
function benchmark(fn, data, iterations = 10) {
    const times = [];

    // Warm-up
    for (let i = 0; i < 3; i++) {
        fn(data);
    }

    // Actual measurements
    for (let i = 0; i < iterations; i++) {
        const start = performance.now();

        fn(data);

        const end = performance.now();

        times.push(end - start);
    }

    times.sort((a, b) => a - b);

    return times[Math.floor(times.length / 2)];
}

const data = generateData(100000);

console.log(
    "Recursive DFS:",
    benchmark(compactRecursive, data),
    "ms"
);

console.log(
    "Iterative DFS:",
    benchmark(compactIterative, data),
    "ms"
);
```

This benchmark uses the median of 10 measurements after warm-up to reduce the impact of individual timing fluctuations.

### **E. Expected comparison**

Actual results depend on the JavaScript engine, machine, memory pressure, and input structure.

| Factor            | Recursive DFS         | Iterative DFS                   |
| ----------------- | --------------------- | ------------------------------- |
| Time complexity   | O(n)                  | O(n)                            |
| Extra space       | O(n) including output | O(n) including output and stack |
| Implementation    | Simple                | More complex                    |
| Deep nesting      | Stack overflow risk   | Safer                           |
| Memory management | Call stack            | Explicit heap-based stack       |
| Performance       | Often competitive     | Often competitive               |

**Important:** Iterative DFS is not necessarily faster than recursive DFS. Its main advantage is avoiding the JavaScript call-stack depth limit.

For a fair benchmark, test both shallow, wide objects and deeply nested objects. Also benchmark on the same input, with equivalent output behavior.

## **Final senior developer interview takeaways**

## **What you should be able to explain**

1. **BFS vs DFS:** Queue versus stack and their traversal order.
2. **TypeScript generics:** Runtime values cannot always be represented precisely by static types.
3. **Mutation vs immutability:** When to create new references and when mutation is acceptable.
4. **WeakMap:** Circular references and shared object identity.
5. **Object prototypes:** Plain objects versus class instances and special objects.
6. **Performance:** Benchmarking, memory consumption, and call-stack limitations.

**My recommended practice order:** Questions 4 → 3 → 1 → 5 → 2 → 6. This builds from traversal fundamentals to production-level implementation and performance analysis.
