### Understanding `Array.prototype.map()` vs. `Array.prototype.forEach()`

`Array.prototype.map()` and `Array.prototype.forEach()` are both very commonly used methods in JavaScript, and while they seem similar at first glance, they serve different purposes and behave differently.

#### 1. **`Array.prototype.map()`**

- **Purpose**: `map()` is used to **transform** an array. It applies the provided callback function to each element of the array and returns a **new array** with the results.
- **Return Value**: It **returns a new array**.
- **Use case**: When you want to create a new array where each element is the result of applying a transformation function to each item in the original array.

#### Example

```javascript
const numbers = [1, 2, 3, 4, 5];

const doubledNumbers = numbers.map(num => num * 2);
// Returns: [2, 4, 6, 8, 10]
console.log(doubledNumbers);
```

In this example, `map()` doubles each number in the `numbers` array and returns a new array of the transformed values.

---

#### 2. **`Array.prototype.forEach()`**

- **Purpose**: `forEach()` is used to **iterate** over the array and **perform** a side-effect or action (e.g., logging, modifying a variable outside the array).
- **Return Value**: It **does not return anything** (returns `undefined`).
- **Use case**: When you need to perform some action on each element but do not need to create a new array with the results.

#### Example

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.forEach(num => console.log(num * 2));
// Output: 2, 4, 6, 8, 10
```

In this example, `forEach()` iterates through the array and logs each doubled number, but it doesn't return anything. It's used when we just need to perform an action (like logging) but don't need a new array.

---

### Key Differences

| Feature                         | `Array.prototype.map()`             | `Array.prototype.forEach()`                     |
| ------------------------------- | ----------------------------------- | ----------------------------------------------- |
| **Return Value**                | A new array with transformed values | `undefined` (doesn't return a value)            |
| **Purpose**                     | To **transform** the array          | To **iterate** over the array for side-effects  |
| **Modifies the Original Array** | No, it creates a new array          | No, it doesn't modify the original array        |
| **Usage**                       | When you want to create a new array | When you want to perform an action on each item |
| **Break/Return Support**        | No way to break/return early        | No way to break/return early                    |

---

### Which One to Use?

- **Use `map()`** when you want to transform the data and create a new array based on the original array.
- **Use `forEach()`** when you just need to perform some action on each element (such as logging, updating external variables, etc.), but do not need to return a new array.

---

### Example: Use Case for `map()` vs `forEach()`

1. **Transforming Data (`map()`):**
   If you're trying to apply some transformation to the array, such as doubling all values, you should use `map()` because it returns a new array.

   ```javascript
   const numbers = [1, 2, 3, 4, 5];
   const doubledNumbers = numbers.map(num => num * 2);
   console.log(doubledNumbers); // [2, 4, 6, 8, 10]
   ```

2. **Logging Data (`forEach()`):**
   If you only need to log each element or perform an action like sending data to a server, use `forEach()`.

   ```javascript
   const numbers = [1, 2, 3, 4, 5];
   numbers.forEach(num => console.log(num * 2)); 
   // Output: 2, 4, 6, 8, 10
   ```

### **Performance Consideration:**

- In most cases, both `map()` and `forEach()` are sufficient, but the humble `for` loop might still be more efficient in certain cases, especially if you need to break out of the loop early. For example, you can't break out of a `map()` or `forEach()` early, whereas you can with a `for` loop.

#### Example

```javascript
const numbers = [1, 2, 3, 4, 5];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] === 3) break; // You can break early
  console.log(numbers[i]);
}
```

### Conclusion

- Use `map()` when you need to **transform** and return a new array.
- Use `forEach()` when you need to **perform actions** on the elements of an array (such as logging or updating an external variable), but don't need a new array.

*********************

# **JavaScript: **`map()`** vs **`forEach()`

Your notes are correct. Both methods iterate over array elements, but their main difference is their **intended purpose and return value**.

Let's strengthen this topic with practical examples, internal behavior, React use cases, and senior-level interview questions.

## **1. Understanding the difference**

map()

**Transform data**

# **New array**

Returns transformed values.

```javascript
const result = [1, 2, 3].map(
  n => n * 2
);
// [2, 4, 6]
```

forEach()

**Perform actions**

# **undefined**

Returns no useful result.

```javascript
const result = [1, 2, 3].forEach(
  n => console.log(n)
);
// undefined
```

### **Key differences**

| Feature            | map()                          | forEach()                  |
| ------------------ | ------------------------------ | -------------------------- |
| Purpose            | Transform                      | Execute action             |
| Return value       | New array                      | `undefined`                |
| Original array     | Not modified automatically     | Not modified automatically |
| Callback arguments | value, index, array            | value, index, array        |
| Chainable          | Yes                            | No (normally)              |
| Break / continue   | No                             | No                         |
| Async callbacks    | Returns array of promises      | Does not wait for promises |
| Sparse arrays      | Skips holes and preserves them | Skips holes                |

**Important:** Neither method automatically prevents mutations inside its callback. You can mutate objects or the original array explicitly.

## **2. Practical examples**

### **Example 1: Transform employee data using map()**

```javascript
const employees = [
    { id: 1, name: "John", salary: 50000 },
    { id: 2, name: "David", salary: 60000 },
    { id: 3, name: "Smith", salary: 70000 }
];

const employeeNames = employees.map(employee => employee.name);

console.log(employeeNames);

// ["John", "David", "Smith"]
```

Use `map()` when you want to create a new representation of existing data.

### **Example 2: Calculate total salary using forEach()**

```javascript
const employees = [
    { id: 1, salary: 50000 },
    { id: 2, salary: 60000 },
    { id: 3, salary: 70000 }
];

let totalSalary = 0;

employees.forEach(employee => {
    totalSalary += employee.salary;
});

console.log(totalSalary);
// 180000
```

Here, you are performing an operation rather than transforming the array.

**Alternative:** `reduce()` is more suitable for calculating an accumulated result.

```javascript
const totalSalary = employees.reduce(
    (total, employee) => total + employee.salary,
    0
);
```

### **Example 3: React rendering**

This is one of the most common real-world uses of `map()`.

```javascript
function EmployeeList({ employees }) {
    return (
        <ul>
            {employees.map(employee => (
                <li key={employee.id}>
                    {employee.name}
                </li>
            ))}
        </ul>
    );
}
```

Why use `map()`?

React needs an array of elements to render a collection of components.

Using `forEach()` here would return `undefined`, so it would not produce the list of JSX elements.

### **Example 4: Logging API response using forEach()**

```javascript
const users = [
    { id: 1, name: "John" },
    { id: 2, name: "David" }
];

users.forEach(user => {
    console.log(`User: ${user.name}`);
});
```

## **3. Important advanced interview scenarios**

### **Scenario 1: What happens if you forget to return inside map()?**

```javascript
const numbers = [1, 2, 3];

const result = numbers.map(num => {
    num * 2;
});

console.log(result);
```

Output

```javascript
[undefined, undefined, undefined]
```

Why?

Because curly braces require an explicit `return`.

Correct implementation:

```javascript
const result = numbers.map(num => {
    return num * 2;
});
```

Or:

```javascript
const result = numbers.map(num => num * 2);
```

### **Scenario 2: Can you break out of map() or forEach()?**

No. Neither supports `break` or `continue` directly.

Use a `for...of` loop when you need early termination.

```javascript
const numbers = [1, 2, 3, 4, 5];

for (const num of numbers) {
    if (num === 3) {
        break;
    }

    console.log(num);
}

// 1
// 2
```

Alternative:

- `some()` for stopping when a condition becomes true.
- `every()` for stopping when a condition becomes false.
- `find()` for retrieving the first matching item.

### **Scenario 3: What happens when using async with map()?**

```javascript
const numbers = [1, 2, 3];

const result = numbers.map(async num => {
    return num * 2;
});

console.log(result);
```

Output: an array of Promises, not `[2, 4, 6]`.

To get the resolved values:

```javascript
const result = await Promise.all(
    numbers.map(async num => num * 2)
);

console.log(result);
// [2, 4, 6]
```

`Promise.all()` preserves the input order of results.

### **Scenario 4: Does forEach() wait for async operations?**

No.

```javascript
async function processNumbers() {
    const numbers = [1, 2, 3];

    numbers.forEach(async num => {
        await someAsyncOperation(num);
        console.log(num);
    });

    console.log("Completed");
}
```

`Completed` can appear before the asynchronous callbacks finish.

For sequential processing:

```javascript
async function processNumbers() {
    for (const num of [1, 2, 3]) {
        await someAsyncOperation(num);
        console.log(num);
    }

    console.log("Completed");
}
```

For concurrent processing:

```javascript
async function processNumbers() {
    await Promise.all(
        [1, 2, 3].map(num => someAsyncOperation(num))
    );

    console.log("Completed");
}
```

### **Scenario 5: Does map() modify nested objects?**

```javascript
const users = [
    { id: 1, name: "John" },
    { id: 2, name: "David" }
];

const result = users.map(user => {
    user.active = true;
    return user;
});
```

Yes, this modifies the original objects because `map()` creates a new array but does not deep-clone objects.

Immutable alternative:

```javascript
const result = users.map(user => ({
    ...user,
    active: true
}));
```

This creates new objects and a new array.

## **4. Performance comparison**

For an array of n elements:

| Operation | Time complexity | Additional space             |
| --------- | --------------- | ---------------------------- |
| map()     | O(n)            | O(n)                         |
| forEach() | O(n)            | O(1) if no extra allocations |
| for loop  | O(n)            | O(1) if no extra allocations |
| reduce()  | O(n)            | Depends on accumulator       |

Performance differences between `map()`, `forEach()`, and loops depend on the JavaScript engine, callback, and workload. Avoid claiming one is always faster without benchmarking.

## **5. Senior React interview questions**

1.Can map() return undefined values?Yes. If the callback does not explicitly return a value, that position in the result array contains undefined.2.Why can't we use forEach() directly to render React lists?forEach() always returns undefined. React needs the callback's resulting array of JSX elements, which map() provides.3.Does map() perform a deep copy?No. It creates a new array but preserves references to existing objects unless you explicitly create new objects.4.Can we use break inside forEach()?No. Use a for loop or for...of when you need break. some(), every(), and find() also support short-circuiting.5.What happens if a callback throws an error?The error propagates and iteration stops. Remaining elements are not processed unless you catch errors inside the callback.6.What is the difference between map() and flatMap()?map() returns one callback result per visited element. flatMap() additionally flattens the returned values by one level.7.Does map() skip empty slots?Yes. It skips sparse-array holes and preserves corresponding holes in the resulting array.8.How do you process async tasks sequentially?Use for...of with await. Do not use forEach(async ...) when you need to wait for all operations.9.How do you process async tasks concurrently?Use Promise.all(array.map(async callback)). Use a concurrency-limited worker pool when the number of tasks is large.10.When would you use reduce() instead of map()?Use reduce() when you need to accumulate values into one result, such as a sum, grouped object, Map, or aggregated data.

## **6. Practical coding challenges**

Try these as senior JavaScript interview exercises:

1. Convert an array of employees into an array of employee names using `map()`.
2. Calculate the total salary using `forEach()` and `reduce()`.
3. Implement your own `map()` function without using the built-in method.
4. Implement your own `forEach()` function.
5. Convert an array of objects into a lookup object using `map()` and `reduce()`.
6. Execute API requests sequentially and concurrently using async functions.
7. Find the first employee whose salary exceeds a given value without using `forEach()`.
8. Explain why `map()` can cause unnecessary memory allocation when its returned array is unused.

**Senior-level takeaway:** Use `map()` for transformation, `forEach()` for side effects, `reduce()` for accumulation, and `for...of` when you need explicit control over iteration or asynchronous execution.

# **JavaScript: 8 Practical Coding Challenges – **`map()`** vs **`forEach()`

Let's solve all 8 problems with code, explanations, alternative approaches, dry runs, and time/space complexity.

## **Common employee dataset**

We will reuse this dataset for the first five problems.

```javascript
const employees = [
    { id: 101, name: "John", department: "IT", salary: 50000 },
    { id: 102, name: "David", department: "HR", salary: 60000 },
    { id: 103, name: "Smith", department: "IT", salary: 70000 },
    { id: 104, name: "Peter", department: "Finance", salary: 80000 }
];
```

## **1. Convert an array of employees into an array of employee names using **`map()`

<details><summary>Show Expected Output</summary>


```javascript
["John", "David", "Smith", "Peter"]
```


</details>

### **Approach 1: Using map()**

```javascript
function getEmployeeNames(employees) {
    return employees.map(employee => employee.name);
}

console.log(getEmployeeNames(employees));
```

**Explanation:**

1. `map()` iterates over every employee.
2. Extracts the `name` property.
3. Creates a new array containing employee names.
4. Original employee array remains unchanged.

### **Approach 2: Using forEach()**

```javascript
function getEmployeeNames(employees) {
    const names = [];

    employees.forEach(employee => {
        names.push(employee.name);
    });

    return names;
}
```

### **Approach 3: Using for...of**

```javascript
function getEmployeeNames(employees) {
    const names = [];

    for (const employee of employees) {
        names.push(employee.name);
    }

    return names;
}
```

**Complexity:**

| Approach  | Time | Extra space |
| --------- | ---- | ----------- |
| map()     | O(n) | O(n)        |
| forEach() | O(n) | O(n)        |
| for...of  | O(n) | O(n)        |

**Interview takeaway:** `map()` is the cleanest choice because the requirement is to transform one array into another.

## **2. Calculate total salary using **`forEach()`** and **`reduce()`

<details><summary>Show Expected Output</summary>


```javascript
260000
```


</details>

### **Approach 1: Using forEach()**

```javascript
function calculateTotalSalary(employees) {
    let totalSalary = 0;

    employees.forEach(employee => {
        totalSalary += employee.salary;
    });

    return totalSalary;
}

console.log(calculateTotalSalary(employees));
// 260000
```

**Dry run:**

| Employee | Salary | Running total |
| -------- | ------ | ------------- |
| John     | 50,000 | 50,000        |
| David    | 60,000 | 110,000       |
| Smith    | 70,000 | 180,000       |
| Peter    | 80,000 | 260,000       |

### **Approach 2: Using reduce()**

```javascript
function calculateTotalSalary(employees) {
    return employees.reduce((total, employee) => {
        return total + employee.salary;
    }, 0);
}

console.log(calculateTotalSalary(employees));
// 260000
```

### **Approach 3: Using a for loop**

```javascript
function calculateTotalSalary(employees) {
    let total = 0;

    for (let i = 0; i < employees.length; i++) {
        total += employees[i].salary;
    }

    return total;
}
```

**Complexity:** All three approaches take O(n) time and O(1) auxiliary space.

**Interview takeaway:**

- `forEach()` is suitable for side effects and external accumulation.
- `reduce()` is generally more expressive when the objective is to produce an accumulated result.

## **3. Implement your own **`map()`** without using the built-in method**

**Requirement:** Create a custom map function that:

- Accepts an array and callback.
- Passes value, index, and original array to the callback.
- Returns a new array.
- Does not modify the original array.
- Preserves sparse-array holes like native `map()`.

### **Approach 1: Using a for loop**

```javascript
function customMap(arr, callback, thisArg) {
    if (!Array.isArray(arr)) {
        throw new TypeError("Expected an array");
    }

    if (typeof callback !== "function") {
        throw new TypeError("Callback must be a function");
    }

    const result = new Array(arr.length);

    for (let i = 0; i < arr.length; i++) {
        if (i in arr) {
            result[i] = callback.call(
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

**Example:**

```javascript
const numbers = [10, 20, 30];

const result = customMap(numbers, (num, index) => {
    return num * 2 + index;
});

console.log(result);
// [20, 41, 62]
```

### **Dry run**

For input `[10, 20, 30]`:

| Index | Value | Calculation | Result |
| ----- | ----- | ----------- | ------ |
| 0     | 10    | 10 × 2 + 0  | 20     |
| 1     | 20    | 20 × 2 + 1  | 41     |
| 2     | 30    | 30 × 2 + 2  | 62     |

### **Why do we check **`i in arr`**?**

Consider:

```javascript
const numbers = [10, , 30];

const result = customMap(numbers, num => num * 2);

console.log(result);
// [20, empty, 60]

console.log(1 in result);
// false
```

Native `map()` skips empty slots and preserves the holes.

A simple loop without the `i in arr` check would process the hole as `undefined`.

### **Approach 2: Using a while loop**

```javascript
function customMap(arr, callback) {
    const result = new Array(arr.length);
    let index = 0;

    while (index < arr.length) {
        if (index in arr) {
            result[index] = callback(
                arr[index],
                index,
                arr
            );
        }

        index++;
    }

    return result;
}
```

**Complexity:** O(n) time and O(n) space for the output array.

## **4. Implement your own **`forEach()`** function**

**Requirement:**

- Iterate over array elements.
- Execute the callback.
- Pass value, index, and original array.
- Return `undefined`.
- Skip sparse-array holes.

### **Approach 1: Using a for loop**

```javascript
function customForEach(arr, callback, thisArg) {
    if (!Array.isArray(arr)) {
        throw new TypeError("Expected an array");
    }

    if (typeof callback !== "function") {
        throw new TypeError("Callback must be a function");
    }

    for (let i = 0; i < arr.length; i++) {
        if (i in arr) {
            callback.call(
                thisArg,
                arr[i],
                i,
                arr
            );
        }
    }
}
```

**Example:**

```javascript
const numbers = [10, 20, 30];

const result = customForEach(numbers, (num, index) => {
    console.log(`Index: ${index}, Value: ${num}`);
});

console.log(result);
// undefined
```

Output:

```plaintext
Index: 0, Value: 10
Index: 1, Value: 20
Index: 2, Value: 30
```

### **Approach 2: Using while loop**

```javascript
function customForEach(arr, callback) {
    let index = 0;

    while (index < arr.length) {
        if (index in arr) {
            callback(arr[index], index, arr);
        }

        index++;
    }
}
```

### **Important interview difference**

```javascript
const numbers = [1, 2, 3];

const mapResult = numbers.map(num => num * 2);
const forEachResult = numbers.forEach(num => num * 2);

console.log(mapResult);      // [2, 4, 6]
console.log(forEachResult);  // undefined
```

**Complexity:** O(n) time and O(1) auxiliary space.

## **5. Convert an array of objects into a lookup object using **`map()`** and **`reduce()`

**Input:**

```javascript
const employees = [
    { id: 101, name: "John", department: "IT" },
    { id: 102, name: "David", department: "HR" },
    { id: 103, name: "Smith", department: "IT" }
];
```

<details><summary>Show Expected Output</summary>


```javascript
{
    101: { id: 101, name: "John", department: "IT" },
    102: { id: 102, name: "David", department: "HR" },
    103: { id: 103, name: "Smith", department: "IT" }
}
```


</details>

### **Approach 1: Using reduce() — recommended**

```javascript
function convertToLookup(employees) {
    return employees.reduce((lookup, employee) => {
        lookup[employee.id] = employee;

        return lookup;
    }, {});
}

const lookup = convertToLookup(employees);

console.log(lookup[102]);
// { id: 102, name: "David", department: "HR" }
```

### **Approach 2: Using map() and Object.fromEntries()**

```javascript
function convertToLookup(employees) {
    return Object.fromEntries(
        employees.map(employee => [
            employee.id,
            employee
        ])
    );
}
```

**Explanation:**

1. `map()` creates key-value pairs.
2. `Object.fromEntries()` converts those pairs into an object.

### **Approach 3: Using forEach()**

```javascript
function convertToLookup(employees) {
    const lookup = {};

    employees.forEach(employee => {
        lookup[employee.id] = employee;
    });

    return lookup;
}
```

### **Complexity**

| Approach              | Time | Extra space |
| --------------------- | ---- | ----------- |
| reduce()              | O(n) | O(n)        |
| map() + fromEntries() | O(n) | O(n)        |
| forEach()             | O(n) | O(n)        |

**Senior-level consideration:** If IDs can be arbitrary strings, including special object property names, or if you need non-string keys, consider using a `Map`.

```javascript
const employeeMap = new Map(
    employees.map(employee => [employee.id, employee])
);

console.log(employeeMap.get(102));
```

## **6. Execute API requests sequentially and concurrently**

Imagine we need to fetch three employee records from an API.

```javascript
const urls = [
    "/api/employees/101",
    "/api/employees/102",
    "/api/employees/103"
];
```

For the examples below, assume `fetchEmployee()` is an asynchronous function that returns the employee data.

```javascript
async function fetchEmployee(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    return response.json();
}
```

### **Approach 1: Sequential execution using for...of**

```javascript
async function fetchSequentially(urls) {
    const results = [];

    for (const url of urls) {
        const employee = await fetchEmployee(url);

        results.push(employee);
    }

    return results;
}

const employees = await fetchSequentially(urls);
console.log(employees);
```

**Execution flow:**

Sequential

**Request 1** – Wait for response

**Request 2** – Wait for response

**Request 3** – Wait for response

All completed

If each request takes approximately one second, total time is approximately three seconds, excluding overhead.

### **Approach 2: Concurrent execution using Promise.all()**

```javascript
async function fetchConcurrently(urls) {
    const promises = urls.map(url => fetchEmployee(url));

    return await Promise.all(promises);
}

const employees = await fetchConcurrently(urls);

console.log(employees);
```

**Execution flow:**

Concurrent

**Request 1**

Running

**Request 2**

Running

**Request 3**

Running

Promise.all() waits for all

If requests each take approximately one second and run concurrently, total time is approximately one second, excluding overhead.

### **Approach 3: Concurrent execution with individual error handling**

One failed request causes `Promise.all()` to reject. If you want to retain successful results even when some requests fail, use `Promise.allSettled()`.

```javascript
async function fetchWithErrorHandling(urls) {
    const results = await Promise.allSettled(
        urls.map(url => fetchEmployee(url))
    );

    return results.map((result, index) => {
        if (result.status === "fulfilled") {
            return {
                url: urls[index],
                data: result.value,
                error: null
            };
        }

        return {
            url: urls[index],
            data: null,
            error: result.reason.message
        };
    });
}
```

### **Comparison**

| Feature        | Sequential                      | Concurrent                 |
| -------------- | ------------------------------- | -------------------------- |
| Technique      | `for...of` + await              | `Promise.all()`            |
| Execution      | One after another               | Overlapping                |
| Performance    | Slower for independent requests | Usually faster             |
| Error handling | Stops at first uncaught error   | Rejects on first rejection |
| Result order   | Input order                     | Input order                |

**When to use which?**

- Sequential: when request B depends on the result of request A, or when requests must happen in order.
- Concurrent: when requests are independent.
- Promise.allSettled: when you need every request's outcome, whether successful or failed.

## **7. Find the first employee whose salary exceeds a given value without using forEach()**

**Requirement:** Find the first employee earning more than ₹60,000.

Expected output:

```javascript
{ id: 103, name: "Smith", department: "IT", salary: 70000 }
```

### **Approach 1: Using find() — recommended**

```javascript
function findEmployee(employees, salaryLimit) {
    return employees.find(
        employee => employee.salary > salaryLimit
    );
}

console.log(findEmployee(employees, 60000));
```

`find()` stops immediately after finding the first matching employee.

### **Approach 2: Using for...of**

```javascript
function findEmployee(employees, salaryLimit) {
    for (const employee of employees) {
        if (employee.salary > salaryLimit) {
            return employee;
        }
    }

    return undefined;
}
```

### **Approach 3: Using findIndex()**

```javascript
function findEmployee(employees, salaryLimit) {
    const index = employees.findIndex(
        employee => employee.salary > salaryLimit
    );

    return index === -1 ? undefined : employees[index];
}
```

### **Approach 4: Using filter()**

```javascript
function findEmployee(employees, salaryLimit) {
    return employees.filter(
        employee => employee.salary > salaryLimit
    )[0];
}
```

This works, but it processes all matching employees instead of stopping at the first one.

**Complexity:**

| Approach    | Time            | Extra space |
| ----------- | --------------- | ----------- |
| find()      | O(n) worst case | O(1)        |
| for...of    | O(n) worst case | O(1)        |
| findIndex() | O(n) worst case | O(1)        |
| filter()[0] | O(n)            | O(k)        |

Here, k is the number of matching employees.

**Interview takeaway:** `find()` is the best semantic choice when you need only the first matching element.

## **8. Why can map() cause unnecessary memory allocation when its returned array is unused?**

Consider this example:

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.map(num => {
    console.log(num);
});
```

What is happening?

1. `map()` iterates over all elements.
2. The callback executes for each element.
3. A new array is allocated.
4. The callback results are stored in that array.
5. We never use the returned array.

This creates unnecessary work and allocation.

### **Better approach: Use forEach()**

```javascript
numbers.forEach(num => {
    console.log(num);
});
```

Here, we only need to execute an action, so `forEach()` is more appropriate.

### **Another example**

**Unnecessary map():**

```javascript
const employees = [
    { id: 1, salary: 50000 },
    { id: 2, salary: 60000 },
    { id: 3, salary: 70000 }
];

employees.map(employee => {
    console.log(employee.salary);
});
```

**Better forEach():**

```javascript
employees.forEach(employee => {
    console.log(employee.salary);
});
```

### **Performance comparison**

| Operation                   | map()           | forEach() |
| --------------------------- | --------------- | --------- |
| Iteration                   | O(n)            | O(n)      |
| Creates result array        | Yes             | No        |
| Stores callback results     | Yes             | No        |
| Suitable for transformation | Yes             | No        |
| Suitable for side effects   | Not recommended | Yes       |

**Senior-level interview answer:**

"`map()` creates a new array to store the callback results. If I don't need those results, using `map()` creates unnecessary allocation and potentially increases garbage collection pressure. I would use `forEach()` for side effects or a loop when I need more control over execution."

# **9. Final interview revision**

| Requirement                                 | Best method            |
| ------------------------------------------- | ---------------------- |
| Transform employee data                     | `map()`                |
| Calculate total salary                      | `reduce()`             |
| Execute an operation on every element       | `forEach()`            |
| Implement custom transformation             | `for` loop             |
| Build lookup object                         | `reduce()`             |
| Execute API calls sequentially              | `for...of` + `await`   |
| Execute independent API calls concurrently  | `Promise.all()`        |
| Keep successful and failed request outcomes | `Promise.allSettled()` |
| Find first matching employee                | `find()`               |
| Find matching employee index                | `findIndex()`          |
| Break early from iteration                  | `for...of` / `for`     |

## **10. Test your understanding**

**JavaScript coding quiz**

0/8 answered

**1. Which method returns a new array?**

forEach()

map()

Both

Neither

**2. What does forEach() return?**

New array

Original array

undefined

Promise

**3. Which method is best for finding the first matching employee?**

map()

filter()

find()

forEach()

**4. How do you execute independent API requests concurrently?**

forEach(async ...)

Promise.all()

Sequential for loop

reduce()

**5. Which method is appropriate for calculating total salary?**

map()

reduce()

find()

some()

**6. What happens if you use map() without returning from a block-bodied callback?**

Original values are returned

undefined values are returned

An error is thrown

The array is empty

**7. Which approach avoids allocating an unused mapped array?**

map()

flatMap()

forEach()

filter()

**8. Which approach processes asynchronous tasks sequentially?**

Promise.all()

for...of with await

map(async ...)

forEach(async ...)

Submit answers
