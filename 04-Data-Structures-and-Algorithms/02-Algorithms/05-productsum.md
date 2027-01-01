# **Product Sum – JavaScript DSA Problem**

Your recursive approach is correct in its overall idea, but there is one important implementation detail: **you are multiplying the entire sum by the current depth when returning from every recursive call.** This works for the Product Sum problem because each recursive call represents one nested array.

Let's understand it step by step.

## **1. Problem Statement**

Given an array containing numbers and nested arrays, calculate the sum of all numbers.

Each nested array contributes its sum multiplied by its depth.

- Main array has depth 1.
- First nested array has depth 2.
- Second-level nested array has depth 3.

## **2. Input**

```javascript
[5, 2, [7, -1], 3, [6, [-13, 8], 4]];
```

## **3. Output**

```javascript
12;
```

## **4. Explanation**

The nested array is evaluated using its depth as a multiplier.

```plaintext
Main array (depth 1)
│
├── 5
├── 2
├── [7, -1]       depth 2
│   ├── 7
│   └── -1
│
├── 3
│
└── [6, [-13, 8], 4]   depth 2
    │
    ├── 6
    ├── [-13, 8]       depth 3
    │   ├── -13
    │   └── 8
    │
    └── 4
```

Calculation:

\\[ (5+2+(7-1)\times2+3+(6+(-13+8)\times3+4)\times2)\times1 \\]

Step-by-step:

```plaintext
[7, -1]
= (7 - 1) × 2
= 12

[-13, 8]
= (-13 + 8) × 3
= -15

[6, [-13, 8], 4]
= (6 - 15 + 4) × 2
= -10

Main array
= (5 + 2 + 12 + 3 - 10) × 1
= 12
```

Final result: 12

## **5. Review of your implementation**

Your code:

```javascript
const productSum = (arr) => {
  return productSumHelper(arr, (depth = 1));
};

productSumHelper = (arr, depth) => {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      sum += productSumHelper(arr[i], depth + 1);
    } else {
      sum += arr[i];
    }
  }

  return sum * depth;
};
```

### **What is correct?**

1. You correctly identify nested arrays using `Array.isArray()`.
2. You correctly increase depth using `depth + 1`.
3. You recursively calculate nested sums.
4. You multiply the current array's sum by its depth.

### **What should be improved?**

**Issue 1: Assignment inside function call**

```javascript
productSumHelper(arr, (depth = 1));
```

Use:

```javascript
productSumHelper(arr, 1);
```

**Issue 2: Missing&#x20;**`const`**&#x20;or&#x20;**`function`**&#x20;declaration**

```javascript
productSumHelper = (arr, depth) => {};
```

Declare it properly to avoid creating an unintended global variable.

**Issue 3: Input validation**

The problem guarantees numbers and nested arrays. If implementing this for arbitrary input, validate elements rather than silently adding unexpected values.

## **6. Optimized recursive implementation**

```javascript
function productSum(arr) {
  return productSumHelper(arr, 1);
}

function productSumHelper(arr, depth) {
  let sum = 0;

  for (const element of arr) {
    if (Array.isArray(element)) {
      sum += productSumHelper(element, depth + 1);
    } else {
      sum += element;
    }
  }

  return sum * depth;
}

const arr = [5, 2, [7, -1], 3, [6, [-13, 8], 4]];

console.log(productSum(arr)); // 12
```

### **Why does this work?**

Each recursive call calculates the sum of its own array.

For example:

```javascript
productSumHelper([7, -1], 2);
```

Returns:

```plaintext
(7 + -1) × 2 = 12
```

The parent receives `12` and adds it to its own sum.

This means each nested array applies its depth multiplier exactly once.

## **7. Alternative approach: Iterative DFS using a stack**

Recursion is simple, but deeply nested arrays can cause a JavaScript call-stack overflow.

We can solve the problem iteratively using a stack.

```javascript
function productSumIterative(arr) {
  const stack = [{ array: arr, depth: 1 }];
  let total = 0;

  while (stack.length > 0) {
    const { array, depth } = stack.pop();

    for (const element of array) {
      if (Array.isArray(element)) {
        stack.push({
          array: element,
          depth: depth + 1,
        });
      } else {
        total += element * depth;
      }
    }
  }

  return total;
}

const arr = [5, 2, [7, -1], 3, [6, [-13, 8], 4]];

console.log(productSumIterative(arr)); // 12
```

Notice the difference:

- Recursive approach multiplies the completed nested sum by its depth.
- Iterative approach multiplies each number by its depth when visiting it.

Both produce the same result.

## **8. Approach comparison**

| Approach      | Time | Auxiliary space |
| ------------- | ---- | --------------- |
| Recursive DFS | O(N) | O(D) call stack |
| Iterative DFS | O(N) | O(N) worst case |
| Iterative BFS | O(N) | O(N) worst case |

Where:

- N = total number of elements, including nested arrays.
- D = maximum nesting depth.

The iterative stack can contain many pending nested arrays, so its worst-case auxiliary space is O(N).

## **9. Important edge cases**

| Input           | Output | Reason              |
| --------------- | ------ | ------------------- |
| `[]`            | 0      | Empty array         |
| `[5]`           | 5      | One number          |
| `[1, 2, 3]`     | 6      | No nesting          |
| `[[1, 2]]`      | 6      | Nested sum × 2      |
| `[1, [2, [3]]]` | 23     | Depth multipliers   |
| `[1, [-2, 3]]`  | 3      | Negative values     |
| `[[[]]]`        | 0      | Empty nested arrays |

## **10. Senior-level interview follow-up questions**

These are useful variations to practice:

1. How would you solve Product Sum without recursion?
2. How would you handle extremely deep nested arrays without stack overflow?
3. How would you calculate the maximum depth of a nested array?
4. How would you return both the product sum and the maximum depth?
5. How would you support nested objects containing arrays?
6. How would you handle circular references?
7. How would you calculate the product sum using BFS instead of DFS?

**Key interview takeaway:** The most important insight is that every number contributes its value multiplied by the depth of the array containing it. Recursion naturally models this nested structure, while iterative DFS avoids dependence on the JavaScript call stack.

# **Product Sum – 7 Advanced Interview Follow-ups**

All examples use the same rule:

- Top-level array has depth `1`.
- Every nested array increases depth by `1`.
- Each number is multiplied by the depth of the array containing it.
- The final result is the sum of all depth-weighted numbers.

Example:

```javascript
const arr = [5, 2, [7, -1], 3, [6, [-13, 8], 4]];
```

Output:

```javascript
12;
```

## **1. How would you solve Product Sum without recursion?**

**Approach: Iterative DFS using a stack**

Instead of making recursive calls, store each nested array and its depth in a stack.

### **Implementation**

```javascript
function productSum(arr) {
  const stack = [{ array: arr, depth: 1 }];
  let total = 0;

  while (stack.length > 0) {
    const { array, depth } = stack.pop();

    for (const element of array) {
      if (Array.isArray(element)) {
        stack.push({
          array: element,
          depth: depth + 1,
        });
      } else {
        total += element * depth;
      }
    }
  }

  return total;
}
```

### **Explanation**

For every element:

- If it is a number, multiply it by the current depth.
- If it is an array, push it onto the stack with `depth + 1`.
- Continue until the stack becomes empty.

**Complexity**

- Time: `O(N)` — visit every element once.
- Space: `O(N)` worst case for the explicit stack.

**Interview point:** Iterative DFS avoids JavaScript call-stack limitations because nested traversal is managed by your own stack.

## **2. How would you handle extremely deep nested arrays without stack overflow?**

Use iterative traversal rather than recursion.

Consider:

```javascript
let arr = [1];

for (let i = 0; i < 100000; i++) {
  arr = [arr];
}
```

Recursive traversal may exceed the JavaScript call-stack limit.

The iterative solution from Question 1 avoids this problem.

### **Optimized approach: Stack of frames**

```javascript
function productSum(arr) {
  const stack = [
    {
      array: arr,
      index: 0,
      depth: 1,
    },
  ];

  let total = 0;

  while (stack.length > 0) {
    const frame = stack[stack.length - 1];

    if (frame.index >= frame.array.length) {
      stack.pop();
      continue;
    }

    const element = frame.array[frame.index++];

    if (Array.isArray(element)) {
      stack.push({
        array: element,
        index: 0,
        depth: frame.depth + 1,
      });
    } else {
      total += element * frame.depth;
    }
  }

  return total;
}
```

**Why use stack frames?**

The first implementation pushes every nested array's child onto the stack. This implementation keeps only the current traversal position for each active nesting level.

- Time: `O(N)`
- Auxiliary space: `O(D)`, where `D` is maximum nesting depth.

It still uses memory proportional to nesting depth, but avoids the JavaScript call stack.

## **3. How would you calculate the maximum depth of a nested array?**

**Approach: Iterative DFS**

### **Problem Statement**

Find the maximum nesting depth of an array.

### **Input**

```javascript
const arr = [1, [2, [3, [4]], 5]];
```

### **Output**

```javascript
4;
```

### **Implementation**

```javascript
function getMaxDepth(arr) {
  const stack = [{ array: arr, depth: 1 }];
  let maxDepth = 1;

  while (stack.length > 0) {
    const { array, depth } = stack.pop();

    maxDepth = Math.max(maxDepth, depth);

    for (const element of array) {
      if (Array.isArray(element)) {
        stack.push({
          array: element,
          depth: depth + 1,
        });
      }
    }
  }

  return maxDepth;
}
```

### **Explanation**

For every nested array:

1. Track its current depth.
2. Update `maxDepth`.
3. Push child arrays with an incremented depth.
4. Return the maximum depth after traversal.

**Complexity**

- Time: `O(N)`
- Space: `O(N)` worst case.

**Edge cases**

| Input           | Output |
| --------------- | ------ |
| `[]`            | 1      |
| `[1, 2, 3]`     | 1      |
| `[[1, 2]]`      | 2      |
| `[1, [2, [3]]]` | 3      |
| `[[[]]]`        | 3      |

Here, an empty nested array counts as a level. If the interviewer defines empty arrays differently, clarify that requirement.

## **4. How would you return both the product sum and the maximum depth?**

We can calculate both values in a single traversal instead of traversing the array twice.

### **Implementation**

```javascript
function productSumAndMaxDepth(arr) {
  const stack = [{ array: arr, depth: 1 }];

  let total = 0;
  let maxDepth = 1;

  while (stack.length > 0) {
    const { array, depth } = stack.pop();

    maxDepth = Math.max(maxDepth, depth);

    for (const element of array) {
      if (Array.isArray(element)) {
        stack.push({
          array: element,
          depth: depth + 1,
        });
      } else {
        total += element * depth;
      }
    }
  }

  return {
    productSum: total,
    maxDepth,
  };
}

const arr = [5, 2, [7, -1], 3, [6, [-13, 8], 4]];

console.log(productSumAndMaxDepth(arr));
```

### **Output**

```javascript
{
  productSum: 12,
  maxDepth: 3
}
```

### **Explanation**

Both values are calculated during the same traversal:

- `total` accumulates each number multiplied by its depth.
- `maxDepth` tracks the deepest array encountered.

**Complexity**

- Time: `O(N)`
- Space: `O(N)` worst case for the stack.

**Interview point:** Combining calculations avoids duplicate traversal when multiple properties can be computed from the same elements.

## **5. How would you support nested objects containing arrays?**

Now assume the input can contain:

- Numbers
- Arrays
- Objects
- Nested combinations of arrays and objects

We need to define the depth rule first.

**Assumption:** Arrays increase depth by one. Objects are containers and do not increase depth. Numbers are multiplied by their current depth.

### **Problem Statement**

Calculate the product sum of numbers inside nested arrays and objects.

### **Input**

```javascript
const data = {
  a: 5,
  b: [2, { c: 3 }],
  d: {
    e: [4, [5]],
  },
};
```

### **Output**

```javascript
29;
```

Calculation:

```plaintext
5 × 1 = 5
2 × 2 = 4
3 × 2 = 6
4 × 2 = 8
5 × 3 = 15

Total = 38
```

Correction: the output is **38**, not 29.

### **Implementation**

```javascript
function productSumWithObjects(data) {
  const stack = [{ value: data, depth: 1 }];
  let total = 0;

  while (stack.length > 0) {
    const { value, depth } = stack.pop();

    if (typeof value === "number") {
      total += value * depth;
      continue;
    }

    if (Array.isArray(value)) {
      for (const element of value) {
        stack.push({
          value: element,
          depth: depth + 1,
        });
      }
      continue;
    }

    if (value !== null && typeof value === "object") {
      for (const key of Object.keys(value)) {
        stack.push({
          value: value[key],
          depth,
        });
      }
    }
  }

  return total;
}
```

### **Explanation**

- Number: multiply by current depth.
- Array: increase depth for its children.
- Object: traverse its property values without increasing depth.
- Other values: ignore.

**Complexity**

- Time: `O(N)` for the number of visited values and properties.
- Space: `O(N)` worst case for the stack.

**Senior interview follow-ups:**

- Should `null` be ignored or treated as invalid?
- Should numeric strings such as `"10"` be converted?
- Should inherited properties be included? This implementation only visits own enumerable string-keyed properties.
- Should objects themselves increase depth? The answer depends on the business definition.

## **6. How would you handle circular references?**

Circular references can cause infinite traversal.

For example:

```javascript
const arr = [1, 2];
arr.push(arr);
```

The array contains itself.

A useful approach is to track the arrays currently being traversed using a `WeakSet`.

### **Implementation: Detect cycles using iterative DFS**

```javascript
function productSumSafe(arr) {
  const stack = [{ type: "enter", array: arr, depth: 1 }];

  const activePath = new WeakSet();
  let total = 0;

  while (stack.length > 0) {
    const item = stack.pop();

    if (item.type === "exit") {
      activePath.delete(item.array);
      continue;
    }

    const { array, depth } = item;

    if (activePath.has(array)) {
      throw new Error("Circular reference detected");
    }

    activePath.add(array);

    stack.push({
      type: "exit",
      array,
    });

    for (let i = array.length - 1; i >= 0; i--) {
      const element = array[i];

      if (Array.isArray(element)) {
        stack.push({
          type: "enter",
          array: element,
          depth: depth + 1,
        });
      } else if (typeof element === "number") {
        total += element * depth;
      }
    }
  }

  return total;
}
```

### **Test**

```javascript
const arr = [1, 2];
arr.push(arr);

console.log(productSumSafe(arr));
// Error: Circular reference detected
```

### **Why use&#x20;**`WeakSet`**?**

It tracks object identity without keeping objects alive solely because they are in the set.

More importantly, we remove arrays when their traversal finishes. This detects actual cycles while allowing a shared nested array to be counted more than once.

For example:

```javascript
const shared = [5];
const arr = [shared, shared];
```

This is not a cycle. The shared array appears twice, so both occurrences contribute.

**Complexity**

- Time: `O(N)` for an acyclic structure.
- Space: `O(D)` for active traversal state and stack frames, with additional stack entries depending on traversal structure.

**Interview distinction:**

| Strategy              | Behavior                                                      |
| --------------------- | ------------------------------------------------------------- |
| Global `WeakSet`      | Skips previously visited objects, including shared references |
| Active-path `WeakSet` | Detects cycles but allows shared references                   |
| No tracking           | Can loop forever on cyclic input                              |

For this problem, active-path tracking is generally the better choice when shared references should count for each occurrence.

## **7. How would you calculate Product Sum using BFS instead of DFS?**

**Approach: Breadth-First Search using a queue**

DFS explores one nested branch deeply before moving to another branch.

BFS processes elements level by level.

### **Problem Statement**

Calculate the product sum using a queue instead of a stack.

### **Input**

```javascript
const arr = [5, 2, [7, -1], 3, [6, [-13, 8], 4]];
```

### **Output**

```javascript
12;
```

### **Implementation**

```javascript
function productSumBFS(arr) {
  const queue = [{ array: arr, depth: 1 }];

  let head = 0;
  let total = 0;

  while (head < queue.length) {
    const { array, depth } = queue[head++];

    for (const element of array) {
      if (Array.isArray(element)) {
        queue.push({
          array: element,
          depth: depth + 1,
        });
      } else {
        total += element * depth;
      }
    }
  }

  return total;
}

const arr = [5, 2, [7, -1], 3, [6, [-13, 8], 4]];

console.log(productSumBFS(arr)); // 12
```

### **Explanation**

The queue processes arrays in breadth-first order.

**Traversal order**

**Depth 1**

`[5, 2, [7, -1], 3, [6, [-13, 8], 4]]`

**Depth 2**

`[7, -1]` and `[6, [-13, 8], 4]`

**Depth 3**

`[-13, 8]`

Numbers are multiplied by the depth of their containing array.

**Complexity**

- Time: `O(N)` — every element is visited once.
- Space: `O(W)` for the queue, where `W` is the maximum number of pending nested arrays. Worst case: `O(N)`.

### **DFS vs BFS comparison**

| Feature         | DFS                    | BFS                    |
| --------------- | ---------------------- | ---------------------- |
| Data structure  | Stack                  | Queue                  |
| Traversal       | Deep first             | Level by level         |
| Time            | O(N)                   | O(N)                   |
| Auxiliary space | O(D) with stack frames | O(W)                   |
| Stack overflow  | Avoided with iteration | Avoided with iteration |
| Useful for      | Deep traversal         | Level-based processing |

## **Final senior interview revision**

| Question                 | Recommended approach                      |
| ------------------------ | ----------------------------------------- |
| 1. Without recursion     | Iterative DFS                             |
| 2. Extremely deep arrays | Explicit stack with traversal frames      |
| 3. Maximum depth         | DFS with depth tracking                   |
| 4. Sum and maximum depth | Single DFS traversal                      |
| 5. Nested objects        | Iterative traversal of arrays and objects |
| 6. Circular references   | Active-path `WeakSet`                     |
| 7. BFS Product Sum       | Queue with depth tracking                 |

**Important concepts to remember:**

1. Recursion uses the JavaScript call stack; iterative DFS uses an explicit stack.
2. BFS uses a queue and processes elements level by level.
3. A global visited set and an active-path set have different meanings.
4. Multiple calculations can be combined into one traversal.
5. Always clarify how objects, empty arrays, shared references, and circular references should behave.

**Senior interview challenge:** Can you design one generic iterative traversal utility that supports DFS/BFS, calculates product sum and maximum depth, handles nested objects, and detects circular references without duplicating traversal logic?
