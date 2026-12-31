***array-stable-sort.md***

### Stable Sorting in JavaScript

The concept of **stable sorting** refers to sorting an array in such a way that equal elements retain their original relative order. For example, if you have a list of objects with the same value, their order should remain the same after sorting. This can be particularly important when sorting multiple times based on different criteria, where you want the previous sort order to be preserved when sorting by the new criterion.

In JavaScript, **`Array.prototype.sort()`** is not guaranteed to be stable in all environments (especially in older JavaScript engines). However, you can create your own stable sorting algorithm using custom logic.

### Stable Sort Implementation

The function `stableSort` that you provided uses a clever approach to ensure stability while sorting an array. Here's how it works:

```javascript
const stableSort = (arr, compare) =>
    arr
      .map((item, index) => ({ item, index }))  // Step 1: Create an array of objects, where each object contains the item and its original index
      .sort((a, b) => compare(a.item, b.item) || a.index - b.index)  // Step 2: Sort the array by item and use the original index to resolve ties
      .map(({ item }) => item);  // Step 3: Map the sorted array back to just the items
```

#### Explanation of Steps

1. **Map with Original Index**:
   - You create a new array where each element is an object with two properties: `item` (the original value of the element) and `index` (its original position in the array).

   Example:

   ```javascript
   const arr = [4, 3, 2, 1];
   arr.map((item, index) => ({ item, index }));
   // Result: [{ item: 4, index: 0 }, { item: 3, index: 1 }, { item: 2, index: 2 }, { item: 1, index: 3 }]
   ```

2. **Sort with Comparator**:
   - The `sort` function is applied to this new array of objects. It first sorts by the `item` values using the `compare` function you provide, and if two items are equal (`compare(a.item, b.item) === 0`), it uses their original indices to resolve the tie (`a.index - b.index`).

   This ensures that elements with the same value retain their original relative positions in the sorted array, making the sort **stable**.

3. **Map Back to Items**:
   - After sorting, you map the objects back to just their `item` property, effectively returning a sorted array of the original elements.

   Example:

   ```javascript
   [{ item: 4, index: 0 }, { item: 3, index: 1 }]
     .map(({ item }) => item); 
   // Result: [4, 3]
   ```

### Example with a Simple Array

```javascript
const arr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const stable = stableSort(arr, () => 0);
console.log(stable);  // Output: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
```

In this case, the `compare` function always returns `0`, which means the sort function has no preference for any particular order. As a result, the original order of the array is preserved, and the function returns the array as-is.

### Example with a Comparator

If you want to sort the array in ascending order, you can provide a comparator like this:

```javascript
const stable = stableSort(arr, (a, b) => a - b);
console.log(stable);  // Output: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
```

If the array has equal elements or you are sorting based on complex objects, the original order of those equal elements will be maintained.

---

### Why Use Stable Sort?

- **Multi-level sorting**: When you sort based on multiple criteria, stable sorting allows you to apply sorting one criterion at a time without disrupting the order of the previous sort.
  
  Example:

  ```javascript
  const students = [
    { name: 'Alice', grade: 85 },
    { name: 'Bob', grade: 85 },
    { name: 'Charlie', grade: 90 },
    { name: 'David', grade: 80 }
  ];

  // First, sort by grade (stable)
  const byGrade = stableSort(students, (a, b) => a.grade - b.grade);

  // Then, sort by name (stable)
  const byName = stableSort(byGrade, (a, b) => a.name.localeCompare(b.name));

  console.log(byName);
  ```

  Output:

  ```javascript
  [
    { name: 'David', grade: 80 },
    { name: 'Alice', grade: 85 },
    { name: 'Bob', grade: 85 },
    { name: 'Charlie', grade: 90 }
  ]
  ```

  In this case, `Alice` and `Bob` retain their relative positions in the sorted list because the sorting by grade was stable.

---

### Performance Considerations

- The **time complexity** of the `stableSort` function is dominated by the `sort()` function, which has a worst-case time complexity of **O(n log n)**, where `n` is the number of elements in the array.
- The **space complexity** is O(n) because of the additional space required to store the mapped objects with their original indices.

In practice, this approach works efficiently for many use-cases, but you should always profile performance if you are working with very large datasets.

# **JavaScript Stable Sorting – Interview Preparation**

Your implementation is correct. However, there is an important interview point: **JavaScript&#x20;**`Array.prototype.sort()`**&#x20;has been stable since ECMAScript 2019 (ES10).**

Modern JavaScript engines must preserve the relative order of elements when the comparator returns `0`.

Therefore, your custom implementation is useful for understanding stable sorting and supporting older environments, but it is not normally necessary in modern JavaScript.

## **1. Understanding stable vs unstable sorting**

Consider this array:

```javascript
const employees = [
    { name: "John", department: "IT" },
    { name: "Alice", department: "HR" },
    { name: "Bob", department: "IT" },
    { name: "David", department: "HR" }
];
```

Sort employees by department:

```javascript
const result = employees.toSorted((a, b) =>
    a.department.localeCompare(b.department)
);

console.log(result);
```

Output:

```javascript
[
    { name: "Alice", department: "HR" },
    { name: "David", department: "HR" },
    { name: "John", department: "IT" },
    { name: "Bob", department: "IT" }
]
```

Notice:

- Alice appears before David because that was their original order.
- John appears before Bob because that was their original order.

Both employees within each department retain their relative order.

Stable sorting

## **2. Your custom stableSort implementation**

Let's understand the implementation in more detail.

```javascript
function stableSort(arr, compare) {
    return arr
        .map((item, index) => ({
            item,
            index
        }))
        .sort((a, b) => {
            return compare(a.item, b.item) || a.index - b.index;
        })
        .map(({ item }) => item);
}
```

### **How does it work?**

Suppose:

```javascript
const arr = [
    { name: "John", age: 25 },
    { name: "Alice", age: 20 },
    { name: "Bob", age: 25 },
    { name: "David", age: 20 }
];
```

Sort by age:

```javascript
const result = stableSort(arr, (a, b) => a.age - b.age);
```

**Step 1: Add original indexes**

```javascript
[
    { item: { name: "John", age: 25 }, index: 0 },
    { item: { name: "Alice", age: 20 }, index: 1 },
    { item: { name: "Bob", age: 25 }, index: 2 },
    { item: { name: "David", age: 20 }, index: 3 }
]
```

**Step 2: Compare age first, original index second**

| Employee A | Employee B | Comparison    |
| ---------- | ---------- | ------------- |
| John (25)  | Alice (20) | Positive      |
| John (25)  | Bob (25)   | Index decides |
| Alice (20) | David (20) | Index decides |

**Step 3: Final result**

```javascript
[
    { name: "Alice", age: 20 },
    { name: "David", age: 20 },
    { name: "John", age: 25 },
    { name: "Bob", age: 25 }
]
```

The original order is preserved for equal ages.

## **3. Alternative approaches**

### **Approach 1: Native stable sort (recommended)**

Modern JavaScript already guarantees stability.

```javascript
const result = [...employees].sort((a, b) =>
    a.department.localeCompare(b.department)
);
```

Or use `toSorted()` to avoid mutating the original array:

```javascript
const result = employees.toSorted((a, b) =>
    a.department.localeCompare(b.department)
);
```

Complexity:

- Time: typically O(n log n); exact performance depends on the engine and input.
- Space: implementation-dependent.

### **Approach 2: Decorate-sort-undecorate (your approach)**

```javascript
function stableSort(arr, compare) {
    return arr
        .map((item, index) => ({ item, index }))
        .sort((a, b) =>
            compare(a.item, b.item) || a.index - b.index
        )
        .map(entry => entry.item);
}
```

Complexity:

- Time: O(n log n), assuming a well-behaved comparator.
- Extra space: O(n).

Useful when explicitly implementing stability independently of the runtime's sort guarantee.

### **Approach 3: Multi-level comparator**

Instead of sorting multiple times, combine all sorting criteria into one comparator.

```javascript
const students = [
    { name: "Alice", grade: 85 },
    { name: "Bob", grade: 85 },
    { name: "Charlie", grade: 90 },
    { name: "David", grade: 80 }
];

const result = students.toSorted((a, b) => {
    return (
        a.grade - b.grade ||
        a.name.localeCompare(b.name)
    );
});
```

This sorts by:

1. Grade ascending.
2. Name ascending when grades are equal.

**This is generally the clearest approach when all sorting criteria are known in advance.**

## **4. Important correction: Multi-level sorting in your notes**

Your original example says:

```javascript
// First sort by grade
const byGrade = stableSort(students, (a, b) =>
    a.grade - b.grade
);

// Then sort by name
const byName = stableSort(byGrade, (a, b) =>
    a.name.localeCompare(b.name)
);
```

The second sort makes name the primary criterion, not grade.

The final order is:

- David
- Alice
- Bob
- Charlie

Alice and Bob retain their original relative order because their names determine their order, but grade is no longer the primary sort criterion.

If your requirement is grade first and name second, use the combined comparator shown above.

Stable multi-pass sorting can also achieve this if you sort by the secondary criterion first and then the primary criterion:

```javascript
const result = students
    .toSorted((a, b) => a.name.localeCompare(b.name))
    .toSorted((a, b) => a.grade - b.grade);
```

The second sort is stable, so name ordering is preserved within equal grades.

## **5. Important interview edge cases**

**A. What happens when the comparator returns zero?**

```javascript
const numbers = [5, 3, 5, 2, 3];

const result = numbers.toSorted((a, b) => a - b);

console.log(result);
// [2, 3, 3, 5, 5]
```

Equal elements retain their original relative order.

**B. Does sort mutate the original array?**

```javascript
const arr = [3, 1, 2];

const result = arr.sort((a, b) => a - b);

console.log(arr);    // [1, 2, 3]
console.log(result); // [1, 2, 3]
console.log(arr === result); // true
```

`sort()` mutates the original array and returns the same array reference.

Use `toSorted()` or `[...arr].sort()` when immutability is required.

**C. What if the comparator is inconsistent?**

A comparator should provide consistent ordering. Avoid comparators that randomly return positive or negative values, mutate the array, or violate transitivity.

An inconsistent comparator can produce unpredictable results.

**D. Does stable sorting work with objects?**

Yes. Stability concerns the relative order of elements that compare equally, regardless of whether those elements are objects or primitives.

## **6. Real-world React scenario**

Imagine a product table where users can sort by price, but products with equal prices should retain their previous order.

```javascript
function ProductTable({ products, sortDirection }) {
    const sortedProducts = React.useMemo(() => {
        return products.toSorted((a, b) => {
            return sortDirection === "asc"
                ? a.price - b.price
                : b.price - a.price;
        });
    }, [products, sortDirection]);

    return (
        <table>
            <tbody>
                {sortedProducts.map(product => (
                    <tr key={product.id}>
                        <td>{product.name}</td>
                        <td>{product.price}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
```

Benefits:

- Original product array remains unchanged.
- Equal-price products retain relative order.
- `useMemo` can avoid recalculating when dependencies are unchanged.
- Stable IDs provide reliable React keys.

Note: `useMemo` is a performance optimization, not a correctness requirement.

## **7. Senior-level interview questions**

**Test your understanding**

10/10 answers

1\. What is stable sorting?

A sorting algorithm is stable if elements with equal sort keys retain their original relative order.

2\. Is JavaScript sort stable?

Yes. ECMAScript requires stable Array.prototype.sort() behavior since ES2019.

3\. What is the difference between sort() and toSorted()?

sort() mutates the original array; toSorted() returns a new sorted array.

4\. Why do we use original indexes in custom stable sorting?

They provide a deterministic tie-breaker that preserves original order when the main comparator returns zero.

5\. What is decorate-sort-undecorate?

A pattern that attaches metadata, sorts using it, and then removes the metadata. The original index is commonly used to guarantee stability.

6\. How do you sort by multiple fields?

Use a combined comparator with ||, placing the most important criterion first.

7\. Can stable sorting be used for database pagination?

It helps preserve equal-key ordering, but pagination also needs a deterministic unique tie-breaker, such as an ID, to avoid inconsistent page boundaries.

8\. Does stable sorting guarantee the same order across different API responses?

No. It preserves the order of equal elements within the input it receives. If input order changes, equal elements can also change order.

9\. What happens if the comparator returns NaN?

The sort comparison treats the resulting comparator value similarly to zero, so the elements are treated as equal for that comparison.

10\. What is the complexity of JavaScript sort?

The ECMAScript specification does not mandate a specific algorithm or complexity. O(n log n) is a common practical expectation.

Hide all answers

## **Final interview takeaway**

| Requirement               | Recommended approach           |
| ------------------------- | ------------------------------ |
| Normal sorting            | `toSorted()`                   |
| Stable sorting            | Native `sort()` / `toSorted()` |
| Custom stable sort        | Original index as tie-breaker  |
| Multiple sorting criteria | Combined comparator            |
| React state sorting       | `toSorted()`                   |
| Deterministic pagination  | Sort by field plus unique ID   |

**Most important:** Modern JavaScript sorting is already stable. In senior interviews, focus on comparator correctness, multi-field sorting, immutability, and deterministic ordering rather than assuming native sort is unstable.
