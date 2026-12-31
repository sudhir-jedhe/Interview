# Approach 3: Multi-level comparator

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
