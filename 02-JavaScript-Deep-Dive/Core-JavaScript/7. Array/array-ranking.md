***copy array-ranking.md***

### Calculate the Ranking of a JavaScript Array

The ranking of an array is determined based on how each element compares to the others according to a provided comparator function (`compFn`). This ranking could be useful in scenarios like sorting algorithms, ranking items, or determining positions in a leaderboard.

In essence, for each element in the array, the ranking will tell you how many elements are smaller (or larger) based on the comparator function.

### Approach

1. **Comparator Function** (`compFn`):
   - The comparator function is a custom function you provide. It determines how the elements are compared. It could be a simple comparison (e.g., `a < b` or `a > b`), or something more complex, like comparing strings lexicographically with `localeCompare`.

2. **Mapping and Filtering**:
   - Use `Array.prototype.map()` to iterate over the array, and for each element, calculate its ranking based on how many elements are smaller (or larger) than it using `Array.prototype.filter()`.

3. **Formula**:
   - For each element `a`, count how many elements `b` satisfy the condition defined by `compFn(a, b)`. The ranking of element `a` will be 1 plus the count of elements that satisfy the condition (to account for the element itself).

### Code Implementation

```javascript
const ranking = (arr, compFn) =>
  arr.map(a => arr.filter(b => compFn(a, b)).length + 1);
```

### Explanation

- `arr.map(a => ...)` iterates over each element `a` of the array.
- `arr.filter(b => compFn(a, b))` counts how many elements `b` satisfy the comparator condition with `a`.
- The `+ 1` is added to include the element `a` itself in its ranking.

### Examples

#### 1. **Ranking Numbers**

```javascript
const ranking = (arr, compFn) =>
  arr.map(a => arr.filter(b => compFn(a, b)).length + 1);

console.log(ranking([8, 6, 9, 5], (a, b) => a < b));
// Output: [2, 3, 1, 4]
```

- In this case, we're using a simple comparator `a < b` which means we want to find how many elements are smaller than the current element.
- **Explanation**:
  - 8 is greater than 6, 5, and 9, so it's ranked 2.
  - 6 is greater than 5 and smaller than 8 and 9, so it's ranked 3.
  - 9 is greater than 8, 6, and 5, so it's ranked 1.
  - 5 is smaller than 8, 6, and 9, so it's ranked 4.

#### 2. **Ranking Strings Alphabetically**

```javascript
const ranking = (arr, compFn) =>
  arr.map(a => arr.filter(b => compFn(a, b)).length + 1);

console.log(ranking(['c', 'a', 'b', 'd'], (a, b) => a.localeCompare(b) > 0));
// Output: [3, 1, 2, 4]
```

- This uses `localeCompare` for string comparison. `a.localeCompare(b) > 0` checks if `a` is alphabetically greater than `b`.
- **Explanation**:
  - 'c' comes after 'a' and 'b' but before 'd', so it's ranked 3.
  - 'a' is the smallest, so it's ranked 1.
  - 'b' is ranked 2.
  - 'd' is the largest, so it's ranked 4.

---

### Performance Considerations

While this approach is straightforward, its time complexity can be high because for each element, we iterate over the entire array to filter and count. Specifically, the time complexity is **O(n²)**, where `n` is the length of the array.

- **Optimization**: If the array is large and performance is a concern, consider using sorting-based algorithms, such as sorting the array first, then using a single pass to assign rankings.

### Example: Using Sorting for Optimization

Here's a more optimized approach using sorting:

```javascript
const rankingOptimized = (arr, compFn) => {
  const sortedArr = [...arr].sort(compFn);
  return arr.map(a => sortedArr.indexOf(a) + 1);
};

console.log(rankingOptimized([8, 6, 9, 5], (a, b) => a < b));
// Output: [2, 3, 1, 4]

console.log(rankingOptimized(['c', 'a', 'b', 'd'], (a, b) => a.localeCompare(b) > 0));
// Output: [3, 1, 2, 4]
```

- This approach first sorts the array, then maps each element to its index in the sorted array, which gives the ranking.
- **Time Complexity**: Sorting the array takes **O(n log n)**, which is more efficient than the previous **O(n²)** approach.

---

### Conclusion

- **`map()` with `filter()`** is a simple and readable way to calculate rankings based on a comparator function, but it has performance drawbacks for larger arrays.
- For better performance, you can sort the array and then map the original array to its index in the sorted version to assign ranks.
- **Always choose the right algorithm** based on your data size and performance needs!

# **JavaScript: Calculate the Ranking of an Array**

Your basic `map()` + `filter()` approach is useful for understanding ranking logic. However, there are two important issues in your notes:

1. The explanation of the numeric example has a small mistake: `8` is ranked second because only `9` is greater than it.
2. The sorting-based optimization using `indexOf()` is not always correct when duplicate values exist, and its actual time complexity is **O(n²)** because `indexOf()` scans the sorted array for every element.

Let's explore the different approaches.

## **1. Understand the ranking requirement**

Given:

```javascript
const numbers = [8, 6, 9, 5];
```

We want to rank elements in descending order:

**Leaderboard**

**1**

## **9**

Top rank

**2**

## **8**

Rank 2

**3**

## **6**

Rank 3

**4**

## **5**

Rank 4

Original order:

```javascript
[8, 6, 9, 5]
```

Expected rankings:

```javascript
[2, 3, 1, 4]
```

The ranking of each element is:

\\[ rank(a)=1+\text{number of elements greater than }a \\]

## **2. Approach 1: Using map() and filter()**

```javascript
function ranking(arr, compFn) {
    return arr.map(a =>
        arr.filter(b => compFn(a, b)).length + 1
    );
}

const numbers = [8, 6, 9, 5];

console.log(
    ranking(numbers, (a, b) => a < b)
);

// [2, 3, 1, 4]
```

### **Dry run**

For `[8, 6, 9, 5]`:

| Current element | Elements greater than it | Rank |
| --------------- | ------------------------ | ---- |
| 8               | [9]                      | 2    |
| 6               | [8, 9]                   | 3    |
| 9               | []                       | 1    |
| 5               | [8, 6, 9]                | 4    |

**Complexity:**

- Time: O(n²)
- Auxiliary space: O(n) for the temporary filtered array, excluding the output.

This is easy to understand but not ideal for large arrays.

## **3. Approach 2: Using sorting and a Map (recommended)**

Instead of calling `indexOf()` repeatedly, sort the array once and create a lookup Map.

```javascript
function rankingOptimized(arr, compFn) {
    const sorted = [...arr].sort((a, b) =>
        compFn(a, b) ? -1 :
        compFn(b, a) ? 1 : 0
    );

    const rankMap = new Map();

    sorted.forEach((value, index) => {
        if (!rankMap.has(value)) {
            rankMap.set(value, index + 1);
        }
    });

    return arr.map(value => rankMap.get(value));
}

const numbers = [8, 6, 9, 5];

console.log(
    rankingOptimized(numbers, (a, b) => a > b)
);

// [2, 3, 1, 4]
```

This implementation uses the comparator to sort in descending order.

### **How it works**

Step 1: Sort the values.

```javascript
[9, 8, 6, 5]
```

Step 2: Create a ranking Map.

```javascript
Map {
    9 => 1,
    8 => 2,
    6 => 3,
    5 => 4
}
```

Step 3: Map the rankings back to the original order.

```javascript
[2, 3, 1, 4]
```

**Complexity:**

- Sorting: O(n log n)
- Creating Map: O(n) expected
- Looking up rankings: O(n) expected
- Total: O(n log n) expected.
- Extra space: O(n), excluding implementation-dependent sorting space.

**Important limitation:** This Map approach is suitable for primitive values or values with stable identity. For objects, use a ranking lookup keyed by a unique ID or preserve original indices.

## **4. Approach 3: Handle duplicate values correctly**

Consider:

```javascript
const numbers = [8, 6, 8, 5, 9];
```

There are multiple ranking strategies.

### **A. Competition ranking**

Equal values receive the same rank, and the next rank skips positions.

```javascript
[2, 4, 2, 5, 1]
```

Sorted order:

| Value | Rank |
| ----- | ---- |
| 9     | 1    |
| 8     | 2    |
| 8     | 2    |
| 6     | 4    |
| 5     | 5    |

### **B. Dense ranking**

Equal values receive the same rank, but the next distinct value receives the next consecutive rank.

```javascript
[2, 3, 2, 4, 1]
```

Sorted order:

| Value | Rank |
| ----- | ---- |
| 9     | 1    |
| 8     | 2    |
| 8     | 2    |
| 6     | 3    |
| 5     | 4    |

### **Implementation: Competition ranking**

```javascript
function competitionRanking(arr) {
    const sorted = [...arr].sort((a, b) => b - a);
    const rankMap = new Map();

    sorted.forEach((value, index) => {
        if (!rankMap.has(value)) {
            rankMap.set(value, index + 1);
        }
    });

    return arr.map(value => rankMap.get(value));
}

console.log(competitionRanking([8, 6, 8, 5, 9]));
// [2, 4, 2, 5, 1]
```

### **Implementation: Dense ranking**

```javascript
function denseRanking(arr) {
    const sorted = [...arr].sort((a, b) => b - a);
    const rankMap = new Map();

    let rank = 0;

    sorted.forEach(value => {
        if (!rankMap.has(value)) {
            rank++;
            rankMap.set(value, rank);
        }
    });

    return arr.map(value => rankMap.get(value));
}

console.log(denseRanking([8, 6, 8, 5, 9]));
// [2, 3, 2, 4, 1]
```

## **5. Approach 4: Ranking objects by salary**

This is a common real-world scenario for employee leaderboards.

```javascript
const employees = [
    { id: 1, name: "John", salary: 50000 },
    { id: 2, name: "David", salary: 70000 },
    { id: 3, name: "Smith", salary: 60000 },
    { id: 4, name: "Peter", salary: 90000 }
];
```

Expected result:

```javascript
[
    { id: 1, name: "John", salary: 50000, rank: 4 },
    { id: 2, name: "David", salary: 70000, rank: 2 },
    { id: 3, name: "Smith", salary: 60000, rank: 3 },
    { id: 4, name: "Peter", salary: 90000, rank: 1 }
]
```

### **Competition ranking implementation**

```javascript
function rankEmployees(employees) {
    const sorted = [...employees].sort(
        (a, b) => b.salary - a.salary
    );

    const rankMap = new Map();

    sorted.forEach((employee, index) => {
        if (!rankMap.has(employee.salary)) {
            rankMap.set(employee.salary, index + 1);
        }
    });

    return employees.map(employee => ({
        ...employee,
        rank: rankMap.get(employee.salary)
    }));
}

console.log(rankEmployees(employees));
```

Notice that we use:

```javascript
{ ...employee, rank: ... }
```

This avoids modifying the original employee objects.

## **6. Important edge cases**

| Input / scenario | Consideration                                 |
| ---------------- | --------------------------------------------- |
| Empty array      | Return `[]`                                   |
| Single element   | Rank is 1                                     |
| All equal values | All receive rank 1                            |
| Duplicate values | Decide competition or dense ranking           |
| Negative numbers | Both sorting and comparison should work       |
| Strings          | Define locale-aware comparison                |
| Objects          | Compare a selected property such as salary    |
| NaN              | Define how invalid numeric values should rank |

For strings, the comparator can use:

```javascript
(a, b) => a.localeCompare(b)
```

For numeric ascending order:

```javascript
(a, b) => a - b
```

For numeric descending order:

```javascript
(a, b) => b - a
```

## **7. Approach comparison**

| Approach                | Time complexity     | Duplicate handling       |
| ----------------------- | ------------------- | ------------------------ |
| `map()` + `filter()`    | O(n²)               | Depends on comparator    |
| Sort + `indexOf()`      | O(n²)               | First occurrence only    |
| Sort + Map              | O(n log n) expected | Can support tie rankings |
| Sort + dense rank       | O(n log n) expected | Dense ranking            |
| Sort + competition rank | O(n log n) expected | Competition ranking      |

**My recommendation:** In a senior JavaScript interview, first explain the simple O(n²) approach, then optimize using sorting and a Map. Clarify the duplicate-ranking requirement before implementing the optimized solution.

## **8. Senior-level interview follow-up questions**

1.Why is map() + filter() O(n²)?For each of n elements, filter scans up to n elements. Therefore, the total number of comparisons is proportional to n × n.

2.Why is sort() + indexOf() also O(n²)?Sorting costs O(n log n), but indexOf() costs O(n) and is called for every element, giving O(n²) overall.

3.What is the difference between dense ranking and competition ranking?Competition ranking skips positions after ties (1, 2, 2, 4). Dense ranking does not (1, 2, 2, 3).

4.How do you handle duplicate values using Map?Store a rank only the first time a value appears in sorted order. The selected index determines the tie-ranking strategy.

5.How would you rank employee objects by salary?Sort a copy by salary, create a lookup using salary or employee ID, then map the original array to new objects with rank properties.

6.Does sort() modify the original array?Yes. Use [...arr].sort() or arr.toSorted() to avoid modifying the original.

7.What if two employees have the same salary?Ask whether equal salaries should share a rank. Then implement competition or dense ranking as required.

8.How would you rank millions of records?Consider server-side ranking, database window functions, pagination, and indexing. Sorting millions of records in browser memory may be expensive.

**Key interview question to remember:** Before writing a ranking algorithm, always clarify how ties should be handled. That decision changes the implementation.
