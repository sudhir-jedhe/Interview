***filterBy.md***

Here's an updated version of the `filterBy` function with additional enhancements for more flexible and complex filtering logic. This allows you to filter by properties, handle case-insensitive matches, or even support inequality filters (like greater than or less than).

```javascript
const filterBy = (propertyName, condition = 'equals', ignoreCase = false) => {
    return (propertyValue) => {
        return (dataArray) => {
            return dataArray.filter((item) => {
                let itemValue = item[propertyName];
                if (ignoreCase && typeof itemValue === 'string' && typeof propertyValue === 'string') {
                    itemValue = itemValue.toLowerCase();
                    propertyValue = propertyValue.toLowerCase();
                }

                switch (condition) {
                    case 'equals':
                        return itemValue === propertyValue;
                    case 'greaterThan':
                        return itemValue > propertyValue;
                    case 'lessThan':
                        return itemValue < propertyValue;
                    case 'includes':
                        return itemValue.includes(propertyValue);
                    default:
                        return itemValue === propertyValue;
                }
            });
        };
    };
};

// Sample mock data
const MOCK_DATA = [
    { id: 1, name: "John", email: "john@example.com", age: 25 },
    { id: 2, name: "Jane", email: "jane@example.com", age: 30 },
    { id: 3, name: "Michael", email: "michael@test.com", age: 35 },
    { id: 4, name: "Emma", email: "emma@example.com", age: 22 },
    { id: 5, name: "William", email: "william@example.com", age: 28 },
];

// Example usage:
const filterByName = filterBy("name");
const filterByAgeGreaterThan = filterBy("age", "greaterThan");
const filterByEmailIncludes = filterBy("email", "includes", true); // Case-insensitive

const filteredByName = filterByName("Michael")(MOCK_DATA);
const filteredByAge = filterByAgeGreaterThan(25)(MOCK_DATA);
const filteredByEmail = filterByEmailIncludes("example")(MOCK_DATA);

console.log("Filtered by name:", filteredByName);
console.log("Filtered by age (greater than 25):", filteredByAge);
console.log("Filtered by email (includes 'example'):", filteredByEmail);
```

### **Explanation of Updates:**

1. **Additional Arguments:**
   - `condition`: Defines the comparison type. It can be one of `'equals'`, `'greaterThan'`, `'lessThan'`, or `'includes'`. The default is `'equals'`.
   - `ignoreCase`: If set to `true`, the comparison will ignore case when comparing string values.

2. **Condition Handling:**
   - Depending on the `condition` provided, the filter logic is adjusted:
     - `'equals'`: Checks if the property value is equal to the provided value.
     - `'greaterThan'`: Checks if the property value is greater than the provided value (only for numbers).
     - `'lessThan'`: Checks if the property value is less than the provided value (only for numbers).
     - `'includes'`: Checks if the property value contains the provided substring (only for strings).

3. **Case Insensitivity:**
   - If `ignoreCase` is `true`, both the property value and the value to compare are converted to lowercase before comparison, making the filter case-insensitive.

### **Test Case Examples:**

- **Filtering by name (`equals` condition):**

    ```javascript
    const filteredByName = filterByName("Michael")(MOCK_DATA);
    console.log(filteredByName); // [{ id: 3, name: "Michael", email: "michael@test.com", age: 35 }]
    ```

- **Filtering by age (`greaterThan` condition):**

    ```javascript
    const filterByAgeGreaterThan = filterBy("age", "greaterThan");
    const filteredByAge = filterByAgeGreaterThan(25)(MOCK_DATA);
    console.log(filteredByAge); // [{ id: 2, name: "Jane", email: "jane@example.com", age: 30 }, { id: 3, name: "Michael", email: "michael@test.com", age: 35 }]
    ```

- **Filtering by email (`includes` condition, case-insensitive):**

    ```javascript
    const filterByEmailIncludes = filterBy("email", "includes", true); // Case-insensitive
    const filteredByEmail = filterByEmailIncludes("example")(MOCK_DATA);
    console.log(filteredByEmail); // All users with 'example' in their email address
    ```

### **Output:**

```javascript
Filtered by name: [ { id: 3, name: 'Michael', email: 'michael@test.com', age: 35 } ]
Filtered by age (greater than 25): [ { id: 2, name: 'Jane', email: 'jane@example.com', age: 30 }, { id: 3, name: 'Michael', email: 'michael@test.com', age: 35 } ]
Filtered by email (includes 'example'): [ { id: 1, name: 'John', email: 'john@example.com', age: 25 }, { id: 2, name: 'Jane', email: 'jane@example.com', age: 30 }, { id: 3, name: 'Michael', email: 'michael@test.com', age: 35 }, { id: 4, name: 'Emma', email: 'emma@example.com', age: 22 }, { id: 5, name: 'William', email: 'william@example.com', age: 28 } ]
```

This implementation is flexible and allows you to easily adjust the filter logic based on the specific condition or comparison type required.

************************

# `filterBy()`**&#x20;in JavaScript — Currying, Higher-Order Functions & Array Filtering**

Your `filterBy()` implementation is a good interview example because it combines several important JavaScript concepts:

1. Higher-order functions.
2. Currying and function chaining.
3. Closures.
4. Callback functions.
5. Array methods (`filter()`).
6. Conditional comparison logic.
7. Immutable data processing.

However, there are a few implementation issues worth correcting for a senior-level interview.

## **1. Understand the function signature**

Your implementation:

```javascript
const filterBy = (
  propertyName,
  condition = "equals",
  ignoreCase = false
) => {
  return (propertyValue) => {
    return (dataArray) => {
      return dataArray.filter((item) => {
        // Filtering logic
      });
    };
  };
};
```

Notice the three levels of function calls:

```javascript
filterBy("name")("Michael")(MOCK_DATA);
```

| Function call      | Responsibility                   |
| ------------------ | -------------------------------- |
| `filterBy("name")` | Selects the property to filter   |
| `("Michael")`      | Specifies the comparison value   |
| `(MOCK_DATA)`      | Executes the filtering operation |

This is an example of **currying**.

Instead of passing all arguments together:

```javascript
filterBy(MOCK_DATA, "name", "Michael");
```

We pass arguments through successive function calls.

## **2. Important concepts used**

### **A. Higher-order function**

A higher-order function is a function that either:

- Accepts another function as an argument.
- Returns another function.

Your `filterBy()` returns another function at each stage, so it is a higher-order function.

### **B. Closure**

The inner functions retain access to variables from their outer lexical scope.

For example:

```javascript
const filterBy = (propertyName) => {
  return (propertyValue) => {
    return (dataArray) => {
      return dataArray.filter(
        item => item[propertyName] === propertyValue
      );
    };
  };
};
```

The final function remembers:

- `propertyName`
- `propertyValue`

Even after the outer functions have finished executing.

### **C. Array filter method**

```javascript
dataArray.filter(item => item.age > 25);
```

`filter()` creates a new array containing elements for which the callback returns a truthy value.

It does not modify the original array.

## **3. Problems in the original implementation**

Your implementation works for the provided examples, but consider these edge cases.

| Issue                    | Explanation                                                                                 |
| ------------------------ | ------------------------------------------------------------------------------------------- |
| Mutating `propertyValue` | It is reassigned inside the filtering callback when case-insensitive comparison is enabled. |
| Missing property         | `item[propertyName]` may return `undefined`.                                                |
| Invalid `includes()`     | Calling `.includes()` on a number or undefined can throw an error.                          |
| Comparison type          | `greaterThan` and `lessThan` are not restricted to numbers, despite the explanation.        |
| Invalid condition        | Unknown conditions silently fall back to equality.                                          |
| Null items               | Accessing a property on a null item throws an error.                                        |

One particularly important point:

```javascript
if (ignoreCase) {
  propertyValue = propertyValue.toLowerCase();
}
```

This is unnecessary mutation. Normalize values into separate local variables instead.

## **4. Improved implementation**

Here is a more robust version suitable for interview discussion.

```javascript
const filterBy = (
  propertyName,
  condition = "equals",
  ignoreCase = false
) => {
  return (propertyValue) => {
    return (dataArray) => {
      if (!Array.isArray(dataArray)) {
        throw new TypeError("Expected an array");
      }

      const normalize = (value) => {
        if (ignoreCase && typeof value === "string") {
          return value.toLowerCase();
        }

        return value;
      };

      const expectedValue = normalize(propertyValue);

      return dataArray.filter((item) => {
        if (item === null || typeof item !== "object") {
          return false;
        }

        const actualValue = normalize(item[propertyName]);

        switch (condition) {
          case "equals":
            return actualValue === expectedValue;

          case "greaterThan":
            return (
              typeof actualValue === "number" &&
              typeof expectedValue === "number" &&
              actualValue > expectedValue
            );

          case "lessThan":
            return (
              typeof actualValue === "number" &&
              typeof expectedValue === "number" &&
              actualValue < expectedValue
            );

          case "includes":
            return (
              typeof actualValue === "string" &&
              typeof expectedValue === "string" &&
              actualValue.includes(expectedValue)
            );

          default:
            throw new Error(`Unsupported condition: ${condition}`);
        }
      });
    };
  };
};
```

### **Why is this better?**

- Does not mutate the original comparison value.
- Validates the input array.
- Handles null elements.
- Checks types before comparisons.
- Rejects unsupported conditions.
- Keeps filtering logic isolated inside the callback.

## **5. Complete execution example**

```javascript
const MOCK_DATA = [
  { id: 1, name: "John", email: "john@example.com", age: 25 },
  { id: 2, name: "Jane", email: "jane@example.com", age: 30 },
  { id: 3, name: "Michael", email: "michael@test.com", age: 35 },
  { id: 4, name: "Emma", email: "emma@example.com", age: 22 },
  { id: 5, name: "William", email: "william@example.com", age: 28 }
];

const filterByName = filterBy("name");

const filterByAge = filterBy("age", "greaterThan");

const filterByEmail = filterBy("email", "includes", true);

console.log(
  filterByName("Michael")(MOCK_DATA)
);

console.log(
  filterByAge(25)(MOCK_DATA)
);

console.log(
  filterByEmail("EXAMPLE")(MOCK_DATA)
);
```

Expected results

```javascript
// Name = Michael
[
  { id: 3, name: "Michael", email: "michael@test.com", age: 35 }
]

// Age > 25
[
  { id: 2, name: "Jane", email: "jane@example.com", age: 30 },
  { id: 3, name: "Michael", email: "michael@test.com", age: 35 },
  { id: 5, name: "William", email: "william@example.com", age: 28 }
]

// Email includes "EXAMPLE", case-insensitive
[
  { id: 1, name: "John", email: "john@example.com", age: 25 },
  { id: 2, name: "Jane", email: "jane@example.com", age: 30 },
  { id: 4, name: "Emma", email: "emma@example.com", age: 22 },
  { id: 5, name: "William", email: "william@example.com", age: 28 }
]
```

## **6. Real-world React application scenario**

Imagine you are developing an employee management dashboard.

You have an employee list and need to filter it by department, salary, and employee name.

```javascript
const employees = [
  { id: 1, name: "John", department: "IT", salary: 60000 },
  { id: 2, name: "Jane", department: "HR", salary: 45000 },
  { id: 3, name: "Michael", department: "IT", salary: 80000 },
  { id: 4, name: "Emma", department: "Finance", salary: 70000 }
];
```

You can reuse the same filtering utility:

```javascript
const itEmployees = filterBy("department")("IT")(employees);

const highSalaryEmployees =
  filterBy("salary", "greaterThan")(60000)(employees);

const employeesNamedJohn =
  filterBy("name", "includes", true)("john")(employees);
```

In React:

```javascript
import { useMemo, useState } from "react";

function EmployeeDashboard({ employees }) {
  const [department, setDepartment] = useState("IT");

  const filteredEmployees = useMemo(() => {
    return filterBy("department")(department)(employees);
  }, [employees, department]);

  return (
    <div>
      <select
        value={department}
        onChange={(event) => setDepartment(event.target.value)}
      >
        <option value="IT">IT</option>
        <option value="HR">HR</option>
        <option value="Finance">Finance</option>
      </select>

      {filteredEmployees.map(employee => (
        <div key={employee.id}>
          {employee.name} - {employee.department}
        </div>
      ))}
    </div>
  );
}
```

`useMemo()` avoids recalculating the filtered array when neither the employee data nor the selected department has changed.

## **7. Senior-level interview questions**

**Q1. Is&#x20;**`filterBy()`**&#x20;a higher-order function?**

Yes. It returns functions, which is one of the defining characteristics of a higher-order function.

**Q2. Is this currying or partial application?**

The implementation uses currying because it transforms a multi-argument operation into successive single-argument function calls.

It also enables partial application: you can create reusable specialized functions.

```javascript
const filterByName = filterBy("name");

const filterByAge = filterBy("age", "greaterThan");
```

**Q3. Does&#x20;**`filter()`**&#x20;mutate the original array?**

No. It creates a new shallow array. The objects inside the resulting array still reference the original objects.

**Q4. What is the time complexity?**

For an array containing `n` elements:

- Time complexity: O(n).
- Auxiliary space: O(n) for the resulting filtered array in the worst case.

**Q5. Why use&#x20;**`===`**&#x20;instead of&#x20;**`==`**?**

Strict equality avoids implicit type conversion and makes comparisons more predictable.

**Q6. How would you support multiple filtering conditions?**

You could extend the utility to accept a list of predicates and combine them using `every()` for AND logic or `some()` for OR logic.

For example:

```javascript
const filteredEmployees = employees.filter(
  employee =>
    employee.department === "IT" &&
    employee.salary > 60000
);
```

**Q7. How would you handle nested properties such as&#x20;**`employee.address.city`**?**

Use a property-path accessor rather than direct indexing:

```javascript
function getValue(object, path) {
  return path.split(".").reduce(
    (current, key) => current?.[key],
    object
  );
}

console.log(
  getValue(
    { address: { city: "Pune" } },
    "address.city"
  )
); // Pune
```

Then replace:

```javascript
item[propertyName]
```

with:

```javascript
getValue(item, propertyName)
```

## **8. Final revision**

| Concept               | What to remember                                  |
| --------------------- | ------------------------------------------------- |
| Currying              | Multiple function calls for successive arguments  |
| Higher-order function | Returns or accepts another function               |
| Closure               | Remembers outer-scope variables                   |
| `filter()`            | Returns a new array matching a condition          |
| `===`                 | Strict comparison                                 |
| `includes()`          | Checks whether a string or array contains a value |
| `useMemo()`           | Memoizes a calculated result in React             |
| Complexity            | O(n) time for one filtering pass                  |

**Interview takeaway:** The most important part of this problem is not simply writing `filter()`. It is designing a reusable filtering utility using closures and currying, while keeping the implementation predictable, type-safe, and reusable across different filtering scenarios.
