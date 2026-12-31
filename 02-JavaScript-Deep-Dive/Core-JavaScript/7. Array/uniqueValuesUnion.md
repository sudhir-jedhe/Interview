***uniqueValuesUnion.md***

The code you've written already works well to extract unique values from an array of arrays using a `Set` to ensure uniqueness. Here's your original code with a clearer explanation and slight formatting improvements:

### Your Original Code

```javascript
function uniqueValues(arrays) {
  // Create a new Set object to store the unique values.
  const uniqueSet = new Set();

  // Iterate over each array and add its values to the Set object.
  for (const array of arrays) {
    for (const value of array) {
      uniqueSet.add(value); // Using Set to ensure uniqueness.
    }
  }

  // Convert the Set object back to an array and return it.
  return [...uniqueSet];
}

// Example usage:
const arrays = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

// Call the function to get unique values
const uniqueValuesArray = uniqueValues(arrays);

// Output the result to the console
console.log(uniqueValuesArray); // [1, 2, 3, 4, 5, 6, 7, 8, 9]
```

### How It Works

1. **Create a Set**:
   - `const uniqueSet = new Set();` creates a `Set`, which is a data structure that only stores unique values (duplicates are automatically removed).

2. **Iterate over Arrays**:
   - `for (const array of arrays)` loops over each sub-array in the input `arrays` array.
   - The nested `for (const value of array)` loops over each value inside the current array.
   - `uniqueSet.add(value)` adds the value to the `Set`. If the value already exists, it is ignored, thus ensuring uniqueness.

3. **Convert Set to Array**:
   - Once all values from all arrays are added to the `Set`, you convert the `Set` back into an array using `[...uniqueSet]`.

4. **Return the Result**:
   - The result is returned as a new array containing all unique values from the input arrays.

### Example Output

```javascript
const arrays = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

const uniqueValuesArray = uniqueValues(arrays);
console.log(uniqueValuesArray); // [1, 2, 3, 4, 5, 6, 7, 8, 9]
```

- **Explanation of Output**: The arrays provided are:

  ```javascript
  [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ];
  ```

  - The `Set` eliminates duplicates and gives us a final array with all the unique values:

  ```javascript
  [1, 2, 3, 4, 5, 6, 7, 8, 9];
  ```

### Example with Duplicates

If you add some duplicate values across the arrays, the code will still work as expected and only return unique values:

```javascript
const arraysWithDuplicates = [
  [1, 2, 3],
  [3, 4, 5],
  [5, 6, 7],
];

const uniqueValuesArrayWithDuplicates = uniqueValues(arraysWithDuplicates);
console.log(uniqueValuesArrayWithDuplicates); // [1, 2, 3, 4, 5, 6, 7]
```

This would output:

```javascript
[1, 2, 3, 4, 5, 6, 7];
```

This is because the `Set` automatically removes duplicates, such as `3` and `5`, leaving only unique values.

### Conclusion

Your original code is perfectly fine for removing duplicates from arrays. It ensures that only unique values are included in the result by leveraging the `Set` data structure, which inherently maintains uniqueness.

function uniqueValues(arrays) {
// Create a new Set object to store unique values.
const uniqueSet = new Set();

// Flatten the arrays and add their values to the Set object.
arrays.flat().forEach(value => uniqueSet.add(value));

// Convert the Set object back to an array and return it.
return [...uniqueSet];
}

// Example usage:
const arrays = [
[1, 2, 3],
[4, 5, 6],
[7, 8, 9],
];
const uniqueValuesArray = uniqueValues(arrays);

console.log(uniqueValuesArray); // [1, 2, 3, 4, 5, 6, 7, 8, 9]

Unique Values Union in JavaScript – Senior Developer Interview Notes
Your implementation is correct. It combines multiple arrays and returns unique values using JavaScript's Set.

There are several ways to solve this problem. Let's compare them, understand their trade-offs, and explore real-world interview scenarios.

1. Problem statement
Given an array of arrays, return a single array containing all unique values.

Input:
const arrays = [
    [1, 2, 3],
    [3, 4, 5],
    [5, 6, 7],
    [7, 8, 9]
];

Expected output:
[1, 2, 3, 4, 5, 6, 7, 8, 9]

Requirements:

- Combine all arrays.
- Remove duplicate values.
- Preserve the order of first occurrence.
- Return a new array without modifying the input.

2. Alternative approaches
Approach 1: Set with nested loops (recommended)
function uniqueValues(arrays) {
    const uniqueSet = new Set();

    for (const array of arrays) {
        for (const value of array) {
            uniqueSet.add(value);
        }
    }

    return [...uniqueSet];
}

Complexity:

- Time: \(O(N)\) expected.
- Space: \(O(U)\).
Where:
- N = total number of elements across all arrays.
- U = number of unique elements.
Why use it?
- No intermediate flattened array.
- Easy to read.
- Preserves insertion order.
- Works with large collections more efficiently than approaches that repeatedly search an output array.
Approach 2: Set with flat()
function uniqueValues(arrays) {
    return [...new Set(arrays.flat())];
}

Explanation:

1. flat() combines the nested arrays into one array.
2. new Set() removes duplicates.
3. Spread syntax converts the Set into an array.
Complexity:

- Time: \(O(N)\) expected.
- Space: \(O(N + U)\), including the flattened array.
This is the shortest and most readable solution for ordinary nested arrays.
Approach 3: reduce() with Set
function uniqueValues(arrays) {
    return [...arrays.reduce((set, array) => {
        array.forEach(value => set.add(value));
        return set;
    }, new Set())];
}

Advantages:

- Functional programming style.
- Avoids creating a flattened intermediate array.
- Useful when combining values with additional accumulation logic.
Approach 4: filter() with indexOf()
function uniqueValues(arrays) {
    const flattened = arrays.flat();

    return flattened.filter(
        (value, index) => flattened.indexOf(value) === index
    );
}

Complexity: \(O(N^2)\) in the general case.

Why is it slower?

For each element, indexOf() may scan the entire array to find its first occurrence.

Use this approach mainly for understanding array-based duplicate removal, not for large datasets.
Approach 5: Object-based uniqueness
function uniqueValues(arrays) {
    const seen = Object.create(null);
    const result = [];

    for (const array of arrays) {
        for (const value of array) {
            const key = String(value);

            if (!Object.hasOwn(seen, key)) {
                seen[key] = true;
                result.push(value);
            }
        }
    }

    return result;
}

Important limitation: This approach converts values into string keys. For example, numeric 1 and string "1" collide. It also does not correctly represent object identity.

For general JavaScript values, prefer Set.
3. Important JavaScript Set behavior
JavaScript Set uses SameValueZero equality.
const values = [
    1, 1,
    "1", "1",
    NaN, NaN,
    0, -0,
    true, true
];

console.log([...new Set(values)]);

Output:
[1, "1", NaN, 0, true]

Some important cases:
Values Set behavior
"1 and ""1""" Different
NaN and NaN Duplicate
0 and -0 Duplicate
null and undefined Different
Two identical object references Duplicate
Two separate objects with identical properties Different
Example with objects:
const a = { id: 1 };
const b = { id: 1 };

console.log([...new Set([a, b])].length); // 2

Because a and b are different object references.
4. Real-world scenario: Union of user permissions
Imagine three APIs return permissions from different sources:
const rolePermissions = [
    ["read", "write"],
    ["delete", "read"]
];

const departmentPermissions = [
    ["approve", "read"],
    ["export", "write"]
];

const userPermissions = [
    ["download", "export"]
];

Combine all permissions:
function getAllPermissions(...permissionGroups) {
    return [
        ...new Set(permissionGroups.flat())
    ];
}

const permissions = getAllPermissions(
    rolePermissions,
    departmentPermissions,
    userPermissions
);

console.log(permissions);

Output:
[
    "read",
    "write",
    "delete",
    "approve",
    "export",
    "download"
]

Production consideration: Combining permissions is not the same as authorizing access. Actual authorization should apply explicit policy rules, including deny rules and permission precedence.
5. Important variations interviewers may ask
Variation 1: Return unique values from two arrays
function union(arr1, arr2) {
    return [...new Set([...arr1, ...arr2])];
}

console.log(union([1, 2, 3], [3, 4, 5]));
// [1, 2, 3, 4, 5]

Variation 2: Find common values (intersection)
function intersection(arr1, arr2) {
    const secondSet = new Set(arr2);

    return [...new Set(arr1)].filter(value =>
        secondSet.has(value)
    );
}

console.log(intersection([1, 2, 3], [2, 3, 4]));
// [2, 3]

Variation 3: Find values present in only one array (symmetric difference)
function symmetricDifference(arr1, arr2) {
    const set1 = new Set(arr1);
    const set2 = new Set(arr2);

    return [
        ...arr1.filter(value => !set2.has(value)),
        ...arr2.filter(value => !set1.has(value))
    ].filter((value, index, array) =>
        array.indexOf(value) === index
    );
}

console.log(symmetricDifference([1, 2, 3], [3, 4, 5]));
// [1, 2, 4, 5]

This version is suitable for primitive values. A more efficient version can use two result Sets to avoid the final indexOf() scan.
Variation 4: Unique objects based on ID
function uniqueById(arrays) {
    const uniqueMap = new Map();

    for (const array of arrays) {
        for (const item of array) {
            if (!uniqueMap.has(item.id)) {
                uniqueMap.set(item.id, item);
            }
        }
    }

    return [...uniqueMap.values()];
}

const result = uniqueById([
    [{ id: 1, name: "John" }, { id: 2, name: "David" }],
    [{ id: 1, name: "John Updated" }, { id: 3, name: "Alex" }]
]);

console.log(result);

Output:
[
    { id: 1, name: "John" },
    { id: 2, name: "David" },
    { id: 3, name: "Alex" }
]

This implementation keeps the first object for each ID. To keep the latest object instead, remove the if condition and always call uniqueMap.set(item.id, item).
6. Edge cases to test
Input Expected result
[] []
[[], []] []
[[1, 1, 1]] [1]
[[1, 2], [2, 3]] [1, 2, 3]
[[null, undefined], [null]] [null, undefined]
[[NaN, NaN]] [NaN]
[[0, -0]] [0]
Note: These implementations assume the outer input and each inner collection are valid arrays.
7. Interview questions
15 senior interview questions
15/15 revealed

1. Why does Set remove duplicates?
Set stores unique values using SameValueZero equality.

2. Does Set preserve insertion order?
Yes. Iteration follows the order in which values were first inserted.

3. What is the difference between Set and Map?
Set stores unique values; Map stores key-value pairs with unique keys.

4. Why is flat() not always the best solution?
It creates an intermediate flattened array, which can consume additional memory.

5. What is the complexity of Set-based union?
Expected O(N) time and O(U) auxiliary space for nested iteration.

6. Why does Set treat NaN values as duplicates?
Set uses SameValueZero, which considers NaN equal to NaN.

7. Why are two identical objects not duplicates in Set?
Objects are compared by reference identity, not by their property contents.

8. How do you remove duplicate objects by ID?
Use a Map keyed by object ID.

9. How do you preserve the first occurrence?
Only insert a value when the Set or Map does not already contain it.

10. How do you preserve the latest occurrence?
For objects, repeatedly call Map.set(id, item), allowing later objects to replace earlier values.

11. What is the difference between union and intersection?
Union combines all distinct values; intersection returns values common to the collections.

12. Can you implement union without Set?
Yes, with an output array and includes(), but the worst-case time complexity is O(N²).

13. Does flat() recursively flatten all nested arrays?
No. flat() defaults to depth 1. Use flat(Infinity) for recursive flattening.

14. What happens if the arrays contain nested arrays?
flat() only flattens the requested depth. Set compares remaining nested arrays by reference.

15. How would you handle millions of records?
Use iterative Set-based processing, consider streaming/chunking, and avoid creating large intermediate arrays.

Hide all answers
8. Final comparison
Approach Time Extra space Recommendation
Nested loops + Set O(N) expected O(U) Best general solution
flat() + Set O(N) expected O(N + U) Most concise
reduce() + Set O(N) expected O(U) Functional style
filter() + indexOf() O(N²) O(N) Avoid for large arrays
Object-based tracking O(N) expected O(U) Limited to carefully normalized keys
Senior interview takeaway: Use Set for primitive-value uniqueness, Map for uniqueness based on a key such as object ID, and understand reference equality before claiming that two objects are duplicates.
