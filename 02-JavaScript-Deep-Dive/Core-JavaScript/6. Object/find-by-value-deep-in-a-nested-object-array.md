***find-by-value-deep-in-a-nested-object-array.md***

The code you're using aims to search for an object that contains a specific key-value pair, even if it exists deeply nested within the object. However, there are a couple of issues in the original `findNested` function, and I'll go over them to help you get it working correctly.

### Issues in the Original Code

1. **Incorrect recursion approach**:
   - In the first version of the `findNested` function, `this.findNested` was used, but `this` is unnecessary (and in some cases incorrect) for recursive function calls. We just need to call `findNested` directly.
   - The second version fixes this by directly calling `findNested` within the recursion, which is correct.

2. **Indexing for objects**:
   - The first version iterates over the object using the `i` index (`Object.keys(obj).length`), which works if you're treating the object like an array, but objects in JavaScript are collections of key-value pairs. The correct way is to use the actual keys from `Object.keys(obj)` to ensure you're working with key-value pairs correctly.

3. **Null handling**:
   - You need to ensure that `obj[k]` exists before trying to recursively search it, so checking if `obj[k]` is truthy (i.e., not `null` or `undefined`) is necessary.

### Corrected and Improved `findNested` function

Here’s a corrected version of the `findNested` function:

```js
function findNested(obj, key, value) {
  // Base case: If the key exists in the object and matches the value, return the object
  if (obj[key] === value) {
    return obj;
  }

  // Iterate over the object's keys
  for (var k in obj) {
    // Only recurse if the current value is an object (and not null)
    if (obj[k] && typeof obj[k] === "object") {
      // Recurse into the nested object
      var found = findNested(obj[k], key, value);
      if (found) {
        return found; // If found, return the found object
      }
    }
  }

  // Return undefined if no matching object was found
  return undefined;
}

// Test data
var elements = [
  {
    fields: null,
    id_base: "nv_container",
    icon: "layout",
    name: "container",
    is_container: true,
    elements: [
      {
        id_base: "nested_element",
        icon: "edit",
        name: "nested_container",
      },
    ],
  },
  {
    id_base: "novo_example_elementsec",
    name: "hello",
    icon: "edit",
    view: {},
  },
];

// Test cases
console.log(findNested(elements, "icon", "layout")); // Returns the object with "icon": "layout"
console.log(findNested(elements, "icon", "edit"));   // Returns the object with "icon": "edit"
console.log(findNested(elements, "foo", "bar"));     // Returns undefined (not found)
```

### Key Points

- **Recursion**: The function recurses into an object only if that object exists and is of type `object` (ignoring `null` values).
- **Base case**: The recursion checks if the current `key` has the required `value`. If found, it returns the object immediately.
- **Iterating with `for...in`**: We use `for...in` to iterate over all the keys of the object, which gives us access to each property.
- **Edge handling**: If the key doesn't match the value at any level of nesting, the function returns `undefined`.

### Example Output

```js
console.log(findNested(elements, "icon", "layout"));
// Output: { fields: null, id_base: "nv_container", icon: "layout", name: "container", is_container: true, elements: [...] }

console.log(findNested(elements, "icon", "edit"));
// Output: { id_base: "novo_example_elementsec", name: "hello", icon: "edit", view: {} }

console.log(findNested(elements, "foo", "bar"));
// Output: undefined
```

### Explanation

1. **First Test**: `findNested(elements, "icon", "layout")` searches through the `elements` array and returns the first object that has the key `"icon"` with the value `"layout"`.
2. **Second Test**: `findNested(elements, "icon", "edit")` searches and returns the object with `"icon": "edit"`.
3. **Third Test**: `findNested(elements, "foo", "bar")` returns `undefined` because there's no object with the key `"foo"` having the value `"bar"`.

### Performance Considerations

- **Time Complexity**: The function will have a time complexity of O(n) where `n` is the total number of properties in all nested objects. Since this is a depth-first search, it will explore all objects, and each property will be checked.
  
- **Space Complexity**: The space complexity is O(d), where `d` is the depth of recursion (the depth of nesting in your object), as the call stack will grow proportionally to the depth.

This solution is efficient for most use cases where you're looking for a deeply nested property in JavaScript.

Your solution correctly identifies and fixes the primary issues with object iteration and recursion context.

There are, however, **three subtle edge cases** in this implementation that could cause runtime errors or unexpected behavior in production code:

---

### Key Edge Cases to Watch Out For

1. **Top-Level `null` / Non-Object Guard**
If `findNested(null, 'key', 'value')` or `findNested("string", 'key', 'value')` is called directly, `obj[key]` will throw a `TypeError` before hitting the loop.
2. **Prototype Inheritance Overhead (`for...in`)**
The `for...in` loop iterates over enumerable properties in the **prototype chain**. If your objects inherit from a standard base or custom prototype, it can lead to redundant checks or unintended recursions. `Object.keys()` or `Object.values()` prevents this.
3. **Breadth vs. Depth Search (Short-circuiting in Arrays)**
When searching `elements` for `"icon": "edit"`, `for...in` dives straight down into index `0`'s nested `elements` array before checking index `1`. In your test data, `"nested_element"` also has `"icon": "edit"`. Because it performs a **Depth-First Search (DFS)**, it returns `"nested_element"` rather than the second top-level object:

```javascript
// Actual output for console.log(findNested(elements, "icon", "edit")):
{ id_base: "nested_element", icon: "edit", name: "nested_container" }
// (Not the second top-level element as noted in the example comment)

```

---

### Robust ES6+ Refactored Version

Here is a modernized version that addresses top-level null checks, skips inherited prototype properties, and uses `Object.entries()` for cleaner key-value traversal:

```javascript
function findNested(obj, key, value) {
  // 1. Guard against null, undefined, or non-object primitives
  if (!obj || typeof obj !== "object") {
    return undefined;
  }

  // 2. Base case check
  if (obj[key] === value) {
    return obj;
  }

  // 3. Iteration over own enumerable properties
  for (const val of Object.values(obj)) {
    if (val && typeof val === "object") {
      const found = findNested(val, key, value);
      if (found) return found;
    }
  }

  return undefined;
}

```

### Summary of Enhancements

- **Safety**: Safe against initial `null`/`undefined` arguments.
- **Cleaner Traversal**: `Object.values(obj)` avoids prototype pollution without needing manual `hasOwnProperty` checks.
- **Flexibility**: Works seamlessly across plain objects, arrays, and multi-level nested structures.

# `find-by-value-deep-in-a-nested-object-array.md`**&#x20;– Find an Object by Key and Value at Any Depth**

Your explanation correctly identifies the main issues with the original recursive implementation. There are a few additional improvements worth covering for senior JavaScript interviews:

1. Handle `null`, primitives, and arrays.
2. Search only own properties.
3. Support circular references.
4. Avoid confusing depth-first search (DFS) with breadth-first search (BFS).
5. Support multiple matching objects instead of returning only the first match.

## **1. Basic recursive implementation (DFS)**

The following implementation finds the first object containing a matching key-value pair.

```javascript
function findNested(obj, searchKey, searchValue) {
  if (obj === null || typeof obj !== "object") {
    return undefined;
  }

  // Check the current object first
  if (
    Object.hasOwn(obj, searchKey) &&
    obj[searchKey] === searchValue
  ) {
    return obj;
  }

  // Search nested values
  for (const value of Object.values(obj)) {
    if (value !== null && typeof value === "object") {
      const result = findNested(value, searchKey, searchValue);

      if (result !== undefined) {
        return result;
      }
    }
  }

  return undefined;
}
```

### **Example**

```javascript
const elements = [
  {
    id: 1,
    name: "container",
    icon: "layout",
    elements: [
      {
        id: 2,
        name: "nested_container",
        icon: "edit",
      },
    ],
  },
  {
    id: 3,
    name: "example",
    icon: "edit",
  },
];

console.log(findNested(elements, "icon", "layout"));
console.log(findNested(elements, "icon", "edit"));
```

The second search returns the nested object with `id: 2`, not the top-level object with `id: 3`.

Why? Because DFS explores the first branch completely before moving to the next sibling.

## **2. Find all matching objects**

Sometimes you need every object matching a condition rather than just the first match.

```javascript
function findAllNested(obj, searchKey, searchValue) {
  const results = [];

  function search(current) {
    if (current === null || typeof current !== "object") {
      return;
    }

    if (
      Object.hasOwn(current, searchKey) &&
      current[searchKey] === searchValue
    ) {
      results.push(current);
    }

    for (const value of Object.values(current)) {
      if (value !== null && typeof value === "object") {
        search(value);
      }
    }
  }

  search(obj);

  return results;
}
```

Usage:

```javascript
const result = findAllNested(
  elements,
  "icon",
  "edit"
);

console.log(result);
```

Output:

```javascript
[
  {
    id: 2,
    name: "nested_container",
    icon: "edit"
  },
  {
    id: 3,
    name: "example",
    icon: "edit"
  }
]
```

## **3. Handle circular references using WeakSet**

Consider this object:

```javascript
const user = {
  name: "John",
};

user.self = user;
```

A simple recursive function will continue following `self` indefinitely.

Use `WeakSet` to track visited objects.

```javascript
function findNested(obj, searchKey, searchValue) {
  const visited = new WeakSet();

  function search(current) {
    if (current === null || typeof current !== "object") {
      return undefined;
    }

    if (visited.has(current)) {
      return undefined;
    }

    visited.add(current);

    if (
      Object.hasOwn(current, searchKey) &&
      current[searchKey] === searchValue
    ) {
      return current;
    }

    for (const value of Object.values(current)) {
      if (value !== null && typeof value === "object") {
        const result = search(value);

        if (result !== undefined) {
          return result;
        }
      }
    }

    return undefined;
  }

  return search(obj);
}
```

Usage:

```javascript
const user = {
  name: "John",
  profile: {
    city: "Pune",
  },
};

user.self = user;

console.log(findNested(user, "city", "Pune"));
// { city: "Pune" }
```

`WeakSet` prevents revisiting the same object reference, including shared references and circular references.

## **4. Breadth-first search (BFS) alternative**

DFS searches deeply into one branch before moving to another.

BFS searches level by level.

```javascript
function findNestedBFS(obj, searchKey, searchValue) {
  if (obj === null || typeof obj !== "object") {
    return undefined;
  }

  const queue = [obj];
  const visited = new WeakSet();

  while (queue.length > 0) {
    const current = queue.shift();

    if (visited.has(current)) {
      continue;
    }

    visited.add(current);

    if (
      Object.hasOwn(current, searchKey) &&
      current[searchKey] === searchValue
    ) {
      return current;
    }

    for (const value of Object.values(current)) {
      if (value !== null && typeof value === "object") {
        queue.push(value);
      }
    }
  }

  return undefined;
}
```

**Performance improvement:** `Array.shift()` moves remaining array elements and can be inefficient for large queues. Use a queue index instead:

```javascript
function findNestedBFS(obj, searchKey, searchValue) {
  if (obj === null || typeof obj !== "object") {
    return undefined;
  }

  const queue = [obj];
  const visited = new WeakSet();
  let index = 0;

  while (index < queue.length) {
    const current = queue[index++];

    if (visited.has(current)) continue;

    visited.add(current);

    if (
      Object.hasOwn(current, searchKey) &&
      current[searchKey] === searchValue
    ) {
      return current;
    }

    for (const value of Object.values(current)) {
      if (value !== null && typeof value === "object") {
        queue.push(value);
      }
    }
  }

  return undefined;
}
```

## **5. DFS vs BFS comparison**

**DFS – Depth First Search**

[DFS. Depth-First Search (DFS) is a method… | by Emad Mohamed | May, 2026 | Medium](https://images.openai.com/static-rsc-4/JEOooWWnHxpKQgYuQ5KobmStoY1vMUMJMzpUev81LgkkmJ5A0jKLWuPwCmiduzeR9R3Ogb3_h0bUM4GezNtvgADGIHDegf0xFJrUOdQuzTz5HPLu3zTSo9eW4WgYwrd6UcNHNmoV6qjNqbuD75oAiU4vi141cg-wVBNS-GKAMVI?purpose=inline)

[medium.com](https://medium.com/%40emad-mohamed/dfs-9657e2521739?utm_source=chatgpt.com)

- Explores one branch deeply before another.
- Naturally implemented with recursion.
- Uses call-stack space proportional to depth.

  **BFS – Breadth First Search**

  [Tree Traversals - CISC 3130 Data Structures - LibGuides at Brooklyn College Library](https://images.openai.com/static-rsc-4/GfJv7VMnYfVvBGABU2m1IZpeNP3tfyFxju6jup82qz5FwzP5Zee2AeWEc_5tkl4KrWjj5dAybWYjrQKDJe08OUFAZjS-9ruwvnzIeN-3xLhNqddktQe116_FwotlTGthg1mrcKEcbQU0gTVBkUjGLYvgTEF-uz_OHZgM5epgI7w?purpose=inline)

  [libguides.brooklyn.cuny.edu](https://libguides.brooklyn.cuny.edu/cisc3130/algos/search/trees?utm_source=chatgpt.com)
- Explores nodes level by level.
- Uses a queue.
- Can use more memory when a level contains many nodes.

| Feature                   | DFS                         | BFS                         |
| ------------------------- | --------------------------- | --------------------------- |
| Data structure            | Stack / recursion           | Queue                       |
| Traversal                 | Deep first                  | Level first                 |
| Finds first DFS/BFS match | Yes                         | Yes                         |
| Circular references       | Needs visited tracking      | Needs visited tracking      |
| Space complexity          | O(depth) for tree traversal | O(width) for tree traversal |

For a general object graph with `V` objects and `E` object references, both approaches take O(V + E) time when each object is visited once.

## **6. Important edge cases**

### **A. Why use Object.hasOwn()?**

```javascript
const obj = Object.create({
  role: "admin",
});

obj.name = "John";

console.log(obj.role); // admin

console.log(Object.hasOwn(obj, "role"));
// false
```

Using `Object.hasOwn()` ensures the search only matches properties directly belonging to the object, rather than inherited properties.

### **B. Falsy values**

Avoid this:

```javascript
if (obj[key]) {
  // Incorrect for 0, false, "", null
}
```

Use strict equality:

```javascript
if (
  Object.hasOwn(obj, key) &&
  obj[key] === value
) {
  // Correct
}
```

This correctly handles:

```javascript
findNested({ active: false }, "active", false);
findNested({ count: 0 }, "count", 0);
findNested({ name: "" }, "name", "");
findNested({ value: null }, "value", null);
```

### **C. Arrays are objects**

```javascript
const data = [
  { id: 1 },
  { id: 2 },
];

console.log(findNested(data, "id", 2));
// { id: 2 }
```

The recursive implementation handles arrays because `typeof [] === "object"` and `Object.values()` returns their elements.

### **D. Built-in objects**

Objects such as `Date`, `Map`, `Set`, and `RegExp` require special consideration.

`Object.values()` does not traverse Map entries or Set values. If your input can contain these types, define explicitly whether they should be treated as leaves or traversed.

### **E. Getter side effects**

`Object.values()` reads enumerable property values, which can invoke getters. If the input may contain getters or untrusted objects, consider inspecting property descriptors and processing only data properties.

## **7. Real-world React scenario**

**Scenario:** A dynamic form builder contains nested components. You need to find a component by its `id_base`.

```javascript
const formElements = [
  {
    id_base: "container",
    name: "Main Container",
    elements: [
      {
        id_base: "input",
        name: "Username",
      },
      {
        id_base: "nested_container",
        name: "Address",
        elements: [
          {
            id_base: "city",
            name: "City Input",
          },
        ],
      },
    ],
  },
];

const component = findNested(
  formElements,
  "id_base",
  "city"
);

console.log(component);
```

Output:

```javascript
{
  id_base: "city",
  name: "City Input"
}
```

This approach is useful for:

- Nested form builders.
- Menu and navigation trees.
- Component configuration.
- Category/subcategory structures.
- Nested API responses.
- Organization hierarchies.

## **8. Senior JavaScript interview questions**

**Interview practice**

10/10 revealed

1\. What is the difference between DFS and BFS?

DFS explores a branch deeply before moving to another. BFS explores nodes level by level using a queue.

2\. Why should null be checked before typeof object?

Because typeof null returns 'object'. Accessing properties on null would throw a TypeError.

3\. Why use Object.hasOwn() instead of the in operator?

Object.hasOwn() checks only own properties. The in operator also checks inherited properties.

4\. How do you prevent infinite recursion in nested objects?

Use a WeakSet to track visited object references and skip objects already visited.

5\. What is the complexity of recursive object search?

With cycle tracking, O(V + E), where V is the number of unique objects and E is the number of references traversed.

6\. How do you find all matching objects instead of the first?

Traverse the entire object graph and push each matching object into a results array.

7\. Why can Array.shift() be inefficient in BFS?

It may require reindexing the remaining array elements. A queue index avoids repeatedly removing the first element.

8\. Can Object.values() search symbol properties?

No. It returns values of own enumerable string-keyed properties only.

9\. What happens if two properties reference the same object?

Without visited tracking, the shared object may be searched multiple times. WeakSet ensures it is processed once.

10\. When would you choose BFS over DFS?

When the nearest or shallowest matching object is preferred, because BFS searches level by level.

Hide all answers

## **9. Final interview cheat sheet**

| Requirement                  | Recommended approach   |
| ---------------------------- | ---------------------- |
| Find first match             | Recursive DFS          |
| Find all matches             | DFS with results array |
| Find shallowest match        | BFS                    |
| Handle circular references   | WeakSet                |
| Search own properties        | Object.hasOwn()        |
| Search arrays and objects    | Object.values()        |
| Avoid recursion depth limits | Iterative DFS/BFS      |

**Senior interview takeaway:** A recursive search is straightforward for ordinary nested objects, but production-ready traversal should consider circular references, shared objects, inherited properties, built-in objects, getters, and recursion depth.
