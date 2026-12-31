***Array iterator.md***

Here is the code you provided, formatted in Markdown along with an explanation:
Question: "What is an iterator in JavaScript, and how does the iterator protocol work?"
Question: "Can you explain how you would use a custom iterator to generate a sequence of numbers in a React app?"

```javascript
// Function to create a custom range iterator
function makeRangeIterator(start = 0, end = Infinity, step = 1) {
  let nextIndex = start;
  let iterationCount = 0;

  const rangeIterator = {
    next() {
      let result;
      if (nextIndex < end) {
        result = { value: nextIndex, done: false }; // Return current value and continue iteration
        nextIndex += step; // Increment the next index by step
        iterationCount++; // Count the iterations
        return result;
      }
      return { value: iterationCount, done: true }; // Return the total iteration count when done
    },
  };
  return rangeIterator;
}

// Create an iterator from 1 to 10, stepping by 2
const iter = makeRangeIterator(1, 10, 2);

let result = iter.next(); // Get the first result from the iterator
while (!result.done) {
  console.log(result.value); // Output: 1 3 5 7 9
  result = iter.next(); // Move to the next value
}

console.log("Iterated over sequence of size:", result.value); // Output: 5 numbers returned (size of the sequence)
```

### Explanation

1. **`makeRangeIterator` Function**:
   - **Purpose**: This function creates an iterator that generates a sequence of numbers from a start value to an end value with a specified step.
   - **Parameters**:
     - `start`: The starting value (default is `0`).
     - `end`: The end value (default is `Infinity`).
     - `step`: The step increment between values (default is `1`).
   - **Logic**:
     - It initializes `nextIndex` to the `start` value.
     - The `next()` method generates the next value in the sequence, increments the `nextIndex` by the `step` value, and tracks the number of iterations.
     - When the end of the sequence (`nextIndex >= end`) is reached, it returns the total number of iterations, and the iteration is marked as done (`done: true`).

2. **Iterator Usage**:
   - `iter.next()` is called in a loop to get the next value in the sequence until the iteration is finished (i.e., `done` is `true`).
   - The `console.log(result.value)` prints each value in the sequence.
   - Once the iteration is done, `console.log("Iterated over sequence of size:", result.value)` outputs the number of iterations (i.e., the number of valid values that were generated).

### Example Output

For the input:

```javascript
const iter = makeRangeIterator(1, 10, 2);
```

The output will be:

```bash
1
3
5
7
9
Iterated over sequence of size: 5
```

### Key Concepts

- **Custom Iterator**: We created a custom iterator to iterate through a range with a flexible start, end, and step.
- **State Tracking**: The iterator tracks both the current index (`nextIndex`) and the number of iterations (`iterationCount`).
- **Iterator Protocol**: The iterator object follows the JavaScript iterator protocol, where the `next()` method returns an object with `value` and `done` properties.

This approach demonstrates how to create a custom iterator in JavaScript, which can be useful for various use cases where you need a custom sequence generation.

# **JavaScript Advanced Array Coding – 8 Interview Problems**

These are practical senior-level JavaScript exercises covering array methods, recursion, callbacks, sparse arrays, Promises, and concurrency control.

For each problem, we'll cover:

- Problem understanding
- Multiple approaches where useful
- Working JavaScript implementation
- Dry run
- Time and space complexity
- Interview considerations

# **1. Implement&#x20;**`map()`**&#x20;with a&#x20;**`thisArg`**&#x20;parameter**

## **Problem understanding**

Implement a custom `map()` function that accepts three parameters:

- `arr`: Input array.
- `fn`: Callback function.
- `thisArg`: Value used as `this` inside the callback.

Native JavaScript syntax:

```javascript
array.map(callback, thisArg);
```

### **Approach 1: Using&#x20;**`call()`

```javascript
function customMap(arr, fn, thisArg) {
    const result = new Array(arr.length);

    for (let i = 0; i < arr.length; i++) {
        if (i in arr) {
            result[i] = fn.call(
                thisArg,
                arr[i],
                i,
                arr
            );
        }
    }

    return result;
}
```

### **Example**

```javascript
const multiplier = {
    factor: 10
};

const numbers = [1, 2, 3];

function multiply(num, index) {
    return num * this.factor + index;
}

const result = customMap(
    numbers,
    multiply,
    multiplier
);

console.log(result);
// [10, 21, 32]
```

### **Dry run**

| Index | Value | Calculation | Output |
| ----- | ----- | ----------- | ------ |
| 0     | 1     | 1 × 10 + 0  | 10     |
| 1     | 2     | 2 × 10 + 1  | 21     |
| 2     | 3     | 3 × 10 + 2  | 32     |

### **Approach 2: Using&#x20;**`Reflect.apply()`

```javascript
function customMap(arr, fn, thisArg) {
    const result = new Array(arr.length);

    for (let i = 0; i < arr.length; i++) {
        if (i in arr) {
            result[i] = Reflect.apply(
                fn,
                thisArg,
                [arr[i], i, arr]
            );
        }
    }

    return result;
}
```

Both approaches support the callback's `thisArg` for ordinary non-arrow functions.

**Important interview points:**

- Arrow functions ignore `thisArg` because they use lexical `this`.
- Strict-mode regular functions receive the supplied `thisArg` as-is.
- Non-strict regular functions may coerce or substitute the `this` value.
- Sparse array slots are preserved.
- Native `map()` also skips deleted or absent indexes.

**Complexity:**

- Time: O(n).
- Extra space: O(n) for the output.

Interview focus

&#x20;Understand `call()`, `apply()`, `bind()`, and lexical `this`.

# **2. Implement&#x20;**`filter()`**&#x20;using&#x20;**`reduce()`**&#x20;and preserve sparse-array behavior**

## **Problem understanding**

Implement custom `filter()` using `reduce()` without using native `filter()`.

Requirements:

- Return a new array.
- Include elements only when the callback returns a truthy value.
- Preserve native sparse-array behavior: skip empty slots.

### **Approach 1: Using&#x20;**`reduce()`

```javascript
function customFilter(arr, fn, thisArg) {
    return arr.reduce((result, value, index) => {
        if (fn.call(thisArg, value, index, arr)) {
            result.push(value);
        }

        return result;
    }, []);
}
```

### **Example**

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

const result = customFilter(
    numbers,
    num => num % 2 === 0
);

console.log(result);
// [2, 4, 6]
```

### **Approach 2: Manual loop**

```javascript
function customFilter(arr, fn, thisArg) {
    const result = [];

    for (let i = 0; i < arr.length; i++) {
        if (i in arr) {
            if (fn.call(thisArg, arr[i], i, arr)) {
                result.push(arr[i]);
            }
        }
    }

    return result;
}
```

### **Sparse array example**

```javascript
const arr = [10, , 30, 40];

const result = customFilter(
    arr,
    num => num > 15
);

console.log(result);
// [30, 40]
```

The empty slot at index 1 is skipped.

**Why does the reduce approach preserve sparse behavior?**

Native `reduce()` skips absent array indexes, so the callback is not invoked for empty slots.

**Complexity:**

- Time: O(n).
- Extra space: O(k), where k is the number of matching elements.

**Interview takeaway:** Native `reduce()` skips holes, whereas a normal indexed loop needs an explicit `i in arr` check to reproduce that behavior.

# **3. Implement&#x20;**`reduceRight()`**&#x20;from scratch**

## **Problem understanding**

`reduceRight()` works like `reduce()`, but iterates from the last element toward the first.

Syntax:

```javascript
array.reduceRight(callback, initialValue);
```

### **Approach 1: Complete implementation**

```javascript
function customReduceRight(arr, fn, initialValue) {
    let accumulator;
    let startIndex = arr.length - 1;

    if (arguments.length >= 3) {
        accumulator = initialValue;
    } else {
        // Find the last existing element.
        while (
            startIndex >= 0 &&
            !(startIndex in arr)
        ) {
            startIndex--;
        }

        if (startIndex < 0) {
            throw new TypeError(
                "Reduce of empty array with no initial value"
            );
        }

        accumulator = arr[startIndex];
        startIndex--;
    }

    for (let i = startIndex; i >= 0; i--) {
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

### **Example 1: Subtraction**

```javascript
const numbers = [10, 5, 2];

const result = customReduceRight(
    numbers,
    (acc, curr) => acc - curr
);

console.log(result);
// -7
```

Dry run:

| Step    | Accumulator | Current value | Calculation   |
| ------- | ----------- | ------------- | ------------- |
| Initial | 2           | —             | Last element  |
| 1       | 2           | 5             | 2 - 5 = -3    |
| 2       | -3          | 10            | -3 - 10 = -13 |

Correction to note: the result for `[10, 5, 2]` without an initial value is **-13**, not -7.

### **Example 2: Reverse string construction**

```javascript
const letters = ["A", "B", "C"];

const result = customReduceRight(
    letters,
    (acc, curr) => acc + curr,
    ""
);

console.log(result);
// CBA
```

### **Approach 2: Simple loop when initial value is mandatory**

```javascript
function customReduceRight(arr, fn, initialValue) {
    let accumulator = initialValue;

    for (let i = arr.length - 1; i >= 0; i--) {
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

This second implementation is only suitable when an initial value is always supplied.

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1), excluding accumulator storage.

**Interview point:** Understand the difference between an omitted initial value and an explicitly provided `undefined`. They are not the same.

# **4. Implement&#x20;**`flat()`**&#x20;without using the built-in method**

## **Problem understanding**

Flatten a nested array into a single-level array.

Example:

```javascript
const arr = [1, [2, [3, 4]], 5];

console.log(customFlat(arr));
// [1, 2, 3, 4, 5]
```

Native `flat()` accepts a depth parameter:

```javascript
arr.flat(1);
arr.flat(2);
arr.flat(Infinity);
```

### **Approach 1: Recursion – Infinite depth**

```javascript
function customFlat(arr) {
    const result = [];

    for (let i = 0; i < arr.length; i++) {
        if (!(i in arr)) {
            continue;
        }

        if (Array.isArray(arr[i])) {
            result.push(...customFlat(arr[i]));
        } else {
            result.push(arr[i]);
        }
    }

    return result;
}

console.log(
    customFlat([1, [2, [3, 4]], 5])
);

// [1, 2, 3, 4, 5]
```

**How it works:**

1. Iterate through the array.
2. Check whether the current element is an array.
3. If it is an array, recursively flatten it.
4. Otherwise, add the value to the result.
5. Return the flattened array.

### **Approach 2: Recursion with depth parameter**

This approach behaves more like native `flat(depth)`.

```javascript
function customFlat(arr, depth = 1) {
    const result = [];

    for (let i = 0; i < arr.length; i++) {
        if (!(i in arr)) {
            continue;
        }

        const value = arr[i];

        if (Array.isArray(value) && depth > 0) {
            result.push(
                ...customFlat(value, depth - 1)
            );
        } else {
            result.push(value);
        }
    }

    return result;
}
```

**Examples:**

```javascript
const arr = [1, [2, [3, [4]]]];

console.log(customFlat(arr, 1));
// [1, 2, [3, [4]]]

console.log(customFlat(arr, 2));
// [1, 2, 3, [4]]

console.log(customFlat(arr, Infinity));
// [1, 2, 3, 4]
```

### **Approach 3: Iterative solution using a stack**

This avoids recursive function calls.

```javascript
function customFlat(arr) {
    const stack = [...arr].reverse();
    const result = [];

    while (stack.length > 0) {
        const value = stack.pop();

        if (Array.isArray(value)) {
            for (let i = value.length - 1; i >= 0; i--) {
                if (i in value) {
                    stack.push(value[i]);
                }
            }
        } else {
            result.push(value);
        }
    }

    return result;
}

console.log(
    customFlat([1, [2, [3, 4]], 5])
);

// [1, 2, 3, 4, 5]
```

**Complexity comparison:**

| Approach             | Time | Extra space |
| -------------------- | ---- | ----------- |
| Recursion            | O(n) | O(n)        |
| Recursion with depth | O(n) | O(n)        |
| Iterative stack      | O(n) | O(n)        |

Here, n is the total number of elements across all nested arrays.

**Interview points:**

- Recursion is easy to understand and implement.
- Stack-based iteration avoids call-stack overflow for deeply nested arrays.
- Native `flat()` removes holes at the levels it flattens.
- These implementations are intended for ordinary nested arrays, not cyclic array references.

# **5. Group employees by department using&#x20;**`reduce()`

## **Problem understanding**

Given an employee array, group employees based on their department.

**Input:**

```javascript
const employees = [
    { id: 1, name: "John", department: "IT" },
    { id: 2, name: "David", department: "HR" },
    { id: 3, name: "Alex", department: "IT" },
    { id: 4, name: "Sarah", department: "Finance" },
    { id: 5, name: "Mike", department: "HR" }
];
```

**Expected output:**

```javascript
{
    IT: [
        { id: 1, name: "John", department: "IT" },
        { id: 3, name: "Alex", department: "IT" }
    ],
    HR: [
        { id: 2, name: "David", department: "HR" },
        { id: 5, name: "Mike", department: "HR" }
    ],
    Finance: [
        { id: 4, name: "Sarah", department: "Finance" }
    ]
}
```

### **Approach 1: Using reduce()**

```javascript
function groupByDepartment(employees) {
    return employees.reduce((result, employee) => {
        const department = employee.department;

        if (!result[department]) {
            result[department] = [];
        }

        result[department].push(employee);

        return result;
    }, {});
}

console.log(groupByDepartment(employees));
```

### **Dry run**

| Employee | Department | Group created/updated |
| -------- | ---------- | --------------------- |
| John     | IT         | IT: [John]            |
| David    | HR         | HR: [David]           |
| Alex     | IT         | IT: [John, Alex]      |
| Sarah    | Finance    | Finance: [Sarah]      |
| Mike     | HR         | HR: [David, Mike]     |

### **Approach 2: Using Map**

```javascript
function groupByDepartment(employees) {
    const groups = new Map();

    for (const employee of employees) {
        const department = employee.department;

        if (!groups.has(department)) {
            groups.set(department, []);
        }

        groups.get(department).push(employee);
    }

    return groups;
}

const result = groupByDepartment(employees);

console.log(result.get("IT"));
```

### **Approach 3: Generic reusable groupBy()**

Instead of writing a function specifically for departments, create a reusable grouping utility.

```javascript
function groupBy(arr, keyFn) {
    return arr.reduce((groups, item) => {
        const key = keyFn(item);

        if (!groups[key]) {
            groups[key] = [];
        }

        groups[key].push(item);

        return groups;
    }, {});
}

const result = groupBy(
    employees,
    employee => employee.department
);
```

It can also group by other properties:

```javascript
groupBy(employees, employee => employee.name);
```

**Complexity:**

- Time: O(n) average.
- Space: O(n) for the grouped output.

**Senior-level interview scenarios:**

- Group employees by department and calculate salaries.
- Group transactions by month.
- Group products by category.
- Group API response records by status.
- Group users by role and count each group.

### **Bonus: Group and count employees**

```javascript
const departmentCounts = employees.reduce((result, employee) => {
    const department = employee.department;

    result[department] = (result[department] || 0) + 1;

    return result;
}, {});

console.log(departmentCounts);

// {
//     IT: 2,
//     HR: 2,
//     Finance: 1
// }
```

# **6. Convert a nested array into a flat array recursively**

This is closely related to question 4, but here the focus is understanding recursion and processing nested structures.

**Input:**

```javascript
const arr = [1, [2, [3, 4], 5], [6, 7]];
```

**Output:**

```javascript
[1, 2, 3, 4, 5, 6, 7]
```

### **Approach 1: Recursive function with accumulator**

```javascript
function flattenArray(arr, result = []) {
    for (const value of arr) {
        if (Array.isArray(value)) {
            flattenArray(value, result);
        } else {
            result.push(value);
        }
    }

    return result;
}

console.log(
    flattenArray([1, [2, [3, 4], 5], [6, 7]])
);

// [1, 2, 3, 4, 5, 6, 7]
```

**How does recursion work?**

## **Recursive flattening**

`[1, [2, [3, 4], 5], [6, 7]]`

**First nested array**

[2, [3, 4], 5]

`[2, 3, 4, 5]`

**Second nested array**

[6, 7]

`[6, 7]`

**Final output**

# **[1, 2, 3, 4, 5, 6, 7]**

### **Approach 2: Recursive function returning arrays**

```javascript
function flattenArray(arr) {
    const result = [];

    for (const value of arr) {
        if (Array.isArray(value)) {
            result.push(...flattenArray(value));
        } else {
            result.push(value);
        }
    }

    return result;
}
```

Difference:

- Approach 1 shares one accumulator across recursive calls.
- Approach 2 creates a separate result array at each recursive level.

The accumulator approach avoids repeatedly creating and spreading intermediate arrays.

### **Approach 3: Iterative stack**

```javascript
function flattenArray(arr) {
    const stack = [...arr].reverse();
    const result = [];

    while (stack.length) {
        const value = stack.pop();

        if (Array.isArray(value)) {
            stack.push(...value.reverse());
        } else {
            result.push(value);
        }
    }

    return result;
}
```

**Complexity:**

- Time: O(n) for all elements.
- Extra space: O(n) for the accumulator or stack, excluding output.

**Interview takeaway:** Understand the difference between recursion with a shared accumulator and recursion that returns a new array at each level.

# **7. Implement asynchronous filtering**

## **Problem understanding**

Suppose you have an array of users and an asynchronous function that checks whether each user is eligible.

You want to return only the users for whom the asynchronous condition returns `true`.

**Input:**

```javascript
const users = [
    { id: 1, name: "John", active: true },
    { id: 2, name: "David", active: false },
    { id: 3, name: "Alex", active: true }
];
```

### **Approach 1: Promise.all() + filter()**

```javascript
async function asyncFilter(arr, predicate) {
    const results = await Promise.all(
        arr.map(predicate)
    );

    return arr.filter((value, index) => results[index]);
}
```

### **Example**

```javascript
async function isActive(user) {
    await new Promise(resolve =>
        setTimeout(resolve, 500)
    );

    return user.active;
}

async function main() {
    const result = await asyncFilter(users, isActive);

    console.log(result);
}

main();
```

Output:

```javascript
[
    { id: 1, name: "John", active: true },
    { id: 3, name: "Alex", active: true }
]
```

**How it works:**

1. Execute the asynchronous predicate for each user.
2. `Promise.all()` waits for all results.
3. Store the boolean results.
4. Use the boolean results to filter the original array.

### **Approach 2: Using an indexed loop with Promise.all()**

```javascript
async function asyncFilter(arr, predicate) {
    const checks = [];

    for (let i = 0; i < arr.length; i++) {
        if (i in arr) {
            checks.push(
                Promise.resolve(
                    predicate(arr[i], i, arr)
                ).then(keep => ({
                    index: i,
                    keep: Boolean(keep)
                }))
            );
        }
    }

    const results = await Promise.all(checks);

    return results
        .filter(item => item.keep)
        .map(item => arr[item.index]);
}
```

This version explicitly preserves the fact that empty slots are skipped, as with native `filter()`.

### **Approach 3: Sequential asynchronous filtering**

If you need to execute one operation at a time:

```javascript
async function asyncFilterSequential(arr, predicate) {
    const result = [];

    for (let i = 0; i < arr.length; i++) {
        if (i in arr) {
            const keep = await predicate(arr[i], i, arr);

            if (keep) {
                result.push(arr[i]);
            }
        }
    }

    return result;
}
```

### **Comparison**

| Approach             | Execution     | Best use                                 |
| -------------------- | ------------- | ---------------------------------------- |
| Promise.all + filter | Concurrent    | Small/medium independent tasks           |
| Indexed Promise.all  | Concurrent    | Explicit index and sparse-array handling |
| Sequential loop      | One at a time | Rate-sensitive operations                |

**Complexity:**

- All approaches perform O(n) predicate operations.
- Concurrent approaches use O(n) Promise/result storage.
- Sequential approach uses O(k) output storage, excluding predicate internals.

**Senior-level interview scenario:**

Imagine checking eligibility for 10,000 employees using an API.

Would you send all 10,000 requests simultaneously?

Usually not. You would combine asynchronous filtering with the concurrency-limited worker pattern from question 8.

# **8. Implement a Promise-based task queue with concurrency control**

## **Problem understanding**

Imagine a system where multiple API requests or background jobs need to execute.

Requirements:

1. Accept multiple asynchronous tasks.
2. Execute only a limited number simultaneously.
3. Start another task when one finishes.
4. Return results in the original task order.
5. Handle task failures without preventing unrelated tasks from running.

### **Approach 1: Worker pool using Promise.all()**

```javascript
async function runTaskQueue(tasks, limit) {
    if (!Number.isInteger(limit) || limit < 1) {
        throw new RangeError("Invalid concurrency limit");
    }

    const results = new Array(tasks.length);
    let nextIndex = 0;

    async function worker() {
        while (true) {
            const index = nextIndex++;

            if (index >= tasks.length) {
                return;
            }

            try {
                results[index] = await tasks[index]();
            } catch (error) {
                results[index] = {
                    error: error.message
                };
            }
        }
    }

    const workerCount = Math.min(limit, tasks.length);

    await Promise.all(
        Array.from(
            { length: workerCount },
            () => worker()
        )
    );

    return results;
}
```

### **Example**

```javascript
const tasks = [
    () => Promise.resolve("Task 1 completed"),

    () => new Promise(resolve =>
        setTimeout(() => resolve("Task 2 completed"), 2000)
    ),

    () => Promise.resolve("Task 3 completed"),

    () => Promise.reject(new Error("Task 4 failed")),

    () => Promise.resolve("Task 5 completed")
];

async function main() {
    const results = await runTaskQueue(tasks, 2);

    console.log(results);
}

main();
```

Output:

```javascript
[
    "Task 1 completed",
    "Task 2 completed",
    "Task 3 completed",
    { error: "Task 4 failed" },
    "Task 5 completed"
]
```

### **How does the worker pool work?**

## **Task queue – concurrency limit 2**

**Pending tasks**

T1

T2

T3

T4

T5

**Worker 1**

# **T1**

Executes task

**Worker 2**

# **T2**

Executes task

When a worker finishes, it takes the next task.

**Next tasks**

T3

T4

T5

Maximum 2 active tasks

### **Approach 2: Reusable Promise task queue class**

This version provides an API for adding tasks and starting the queue.

```javascript
class TaskQueue {
    constructor(limit = 2) {
        if (!Number.isInteger(limit) || limit < 1) {
            throw new RangeError("Invalid concurrency limit");
        }

        this.limit = limit;
        this.tasks = [];
        this.running = 0;
    }

    add(task) {
        return new Promise((resolve, reject) => {
            this.tasks.push({
                task,
                resolve,
                reject
            });

            this.runNext();
        });
    }

    runNext() {
        while (
            this.running < this.limit &&
            this.tasks.length > 0
        ) {
            const item = this.tasks.shift();

            this.running++;

            Promise.resolve()
                .then(() => item.task())
                .then(item.resolve, item.reject)
                .finally(() => {
                    this.running--;
                    this.runNext();
                });
        }
    }
}
```

### **Example usage**

```javascript
const queue = new TaskQueue(2);

const task1 = queue.add(async () => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return "Task 1 completed";
});

const task2 = queue.add(async () => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    return "Task 2 completed";
});

const task3 = queue.add(async () => {
    return "Task 3 completed";
});

async function main() {
    const results = await Promise.all([
        task1,
        task2,
        task3
    ]);

    console.log(results);
}

main();
```

### **Difference between the two approaches**

| Feature                     | Worker pool                  | TaskQueue class                  |
| --------------------------- | ---------------------------- | -------------------------------- |
| Accepts fixed task list     | Yes                          | Yes                              |
| Dynamic task addition       | No                           | Yes                              |
| Concurrency limit           | Yes                          | Yes                              |
| Preserves result order      | Yes                          | Through individual task Promises |
| Handles individual failures | Example stores error results | Individual Promises reject       |
| Reusable queue              | Function-based               | Class-based                      |

**Complexity:**

- Each task is dequeued and executed once.
- Overall scheduling overhead is O(n), assuming efficient queue operations.
- Pending task storage is O(n) in the worst case.
- Active task count never exceeds the configured limit.

**Senior-level production considerations:**

1. Add retry logic for transient failures.
2. Add cancellation support using `AbortController`.
3. Add task timeouts.
4. Consider backpressure when tasks are submitted faster than they complete.
5. Consider queue priority for important tasks.
6. Add logging and monitoring for failures and execution duration.

# **Final comparison – All 8 problems**

| #   | Problem            | Main JavaScript concept    |
| --- | ------------------ | -------------------------- |
| 1   | map with thisArg   | `call()`, `this`           |
| 2   | filter with reduce | Accumulator, sparse arrays |
| 3   | reduceRight        | Reverse iteration          |
| 4   | flat               | Recursion, stack           |
| 5   | Group employees    | Reduce, Map                |
| 6   | Recursive flatten  | Recursion, accumulator     |
| 7   | Async filter       | Promise.all, async/await   |
| 8   | Promise task queue | Worker pool, concurrency   |

## **Senior React/JavaScript interview scenarios**

These concepts are especially useful in real application development:

- **API transformation:** Use `map()` to convert backend responses into UI-friendly objects.
- **Search and filtering:** Use `filter()` to display matching products, employees, or transactions.
- **Data aggregation:** Use `reduce()` to calculate dashboard totals.
- **Nested API responses:** Use recursion to normalize nested structures.
- **Concurrent API calls:** Use a concurrency-limited task queue to avoid overwhelming backend services.
- **Error handling:** Ensure one failed operation does not unintentionally stop unrelated processing.

## **Practice challenge**

**Knowledge check**

4 questions

**1. Which method preserves the original array while transforming every present element?**

map()

sort()

reverse()

**2. Which method skips empty slots in a sparse array?**

A normal indexed for loop

Native reduce()

A loop that reads every index

**3. What does Promise.all() preserve?**

Completion order

Input order

Random order

**4. How do you limit active asynchronous tasks to 3?**

Promise.all(tasks)

Use 3 workers

Use setTimeout only

Submit answers

**Next recommended topic:** JavaScript Promise interview problems – `Promise.all()`, `Promise.allSettled()`, `Promise.race()`, `Promise.any()`, and implementing your own versions.
