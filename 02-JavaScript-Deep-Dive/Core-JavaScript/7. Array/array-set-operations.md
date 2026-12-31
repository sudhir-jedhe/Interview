***array-set-operations.md***

### Set Operations in JavaScript

JavaScript `Set` objects provide a great way to work with collections of unique values. Using `Set`, we can easily implement a variety of **set operations** commonly seen in mathematics, such as **union**, **intersection**, **difference**, and **symmetric difference**. These operations are very useful for solving problems involving distinct elements, like finding common elements, excluding certain elements, or working with unique values in general.

Here’s how you can implement these operations in JavaScript:

---

### 1. **Union of Two Sets**

The **union** of two sets is a set containing all the unique elements from both sets. You can calculate this by combining the elements of both sets.

**Example**:

```javascript
const union = (a, b) => new Set([...a, ...b]);

const setA = new Set([1, 2, 3]);
const setB = new Set([4, 3, 2]);

console.log(union(setA, setB)); 
// Output: Set(4) { 1, 2, 3, 4 }
```

- **Explanation**: The union operation simply combines all elements from both sets, removing duplicates.

---

### 2. **Intersection of Two Sets**

The **intersection** of two sets is a set containing all elements that are common to both sets. You can find the intersection by filtering elements of one set that exist in the other set.

**Example**:

```javascript
const intersection = (a, b) => new Set([...a].filter(x => b.has(x)));

const setA = new Set([1, 2, 3]);
const setB = new Set([4, 3, 2]);

console.log(intersection(setA, setB)); 
// Output: Set(2) { 2, 3 }
```

- **Explanation**: The `filter` method iterates through the first set (`setA`) and includes only those elements that also exist in `setB`.

---

### 3. **Difference of Two Sets**

The **difference** of two sets is a set containing all elements that are in the first set but not in the second. To calculate this, filter out all elements in the first set that are also in the second.

**Example**:

```javascript
const difference = (a, b) => new Set([...a].filter(x => !b.has(x)));

const setA = new Set([1, 2, 3]);
const setB = new Set([4, 3, 2]);

console.log(difference(setA, setB)); 
// Output: Set(1) { 1 }
```

- **Explanation**: The `filter` method checks if an element in `setA` does **not** exist in `setB`, and only those elements are included in the result.

---

### 4. **Symmetric Difference of Two Sets**

The **symmetric difference** of two sets is a set containing all elements that are in either of the sets, but not in both. This can be calculated by getting the difference of each set with the other, and then calculating the union of the results.

**Example**:

```javascript
const symmetricDifference = (a, b) =>
  new Set([...[...a].filter(x => !b.has(x)), ...[...b].filter(x => !a.has(x))]);

const setA = new Set([1, 2, 3]);
const setB = new Set([4, 3, 2]);

console.log(symmetricDifference(setA, setB)); 
// Output: Set(2) { 1, 4 }
```

- **Explanation**: The `filter` method is used to find the elements that are unique to each set. Then, the union of those two results is computed.

---

### 5. **Application to Arrays**

You can easily apply these set operations to arrays by converting them to `Set` objects first and then applying the desired operation. You can also convert the result back into an array, if needed.

For example, to check if two arrays intersect, instead of calculating the full intersection, you can simply check if any element of the first array exists in the second array.

**Intersection Check Using Arrays**:

```javascript
const intersects = (a, b) => a.some(x => b.includes(x));

console.log(intersects(['a', 'b'], ['b', 'c'])); // true
console.log(intersects(['a', 'b'], ['c', 'd'])); // false
```

- **Explanation**: `Array.prototype.some()` checks if at least one element in `a` exists in `b`. It’s a more efficient way to check for intersection without needing to compute the entire set of common elements.

---

### Summary of Set Operations

| Operation                         | Method                                                                          | Example                                                                     |
| --------------------------------- | ------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| **Union**                         | `new Set([...a, ...b])`                                                         | `union(new Set([1, 2]), new Set([2, 3]))` → `Set(3) { 1, 2, 3 }`            |
| **Intersection**                  | `new Set([...a].filter(x => b.has(x)))`                                         | `intersection(new Set([1, 2]), new Set([2, 3]))` → `Set(1) { 2 }`           |
| **Difference**                    | `new Set([...a].filter(x => !b.has(x)))`                                        | `difference(new Set([1, 2]), new Set([2, 3]))` → `Set(1) { 1 }`             |
| **Symmetric Difference**          | `new Set([...[...a].filter(x => !b.has(x)), ...[...b].filter(x => !a.has(x))])` | `symmetricDifference(new Set([1, 2]), new Set([2, 3]))` → `Set(2) { 1, 3 }` |
| **Intersection Check for Arrays** | `a.some(x => b.includes(x))`                                                    | `intersects([1, 2], [2, 3])` → `true`                                       |

---

### Performance Considerations

- **Sets are optimized for uniqueness**: Operations like `has()` and `add()` are efficient (`O(1)` on average).
- **Array methods (like `.includes()`)** may be slower for large arrays, especially when the array size grows significantly. Consider converting large arrays to sets for faster lookups.

# **JavaScript Set Operations – Interview Preparation**

Your notes are correct overall. The implementations use the right JavaScript concepts, but there are some important performance considerations, edge cases, and alternative approaches worth understanding for a senior JavaScript interview.

## **1. Union**

**Definition:** All unique elements from both sets.

```javascript
function union(a, b) {
    return new Set([...a, ...b]);
}

const a = new Set([1, 2, 3]);
const b = new Set([3, 4, 5]);

console.log([...union(a, b)]);
// [1, 2, 3, 4, 5]
```

Alternative using a loop:

```javascript
function unionOptimized(a, b) {
    const result = new Set(a);

    for (const value of b) {
        result.add(value);
    }

    return result;
}
```

**Complexity:**

- Time: O(n + m) expected
- Space: O(n + m)

The loop version avoids creating the intermediate combined array.

## **2. Intersection**

**Definition:** Elements present in both sets.

```javascript
function intersection(a, b) {
    return new Set([...a].filter(value => b.has(value)));
}
```

Alternative: iterate over the smaller set.

```javascript
function intersectionOptimized(a, b) {
    const smaller = a.size <= b.size ? a : b;
    const larger = a.size <= b.size ? b : a;

    const result = new Set();

    for (const value of smaller) {
        if (larger.has(value)) {
            result.add(value);
        }
    }

    return result;
}
```

**Why is this better?**

If one set has 10 elements and another has 100,000 elements, iterating over the smaller set reduces unnecessary iterations.

**Complexity:**

- Time: O(min(n, m)) expected
- Space: O(min(n, m)) worst case for the result

## **3. Difference**

**Definition:** Elements present in A but absent in B.

```javascript
function difference(a, b) {
    return new Set([...a].filter(value => !b.has(value)));
}
```

Alternative:

```javascript
function differenceOptimized(a, b) {
    const result = new Set();

    for (const value of a) {
        if (!b.has(value)) {
            result.add(value);
        }
    }

    return result;
}
```

Example:

```javascript
const a = new Set([1, 2, 3, 4]);
const b = new Set([3, 4, 5]);

console.log([...difference(a, b)]);
// [1, 2]
```

Remember that difference is directional:

- `difference(A, B)` gives elements only in A.
- `difference(B, A)` gives elements only in B.

## **4. Symmetric Difference**

**Definition:** Elements present in either set, but not in both.

```javascript
function symmetricDifference(a, b) {
    const result = new Set();

    for (const value of a) {
        if (!b.has(value)) {
            result.add(value);
        }
    }

    for (const value of b) {
        if (!a.has(value)) {
            result.add(value);
        }
    }

    return result;
}

const a = new Set([1, 2, 3]);
const b = new Set([3, 4, 5]);

console.log([...symmetricDifference(a, b)]);
// [1, 2, 4, 5]
```

**Complexity:**

- Time: O(n + m) expected
- Space: O(n + m) worst case

This implementation avoids creating multiple intermediate arrays.

## **5. Check whether two arrays intersect**

Your original implementation:

```javascript
const intersects = (a, b) =>
    a.some(value => b.includes(value));
```

This works, but its worst-case time complexity is O(n × m).

Alternative using Set:

```javascript
function intersectsOptimized(a, b) {
    const setB = new Set(b);

    return a.some(value => setB.has(value));
}
```

**Complexity:**

| Approach                | Expected time | Extra space |
| ----------------------- | ------------- | ----------- |
| `some()` + `includes()` | O(n × m)      | O(1)        |
| Set lookup              | O(n + m)      | O(m)        |

The Set approach is generally preferable for larger arrays.

## **6. Important JavaScript Set behavior**

These are common interview traps.

### **A. Set uses SameValueZero equality**

```javascript
const values = new Set([NaN, NaN, 0, -0]);

console.log(values.size); // 2
console.log(values.has(NaN)); // true
```

- `NaN` is considered equal to `NaN`.
- `0` and `-0` are considered equal.
- Duplicate primitive values are removed.

### **B. Objects are compared by reference**

```javascript
const a = new Set([{ id: 1 }]);

console.log(a.has({ id: 1 }));
// false
```

Although the objects have identical properties, they are different references.

To compare objects by ID:

```javascript
function intersectionById(a, b) {
    const ids = new Set(b.map(item => item.id));

    return a.filter(item => ids.has(item.id));
}
```

### **C. Set preserves insertion order**

```javascript
const values = new Set([3, 1, 2, 3]);

console.log([...values]);
// [3, 1, 2]
```

The first occurrence determines the position.

### **D. Empty set behavior**

```javascript
const a = new Set();
const b = new Set([1, 2]);

console.log([...union(a, b)]); 
// [1, 2]

console.log([...intersection(a, b)]);
// []

console.log([...difference(a, b)]);
// []
```

## **7. ES2025 native Set methods**

Modern JavaScript also provides built-in mathematical Set methods in supporting runtimes.

| Native method              | Operation            |
| -------------------------- | -------------------- |
| `a.union(b)`               | Union                |
| `a.intersection(b)`        | Intersection         |
| `a.difference(b)`          | Difference           |
| `a.symmetricDifference(b)` | Symmetric difference |
| `a.isSubsetOf(b)`          | Subset check         |
| `a.isSupersetOf(b)`        | Superset check       |
| `a.isDisjointFrom(b)`      | No common elements   |

Example:

```javascript
const a = new Set([1, 2, 3]);
const b = new Set([3, 4, 5]);

console.log([...a.union(b)]);
// [1, 2, 3, 4, 5]

console.log([...a.intersection(b)]);
// [3]

console.log([...a.difference(b)]);
// [1, 2]

console.log([...a.symmetricDifference(b)]);
// [1, 2, 4, 5]
```

These methods return new sets and do not mutate the original sets. Check runtime compatibility before using them in production.

# **8. Senior React developer interview scenarios**

**Scenario 1: Compare two API responses and find newly added products.**

```javascript
function findNewProducts(oldProducts, newProducts) {
    const oldIds = new Set(oldProducts.map(p => p.id));

    return newProducts.filter(p => !oldIds.has(p.id));
}
```

**Scenario 2: Find products available in both warehouses.**

```javascript
function commonProducts(warehouseA, warehouseB) {
    const idsB = new Set(warehouseB.map(p => p.id));

    return warehouseA.filter(p => idsB.has(p.id));
}
```

**Scenario 3: Find removed products.**

```javascript
function findRemovedProducts(oldProducts, newProducts) {
    const newIds = new Set(newProducts.map(p => p.id));

    return oldProducts.filter(p => !newIds.has(p.id));
}
```

**Scenario 4: Prevent duplicate API-selected IDs.**

```javascript
const selectedIds = new Set();

function selectProduct(id) {
    selectedIds.add(id);
}

function deselectProduct(id) {
    selectedIds.delete(id);
}
```

In React, keep a Set in state immutably:

```javascript
const [selectedIds, setSelectedIds] = useState(() => new Set());

function toggleSelection(id) {
    setSelectedIds(previous => {
        const next = new Set(previous);

        if (next.has(id)) {
            next.delete(id);
        } else {
            next.add(id);
        }

        return next;
    });
}
```

Creating a new Set is important because React uses reference identity to detect state changes.

# **9. Advanced interview questions**

Try answering these without looking at the explanations.

**Interview practice**

10/10 revealed

1.What is the difference between Set and Array?

Set stores unique values and provides efficient membership checks. Array supports duplicates, indexing, and a wider range of positional operations.

2.Why is Set.has() generally faster than Array.includes() for large collections?

Set membership is expected O(1), while Array.includes() is O(n). Set creation itself costs O(n), so it is most useful when performing repeated lookups.

3.How does Set compare two objects?

By reference identity, not by comparing their properties.

4.What is the difference between difference(A, B) and symmetric difference?

Difference(A, B) returns values only in A. Symmetric difference returns values that occur in exactly one of A or B.

5.Does Set preserve insertion order?

Yes. Iteration follows insertion order; adding an existing value does not change its position.

6.How do you compare arrays of objects using Set?

Extract a stable unique key such as id into a Set, then compare membership. Set does not perform deep object equality.

7.What happens when you add NaN twice to a Set?

Only one NaN is stored because Set uses SameValueZero equality.

8.How do you find whether two large arrays have any common elements?

Build a Set from one array and iterate the other using some() and Set.has(). This takes expected O(n + m) time.

9.Does modifying an object after adding it to a Set affect membership?

The object remains in the Set because membership uses its reference, not its properties.

10.How do you implement subset checking?

Every element of A must exist in B: iterate A and check B.has(value).

Hide all answers

## **Final interview takeaway**

Remember these four things:

1. Use `Set` for uniqueness and fast membership checks.
2. Iterate over the smaller set for intersection.
3. Use stable IDs when comparing objects.
4. In React, create a new Set when updating Set-based state; never mutate the existing state object directly.

The most important practical optimization is replacing repeated `Array.includes()` lookups with a Set when the same collection is searched many times.
