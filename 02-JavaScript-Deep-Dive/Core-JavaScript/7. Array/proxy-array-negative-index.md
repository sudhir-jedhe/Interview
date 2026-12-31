***proxy-array-negative-index.md***

The concept you're discussing is to enable negative index access on JavaScript arrays. JavaScript does not natively support negative indices like Python, but using a `Proxy` object, we can intercept access to array elements and modify the behavior to handle negative indices.

Let's break it down step by step and explain how we can implement this using a `Proxy`:

### Key Concepts

1. **Proxy Object**: The `Proxy` object allows you to define custom behavior for fundamental operations on an object, such as property lookup, assignment, and function invocation. In our case, we're defining a custom behavior for the `get` operation (i.e., when accessing an element of the array).

2. **Handler**: The `handler` object contains traps, which define how operations on the target array should be handled. In this case, the `get` trap intercepts property access and modifies the behavior to support negative indices.

3. **Negative Index Logic**: When a negative index is accessed, the value is calculated by adding the negative index to the array's `length`. For example, `arr[-1]` will access the last element, `arr[-2]` the second-to-last element, and so on.

4. **Reflect**: The `Reflect` API provides methods for performing operations on objects. It's used to handle the default behavior of the `get` operation, such as retrieving the value of an object property.

### Code Explanation

Here's the code with comments to explain each part:

```javascript
// Define the handler for the Proxy
const handler = {
  // 'get' trap for intercepting property access
  get(target, key, receiver) {
    const index = Number(key);  // Convert the key to a number (since it's a string)
    
    // If the index is negative, calculate the correct index from the end of the array
    const prop = index < 0 ? `${target.length + index}` : key;
    
    // Use Reflect to get the value at the calculated index (either negative or positive)
    return Reflect.get(target, prop, receiver);
  },
};

// Function to create an array with Proxy
const createArray = (...elements) => {
  const arr = [...elements];  // Create an array with the provided elements
  return new Proxy(arr, handler);  // Return a Proxy for the array
};

// Example usage:
let arr = createArray('a', 'b', 'c');

console.log(arr[-1]); // Output: 'c' (last element)
console.log(arr[-2]); // Output: 'b' (second-to-last element)
console.log(arr[-3]); // Output: 'a' (first element)
```

### How it Works

1. **Proxy**: The `createArray` function creates a new array and wraps it in a `Proxy`. The `handler` object is provided to customize the behavior of array element access.

2. **Negative Index Handling**: The `get` trap checks if the index is negative. If it is, it adds the negative index to the array's `length` to get the correct position in the array. For example:
   - If `index === -1`, it becomes `arr.length + (-1)` which is the last element.
   - If `index === -2`, it becomes `arr.length + (-2)` which is the second-to-last element, and so on.

3. **Reflect.get()**: After determining the correct index (whether it's positive or negative), the `Reflect.get()` method is called to fetch the actual value from the array.

### Example Outputs

```javascript
let arr = createArray('a', 'b', 'c');

console.log(arr[-1]); // Output: 'c' (the last element)
console.log(arr[-2]); // Output: 'b' (second-to-last element)
console.log(arr[-3]); // Output: 'a' (first element)
```

### Conclusion

By using the `Proxy` object, we've successfully implemented negative index access for arrays. This is a powerful feature in JavaScript, allowing us to access elements from the end of an array using negative indices (similar to how it's done in Python).

Let me know if you need any further clarifications or modifications!

# `proxy-array-negative-index.md`**&#x20;– Negative Array Indexing Using JavaScript Proxy**

Your implementation demonstrates how to use JavaScript `Proxy` to support Python-style negative indexing.

The basic logic is correct for reading ordinary negative integer indexes. However, there are some important edge cases to address before using this in production or presenting it in a senior JavaScript interview.

## **1. Recommended implementation**

```javascript
function createArray(...elements) {
  const arr = [...elements];

  return new Proxy(arr, {
    get(target, key, receiver) {
      // Handle only integer-like negative property names
      if (typeof key === "string" && /^-\d+$/.test(key)) {
        const index = Number(key);
        const normalizedIndex = target.length + index;

        return Reflect.get(target, String(normalizedIndex), receiver);
      }

      return Reflect.get(target, key, receiver);
    }
  });
}

const arr = createArray("a", "b", "c");

console.log(arr[0]);  // "a"
console.log(arr[-1]); // "c"
console.log(arr[-2]); // "b"
console.log(arr[-3]); // "a"
console.log(arr[-4]); // undefined
```

## **2. How the Proxy works**

A Proxy intercepts operations performed on an object.

Here we use the `get` trap to intercept property access.

**Accessing&#x20;**`arr[-1]`

**arr[-1]**

Property access

**Proxy get trap**

Intercepts the property lookup

**Normalize index**

# **3 + (-1) = 2**

**Reflect.get(target, "2", receiver)**

# **"c"**

For an array of length 3:

| Access    | Normalized index | Result      |
| --------- | ---------------- | ----------- |
| `arr[-1]` | 2                | `"c"`       |
| `arr[-2]` | 1                | `"b"`       |
| `arr[-3]` | 0                | `"a"`       |
| `arr[-4]` | -1               | `undefined` |

## **3. Important problems in the original implementation**

### **Problem 1: Non-integer negative properties**

Your original code converts every property key to a number.

```javascript
Number("length"); // NaN
Number("-1.5");   // -1.5
Number("-abc");   // NaN
```

Although the original code generally falls back to the original property when the conversion is `NaN`, it also treats `-1.5` as an index-like property.

The recommended implementation only recognizes negative integer property names.

### **Problem 2: Negative index assignment**

Your Proxy only defines a `get` trap.

```javascript
arr[-1] = "z";
console.log(arr[-1]); // "z" is not guaranteed to behave as expected
```

The assignment creates a property named `"-1"` on the underlying array. It does not update the last array element.

If you want Python-style behavior for both reading and writing, you need a `set` trap as well.

### **Problem 3: Out-of-range indexes**

```javascript
arr[-4];
```

For an array of length 3, this resolves to index `-1`, which does not exist as an array element. It returns `undefined`.

That is reasonable, but it should be an explicit design decision.

## **4. Support negative index assignment**

Here is an extended implementation that supports both reading and writing.

```javascript
function createArray(...elements) {
  const arr = [...elements];

  function normalizeIndex(target, key) {
    if (typeof key !== "string" || !/^-[1-9]\d*$/.test(key)) {
      return null;
    }

    const index = Number(key);
    const normalized = target.length + index;

    if (!Number.isSafeInteger(index) || normalized < 0) {
      return null;
    }

    return String(normalized);
  }

  return new Proxy(arr, {
    get(target, key, receiver) {
      const normalized = normalizeIndex(target, key);

      if (normalized !== null) {
        return Reflect.get(target, normalized, receiver);
      }

      return Reflect.get(target, key, receiver);
    },

    set(target, key, value, receiver) {
      const normalized = normalizeIndex(target, key);

      if (normalized !== null) {
        return Reflect.set(target, normalized, value, receiver);
      }

      return Reflect.set(target, key, value, receiver);
    }
  });
}

const arr = createArray("a", "b", "c");

console.log(arr[-1]); // "c"

arr[-1] = "z";

console.log(arr);     // ["a", "b", "z"]
console.log(arr[-1]); // "z"
```

**What changed?**

- `get()` handles negative index reads.
- `set()` handles negative index assignments.
- Both use the same normalization logic.
- Out-of-range negative indexes are left as ordinary object properties in this implementation.

If you want out-of-range negative assignments to throw an error instead, add explicit range validation in the `set` trap.

## **5. Native JavaScript alternative:&#x20;**`Array.prototype.at()`

JavaScript already supports negative indexing through `at()`.

```javascript
const arr = ["a", "b", "c"];

console.log(arr.at(-1)); // "c"
console.log(arr.at(-2)); // "b"
console.log(arr.at(-3)); // "a"
console.log(arr.at(-4)); // undefined
```

Important difference:

```javascript
arr[-1];    // undefined
arr.at(-1); // "c"
```

`at()` supports negative indexes for reading, but not assignment:

```javascript
arr.at(-1) = "z"; // Invalid assignment target
```

For ordinary applications, `at()` is simpler and preferable. A Proxy is useful when you specifically want bracket syntax such as `arr[-1]`.

## **6. Other approaches**

| Approach                 | Negative read | Negative write | Complexity |
| ------------------------ | ------------- | -------------- | ---------- |
| `arr.at(-1)`             | Yes           | No             | O(1)       |
| `arr[arr.length - 1]`    | Yes           | Yes            | O(1)       |
| Proxy with `get`         | Yes           | No             | O(1)       |
| Proxy with `get` + `set` | Yes           | Yes            | O(1)       |

You can also create a simple helper without Proxy:

```javascript
function getFromEnd(arr, index) {
  return arr[arr.length + index];
}

const arr = ["a", "b", "c"];

console.log(getFromEnd(arr, -1)); // "c"
```

## **7. Important interview considerations**

- `Proxy` does not change the original array's built-in indexing behavior. It intercepts operations on the Proxy object.
- `Array.isArray(proxy)` returns `true` for a Proxy wrapping an array.
- `Reflect.get()` preserves normal property access behavior and receiver semantics.
- Negative index normalization should account for array length and out-of-range values.
- Array methods such as `map()`, `filter()`, and `push()` continue to work through the Proxy, although Proxy traps may introduce overhead.
- A Proxy does not automatically implement negative indexing for `delete`, `in`, or other operations. Those require additional traps if desired.

## **8. Senior JavaScript interview questions**

**Interview practice**

15/15 revealed

1.What is a JavaScript Proxy?

A Proxy wraps an object and intercepts fundamental operations such as property access, assignment, deletion, and property lookup.

2.What is a Proxy handler?

An object containing traps that customize the behavior of operations performed on the target object.

3.What is the purpose of the get trap?

It intercepts property reads, such as obj.name or arr[-1].

4.What is the purpose of the set trap?

It intercepts property assignments and must return a boolean indicating whether the assignment succeeded.

5.Why do we use Reflect.get()?

It performs the default property lookup while preserving the receiver argument and standard object semantics.

6.Does JavaScript support negative array indexing natively?

Not with bracket notation. It supports negative indexing for reads using Array.prototype.at().

7.What happens when arr[-1] is accessed without Proxy?

JavaScript treats -1 as a string property key, not an array index. It normally returns undefined unless that property exists.

8.What is the difference between arr[-1] and arr.at(-1)?

The first accesses the property named '-1'; the second accesses the last array element.

9.Does Array.isArray() return true for a Proxy wrapping an array?

Yes, Array.isArray() recognizes the Proxy as an array.

10.Can Proxy intercept array methods such as push()?

Yes. Method access and internal property operations can trigger relevant Proxy traps.

11.Does a Proxy modify the original target?

A Proxy wraps the target. Operations forwarded through it can modify the original target, but the Proxy itself is a separate object.

12.What is the time complexity of negative index normalization?

O(1) for a single array access because it involves reading length and performing arithmetic.

13.Can Proxy intercept the in operator?

Yes, using the has trap.

14.Can Proxy intercept delete arr[-1]?

Yes, using the deleteProperty trap. It must normalize the negative index if negative deletion should be supported.

15.When should you avoid Proxy?

When ordinary array methods or a small helper function solve the problem. Proxy adds complexity and can introduce performance overhead.

Hide all answers

## **Final interview takeaway**

Remember these three concepts:

```javascript
// Native negative indexing
arr.at(-1);

// Proxy: intercept property reads
get(target, key, receiver) { }

// Proxy: intercept property assignments
set(target, key, value, receiver) { }
```

**Senior-level insight:** Proxy is a metaprogramming feature that lets you customize object behavior. Understand the difference between intercepting property access and implementing the actual array-index semantics.
