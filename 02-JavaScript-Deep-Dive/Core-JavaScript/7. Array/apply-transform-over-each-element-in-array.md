***apply-transform-over-each-element-in-array.md***

Here is the code and explanation in Markdown format:

```javascript
// Given an integer array arr and a mapping function fn, return a new array
// with a transformation applied to each element.
// The returned array should be created such that returnedArray[i] = fn(arr[i], i).

var map = function(arr, fn) {
    const ra = [];
    
    // Iterate through the array, applying the function `fn` on each element
    for (let i = 0; i < arr.length; i++) {
        ra.push(fn(arr[i], i)); // Apply fn to the current element and index
    }
    
    return ra; // Return the new transformed array
};
```

### Explanation

- **Function Purpose**:
  - This function mimics the behavior of the built-in `Array.map` method. It takes two arguments:
    1. `arr` – the input array.
    2. `fn` – the transformation function that is applied to each element of the array.
  - The function returns a new array where each element is the result of applying `fn` to the corresponding element in the input array.

- **Steps**:
  1. We create an empty array `ra` to store the transformed elements.
  2. We loop through each element of the array `arr` using a `for` loop.
  3. For each element at index `i`, we apply the function `fn` and push the result to `ra`.
  4. Finally, the new array `ra` is returned.

### Example Test Cases

#### Example 1

```javascript
const arr = [1, 2, 3];
const fn = function plusone(n) { return n + 1; };
console.log(map(arr, fn)); // Output: [2, 3, 4]
```

Explanation: The function `plusone` adds `1` to each element of the array.

#### Example 2

```javascript
const arr = [1, 2, 3];
const fn = function plusI(n, i) { return n + i; };
console.log(map(arr, fn)); // Output: [1, 3, 5]
```

Explanation: The function `plusI` adds the index `i` to each element `n`.

#### Example 3

```javascript
const arr = [10, 20, 30];
const fn = function constant() { return 42; };
console.log(map(arr, fn)); // Output: [42, 42, 42]
```

Explanation: The function always returns `42`, regardless of the input values.

### Conclusion

This `map` function is a simple implementation of how you can transform an array with a custom function without relying on the built-in `Array.map` method. It processes each element and returns a new array with the transformed values.

Here is the complete guide and solution for LeetCode #2635: **Apply Transform Over Each Element in Array** (implementing a custom `map` function without using the built-in `Array.prototype.map`).

---

### Solution

```javascript
/**
 * Custom function that applies a transform function over each element in an array.
 *
 * @param {number[]} arr - The input array.
 * @param {Function} fn - The mapping function taking (element, index).
 * @return {number[]} A new array with transformed values.
 */
var map = function(arr, fn) {
  const result = [];
  
  for (let i = 0; i < arr.length; i++) {
    result.push(fn(arr[i], i));
  }
  
  return result;
};

```

---

### Alternative In-Place / Fixed Array Approaches

#### 1. Pre-allocated Array Size (Faster Memory Allocation)

Pre-allocating the array size (`new Array(arr.length)`) can be slightly faster in large array benchmarks because JavaScript doesn't need to dynamically resize the array on `push()`.

```javascript
var map = function(arr, fn) {
  const result = new Array(arr.length);
  
  for (let i = 0; i < arr.length; i++) {
    result[i] = fn(arr[i], i);
  }
  
  return result;
};

```

#### 2. In-Place Mutation ($O(1)$ Extra Space)

If modifying the original input array is allowed:

```javascript
var map = function(arr, fn) {
  for (let i = 0; i < arr.length; i++) {
    arr[i] = fn(arr[i], i);
  }
  return arr;
};

```

---

### Usage Examples

#### Example 1: Transform Values with Element Value

```javascript
const arr = [1, 2, 3];
const plusOne = (n) => n + 1;

console.log(map(arr, plusOne)); 
// Output: [2, 3, 4]

```

#### Example 2: Transform Values with Index

```javascript
const arr = [10, 20, 30];
const plusIndex = (n, i) => n + i;

console.log(map(arr, plusIndex)); 
// Output: [10, 21, 32] (10+0, 20+1, 30+2)

```

#### Example 3: Constant Return Value

```javascript
const arr = [1, 2, 3];
const constant = () => 42;

console.log(map(arr, constant)); 
// Output: [42, 42, 42]

```

---

### Key Takeaways

1. **Parameters Pass Order:** The callback function `fn(arr[i], i)` expects the element value as the first argument and the array index as the second argument.
2. **Immutability:** Unless explicitly mutating in-place, map functions should return a brand-new array without altering the original input array.

**********************

# **Apply Transform Over Each Element in Array – JavaScript**

**LeetCode #2635: Apply Transform Over Each Element in Array**

This problem asks you to implement your own version of JavaScript's built-in `Array.map()` without using the built-in method.

## **1. Problem Understanding**

Given:

- An array `arr`.
- A callback function `fn`.

Return a new array where each element is transformed using:

```javascript
result[i] = fn(arr[i], i);
```

**Example:**

```javascript
Input:
arr = [1, 2, 3]
fn = (n) => n + 1

Output:
[2, 3, 4]
```

## **2. Approach 1: Brute Force – For Loop + Push**

This is the simplest approach.

```javascript
var map = function(arr, fn) {
    const result = [];

    for (let i = 0; i < arr.length; i++) {
        result.push(fn(arr[i], i));
    }

    return result;
};
```

**How it works:**

1. Create an empty result array.
2. Iterate through the input array.
3. Pass the current element and index to the callback.
4. Push the returned value into the result array.
5. Return the transformed array.

**Dry run:**

```javascript
arr = [10, 20, 30];
fn = (n, i) => n + i;
```

| Index | Element | Callback calculation | Result |
| ----- | ------- | -------------------- | ------ |
| 0     | 10      | 10 + 0               | 10     |
| 1     | 20      | 20 + 1               | 21     |
| 2     | 30      | 30 + 2               | 32     |

Output:

```javascript
[10, 21, 32]
```

**Complexity:**

- Time: O(n)
- Extra space: O(n) for the output array.

## **3. Approach 2: Pre-allocated Array**

Instead of creating an empty array and using `push()`, allocate the required array size in advance.

```javascript
var map = function(arr, fn) {
    const result = new Array(arr.length);

    for (let i = 0; i < arr.length; i++) {
        result[i] = fn(arr[i], i);
    }

    return result;
};
```

**Why use this approach?**

- The output array has its required length from the beginning.
- Values are assigned directly by index.
- Avoids repeated `push()` calls.

**Complexity:**

- Time: O(n)
- Extra space: O(n).

**Interview point:** Pre-allocation can be useful, but it is not guaranteed to be faster in every JavaScript engine. Benchmark before making performance claims.

Recommended implementation

For this problem, both Approach 1 and Approach 2 are correct.

## **4. Approach 3: While Loop**

The same transformation can be implemented with a `while` loop.

```javascript
var map = function(arr, fn) {
    const result = [];
    let i = 0;

    while (i < arr.length) {
        result[i] = fn(arr[i], i);
        i++;
    }

    return result;
};
```

**Complexity:**

- Time: O(n)
- Extra space: O(n).

**When to use:** When implementing iteration manually or when loop termination requires more control.

## **5. Approach 4: For...of Loop with Manual Index**

Another alternative is `for...of`.

```javascript
var map = function(arr, fn) {
    const result = [];
    let index = 0;

    for (const value of arr) {
        result.push(fn(value, index));
        index++;
    }

    return result;
};
```

**Complexity:**

- Time: O(n)
- Extra space: O(n).

**Important:** `for...of` does not directly provide the index, so we maintain it manually.

## **6. Approach 5: Recursion**

We can also solve the problem recursively, although this is generally not the preferred approach for large arrays.

```javascript
var map = function(arr, fn) {
    const result = [];

    function transform(index) {
        if (index >= arr.length) {
            return;
        }

        result[index] = fn(arr[index], index);

        transform(index + 1);
    }

    transform(0);

    return result;
};
```

**How it works:**

- Start at index 0.
- Transform the current element.
- Recursively process the next index.
- Stop when the index reaches the array length.

**Complexity:**

- Time: O(n).
- Extra space: O(n) for the output and O(n) recursion call stack.

**Limitation:** Deep recursion can cause a stack overflow for large arrays.

## **7. Approach 6: In-Place Mutation**

If the requirement allows modifying the original array, we can transform its elements directly.

```javascript
var mapInPlace = function(arr, fn) {
    for (let i = 0; i < arr.length; i++) {
        arr[i] = fn(arr[i], i);
    }

    return arr;
};

const nums = [1, 2, 3];

console.log(mapInPlace(nums, (n) => n * 2));
// [2, 4, 6]

console.log(nums);
// [2, 4, 6]
```

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1), excluding callback allocations.

**Important:** This is not equivalent to the LeetCode requirement because it modifies the original array instead of returning a new array.

## **8. Approach Comparison**

| Approach            | Time | Extra space         | Modifies input? |
| ------------------- | ---- | ------------------- | --------------- |
| For loop + push     | O(n) | O(n)                | No              |
| Pre-allocated array | O(n) | O(n)                | No              |
| While loop          | O(n) | O(n)                | No              |
| For...of            | O(n) | O(n)                | No              |
| Recursion           | O(n) | O(n) stack + output | No              |
| In-place mutation   | O(n) | O(1) auxiliary      | Yes             |

## **9. Important JavaScript Interview Concepts**

### **A. Difference between map() and forEach()**

| Feature                 | map()          | forEach()                             |
| ----------------------- | -------------- | ------------------------------------- |
| Returns a new array     | Yes            | No                                    |
| Transforms elements     | Yes            | Possible, but doesn't collect results |
| Can chain array methods | Yes            | Not directly                          |
| Modifies original array | No, by default | No, by default                        |

Example:

```javascript
const nums = [1, 2, 3];

const mapped = nums.map(n => n * 2);

console.log(mapped); // [2, 4, 6]
console.log(nums);   // [1, 2, 3]
```

### **B. What happens when the callback returns undefined?**

```javascript
const result = map([1, 2, 3], (n) => {
    if (n > 1) {
        return n * 2;
    }
});

console.log(result);
```

Output:

```javascript
[undefined, 4, 6]
```

The callback result is stored even when it is `undefined`.

### **C. What happens with an empty array?**

```javascript
console.log(map([], n => n * 2));
```

Output:

```javascript
[]
```

The loop never executes.

### **D. Does map() pass only two arguments?**

The native `Array.prototype.map()` callback receives three arguments:

```javascript
(value, index, array)
```

The LeetCode problem requires only two:

```javascript
(value, index)
```

If you want to reproduce the native callback signature, use:

```javascript
var map = function(arr, fn) {
    const result = new Array(arr.length);

    for (let i = 0; i < arr.length; i++) {
        result[i] = fn(arr[i], i, arr);
    }

    return result;
};
```

## **10. Senior-Level Interview Follow-up Questions**

Here are additional questions to practice:

1. Why does `map()` return a new array instead of modifying the original?
2. What is the difference between `map()`, `filter()`, and `reduce()`?
3. What happens if the callback function throws an error?
4. What happens if the callback is asynchronous?
5. How would you implement `map()` using `reduce()`?
6. How would you implement `filter()` without using the built-in method?
7. How would you implement `reduce()` from scratch?
8. What happens when an array contains empty slots (sparse arrays)?
9. What happens if the callback modifies the original array during iteration?
10. How would you implement an asynchronous map with a concurrency limit?

## **11. Important Edge Cases to Test**

```javascript
// 1. Empty array
map([], n => n * 2);
// []

// 2. Negative numbers
map([-1, -2, -3], n => Math.abs(n));
// [1, 2, 3]

// 3. Using index
map([10, 20, 30], (n, i) => n + i);
// [10, 21, 32]

// 4. Constant callback
map([1, 2, 3], () => 42);
// [42, 42, 42]

// 5. Returning undefined
map([1, 2], () => undefined);
// [undefined, undefined]

// 6. Returning objects
map([1, 2], n => ({ value: n }));
// [{value: 1}, {value: 2}]
```

**One subtle difference from native&#x20;**`Array.map()`**:** The simple `for` loop implementations above also visit empty slots in sparse arrays and produce explicit `undefined` entries. Native `Array.map()` skips empty slots and preserves those holes. For LeetCode #2635, the ordinary indexed-loop implementation is sufficient.

**My interview recommendation:** Master the `for` loop + `push()` implementation first, then explain pre-allocation, recursion, and in-place mutation as alternatives. The key concepts are callback execution, index handling, immutability, and time/space complexity.

# **JavaScript Array Methods – 10 Advanced Interview Questions and Answers**

These questions cover `map()`, `filter()`, `reduce()`, callback behavior, asynchronous execution, sparse arrays, and implementation from scratch.

## **1. Why does&#x20;**`map()`**&#x20;return a new array instead of modifying the original?**

**Answer:** `map()` is designed to transform data without changing the original array structure. This makes code easier to reason about and helps maintain predictable state updates.

Example:

```javascript
const numbers = [1, 2, 3];

const result = numbers.map(num => num * 2);

console.log(result);  // [2, 4, 6]
console.log(numbers); // [1, 2, 3]
```

**Why is this useful in React?**

React uses reference identity to detect state changes. Creating a new array makes immutable state updates easier to detect.

```javascript
const [users, setUsers] = useState([
    { id: 1, name: "John" },
    { id: 2, name: "David" }
]);

const updatedUsers = users.map(user =>
    user.id === 2
        ? { ...user, name: "Alex" }
        : user
);

setUsers(updatedUsers);
```

Here:

- A new array is created.
- The updated user gets a new object.
- The unchanged user retains its original object reference.

**Important:** `map()` does not deep-clone objects. If you mutate a nested object inside its callback, the original object can still be affected.

```javascript
const users = [{ name: "John" }];

const result = users.map(user => {
    user.name = "Alex";
    return user;
});

console.log(users[0].name); // Alex
```

**Interview takeaway:** `map()` creates a new array, but immutability of nested objects depends on how you write the callback.

## **2. What is the difference between&#x20;**`map()`**,&#x20;**`filter()`**, and&#x20;**`reduce()`**?**

All three methods iterate over array elements, but they serve different purposes.

## **Three array methods**

**map() – Transform**

&#x20;1&#x20;

&#x20;2&#x20;

&#x20;3&#x20;

2

4

6

Usually returns an array of the same length.

**filter() – Select**

1

2

3

4

2

4

Returns elements that satisfy a condition.

**reduce() – Accumulate**

1

2

3

4

10

Combines elements into one accumulated result.

**Example:**

```javascript
const numbers = [1, 2, 3, 4, 5];

// map: transform
const mapped = numbers.map(n => n * 2);
// [2, 4, 6, 8, 10]

// filter: select
const filtered = numbers.filter(n => n % 2 === 0);
// [2, 4]

// reduce: accumulate
const total = numbers.reduce((sum, n) => sum + n, 0);
// 15
```

| Feature               | map()           | filter()               | reduce()               |
| --------------------- | --------------- | ---------------------- | ---------------------- |
| Purpose               | Transform       | Select                 | Accumulate             |
| Returns               | Array           | Array                  | Any value              |
| Callback result       | New element     | Boolean-like condition | Accumulator            |
| Typical output length | Same as input   | Same or smaller        | Depends on accumulator |
| Common use            | Formatting data | Searching records      | Sum/group/count        |

**Real-world React example:**

```javascript
const activeUsers = users
    .filter(user => user.active)
    .map(user => ({
        id: user.id,
        displayName: user.name.toUpperCase()
    }));
```

First selects active users, then transforms them.

## **3. What happens if the callback function throws an error?**

**Answer:** The array method immediately stops processing and propagates the error to the caller.

Example:

```javascript
const numbers = [1, 2, 3, 4];

try {
    const result = numbers.map(num => {
        if (num === 3) {
            throw new Error("Invalid number");
        }

        return num * 2;
    });

    console.log(result);
} catch (error) {
    console.log(error.message);
}
```

Output:

```plaintext
Invalid number
```

**What happens internally?**

| Element | Callback execution    |
| ------- | --------------------- |
| 1       | Executes successfully |
| 2       | Executes successfully |
| 3       | Throws error          |
| 4       | Never processed       |

The partially constructed result array is not returned.

**Alternative: Handle errors for individual elements**

If you want to continue processing the remaining elements:

```javascript
function safeMap(arr, fn) {
    return arr.map((value, index) => {
        try {
            return fn(value, index);
        } catch (error) {
            return null;
        }
    });
}
```

Example:

```javascript
const result = safeMap([1, 2, 3], num => {
    if (num === 2) throw new Error("Failed");
    return num * 10;
});

console.log(result);
// [10, null, 30]
```

**Interview takeaway:** Native `map()` does not automatically catch callback errors. Error handling must be implemented explicitly.

## **4. What happens if the callback is asynchronous?**

**Answer:** Native `map()` does not wait for asynchronous callbacks. It immediately returns an array of Promises if the callback is `async`.

Example:

```javascript
const numbers = [1, 2, 3];

const result = numbers.map(async num => {
    return num * 2;
});

console.log(result);
```

Conceptual output:

```javascript
[
    Promise { 2 },
    Promise { 4 },
    Promise { 6 }
]
```

The values are not directly available because each callback returns a Promise.

### **Correct approach: Promise.all()**

```javascript
async function asyncMap(arr, fn) {
    return Promise.all(
        arr.map((value, index) => fn(value, index))
    );
}

async function main() {
    const result = await asyncMap(
        [1, 2, 3],
        async num => num * 2
    );

    console.log(result);
    // [2, 4, 6]
}

main();
```

**Important difference:**

| Method                | Behavior                                                       |
| --------------------- | -------------------------------------------------------------- |
| `map()`               | Calls callbacks synchronously and collects their return values |
| `map(async ...)`      | Returns an array of Promises                                   |
| `Promise.all()`       | Waits for all Promises to fulfill                              |
| `await Promise.all()` | Gives the resolved values                                      |

**Interview point:** `Promise.all()` preserves the original array order, even if individual operations finish in a different order. If one Promise rejects, the aggregate Promise rejects.

## **5. How would you implement map() using reduce()?**

**Answer:** Use `reduce()` to accumulate transformed elements into a new array.

```javascript
function customMap(arr, fn) {
    return arr.reduce((result, value, index) => {
        result.push(fn(value, index));

        return result;
    }, []);
}

console.log(
    customMap([1, 2, 3], n => n * 2)
);

// [2, 4, 6]
```

**How it works:**

1. Initialize the accumulator as an empty array.
2. Visit each element.
3. Apply the transformation callback.
4. Push the transformed value into the accumulator.
5. Return the accumulator.

**Dry run:**

Input: `[1, 2, 3]`, callback: `n => n * 2`

| Iteration | Current value | Transformed value | Accumulator |
| --------- | ------------- | ----------------- | ----------- |
| 1         | 1             | 2                 | [2]         |
| 2         | 2             | 4                 | [2, 4]      |
| 3         | 3             | 6                 | [2, 4, 6]   |

### **Alternative: Pre-allocated result**

```javascript
function customMap(arr, fn) {
    return arr.reduce((result, value, index) => {
        result[index] = fn(value, index);
        return result;
    }, new Array(arr.length));
}
```

This version preserves empty slots in sparse arrays because native `reduce()` skips those slots.

**Complexity:**

- Time: O(n).
- Extra space: O(n).

**Interview takeaway:** `reduce()` is flexible enough to implement `map()` and `filter()`, but using the dedicated method usually makes the intention clearer.

## **6. How would you implement filter() without using the built-in method?**

**Answer:** Iterate through the array and add only elements that satisfy the condition.

### **Approach 1: For loop**

```javascript
function customFilter(arr, fn) {
    const result = [];

    for (let i = 0; i < arr.length; i++) {
        if (fn(arr[i], i)) {
            result.push(arr[i]);
        }
    }

    return result;
}

console.log(
    customFilter([1, 2, 3, 4, 5], n => n % 2 === 0)
);

// [2, 4]
```

### **Approach 2: Reduce**

```javascript
function customFilter(arr, fn) {
    return arr.reduce((result, value, index) => {
        if (fn(value, index)) {
            result.push(value);
        }

        return result;
    }, []);
}

console.log(
    customFilter([10, 15, 20, 25], n => n > 15)
);

// [20, 25]
```

### **Approach 3: While loop**

```javascript
function customFilter(arr, fn) {
    const result = [];
    let i = 0;

    while (i < arr.length) {
        if (fn(arr[i], i)) {
            result.push(arr[i]);
        }

        i++;
    }

    return result;
}
```

**Complexity for all three approaches:**

- Time: O(n).
- Extra space: O(k), where k is the number of matching elements.

**Real-world example:**

```javascript
const employees = [
    { name: "John", active: true },
    { name: "David", active: false },
    { name: "Alex", active: true }
];

const activeEmployees = customFilter(
    employees,
    employee => employee.active
);

console.log(activeEmployees);
```

## **7. How would you implement reduce() from scratch?**

**Answer:** Implement an accumulator that stores the result of each callback execution.

Native `reduce()` supports two scenarios:

1. An initial accumulator value is provided.
2. No initial value is provided, so the first present array element becomes the accumulator.

A good interview implementation should handle both.

### **Custom reduce implementation**

```javascript
function customReduce(arr, fn, initialValue) {
    let accumulator;
    let startIndex = 0;

    if (arguments.length >= 3) {
        accumulator = initialValue;
    } else {
        // Find the first present element.
        while (
            startIndex < arr.length &&
            !(startIndex in arr)
        ) {
            startIndex++;
        }

        if (startIndex >= arr.length) {
            throw new TypeError(
                "Reduce of empty array with no initial value"
            );
        }

        accumulator = arr[startIndex];
        startIndex++;
    }

    for (let i = startIndex; i < arr.length; i++) {
        if (i in arr) {
            accumulator = fn(
                accumulator,
                arr[i],
                i,
                arr
            );
        }
    }

    return accumulator;
}
```

### **Example 1: Sum with initial value**

```javascript
const result = customReduce(
    [1, 2, 3, 4],
    (acc, curr) => acc + curr,
    0
);

console.log(result);
// 10
```

### **Example 2: Sum without initial value**

```javascript
const result = customReduce(
    [1, 2, 3, 4],
    (acc, curr) => acc + curr
);

console.log(result);
// 10
```

### **Example 3: Find maximum value**

```javascript
const result = customReduce(
    [10, 25, 5, 40, 15],
    (max, curr) => Math.max(max, curr)
);

console.log(result);
// 40
```

### **Example 4: Count occurrences**

```javascript
const fruits = [
    "apple",
    "banana",
    "apple",
    "orange",
    "banana",
    "apple"
];

const result = customReduce(
    fruits,
    (acc, fruit) => {
        acc[fruit] = (acc[fruit] || 0) + 1;
        return acc;
    },
    {}
);

console.log(result);

// {
//   apple: 3,
//   banana: 2,
//   orange: 1
// }
```

**Complexity:**

- Time: O(n).
- Extra space: O(1) auxiliary space, excluding the accumulator's own storage.

**Senior-level interview point:** Always ask whether the initial value is optional. Handling the empty array and sparse array cases distinguishes a basic implementation from a more faithful implementation of native `reduce()`.

## **8. What happens when an array contains empty slots (sparse arrays)?**

**Answer:** A sparse array contains indexes that have no actual property.

Example:

```javascript
const arr = [10, , 30];

console.log(arr.length); // 3
console.log(1 in arr);   // false
```

Notice the difference between an empty slot and `undefined`:

```javascript
const arr1 = [10, , 30];
const arr2 = [10, undefined, 30];

console.log(1 in arr1); // false
console.log(1 in arr2); // true
```

### **How does native map() behave?**

Native `map()` skips empty slots and preserves those holes in the returned array.

```javascript
const arr = [10, , 30];

const result = arr.map(n => n * 2);

console.log(result);
// [20, empty, 60]

console.log(1 in result);
// false
```

### **How does a normal for loop behave?**

```javascript
const arr = [10, , 30];

const result = [];

for (let i = 0; i < arr.length; i++) {
    result.push(arr[i] * 2);
}

console.log(result);
// [20, NaN, 60]
```

Why `NaN`?

Because accessing an empty slot returns `undefined`, and:

```javascript
undefined * 2; // NaN
```

### **How to implement map() while preserving sparse arrays?**

```javascript
function customMap(arr, fn) {
    const result = new Array(arr.length);

    for (let i = 0; i < arr.length; i++) {
        if (i in arr) {
            result[i] = fn(arr[i], i);
        }
    }

    return result;
}
```

**Interview takeaway:** Native `map()`, `filter()`, and `reduce()` skip empty slots. A simple indexed `for` loop does not automatically skip them.

## **9. What happens if the callback modifies the original array during iteration?**

**Answer:** It depends on what is modified.

Native `map()` captures the array length before starting iteration, but checks whether each index exists when it reaches that index.

Consider these scenarios.

### **Scenario A: Modifying a future element**

```javascript
const arr = [1, 2, 3];

const result = arr.map((value, index) => {
    if (index === 0) {
        arr[1] = 100;
    }

    return value * 2;
});

console.log(result);
// [2, 200, 6]

console.log(arr);
// [1, 100, 3]
```

The callback for index 1 reads the updated value.

### **Scenario B: Adding a new element**

```javascript
const arr = [1, 2, 3];

const result = arr.map((value, index) => {
    if (index === 0) {
        arr.push(4);
    }

    return value * 2;
});

console.log(result);
// [2, 4, 6]

console.log(arr);
// [1, 2, 3, 4]
```

The new element is not processed because `map()` captured the original length of 3.

### **Scenario C: Deleting a future element**

```javascript
const arr = [1, 2, 3];

const result = arr.map((value, index) => {
    if (index === 0) {
        delete arr[1];
    }

    return value * 2;
});

console.log(result);
// [2, empty, 6]
```

Index 1 is skipped because it no longer exists when `map()` reaches it.

**Summary:**

| Mutation               | Behavior                                |
| ---------------------- | --------------------------------------- |
| Change future element  | Updated value is processed              |
| Add element using push | New element is ignored                  |
| Delete future element  | Index is skipped                        |
| Change array length    | Original iteration length remains fixed |

**Senior-level recommendation:** Avoid mutating the array being iterated over. It can create unexpected behavior and make debugging difficult.

## **10. How would you implement an asynchronous map with a concurrency limit?**

**Real-world scenario:**

Suppose you have 100 API requests to make.

If you use:

```javascript
await Promise.all(
    users.map(user => fetchUserDetails(user.id))
);
```

All 100 requests may start almost simultaneously.

This can create unnecessary pressure on the server.

Instead, limit the number of requests running at the same time.

### **Approach 1: Promise.all() – Unlimited concurrency**

```javascript
async function asyncMap(arr, fn) {
    return Promise.all(
        arr.map((value, index) => fn(value, index))
    );
}
```

**Limitation:** All callbacks are started without a concurrency limit.

### **Approach 2: Sequential execution**

```javascript
async function asyncMapSequential(arr, fn) {
    const result = [];

    for (let i = 0; i < arr.length; i++) {
        result[i] = await fn(arr[i], i);
    }

    return result;
}
```

**Limitation:** Only one operation runs at a time. This can be slow when requests are independent.

### **Approach 3: Controlled concurrency using worker functions**

Recommended advanced interview approach

```javascript
async function asyncMapLimit(arr, fn, limit) {
    if (!Number.isInteger(limit) || limit < 1) {
        throw new RangeError(
            "Concurrency limit must be a positive integer"
        );
    }

    const result = new Array(arr.length);
    let nextIndex = 0;

    async function worker() {
        while (true) {
            const currentIndex = nextIndex++;

            if (currentIndex >= arr.length) {
                return;
            }

            result[currentIndex] = await fn(
                arr[currentIndex],
                currentIndex
            );
        }
    }

    const workerCount = Math.min(limit, arr.length);

    await Promise.all(
        Array.from(
            { length: workerCount },
            () => worker()
        )
    );

    return result;
}
```

### **Example: Simulating API requests**

```javascript
const users = [1, 2, 3, 4, 5, 6];

async function fetchUser(id) {
    console.log("Started:", id);

    await new Promise(resolve =>
        setTimeout(resolve, 1000)
    );

    console.log("Completed:", id);

    return {
        id,
        name: `User ${id}`
    };
}

async function main() {
    const result = await asyncMapLimit(
        users,
        fetchUser,
        2
    );

    console.log(result);
}

main();
```

### **How does concurrency work?**

With a concurrency limit of 2:

## **Request execution example**

Illustrative batches, assuming each request takes the same amount of time.

**Batch 1**

Request 1

Request 2

After a worker finishes, it picks up the next item.

**Batch 2**

Request 3

Request 4

**Batch 3**

Request 5

Request 6

Maximum 2 active requests

**Why does the output preserve the original order?**

Even if request 4 completes before request 3, each result is stored using its original index:

```javascript
result[currentIndex] = await fn(
    arr[currentIndex],
    currentIndex
);
```

So the output order remains the same as the input order.

**Complexity:**

- Time: Depends on the execution duration of the asynchronous tasks.
- Space: O(n) for the output array.
- Maximum concurrent operations: `limit`.

**Important production considerations:**

- If one callback rejects, `Promise.all()` rejects. Other already-running workers are not automatically cancelled.
- For cancellation, consider `AbortController` when the underlying operations support it.
- For large input arrays, this worker approach avoids creating one Promise per input element upfront.

# **Final comparison: All three array methods**

| Method               | Main purpose                | Return value     | Common use                   |
| -------------------- | --------------------------- | ---------------- | ---------------------------- |
| `map()`              | Transform                   | New array        | Format API response          |
| `filter()`           | Select                      | New array        | Filter active users          |
| `reduce()`           | Accumulate                  | Any value        | Sum, group, count            |
| `Promise.all()`      | Wait for promises           | Promise of array | Parallel API calls           |
| Async map with limit | Controlled async processing | Promise of array | Rate-controlled API requests |

## **Additional senior-level interview practice**

Try these practical scenarios:

1. Implement `map()` with a `thisArg` parameter.
2. Implement `filter()` using `reduce()` and preserve sparse-array behavior.
3. Implement `reduceRight()` from scratch.
4. Implement `flat()` without using the built-in method.
5. Group employees by department using `reduce()`.
6. Convert a nested array into a flat array recursively.
7. Implement asynchronous filtering.
8. Implement a Promise-based task queue with concurrency control.

**My recommendation:** Pay special attention to questions 7, 9, and 10. They test deeper JavaScript understanding: native array method semantics, mutation behavior, closures, asynchronous execution, and concurrency control.
