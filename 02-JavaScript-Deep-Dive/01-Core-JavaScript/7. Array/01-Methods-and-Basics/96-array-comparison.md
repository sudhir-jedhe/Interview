Here’s a structured breakdown of how you can compare arrays in JavaScript, covering various methods and their limitations.

### Problem: Comparing Arrays in JavaScript

JavaScript does not natively support array comparison by value. This is because arrays (and objects) are compared by reference, not by value. This can cause issues when you want to compare arrays that contain the same elements but are distinct objects in memory.

### 1. **Using Equality Operators (== or ===)**

Comparing arrays using the equality operators (`==` or `===`) will most often return `false`, even if the two arrays contain the same elements in the same order.

```javascript
const a = [1, 2, 3];
const b = [1, 2, 3];

a === b; // false
```

#### Why does this happen?

Arrays in JavaScript are objects, and objects are compared by reference. Even though the arrays `a` and `b` have the same elements, they are two distinct objects, so the reference comparison fails.

### 2. **Using `JSON.stringify()`**

A common solution for comparing arrays by value is to serialize them using `JSON.stringify()`, which converts each array into a JSON string. You can then compare the serialized strings.

```javascript
const equals = (a, b) => JSON.stringify(a) === JSON.stringify(b);

const a = [1, 2, 3];
const b = [1, 2, 3];

equals(a, b); // true
```

However, this approach has some limitations.

#### Problems with `JSON.stringify()`

- **Different types with similar values**: Different types of values may serialize to the same string.
  - Example:

    ```javascript
    const str = 'a';
    const strObj = new String('a');
    str === strObj; // false
    equals([str], [strObj]); // true, which is incorrect
    ```

- **`null` vs `undefined`**: `null` and `undefined` are different values but they serialize to similar strings.
  - Example:

    ```javascript
    null === undefined; // false
    equals([null], [undefined]); // true, which is incorrect
    ```

Due to these issues, `JSON.stringify()` is not always reliable for comparing arrays.

### 3. **Better Approach: Array Comparison by Value**

To compare arrays by value, we can check that the arrays have the same length and then iterate through each element using `Array.prototype.every()`. This approach avoids the serialization issues and works for most use cases.

```javascript
const equals = (a, b) =>
  a.length === b.length &&
  a.every((v, i) => v === b[i]);

const a = [1, 2, 3];
const b = [1, 2, 3];
const str = 'a';
const strObj = new String('a');

console.log(equals(a, b)); // true
console.log(equals([str], [strObj])); // false
console.log(equals([null], [undefined])); // false
```

#### Why this works

- It checks that the arrays are the same length.
- It uses `every()` to compare each element at the same index in both arrays. If any element does not match, it returns `false`.

### 4. **Handling Nested Arrays or Objects**

The approach above works well for flat arrays but does not handle nested arrays or objects. To compare arrays containing nested structures, you would need a recursive comparison function. Here’s a basic recursive solution:

```javascript
const deepEquals = (a, b) => {
  if (a.length !== b.length) return false;
  return a.every((v, i) => {
    if (Array.isArray(v) && Array.isArray(b[i])) {
      return deepEquals(v, b[i]); // Recursively compare arrays
    } else if (typeof v === 'object' && typeof b[i] === 'object') {
      return deepEquals(Object.entries(v), Object.entries(b[i])); // Recursively compare objects
    } else {
      return v === b[i]; // For primitive values
    }
  });
};

const a = [[1, 2], { x: 3 }];
const b = [[1, 2], { x: 3 }];

console.log(deepEquals(a, b)); // true
```

#### Why this works

- The function recursively checks nested arrays and objects.
- It compares values using `===` for primitive types and recursively calls itself for arrays or objects.

### 5. **Comparing Arrays Ignoring Order**

If you want to compare arrays where the order of elements does not matter, you can use `Set` and `Array.prototype.filter()` to count occurrences of each unique element in both arrays.

```javascript
const equalsIgnoreOrder = (a, b) => {
  if (a.length !== b.length) return false;
  const uniqueValues = new Set([...a, ...b]);
  for (const v of uniqueValues) {
    const aCount = a.filter(e => e === v).length;
    const bCount = b.filter(e => e === v).length;
    if (aCount !== bCount) return false;
  }
  return true;
};

const a = [1, 2, 3, 4];
const b = [4, 3, 2, 1];

console.log(equalsIgnoreOrder(a, b)); // true

const c = [1, 2, 2, 3];
const d = [3, 2, 1, 1];

console.log(equalsIgnoreOrder(c, d)); // false
```

#### Why this works

- The function compares the frequency of each unique value in both arrays using a `Set` to handle duplicate elements.
- It returns `true` if both arrays contain the same elements with the same frequency, irrespective of order.

### Summary of Comparison Methods

| **Method**                            | **Pros**                                   | **Cons**                                                                 |
| ------------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------ |
| **Equality operators (`==`, `===`)**  | Simple and fast for reference comparison   | Doesn't work for array value comparison                                  |
| **`JSON.stringify()`**                | Simple for shallow comparisons             | Fails for edge cases (e.g., `null` vs `undefined`, `String` vs `string`) |
| **Array comparison by value**         | Accurate for arrays of primitives          | Doesn't work for nested arrays/objects                                   |
| **Recursive deep comparison**         | Handles nested arrays and objects          | More complex to implement                                                |
| **Ignoring order (`Set` + `filter`)** | Ignores element order and counts frequency | Doesn't account for deep structure differences                           |

### Conclusion

- **Use strict equality (`===`)** for checking references.
- **For value comparison**, a direct `Array.prototype.every()` solution works well for simple arrays.
- **For deeply nested arrays and objects**, implement a recursive comparison function.
- **For unordered arrays**, use a `Set` to check frequency and equality of elements.

# **JavaScript Array Comparison – Review and Interview Preparation**

Your notes cover the main approaches, but there are a few important edge cases and correctness issues to fix before using these solutions in a senior JavaScript interview.

The most important distinction is that **array comparison can mean different things**:

1. Reference equality – are both variables pointing to the same array?
2. Shallow equality – do they contain the same values at the same positions?
3. Deep equality – are nested arrays and objects structurally equal?
4. Unordered equality – do they contain the same elements regardless of order?
5. Multiset equality – do they contain the same elements with the same frequencies?

Let's go through each approach.

## **1. Reference equality using **`===`

```javascript
const a = [1, 2, 3];
const b = [1, 2, 3];
const c = a;

console.log(a === b); // false
console.log(a === c); // true
```

**Why?**

Arrays are objects. Strict equality compares their references, not their contents.

Use this when you want to know whether two variables reference the exact same array.

Time complexity: O(1).

## **2. Comparison using **`JSON.stringify()`

```javascript
const equals = (a, b) =>
    JSON.stringify(a) === JSON.stringify(b);

console.log(equals([1, 2, 3], [1, 2, 3])); // true
```

This is convenient, but it is not a reliable general-purpose deep equality implementation.

### **Important edge cases**

```javascript
JSON.stringify([undefined]) === JSON.stringify([null]);
// true

JSON.stringify([NaN]) === JSON.stringify([null]);
// true

JSON.stringify([-0]) === JSON.stringify([0]);
// true
```

Other limitations:

- Object properties with `undefined`, functions, or symbols are omitted.
- `Date` objects serialize as strings.
- `Map` and `Set` normally serialize as `{}`.
- Circular references throw an error.
- Different property insertion orders can produce different strings.
- Serialization can be expensive for large structures.

**Interview answer:** JSON serialization is acceptable for constrained JSON-compatible data when its serialization semantics are sufficient. It should not be presented as a universal deep comparison solution.

## **3. Shallow comparison using **`every()`

Your implementation is correct for dense arrays containing primitives when strict equality is the intended comparison.

```javascript
function shallowEqual(a, b) {
    if (a === b) return true;

    if (!Array.isArray(a) || !Array.isArray(b)) {
        return false;
    }

    if (a.length !== b.length) {
        return false;
    }

    return a.every((value, index) =>
        value === b[index]
    );
}

console.log(shallowEqual([1, 2, 3], [1, 2, 3]));
// true

console.log(shallowEqual([1, 2], [1, 3]));
// false

console.log(shallowEqual([{ x: 1 }], [{ x: 1 }]));
// false
```

### **Important: Nested objects are compared by reference**

```javascript
const a = [{ id: 1 }];
const b = [{ id: 1 }];

console.log(shallowEqual(a, b)); // false
```

The two objects have identical properties, but different references.

### **Sparse array issue**

`every()` skips empty slots.

```javascript
const a = new Array(1);
const b = [undefined];

console.log(a.every(() => false)); // true
console.log(shallowEqual(a, b));   // true
```

This may be incorrect if you want to distinguish an empty slot from an explicitly stored `undefined`.

A more precise shallow comparison is:

```javascript
function shallowEqual(a, b) {
    if (a === b) return true;

    if (!Array.isArray(a) || !Array.isArray(b)) {
        return false;
    }

    if (a.length !== b.length) return false;

    for (let i = 0; i < a.length; i++) {
        if ((i in a) !== (i in b)) {
            return false;
        }

        if (i in a && !Object.is(a[i], b[i])) {
            return false;
        }
    }

    return true;
}
```

This version distinguishes holes from explicit `undefined` and treats `NaN` as equal to itself.

Complexity: O(n) time and O(1) auxiliary space.

## **4. Deep comparison for nested arrays and objects**

Your recursive implementation has a significant issue:

```javascript
deepEquals(Object.entries(v), Object.entries(b[i]))
```

`Object.entries()` converts objects into arrays of key-value pairs, but it does not correctly handle all object comparison cases, such as property ordering, different object types, sparse arrays, and circular references.

Here's a better implementation for **arrays and plain objects**, including circular references.

### **Implementation**

```javascript
function deepEqual(a, b, seen = new WeakMap()) {
    // Handles identical references, primitives, NaN,
    // and distinguishes +0 from -0.
    if (Object.is(a, b)) return true;

    if (typeof a !== "object" || a === null ||
        typeof b !== "object" || b === null) {
        return false;
    }

    // Only support arrays and plain objects.
    const isArrayA = Array.isArray(a);
    const isArrayB = Array.isArray(b);

    if (isArrayA !== isArrayB) return false;

    const protoA = Object.getPrototypeOf(a);
    const protoB = Object.getPrototypeOf(b);

    if (protoA !== protoB) return false;

    // Circular reference protection.
    let matched = seen.get(a);

    if (matched?.has(b)) return true;

    if (!matched) {
        matched = new WeakSet();
        seen.set(a, matched);
    }

    matched.add(b);

    // Compare own enumerable string and symbol keys.
    const keysA = Reflect.ownKeys(a).filter(key =>
        Object.prototype.propertyIsEnumerable.call(a, key)
    );

    const keysB = Reflect.ownKeys(b).filter(key =>
        Object.prototype.propertyIsEnumerable.call(b, key)
    );

    if (keysA.length !== keysB.length) return false;

    for (const key of keysA) {
        if (!Object.prototype.hasOwnProperty.call(b, key)) {
            return false;
        }

        if (
            !Object.prototype.propertyIsEnumerable.call(b, key) ||
            !deepEqual(a[key], b[key], seen)
        ) {
            return false;
        }
    }

    return true;
}
```

### **Test cases**

```javascript
console.log(
    deepEqual([1, 2], [1, 2])
); // true

console.log(
    deepEqual([[1, 2], { x: 3 }], [[1, 2], { x: 3 }])
); // true

console.log(
    deepEqual({ a: 1, b: 2 }, { b: 2, a: 1 })
); // true

console.log(
    deepEqual([1, { x: 2 }], [1, { x: 3 }])
); // false

console.log(
    deepEqual([NaN], [NaN])
); // true

console.log(
    deepEqual([0], [-0])
); // false
```

Circular reference example:

```javascript
const a = { name: "John" };
a.self = a;

const b = { name: "John" };
b.self = b;

console.log(deepEqual(a, b)); // true
```

### **Important limitations**

This implementation is deliberately scoped to arrays and plain objects. It does not implement specialized comparison for:

- `Date`
- `RegExp`
- `Map`
- `Set`
- Typed arrays
- Functions
- Property descriptors or non-enumerable properties

It also assumes ordinary data objects rather than objects with getters or proxy traps. Accessing properties can execute user-defined code.

For production applications, use a well-tested deep equality library when these additional types or semantics matter.

**Complexity:** For ordinary tree-shaped data, approximately O(n) time and O(d) recursion space, where n is the number of visited properties and d is maximum nesting depth. Circular graphs require tracking visited object pairs.

## **5. Compare arrays ignoring order**

Your current solution is logically correct for primitive values, but it repeatedly filters both arrays.

For example:

```javascript
const a = [1, 2, 3, 4];
const b = [4, 3, 2, 1];
```

The current implementation can take O(n²) time.

A better approach is to use a frequency `Map`.

### **Approach 1: Frequency Map – recommended**

```javascript
function equalsIgnoreOrder(a, b) {
    if (a.length !== b.length) return false;

    const frequency = new Map();

    for (const value of a) {
        frequency.set(
            value,
            (frequency.get(value) || 0) + 1
        );
    }

    for (const value of b) {
        const count = frequency.get(value) || 0;

        if (count === 0) {
            return false;
        }

        if (count === 1) {
            frequency.delete(value);
        } else {
            frequency.set(value, count - 1);
        }
    }

    return frequency.size === 0;
}
```

### **Dry run**

Input:

```javascript
const a = [1, 2, 2, 3];
const b = [3, 2, 1, 2];
```

Frequency map after processing `a`:

**Frequency map**

Value 1

**Count: 1**

Value 2

**Count: 2**

Value 3

**Count: 1**

Now process `b`:

| Value | Remaining count |
| ----- | --------------- |
| 3     | 0               |
| 2     | 1               |
| 1     | 0               |
| 2     | 0               |

The map becomes empty, so the arrays are equal.

```javascript
console.log(
    equalsIgnoreOrder([1, 2, 2, 3], [3, 2, 1, 2])
); // true

console.log(
    equalsIgnoreOrder([1, 2, 2], [1, 1, 2])
); // false
```

**Complexity:**

- Time: O(n) average.
- Space: O(u), where u is the number of unique values.

This works with primitives and object references. Two separately created objects with identical properties are still different keys.

### **Approach 2: Sorting**

```javascript
function equalsIgnoreOrder(a, b) {
    if (a.length !== b.length) return false;

    const sortedA = [...a].sort((x, y) => x - y);
    const sortedB = [...b].sort((x, y) => x - y);

    return sortedA.every((value, index) =>
        Object.is(value, sortedB[index])
    );
}
```

This approach is suitable for numeric arrays.

- Time: O(n log n).
- Extra space: Depends on sorting implementation, plus copied arrays.
- Does not modify the original arrays.

Do not use a numeric sort comparator for arbitrary mixed values or objects.

## **6. Important edge cases for senior interviews**

These examples are useful because they expose differences between comparison strategies.

| Input A     | Input B       | Strict shallow comparison       | Deep comparison       |
| ----------- | ------------- | ------------------------------- | --------------------- |
| `[1, 2]`    | `[1, 2]`      | true                            | true                  |
| `[1, 2]`    | `[2, 1]`      | false                           | false                 |
| `[[1, 2]]`  | `[[1, 2]]`    | false                           | true                  |
| `[{x: 1}]`  | `[{x: 1}]`    | false                           | true                  |
| `[NaN]`     | `[NaN]`       | Depends on `===` vs `Object.is` | true                  |
| `[null]`    | `[undefined]` | false                           | false                 |
| `[0]`       | `[-0]`        | Depends on comparator           | Depends on comparator |
| `[1, 1, 2]` | `[2, 1, 1]`   | false                           | false, ordered        |

One correction to the deep comparison implementation above: add these checks immediately after determining whether the inputs are arrays:

```javascript
if (isArrayA && a.length !== b.length) {
    return false;
}

if (!isArrayA) {
    const isPlainObject = value => {
        const proto = Object.getPrototypeOf(value);

        return proto === Object.prototype || proto === null;
    };

    if (!isPlainObject(a) || !isPlainObject(b)) {
        return false;
    }
}
```

This prevents arrays with different lengths but identical present keys from being treated as equal, and prevents different `Date` instances from accidentally being considered equal.

## **7. Which approach should you choose?**

| Requirement                      | Recommended approach                      | Complexity         |
| -------------------------------- | ----------------------------------------- | ------------------ |
| Same array reference             | `===`                                     | O(1)               |
| Same primitive values in order   | Shallow loop                              | O(n)               |
| Nested arrays and plain objects  | Recursive deep comparison                 | O(n) typical       |
| Same primitive values, any order | Frequency `Map`                           | O(n) average       |
| Numeric arrays, any order        | Sorting                                   | O(n log n)         |
| JSON-compatible data             | `JSON.stringify()` with known constraints | O(n) serialization |

## **8. Real-world React use cases**

Array comparison is particularly important in React when deciding whether data has changed.

### **Scenario A: Prevent unnecessary rendering**

```javascript
const arePropsEqual = (previousProps, nextProps) => {
    return shallowEqual(
        previousProps.items,
        nextProps.items
    );
};

export default React.memo(ProductList, arePropsEqual);
```

This can help avoid unnecessary rendering when the arrays contain primitive values.

However, if array elements are objects, this shallow comparison only checks their references.

### **Scenario B: Detect changed selections**

```javascript
const previousSelected = [1, 2, 3];
const currentSelected = [3, 2, 1];

const changed = !equalsIgnoreOrder(
    previousSelected,
    currentSelected
);

console.log(changed); // false
```

Useful when selection order does not matter, such as selected filter IDs.

### **Scenario C: Compare API responses**

```javascript
const hasChanged = !deepEqual(
    previousApiResponse,
    currentApiResponse
);
```

Useful for detecting structural changes, but deep comparisons can become expensive for large responses. Often, comparing version numbers, IDs, timestamps, or specific fields is more efficient.

## **9. Senior-level interview follow-up questions**

These are good questions to practice after understanding the implementations.

**Practice questions**

0/12 explored

1.Why does JavaScript compare arrays by reference?2.What is the difference between shallow equality and deep equality?3.Why is JSON.stringify not a reliable deep comparison?4.How do you compare arrays containing duplicate values?5.How would you compare two arrays of objects ignoring order?6.How do you handle circular references in deep equality?7.What is the difference between Object.is() and ===?8.How do sparse arrays affect every() and map()?9.How would you optimize deep comparison for large nested arrays?10.How does React.memo use shallow comparison?11.Why can deep comparison negatively affect React performance?12.How would you compare arrays containing Date, Map, and Set?

**My recommendation for interviews:** Be ready to implement three solutions without help: shallow equality, deep equality for nested data, and unordered comparison using a frequency `Map`. These demonstrate different levels of JavaScript problem-solving.

# **JavaScript Array Comparison – 12 Advanced Interview Questions and Answers**

These questions cover JavaScript references, shallow and deep equality, duplicate handling, circular references, sparse arrays, and React performance.

For a senior React developer interview, focus on three things for every answer:

1. Explain why the behavior occurs.
2. Demonstrate it with a practical example.
3. Discuss performance and edge cases.

## **1. Why does JavaScript compare arrays by reference?**

<details><summary>Show Answer</summary>


JavaScript arrays are objects. When we compare arrays using `===`, JavaScript checks whether both variables point to the same object in memory, not whether their elements are equal.


</details>

### **Example**

```javascript
const arr1 = [10, 20, 30];
const arr2 = [10, 20, 30];

const arr3 = arr1;

console.log(arr1 === arr2); // false
console.log(arr1 === arr3); // true
```

Explanation:

- `arr1` creates one array object.
- `arr2` creates another array object.
- `arr3` references the same array as `arr1`.

Even though `arr1` and `arr2` contain identical values, they are different objects.

### **Real-world React scenario**

```javascript
const previousProps = {
    items: [1, 2, 3]
};

const nextProps = {
    items: [1, 2, 3]
};

console.log(
    previousProps.items === nextProps.items
); // false
```

If a parent creates a new array on every render, a memoized child may receive a changed prop reference.

**Interview takeaway:** Arrays and objects use reference equality with `===`; primitives generally use value equality.

## **2. What is the difference between shallow equality and deep equality?**

<details><summary>Show Answer</summary>


Shallow equality compares the immediate values or references of elements. Deep equality recursively compares nested structures.


</details>

### **Shallow comparison**

```javascript
function shallowEqual(a, b) {
    if (a === b) return true;

    if (!Array.isArray(a) || !Array.isArray(b)) {
        return false;
    }

    if (a.length !== b.length) return false;

    for (let i = 0; i < a.length; i++) {
        if (!Object.is(a[i], b[i])) {
            return false;
        }
    }

    return true;
}
```

Example:

```javascript
const a = [{ id: 1 }];
const b = [{ id: 1 }];

console.log(shallowEqual(a, b)); // false
```

The nested objects have different references.

### **Deep comparison**

```javascript
function deepEqual(a, b) {
    if (Object.is(a, b)) return true;

    if (
        typeof a !== "object" ||
        a === null ||
        typeof b !== "object" ||
        b === null
    ) {
        return false;
    }

    if (Array.isArray(a) !== Array.isArray(b)) {
        return false;
    }

    const keysA = Reflect.ownKeys(a);
    const keysB = Reflect.ownKeys(b);

    if (keysA.length !== keysB.length) {
        return false;
    }

    for (const key of keysA) {
        if (!Object.prototype.hasOwnProperty.call(b, key)) {
            return false;
        }

        if (!deepEqual(a[key], b[key])) {
            return false;
        }
    }

    return true;
}
```

This is a basic illustration for acyclic arrays and objects; it is not a complete production deep-equality implementation.

```javascript
const a = [{ id: 1 }];
const b = [{ id: 1 }];

console.log(deepEqual(a, b)); // true
```

### **Comparison**

| Feature             | Shallow equality                   | Deep equality           |
| ------------------- | ---------------------------------- | ----------------------- |
| Nested objects      | Compares references                | Compares nested values  |
| Performance         | Usually faster                     | Potentially expensive   |
| Implementation      | Simple                             | More complex            |
| React.memo          | Default prop comparison is shallow | Not used by default     |
| Circular references | Not normally a problem             | Requires cycle handling |

## **3. Why is **`JSON.stringify()`** not a reliable deep comparison?**

<details><summary>Show Answer</summary>


`JSON.stringify()` converts supported JavaScript values into JSON text. It does not preserve every JavaScript type or every distinction between values.


</details>

### **Problem 1: Undefined and null**

```javascript
JSON.stringify([undefined]); // "[null]"
JSON.stringify([null]);      // "[null]"
```

These arrays are different, but their serialized strings are identical.

### **Problem 2: NaN**

```javascript
JSON.stringify([NaN]); // "[null]"
JSON.stringify([null]); // "[null]"
```

### **Problem 3: Object property order**

```javascript
const a = { x: 1, y: 2 };
const b = { y: 2, x: 1 };

console.log(JSON.stringify(a) === JSON.stringify(b));
// false
```

The objects have the same key-value pairs, but their serialization order differs.

### **Problem 4: Special JavaScript objects**

```javascript
JSON.stringify(new Map([["a", 1]])); // "{}"
JSON.stringify(new Set([1, 2]));     // "{}"
```

### **Problem 5: Circular references**

```javascript
const obj = {};
obj.self = obj;

JSON.stringify(obj); // TypeError
```

### **Problem 6: Different types**

```javascript
JSON.stringify([new String("a")]);
// '["a"]'

JSON.stringify(["a"]);
// '["a"]'
```

The types are different, but the serialized output is identical.

**Interview takeaway:** Use JSON serialization only when the input is constrained to a suitable JSON-compatible structure and the serialization behavior matches your equality requirements.

## **4. How do you compare arrays containing duplicate values?**

**Scenario:** Two shopping carts contain the same product IDs, but their order is different.

```javascript
const a = [1, 2, 2, 3, 3];
const b = [3, 2, 1, 3, 2];
```

We need to compare both the values and their frequencies. Using `Set` alone is insufficient because it removes duplicates.

### **Approach 1: Frequency Map – recommended**

```javascript
function compareArraysIgnoreOrder(a, b) {
    if (a.length !== b.length) return false;

    const frequency = new Map();

    for (const value of a) {
        frequency.set(
            value,
            (frequency.get(value) || 0) + 1
        );
    }

    for (const value of b) {
        const count = frequency.get(value) || 0;

        if (count === 0) return false;

        if (count === 1) {
            frequency.delete(value);
        } else {
            frequency.set(value, count - 1);
        }
    }

    return frequency.size === 0;
}

console.log(
    compareArraysIgnoreOrder([1, 2, 2, 3], [3, 2, 1, 2])
); // true

console.log(
    compareArraysIgnoreOrder([1, 2, 2], [1, 1, 2])
); // false
```

**Complexity:**

- Time: O(n) average.
- Space: O(u), where u is the number of unique values.

### **Approach 2: Sorting**

```javascript
function compareArraysIgnoreOrder(a, b) {
    if (a.length !== b.length) return false;

    const sortedA = [...a].sort((x, y) => x - y);
    const sortedB = [...b].sort((x, y) => x - y);

    return sortedA.every((value, index) =>
        Object.is(value, sortedB[index])
    );
}
```

- Time: O(n log n).
- Space: Additional copies of the arrays.

Use this version for numeric arrays. The frequency Map is generally better for primitive values when order does not matter.

## **5. How would you compare two arrays of objects ignoring order?**

**Scenario:** An API returns employees in different orders. You want to check whether both responses contain the same employees and employee details.

```javascript
const employeesA = [
    { id: 1, name: "John" },
    { id: 2, name: "David" }
];

const employeesB = [
    { id: 2, name: "David" },
    { id: 1, name: "John" }
];
```

There are two approaches, depending on whether objects have unique identifiers.

### **Approach 1: Use a Map with a unique ID – recommended**

```javascript
function compareEmployees(a, b) {
    if (a.length !== b.length) return false;

    const employeeMap = new Map();

    for (const employee of a) {
        if (employeeMap.has(employee.id)) {
            return false; // Duplicate IDs are not allowed
        }

        employeeMap.set(employee.id, employee);
    }

    for (const employee of b) {
        const existing = employeeMap.get(employee.id);

        if (!existing) return false;

        if (
            existing.name !== employee.name
        ) {
            return false;
        }

        employeeMap.delete(employee.id);
    }

    return employeeMap.size === 0;
}

console.log(
    compareEmployees(employeesA, employeesB)
); // true
```

Complexity: O(n) average time and O(n) space.

This implementation assumes IDs are unique and that `id` and `name` are the fields that matter. Add any other business-relevant fields to the comparison.

### **Approach 2: Deep comparison without unique IDs**

If objects don't have unique IDs, match each object against an unused object in the other array.

```javascript
function deepEqual(a, b) {
    if (Object.is(a, b)) return true;

    if (
        typeof a !== "object" || a === null ||
        typeof b !== "object" || b === null
    ) {
        return false;
    }

    if (Array.isArray(a) !== Array.isArray(b)) {
        return false;
    }

    const keysA = Reflect.ownKeys(a);
    const keysB = Reflect.ownKeys(b);

    if (keysA.length !== keysB.length) return false;

    for (const key of keysA) {
        if (!Object.prototype.hasOwnProperty.call(b, key)) {
            return false;
        }

        if (!deepEqual(a[key], b[key])) {
            return false;
        }
    }

    return true;
}

function compareObjectArrays(a, b) {
    if (a.length !== b.length) return false;

    const used = new Array(b.length).fill(false);

    for (const itemA of a) {
        let found = false;

        for (let j = 0; j < b.length; j++) {
            if (!used[j] && deepEqual(itemA, b[j])) {
                used[j] = true;
                found = true;
                break;
            }
        }

        if (!found) return false;
    }

    return true;
}
```

This supports duplicates by matching each occurrence only once.

**Complexity:** O(n² × d) approximately, where d represents the cost of comparing an individual object.

**Senior-level point:** If a stable unique ID exists, use it instead of repeatedly performing deep comparisons.

## **6. How do you handle circular references in deep equality?**

**Scenario:** Two objects contain references to themselves or to other objects in a cycle.

```javascript
const a = { name: "John" };
a.self = a;

const b = { name: "John" };
b.self = b;
```

A basic recursive comparison can enter an infinite recursion.

### **Solution: Track previously compared object pairs**

Use a `WeakMap` to remember which objects have already been compared.

```javascript
function deepEqual(a, b, seen = new WeakMap()) {
    if (Object.is(a, b)) return true;

    if (
        typeof a !== "object" || a === null ||
        typeof b !== "object" || b === null
    ) {
        return false;
    }

    if (Array.isArray(a) !== Array.isArray(b)) {
        return false;
    }

    // Check whether this exact object pair was already visited.
    let pairedObjects = seen.get(a);

    if (pairedObjects?.has(b)) {
        return true;
    }

    if (!pairedObjects) {
        pairedObjects = new WeakSet();
        seen.set(a, pairedObjects);
    }

    pairedObjects.add(b);

    const keysA = Reflect.ownKeys(a);
    const keysB = Reflect.ownKeys(b);

    if (keysA.length !== keysB.length) return false;

    for (const key of keysA) {
        if (!Object.prototype.hasOwnProperty.call(b, key)) {
            return false;
        }

        if (!deepEqual(a[key], b[key], seen)) {
            return false;
        }
    }

    return true;
}
```

Example:

```javascript
const a = { name: "John" };
a.self = a;

const b = { name: "John" };
b.self = b;

console.log(deepEqual(a, b)); // true
```

### **Why use a pair instead of a single WeakSet?**

Consider these two structures:

```javascript
const shared = { value: 1 };

const a = { first: shared, second: shared };

const b = {
    first: { value: 1 },
    second: { value: 1 }
};
```

The structures have equal-looking property values, but their reference-sharing relationships differ.

A simple visited-object `WeakSet` may incorrectly treat the second comparison as already completed.

A pair-tracking structure records that a particular object from `a` was compared with a particular object from `b`.

**Important:** Cycle detection is not the same as complete graph-isomorphism checking. If reference-sharing topology must also match exactly, the algorithm needs bidirectional object mappings, not just visited pairs.

## **7. What is the difference between **`Object.is()`** and **`===`**?**

<details><summary>Show Answer</summary>


Both compare values, but they behave differently for two special numeric cases: `NaN` and positive/negative zero.


</details>

### **Example**

```javascript
console.log(NaN === NaN);       // false
console.log(Object.is(NaN, NaN)); // true

console.log(0 === -0);           // true
console.log(Object.is(0, -0));   // false
```

### **Comparison table**

| Comparison                  | `===` | `Object.is()` |
| --------------------------- | ----- | ------------- |
| `10` and `10`               | true  | true          |
| `"abc"` and `"abc"`         | true  | true          |
| `NaN` and `NaN`             | false | true          |
| `0` and `-0`                | true  | false         |
| `null` and `undefined`      | false | false         |
| Same object reference       | true  | true          |
| Different object references | false | false         |

### **Polyfill-style implementation**

```javascript
function customObjectIs(a, b) {
    if (a === b) {
        return a !== 0 || 1 / a === 1 / b;
    }

    return a !== a && b !== b;
}
```

Explanation:

- `a !== a` detects `NaN`.
- `1 / 0` is positive infinity.
- `1 / -0` is negative infinity.

### **Why does this matter in React?**

React uses `Object.is` semantics for state update comparisons and the default shallow prop comparison used by `React.memo`.

For example:

```javascript
Object.is(NaN, NaN); // true
Object.is(0, -0);    // false
```

**Interview takeaway:** Prefer `Object.is()` when you need JavaScript's precise same-value semantics, especially when implementing shallow equality.

## **8. How do sparse arrays affect **`every()`** and **`map()`**?**

<details><summary>Show Answer</summary>


A sparse array contains empty slots, also called holes. These are different from elements explicitly containing `undefined`.


</details>

### **Example**

```javascript
const arr = [10, , 30];

console.log(arr.length); // 3
console.log(1 in arr);   // false
console.log(arr[1]);     // undefined
```

### **How **`every()`** behaves**

`every()` skips empty slots.

```javascript
const arr = [10, , 30];

const result = arr.every(value => {
    console.log(value);
    return value > 0;
});

console.log(result); // true
```

Output:

```plaintext
10
30
true
```

The callback is not executed for index 1.

### **How **`map()`** behaves**

`map()` also skips holes and preserves their positions in the returned array.

```javascript
const arr = [10, , 30];

const result = arr.map(value => value * 2);

console.log(result); // [20, empty, 60]

console.log(1 in result); // false
```

### **Difference between a hole and undefined**

```javascript
const sparse = new Array(1);
const explicit = [undefined];

console.log(0 in sparse);   // false
console.log(0 in explicit); // true
```

### **Interview question: How would you compare sparse arrays correctly?**

```javascript
function shallowEqual(a, b) {
    if (a === b) return true;

    if (!Array.isArray(a) || !Array.isArray(b)) {
        return false;
    }

    if (a.length !== b.length) return false;

    for (let i = 0; i < a.length; i++) {
        const existsA = i in a;
        const existsB = i in b;

        if (existsA !== existsB) return false;

        if (existsA && !Object.is(a[i], b[i])) {
            return false;
        }
    }

    return true;
}
```

```javascript
console.log(
    shallowEqual(new Array(1), [undefined])
); // false
```

**Interview takeaway:** `every()` and `map()` skip holes. Use `i in array` when the distinction between an empty slot and explicit `undefined` matters.

## **9. How would you optimize deep comparison for large nested arrays?**

**Scenario:** An application receives thousands of nested records from an API. Comparing the complete structure on every React render becomes expensive.

There are several optimization strategies.

### **Approach 1: Compare lengths and references first**

```javascript
function fastArrayEqual(a, b) {
    if (a === b) return true;

    if (a.length !== b.length) return false;

    for (let i = 0; i < a.length; i++) {
        if (a[i] === b[i]) continue;

        if (!Object.is(a[i], b[i])) {
            return false;
        }
    }

    return true;
}
```

This is a shallow comparison, not a deep comparison.

It is fast when arrays reuse their element references.

### **Approach 2: Use structural sharing**

Instead of recreating every nested object, preserve unchanged references when updating data.

```javascript
const previous = [
    { id: 1, name: "John" },
    { id: 2, name: "David" }
];

const next = [
    previous[0],
    { ...previous[1], name: "Daniel" }
];

console.log(previous[0] === next[0]); // true
console.log(previous[1] === next[1]); // false
```

Only the changed object gets a new reference.

This allows shallow comparison to detect changes efficiently.

### **Approach 3: Compare stable identifiers or versions**

For large API responses, compare metadata rather than every nested property.

```javascript
function hasDataChanged(previous, next) {
    return (
        previous.id !== next.id ||
        previous.version !== next.version
    );
}
```

This works when the backend guarantees that the version changes whenever relevant data changes.

### **Approach 4: Use an iterative traversal**

For deeply nested structures, recursive comparison can exceed the call-stack limit.

An iterative approach uses a stack:

```javascript
function deepEqualIterative(a, b) {
    const stack = [[a, b]];
    const seen = new WeakMap();

    while (stack.length > 0) {
        const [x, y] = stack.pop();

        if (Object.is(x, y)) continue;

        if (
            typeof x !== "object" || x === null ||
            typeof y !== "object" || y === null
        ) {
            return false;
        }

        if (Array.isArray(x) !== Array.isArray(y)) {
            return false;
        }

        let paired = seen.get(x);

        if (paired?.has(y)) continue;

        if (!paired) {
            paired = new WeakSet();
            seen.set(x, paired);
        }

        paired.add(y);

        const keysX = Reflect.ownKeys(x);
        const keysY = Reflect.ownKeys(y);

        if (keysX.length !== keysY.length) return false;

        for (const key of keysX) {
            if (!Object.prototype.hasOwnProperty.call(y, key)) {
                return false;
            }

            if (
                Object.prototype.propertyIsEnumerable.call(x, key) !==
                Object.prototype.propertyIsEnumerable.call(y, key)
            ) {
                return false;
            }

            if (
                Object.prototype.propertyIsEnumerable.call(x, key)
            ) {
                stack.push([x[key], y[key]]);
            }
        }
    }

    return true;
}
```

This is still a simplified implementation for arrays and ordinary objects. It does not implement special handling for `Date`, `Map`, `Set`, getters, or exact graph topology.

### **Optimization comparison**

| Approach                  | Best use case                                      |
| ------------------------- | -------------------------------------------------- |
| Reference comparison      | Immutable data                                     |
| Shallow comparison        | React props and state                              |
| Structural sharing        | Large nested application state                     |
| Version comparison        | API responses with reliable versions               |
| Iterative deep comparison | Deep structures where recursion depth is a concern |
| Deep equality library     | Complex data types and production requirements     |

**Senior-level answer:** I would first avoid deep comparison through immutable updates and structural sharing. If deep comparison is unavoidable, I would use early exits, reference checks, and a well-tested implementation rather than repeatedly traversing the entire structure.

## **10. How does **`React.memo`** use shallow comparison?**

<details><summary>Show Answer</summary>


`React.memo` is a higher-order component that can skip rendering a function component when its props have not changed according to its comparison function.

By default, React compares each prop using `Object.is` semantics.


</details>

### **Example without React.memo**

```javascript
function UserCard({ user }) {
    console.log("UserCard rendered");

    return <h2>{user.name}</h2>;
}

function Parent() {
    const [count, setCount] = React.useState(0);

    return (
        <>
            <button onClick={() => setCount(count + 1)}>
                Count: {count}
            </button>

            <UserCard user={{ name: "John" }} />
        </>
    );
}
```

Every time the parent renders, a new `user` object is created.

Therefore, the child receives a different reference.

### **Example with React.memo**

```javascript
const UserCard = React.memo(function UserCard({ user }) {
    console.log("UserCard rendered");

    return <h2>{user.name}</h2>;
});
```

The child can skip rendering if its props are unchanged according to the default comparison.

However, in the previous parent example, the `user` object is recreated on every render. `React.memo` cannot skip rendering because the object reference changes.

### **Solution: useMemo**

```javascript
function Parent() {
    const [count, setCount] = React.useState(0);

    const user = React.useMemo(() => ({
        name: "John"
    }), []);

    return (
        <>
            <button onClick={() => setCount(count + 1)}>
                Count: {count}
            </button>

            <UserCard user={user} />
        </>
    );
}
```

Now the `user` reference remains stable between parent renders, so the child can skip unnecessary rendering.

### **Custom comparison function**

You can also provide your own comparison function.

```javascript
const UserCard = React.memo(
    function UserCard({ user }) {
        return <h2>{user.name}</h2>;
    },
    (previousProps, nextProps) => {
        return (
            previousProps.user.id === nextProps.user.id &&
            previousProps.user.name === nextProps.user.name
        );
    }
);
```

The comparison function returns:

- `true`: Props are considered equal, so React can skip rendering.
- `false`: Props are considered different, so React renders the component.

**Important:** The comparison must account for every prop that affects the component's output or behavior, including functions. Ignoring a changed callback can leave the child using stale values.

## **11. Why can deep comparison negatively affect React performance?**

**Scenario:** A dashboard has a component receiving a large nested object with thousands of records.

A developer adds a deep comparison function to `React.memo`, expecting better performance.

However, the comparison itself can become expensive.

### **Example**

```javascript
const Dashboard = React.memo(
    function Dashboard({ data }) {
        return <div>Dashboard</div>;
    },
    (previousProps, nextProps) => {
        return deepEqual(
            previousProps.data,
            nextProps.data
        );
    }
);
```

### **Potential problems**

**1. Expensive traversal**

Deep comparison may inspect thousands of properties on every parent render.

**2. Comparison can cost more than rendering**

If the component renders a simple heading, recursively comparing a huge object may take longer than rendering the heading.

**3. Complex edge cases**

Circular references, special objects, functions, and mutable data require additional comparison logic.

**4. Unnecessary memory allocation**

Some implementations create temporary arrays, key lists, maps, or serialized strings.

**5. Hidden behavior bugs**

A custom comparison that ignores a changed callback can prevent the component from receiving an updated closure.

### **Better approach**

Use immutable updates and stable references.

```javascript
const UserList = React.memo(function UserList({ users }) {
    return users.map(user => (
        <div key={user.id}>
            {user.name}
        </div>
    ));
});
```

Parent:

```javascript
function Parent() {
    const [users, setUsers] = React.useState([
        { id: 1, name: "John" },
        { id: 2, name: "David" }
    ]);

    const updateUser = () => {
        setUsers(previous =>
            previous.map(user =>
                user.id === 1
                    ? { ...user, name: "Daniel" }
                    : user
            )
        );
    };

    return (
        <>
            <button onClick={updateUser}>
                Update User
            </button>

            <UserList users={users} />
        </>
    );
}
```

React receives a new array when the data changes, and unchanged user objects retain their references.

### **Interview takeaway**

`React.memo` is a performance optimization, not a guarantee that a component never renders. Measure performance first, then choose memoization where it provides a real benefit.

## **12. How would you compare arrays containing Date, Map, and Set?**

**Scenario:** An API or application state contains different JavaScript data types.

```javascript
const a = [
    new Date("2026-01-01"),
    new Map([["name", "John"]]),
    new Set([1, 2, 3])
];

const b = [
    new Date("2026-01-01"),
    new Map([["name", "John"]]),
    new Set([3, 2, 1])
];
```

A generic object comparison is not sufficient because `Date`, `Map`, and `Set` have special internal data.

We need type-specific comparison logic.

### **Implementation**

This example supports arrays, plain objects, dates, maps with primitive keys, and sets with primitive values.

```javascript
function deepEqual(a, b, seen = new WeakMap()) {
    if (Object.is(a, b)) return true;

    if (
        typeof a !== "object" || a === null ||
        typeof b !== "object" || b === null
    ) {
        return false;
    }

    if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) {
        return false;
    }

    // Circular reference handling
    let paired = seen.get(a);

    if (paired?.has(b)) return true;

    if (!paired) {
        paired = new WeakSet();
        seen.set(a, paired);
    }

    paired.add(b);

    // Date
    if (a instanceof Date) {
        return Object.is(a.getTime(), b.getTime());
    }

    // RegExp
    if (a instanceof RegExp) {
        return a.source === b.source &&
            a.flags === b.flags;
    }

    // Map: primitive keys, deep-compared values
    if (a instanceof Map) {
        if (a.size !== b.size) return false;

        for (const [key, value] of a) {
            if (!b.has(key)) return false;

            if (!deepEqual(value, b.get(key), seen)) {
                return false;
            }
        }

        return true;
    }

    // Set: primitive values
    if (a instanceof Set) {
        if (a.size !== b.size) return false;

        for (const value of a) {
            if (!b.has(value)) return false;
        }

        return true;
    }

    // Array
    if (Array.isArray(a)) {
        if (a.length !== b.length) return false;

        for (let i = 0; i < a.length; i++) {
            const hasA = i in a;
            const hasB = i in b;

            if (hasA !== hasB) return false;

            if (
                hasA &&
                !deepEqual(a[i], b[i], seen)
            ) {
                return false;
            }
        }

        return true;
    }

    // Plain objects only
    const prototype = Object.getPrototypeOf(a);

    if (
        prototype !== Object.prototype &&
        prototype !== null
    ) {
        return false;
    }

    const keysA = Reflect.ownKeys(a).filter(key =>
        Object.prototype.propertyIsEnumerable.call(a, key)
    );

    const keysB = Reflect.ownKeys(b).filter(key =>
        Object.prototype.propertyIsEnumerable.call(b, key)
    );

    if (keysA.length !== keysB.length) return false;

    for (const key of keysA) {
        if (!Object.prototype.hasOwnProperty.call(b, key)) {
            return false;
        }

        if (
            !Object.prototype.propertyIsEnumerable.call(b, key) ||
            !deepEqual(a[key], b[key], seen)
        ) {
            return false;
        }
    }

    return true;
}
```

### **Testing**

```javascript
const a = [
    new Date("2026-01-01"),
    new Map([["name", "John"]]),
    new Set([1, 2, 3])
];

const b = [
    new Date("2026-01-01"),
    new Map([["name", "John"]]),
    new Set([3, 2, 1])
];

console.log(deepEqual(a, b)); // true
```

More examples:

```javascript
// Date comparison
console.log(
    deepEqual(
        new Date("2026-01-01"),
        new Date("2026-01-01")
    )
); // true

// Map comparison
console.log(
    deepEqual(
        new Map([["a", 1]]),
        new Map([["a", 1]])
    )
); // true

// Set comparison
console.log(
    deepEqual(
        new Set([1, 2, 3]),
        new Set([3, 2, 1])
    )
); // true

// Different values
console.log(
    deepEqual(
        new Set([1, 2]),
        new Set([1, 3])
    )
); // false
```

### **Important limitations**

This implementation deliberately uses the following comparison rules:

| Type         | Comparison rule                                      |
| ------------ | ---------------------------------------------------- |
| Date         | Compare timestamps                                   |
| RegExp       | Compare source and flags                             |
| Map          | Primitive keys by native key equality; values deeply |
| Set          | Native membership equality                           |
| Array        | Compare elements in order                            |
| Plain object | Compare enumerable properties                        |

For example, two different object keys in a Map are not considered equal just because their contents match:

```javascript
const a = new Map([[{ id: 1 }, "John"]]);
const b = new Map([[{ id: 1 }, "John"]]);

console.log(deepEqual(a, b)); // false
```

This is because Map keys use identity-based object matching.

Supporting deep object keys in Maps and deep object values in Sets requires matching entries or values by structural equality, usually with an O(n²) matching algorithm or a carefully designed canonicalization strategy.

The implementation also assumes ordinary data objects. It does not compare custom properties on special objects, property descriptors, or exact reference-sharing topology.

# **Final interview revision sheet**

## **12 questions – key concepts**

| No. | Topic                   | Remember                             |
| --- | ----------------------- | ------------------------------------ |
| 1   | Reference equality      | Objects compare by reference         |
| 2   | Shallow vs deep         | Immediate values vs recursive values |
| 3   | JSON.stringify          | Serialization loses distinctions     |
| 4   | Duplicate values        | Frequency Map                        |
| 5   | Object arrays unordered | Unique ID + Map                      |
| 6   | Circular references     | Track object pairs                   |
| 7   | Object.is vs ===        | NaN and signed zero                  |
| 8   | Sparse arrays           | Holes are skipped by map/every       |
| 9   | Large structures        | Structural sharing and early exits   |
| 10  | React.memo              | Shallow prop comparison              |
| 11  | Deep comparison cost    | Comparison itself can be expensive   |
| 12  | Date, Map, Set          | Type-specific comparison             |

## **Three coding exercises to prioritize**

1. Implement `deepEqual()` supporting nested arrays, objects, and circular references.
2. Compare two arrays of objects ignoring order, including duplicate objects.
3. Implement a React `memo` comparison function for a large product-list component.

**Senior interview tip:** Don't immediately write a deep equality function. First clarify whether order matters, whether duplicates matter, which data types are supported, and whether reference identity must be preserved. Those requirements determine the correct algorithm.

# **JavaScript Array Comparison – 12 Interview Questions + 3 Practical Coding Problems**

These questions cover JavaScript reference behavior, shallow and deep equality, duplicate handling, circular references, React performance, and specialized JavaScript objects.

I'll first explain the 12 concepts, then implement the three practical problems with code, examples, and complexity analysis.

# **Part 1: 12 conceptual interview questions**

## **1. Why does JavaScript compare arrays by reference?**

Arrays are objects in JavaScript. Objects are compared by their identity (reference), not by their contents.

```javascript
const a = [1, 2, 3];
const b = [1, 2, 3];
const c = a;

console.log(a === b); // false
console.log(a === c); // true
```

- `a` and `b` are two different array objects.
- `a` and `c` reference the same array.

**Interview takeaway:** `===` checks whether two variables reference the same object, not whether their contents are equal.

## **2. Difference between shallow equality and deep equality**

**Shallow equality:** Compares top-level values. Nested objects are compared by reference.

```javascript
const a = [{ id: 1 }, 10];
const b = [{ id: 1 }, 10];

console.log(a[1] === b[1]); // true
console.log(a[0] === b[0]); // false
```

**Deep equality:** Recursively compares nested values.

```javascript
const deepEqual = (a, b) => {
    if (Object.is(a, b)) return true;

    if (
        typeof a !== "object" || a === null ||
        typeof b !== "object" || b === null
    ) {
        return false;
    }

    const keysA = Reflect.ownKeys(a);
    const keysB = Reflect.ownKeys(b);

    if (keysA.length !== keysB.length) return false;

    return keysA.every(key =>
        Object.prototype.hasOwnProperty.call(b, key) &&
        deepEqual(a[key], b[key])
    );
};
```

This is a basic illustration, not a production deep equality function: it does not handle circular references, sparse arrays, or specialized object types.

| Comparison       | Shallow             | Deep                   |
| ---------------- | ------------------- | ---------------------- |
| Primitive values | Compares values     | Compares values        |
| Nested objects   | Compares references | Compares contents      |
| Nested arrays    | Compares references | Compares contents      |
| Performance      | Usually faster      | Usually more expensive |

## **3. Why is **`JSON.stringify()`** not reliable for deep comparison?**

```javascript
JSON.stringify([undefined]) === JSON.stringify([null]);
// true

JSON.stringify([NaN]) === JSON.stringify([null]);
// true

JSON.stringify([-0]) === JSON.stringify([0]);
// true
```

Other limitations:

- Circular references throw an error.
- `Map` and `Set` do not serialize their contents by default.
- `Date` becomes a string.
- Undefined object properties are omitted.
- Property insertion order can affect the resulting string.
- Functions and symbols are not represented reliably.

Use serialization only when you know the data is JSON-compatible and the serialization behavior matches your comparison requirements.

## **4. How do you compare arrays containing duplicate values?**

Use a frequency map.

```javascript
function sameElements(a, b) {
    if (a.length !== b.length) return false;

    const frequency = new Map();

    for (const value of a) {
        frequency.set(
            value,
            (frequency.get(value) || 0) + 1
        );
    }

    for (const value of b) {
        const count = frequency.get(value) || 0;

        if (count === 0) return false;

        if (count === 1) {
            frequency.delete(value);
        } else {
            frequency.set(value, count - 1);
        }
    }

    return frequency.size === 0;
}

console.log(
    sameElements([1, 2, 2, 3], [3, 2, 1, 2])
); // true

console.log(
    sameElements([1, 2, 2], [1, 1, 2])
); // false
```

- Time: O(n) average.
- Space: O(u), where u is the number of unique values.

This version compares values using `Map` key identity semantics. Two separately created objects with the same properties are not considered equal.

## **5. How would you compare two arrays of objects ignoring order?**

There are two common approaches.

**Approach A: Sort by a unique ID**

```javascript
function compareProducts(a, b) {
    if (a.length !== b.length) return false;

    const sortedA = [...a].sort((x, y) => x.id - y.id);
    const sortedB = [...b].sort((x, y) => x.id - y.id);

    return sortedA.every((item, index) =>
        item.id === sortedB[index].id &&
        item.name === sortedB[index].name &&
        item.price === sortedB[index].price
    );
}
```

This is efficient when each object has a unique, reliable ID.

**Approach B: Match objects using deep equality**

```javascript
function compareUnorderedObjects(a, b) {
    if (a.length !== b.length) return false;

    const matched = new Array(b.length).fill(false);

    for (const itemA of a) {
        const index = b.findIndex((itemB, i) =>
            !matched[i] && deepEqual(itemA, itemB)
        );

        if (index === -1) return false;

        matched[index] = true;
    }

    return true;
}
```

This handles duplicate objects because each match can only be consumed once.

- Time: O(n² × D), where D is the cost of one deep comparison.
- Space: O(n), excluding the recursive comparison's space.

We'll build a more complete version in practical problem 2.

## **6. How do you handle circular references in deep equality?**

Consider:

```javascript
const a = { name: "John" };
a.self = a;

const b = { name: "John" };
b.self = b;
```

A normal recursive function will continue following `self` indefinitely.

Use `WeakMap` to remember which objects have already been compared.

A particularly useful technique is maintaining a mapping in both directions:

```javascript
const seenA = new WeakMap();
const seenB = new WeakMap();
```

This helps ensure that circular structures have matching reference relationships.

We'll implement this in practical problem 1.

## **7. Difference between **`Object.is()`** and **`===`

| Value                 | `===` | `Object.is()` |
| --------------------- | ----- | ------------- |
| `NaN`, `NaN`          | false | true          |
| `0`, `-0`             | true  | false         |
| `10`, `10`            | true  | true          |
| `"abc"`, `"abc"`      | true  | true          |
| Same object reference | true  | true          |

Example:

```javascript
console.log(NaN === NaN);
// false

console.log(Object.is(NaN, NaN));
// true

console.log(0 === -0);
// true

console.log(Object.is(0, -0));
// false
```

`Object.is()` is useful when you want to distinguish positive and negative zero and treat `NaN` as equal to itself.

## **8. How do sparse arrays affect **`every()`** and **`map()`**?**

Sparse arrays contain empty slots.

```javascript
const arr = [1, , 3];

console.log(arr.length); // 3
console.log(1 in arr);   // false
```

Both `every()` and `map()` skip empty slots.

```javascript
const result = arr.map(value => value * 2);

console.log(result);
// [2, empty, 6]

console.log(arr.every(value => value > 0));
// true
```

Notice that `every()` returns `true` because it checks only existing elements.

Important differences:

| Method       | Sparse slot behavior                   |
| ------------ | -------------------------------------- |
| `map()`      | Skips holes and preserves them         |
| `every()`    | Skips holes                            |
| `filter()`   | Skips holes and creates a dense result |
| `reduce()`   | Skips holes                            |
| `find()`     | Visits holes as `undefined`            |
| `includes()` | Treats holes as `undefined`            |

For accurate array equality, distinguish an empty slot from an explicit `undefined`:

```javascript
const a = new Array(1);
const b = [undefined];

console.log(0 in a); // false
console.log(0 in b); // true
```

## **9. How would you optimize deep comparison for large nested arrays?**

Deep comparison can be expensive because it visits many nested properties.

Useful strategies:

1. **Reference check first:** `Object.is(a, b)` immediately handles identical references.
2. **Compare lengths and key counts early:** Reject unequal structures before recursion.
3. **Use stable identifiers:** Compare object IDs instead of every property when appropriate.
4. **Use immutable data:** Structural sharing makes unchanged references easy to detect.
5. **Avoid unnecessary deep comparisons:** Compare only the fields that matter to the application.
6. **Cache results carefully:** Cache only when objects are immutable or the cache is invalidated correctly.
7. **Use iterative traversal:** Avoid call-stack overflow for extremely deep structures.

Example:

```javascript
function quickArrayCheck(a, b) {
    if (Object.is(a, b)) return true;

    if (!Array.isArray(a) || !Array.isArray(b)) {
        return false;
    }

    if (a.length !== b.length) return false;

    for (let i = 0; i < a.length; i++) {
        if (!Object.is(a[i], b[i])) return false;
    }

    return true;
}
```

This is a fast shallow comparison, not a replacement for deep equality.

## **10. How does React.memo use shallow comparison?**

`React.memo` is a higher-order component that can skip rendering when the incoming props are considered equal.

```javascript
const Product = React.memo(function Product({ product }) {
    console.log("Product rendered");

    return <div>{product.name}</div>;
});
```

By default, React compares each prop using `Object.is`.

Example:

```javascript
<Product product={product} />
```

If the parent creates a new object on every render:

```javascript
<Product product={{ id: 1, name: "Laptop" }} />
```

The new object has a different reference, so React sees that prop as changed.

Use stable references where appropriate:

```javascript
const product = useMemo(
    () => ({ id: 1, name: "Laptop" }),
    []
);

<Product product={product} />
```

`React.memo` is an optimization, not a guarantee that a component will never render again. Its own state and consumed context can also trigger rendering.

## **11. Why can deep comparison negatively affect React performance?**

Suppose a component receives 10,000 products.

A deep comparator might traverse every product and every nested property before deciding whether rendering can be skipped.

That comparison itself consumes CPU time.

For example:

```javascript
const ProductList = React.memo(
    ProductListComponent,
    (prev, next) => deepEqual(prev.products, next.products)
);
```

Potential disadvantages:

- Expensive recursive comparisons.
- Additional CPU usage.
- Stack overflow for deeply nested structures in recursive implementations.
- Difficult-to-maintain comparison rules.
- A comparison can cost more than rendering the component.

**Senior-level answer:** Optimize data ownership and reference stability first. Use a custom comparator only when its cost is lower than the rendering work it prevents.

## **12. How would you compare arrays containing Date, Map, and Set?**

These types need specialized handling.

### **Date**

Compare timestamps:

```javascript
function equalDate(a, b) {
    return a instanceof Date &&
           b instanceof Date &&
           Object.is(a.getTime(), b.getTime());
}

console.log(
    equalDate(new Date("2026-01-01"), new Date("2026-01-01"))
); // true
```

Two invalid dates can be treated as equal using `Object.is(NaN, NaN)`.

### **Map**

For Maps with primitive keys, compare keys and recursively compare values:

```javascript
function equalMap(a, b, deepEqual) {
    if (!(a instanceof Map) || !(b instanceof Map)) {
        return false;
    }

    if (a.size !== b.size) return false;

    for (const [key, value] of a) {
        if (!b.has(key)) return false;

        if (!deepEqual(value, b.get(key))) {
            return false;
        }
    }

    return true;
}
```

This uses normal Map key identity semantics. Object keys must be the same references.

### **Set**

For Sets containing primitives:

```javascript
function equalSet(a, b) {
    if (!(a instanceof Set) || !(b instanceof Set)) {
        return false;
    }

    if (a.size !== b.size) return false;

    for (const value of a) {
        if (!b.has(value)) return false;
    }

    return true;
}
```

Again, object members are compared by reference.

For structural equality of object keys or Set members, implement deep unordered matching rather than relying on `Map.has()` or `Set.has()`.

# **Part 2: Three practical coding problems**

## **Problem 1. Implement **`deepEqual()`** supporting nested arrays, objects, and circular references**

Senior JavaScript coding problem

### **Requirements**

- Compare primitives.
- Compare nested arrays.
- Compare nested plain objects.
- Handle `NaN` and positive/negative zero.
- Distinguish sparse array holes from explicit `undefined`.
- Handle circular references.
- Preserve circular reference relationships.

### **Solution: Recursive comparison with two WeakMaps**

```javascript

function deepEqual(a, b, seenA = new WeakMap(), seenB = new WeakMap()) {
    // 1. Same primitive or reference
    if (Object.is(a, b)) {
        return true;
    }

    // 2. Null and non-object values
    if (
        typeof a !== "object" || a === null ||
        typeof b !== "object" || b === null
    ) {
        return false;
    }

    // 3. Only arrays and plain objects
    const isArrayA = Array.isArray(a);
    const isArrayB = Array.isArray(b);

    if (isArrayA !== isArrayB) {
        return false;
    }

    const protoA = Object.getPrototypeOf(a);
    const protoB = Object.getPrototypeOf(b);

    if (protoA !== protoB) {
        return false;
    }

    if (
        !isArrayA &&
        protoA !== Object.prototype &&
        protoA !== null
    ) {
        return false;
    }

    // 4. Circular reference handling
    if (seenA.has(a) || seenB.has(b)) {
        return seenA.get(a) === b &&
               seenB.get(b) === a;
    }

    seenA.set(a, b);
    seenB.set(b, a);

    // 5. Array length check
    if (isArrayA && a.length !== b.length) {
        return false;
    }

    // 6. Compare enumerable own properties
    const keysA = Reflect.ownKeys(a).filter(key =>
        Object.prototype.propertyIsEnumerable.call(a, key)
    );

    const keysB = Reflect.ownKeys(b).filter(key =>
        Object.prototype.propertyIsEnumerable.call(b, key)
    );

    if (keysA.length !== keysB.length) {
        return false;
    }

    // 7. Recursively compare properties
    for (const key of keysA) {
        if (!Object.prototype.hasOwnProperty.call(b, key)) {
            return false;
        }

        if (
            !Object.prototype.propertyIsEnumerable.call(b, key) ||
            !deepEqual(a[key], b[key], seenA, seenB)
        ) {
            return false;
        }
    }

    return true;
}

```

### **Test cases**

```javascript
// 1. Primitive arrays
console.log(deepEqual([1, 2, 3], [1, 2, 3]));
// true

// 2. Nested arrays
console.log(deepEqual([[1, 2]], [[1, 2]]));
// true

// 3. Nested objects
console.log(
    deepEqual(
        { user: { id: 1, name: "John" } },
        { user: { id: 1, name: "John" } }
    )
);
// true

// 4. Different values
console.log(deepEqual([1, 2], [1, 3]));
// false

// 5. NaN
console.log(deepEqual([NaN], [NaN]));
// true

// 6. Positive and negative zero
console.log(deepEqual([0], [-0]));
// false

// 7. Circular references
const a = { name: "John" };
a.self = a;

const b = { name: "John" };
b.self = b;

console.log(deepEqual(a, b));
// true

// 8. Sparse arrays
console.log(
    deepEqual(new Array(1), [undefined])
);
// false
```

### **Why use two WeakMaps?**

Consider these structures:

```javascript
const a = {};
a.first = a;
a.second = a;

const b = {};
b.first = b;
b.second = {};

console.log(deepEqual(a, b)); // false
```

The first circular relationship is shared in `a`, but `b.second` is a different object.

A single visited-pair set can incorrectly treat already-seen pairs as equal without ensuring the same reference graph. Bidirectional mappings help preserve the relationship.

**Complexity:**

- Time: O(n) for ordinary tree-shaped structures.
- Space: O(n) for visited-object mappings, plus recursion stack O(d).
- Circular graphs are processed by remembering previously matched objects.

**Limitation:** This implementation deliberately supports arrays and plain objects, not arbitrary built-in objects such as Map, Set, Date, or RegExp. It compares enumerable own properties and assumes ordinary data objects.

## **Problem 2. Compare two arrays of objects ignoring order, including duplicate objects**

Important interview problem

### **Problem**

```javascript
const a = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Phone" },
    { id: 1, name: "Laptop" }
];

const b = [
    { id: 2, name: "Phone" },
    { id: 1, name: "Laptop" },
    { id: 1, name: "Laptop" }
];
```

Expected output:

```javascript
true
```

Order is different, but the object values and duplicate frequencies are the same.

### **Approach 1: Frequency matching using deep equality**

```javascript

function arraysEqualIgnoreOrder(a, b) {
    if (a.length !== b.length) {
        return false;
    }

    const matched = new Array(b.length).fill(false);

    for (const itemA of a) {
        let found = false;

        for (let j = 0; j < b.length; j++) {
            if (matched[j]) {
                continue;
            }

            if (deepEqual(itemA, b[j])) {
                matched[j] = true;
                found = true;
                break;
            }
        }

        if (!found) {
            return false;
        }
    }

    return true;
}

```

### **Dry run**

Input:

```javascript
a = [
  { id: 1 },
  { id: 2 },
  { id: 1 }
];

b = [
  { id: 2 },
  { id: 1 },
  { id: 1 }
];
```

**Matching process**

1. **First item: **`{ id: 1 }`

   Matches `b[1]`. Mark `b[1]` as used.
2. **Second item: **`{ id: 2 }`

   Matches `b[0]`. Mark `b[0]` as used.
3. **Third item: **`{ id: 1 }`

   `b[1]` is already used, so it matches `b[2]`.

Result: true

### **Test cases**

```javascript
console.log(
    arraysEqualIgnoreOrder(
        [{ id: 1 }, { id: 1 }, { id: 2 }],
        [{ id: 2 }, { id: 1 }, { id: 1 }]
    )
); // true

console.log(
    arraysEqualIgnoreOrder(
        [{ id: 1 }, { id: 1 }, { id: 2 }],
        [{ id: 1 }, { id: 2 }, { id: 2 }]
    )
); // false

console.log(
    arraysEqualIgnoreOrder(
        [{ id: 1, details: { x: 10 } }],
        [{ id: 1, details: { x: 20 } }]
    )
); // false
```

### **Complexity**

Let n be the number of objects and D be the cost of deep equality.

- Time: O(n² × D).
- Space: O(n) for the matching array, excluding deep comparison space.

### **Approach 2: Sort using a unique ID**

If every object has a unique ID, sorting can be more efficient.

```javascript
function arraysEqualById(a, b) {
    if (a.length !== b.length) return false;

    const sortedA = [...a].sort((x, y) => x.id - y.id);
    const sortedB = [...b].sort((x, y) => x.id - y.id);

    return sortedA.every((item, index) =>
        item.id === sortedB[index].id &&
        item.name === sortedB[index].name &&
        item.price === sortedB[index].price
    );
}
```

Complexity: O(n log n), assuming comparison of the selected fields is O(1).

**Which approach should you choose?**

| Situation                | Best approach                         |
| ------------------------ | ------------------------------------- |
| Unique IDs available     | Sort or ID frequency map              |
| Duplicate objects        | Matched frequency approach            |
| Nested object structures | Deep equality matching                |
| Very large collections   | Index by stable IDs or canonical keys |
| No stable identifiers    | Deep matching, potentially O(n²)      |

For large datasets, a stable identifier is usually preferable to repeatedly comparing complete object structures.

## **Problem 3. Implement a React **`memo`** comparison function for a large product-list component**

Senior React performance scenario

### **Real-world scenario**

Imagine an e-commerce application displaying 10,000 products.

The product-list component receives:

```javascript
{
    products: [],
    selectedCategory: "Electronics",
    sortOrder: "asc",
    onAddToCart: function
}
```

When the parent renders again, we want to avoid unnecessary product-list rendering.

### **Step 1: Product data**

```javascript
const products = [
    {
        id: 1,
        name: "Laptop",
        price: 50000,
        category: "Electronics",
        stock: 10
    },
    {
        id: 2,
        name: "Phone",
        price: 20000,
        category: "Electronics",
        stock: 5
    }
];
```

### **Step 2: Create a custom comparison function**

Instead of deep-comparing the entire object graph, compare only the fields that affect the rendered output.

```javascript

function areProductListPropsEqual(prev, next) {
    // Same product array reference
    if (prev.products === next.products) {
        return (
            prev.selectedCategory === next.selectedCategory &&
            prev.sortOrder === next.sortOrder &&
            prev.onAddToCart === next.onAddToCart
        );
    }

    // Different lengths mean different list data
    if (prev.products.length !== next.products.length) {
        return false;
    }

    // Compare only fields used by the component
    for (let i = 0; i < prev.products.length; i++) {
        const oldProduct = prev.products[i];
        const newProduct = next.products[i];

        if (
            oldProduct.id !== newProduct.id ||
            oldProduct.name !== newProduct.name ||
            oldProduct.price !== newProduct.price ||
            oldProduct.category !== newProduct.category ||
            oldProduct.stock !== newProduct.stock
        ) {
            return false;
        }
    }

    return (
        prev.selectedCategory === next.selectedCategory &&
        prev.sortOrder === next.sortOrder &&
        prev.onAddToCart === next.onAddToCart
    );
}

```

### **Step 3: Use **`React.memo`

```javascript
import React, { useCallback } from "react";

const ProductList = React.memo(
    function ProductList({
        products,
        selectedCategory,
        sortOrder,
        onAddToCart
    }) {
        console.log("ProductList rendered");

        const filteredProducts = products
            .filter(product =>
                product.category === selectedCategory
            )
            .sort((a, b) =>
                sortOrder === "asc"
                    ? a.price - b.price
                    : b.price - a.price
            );

        return (
            <div>
                {filteredProducts.map(product => (
                    <div key={product.id}>
                        <h3>{product.name}</h3>
                        <p>{product.price}</p>

                        <button
                            onClick={() => onAddToCart(product)}
                        >
                            Add to cart
                        </button>
                    </div>
                ))}
            </div>
        );
    },
    areProductListPropsEqual
);
```

### **Step 4: Parent component**

```javascript
function ProductPage() {
    const [products, setProducts] = React.useState([
        {
            id: 1,
            name: "Laptop",
            price: 50000,
            category: "Electronics",
            stock: 10
        },
        {
            id: 2,
            name: "Phone",
            price: 20000,
            category: "Electronics",
            stock: 5
        }
    ]);

    const [category, setCategory] = React.useState(
        "Electronics"
    );

    const [sortOrder, setSortOrder] = React.useState("asc");

    const handleAddToCart = useCallback(product => {
        console.log("Added:", product);
    }, []);

    return (
        <ProductList
            products={products}
            selectedCategory={category}
            sortOrder={sortOrder}
            onAddToCart={handleAddToCart}
        />
    );
}
```

### **Step 5: What happens during re-rendering?**

| Scenario                                       | ProductList renders?    |
| ---------------------------------------------- | ----------------------- |
| Parent re-renders, same props                  | No                      |
| Category changes                               | Yes                     |
| Sort order changes                             | Yes                     |
| Add-to-cart callback changes                   | Yes                     |
| Product price changes                          | Yes                     |
| Product array recreated, same displayed fields | No                      |
| Product stock changes                          | Yes, in this comparator |

### **Important senior-level optimization**

There are two issues to consider in this implementation.

**1. Sorting mutates arrays**

The example uses:

```javascript
products.filter(...).sort(...)
```

This is safe for the original `products` array because `filter()` returns a new array. However, the filtered array still contains references to the original product objects. Avoid mutating those objects during sorting or rendering.

**2. Custom comparison must include every relevant prop**

If the component starts rendering `product.description`, but the comparator doesn't check that field, React might skip a render even though the displayed content should change.

The comparator is correct only when it accounts for every prop that affects the rendered result.

**3. Prefer data stability before deep comparison**

A better long-term approach is to maintain immutable product data and stable references. If a single product changes, create a new array and a new object only for that product, preserving unchanged object references.

For large product lists, also consider list virtualization. `React.memo` does not eliminate the cost of rendering thousands of DOM elements when all of them are visible.

### **Complexity**

For the custom comparator:

- Same array reference: O(1), plus comparisons of the other props.
- Different array reference: O(n) in the worst case.
- Space: O(1) auxiliary space.

## **Final interview revision: Three approaches to remember**

| Problem                           | Recommended solution                               | Time complexity |
| --------------------------------- | -------------------------------------------------- | --------------- |
| Nested arrays and objects         | Recursive deep equality + WeakMaps                 | O(n) typical    |
| Unordered objects with duplicates | Match each object once using a `matched` array     | O(n² × D)       |
| Large React product list          | Custom `React.memo` comparator + stable references | O(n) worst case |

### **Common mistakes to avoid**

1. Using `JSON.stringify()` as a universal deep comparison.
2. Using `every()` without considering sparse arrays.
3. Comparing unordered arrays with a `Set` when duplicates matter.
4. Forgetting that separately created objects have different references.
5. Using deep comparison in every React component without measuring its cost.
6. Writing a custom React comparator that ignores a prop used by the component.
7. Mutating nested state and expecting reference-based comparison to detect the change.

**Senior interview tip:** Always explain not just how the comparison works, but also what equality means for the particular problem. Reference equality, structural equality, and unordered equality are different requirements.
