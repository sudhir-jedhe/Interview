# Approach 4 – Manual sorting using insertion sort

### **Approach 4 – Manual sorting using insertion sort**

Useful for understanding how sorting works internally, although not generally recommended for large arrays.

```javascript
function sortBy(arr, fn) {
  const result = [...arr];

  for (let i = 1; i < result.length; i++) {
    const current = result[i];
    const currentKey = fn(current);

    let j = i - 1;

    while (j >= 0 && fn(result[j]) > currentKey) {
      result[j + 1] = result[j];
      j--;
    }

    result[j + 1] = current;
  }

  return result;
}
```

Complexity:

- Best case: \\(O(n)\\)
- Average case: \\(O(n^2)\\)
- Worst case: \\(O(n^2)\\)
- Extra space: \\(O(n)\\) for the copied array.

## **5. Comparison of approaches**

| Approach         | Time complexity              | Callback calls | Mutates original? |
| ---------------- | ---------------------------- | -------------- | ----------------- |
| `slice().sort()` | \\(O(n\log n)\\) comparisons | Multiple       | No                |
| `toSorted()`     | \\(O(n\log n)\\) comparisons | Multiple       | No                |
| Precomputed keys | \\(O(n\log n)\\) comparisons | Exactly n      | No                |
| Native `sort()`  | \\(O(n\log n)\\) comparisons | Multiple       | Yes               |
| Insertion sort   | \\(O(n^2)\\) worst case      | Multiple       | No                |

The sorting algorithm's exact performance depends on the JavaScript engine and input. The table describes typical comparison-based sorting behavior.

**Important interview point:** The LeetCode problem guarantees unique callback return values. If that guarantee is removed, stable sorting or an original-index tie-breaker is needed to preserve the input order for equal keys.

## **6. Real-world React scenarios**

**Scenario 1: Sort a product list by price**

```javascript
const sortedProducts = products.toSorted(
  (a, b) => a.price - b.price
);
```

**Scenario 2: Sort employees by nested department information**

```javascript
const sortedEmployees = employees.toSorted(
  (a, b) => a.department.name.localeCompare(b.department.name)
);
```

**Scenario 3: Sort API results by calculated priority**

```javascript
const sortedTasks = sortBy(tasks, task =>
  task.priority * 10 + task.urgency
);
```

**React state warning:** Never directly call `products.sort()` on an array stored in React state. It mutates the existing array. Use `toSorted()` or copy first.

## **7. Edge cases to test**

| Test case                    | Expected behavior                              |
| ---------------------------- | ---------------------------------------------- |
| Empty array                  | Return `[]`.                                   |
| One element                  | Return unchanged element.                      |
| Already sorted array         | Preserve order.                                |
| Reverse-sorted array         | Sort ascending.                                |
| Duplicate callback keys      | Preserve original relative order.              |
| Negative numbers             | Sort correctly.                                |
| Decimal numbers              | Sort numerically.                              |
| Missing nested property      | Apply the defined missing-value policy.        |
| `null` intermediate property | Return `undefined` safely.                     |
| Original array               | Remain unchanged in immutable implementations. |

One important detail: subtraction is only a reliable comparator when the callback returns valid numbers. If it returns `NaN`, the comparator effectively behaves like a tie. The LeetCode problem guarantees numeric return values, so its standard solution can rely on that contract.

## **8. Senior JavaScript interview questions**

**Interview practice**

12/12 revealed

1.Why does sort() mutate the original array?

Array.prototype.sort() sorts the array in place and returns the same array reference. Use slice(), spread, or toSorted() when you need an immutable result.

2.Why do we use fn(a) - fn(b)?

The comparator returns a negative value when a's key is smaller, a positive value when it is larger, and zero when both keys are equal.

3.Why is the default sort incorrect for numbers?

Without a comparator, sort() converts values to strings and compares them lexicographically. For example, 100 can appear before 20.

4.What is the Schwartzian Transform?

It is a decorate-sort-undecorate technique: calculate each item's sort key once, sort the decorated items, and extract the original items.

5.When should you precompute sort keys?

When calculating the key is expensive or has side effects, because the comparator may evaluate an element many times.

6.What is a stable sort?

A stable sort preserves the original relative order of elements whose sort keys are equal. JavaScript sort has been stable since ECMAScript 2019.

7.How do you sort by a nested property such as user.address.city?

Split the path into segments and traverse the object safely, checking for null or undefined at each step.

8.What is wrong with using if (acc) during nested property traversal?

It treats valid falsy values such as 0, false, and an empty string as missing. Use acc == null instead.

9.How do you sort strings correctly?

Use localeCompare() or Intl.Collator instead of subtraction.

10.What is the difference between sort() and toSorted()?

sort() mutates and returns the original array. toSorted() returns a new sorted array without changing the original.

11.Can sort() be used for descending order?

Yes. Reverse the comparator, for example b.score - a.score, or negate the ascending comparator.

12.How would you implement sorting without the built-in sort()?

Use an algorithm such as insertion sort, merge sort, or quicksort. Choose based on input size, stability, and space requirements.

Hide all answers

## **9. Final interview takeaway**

Remember these three implementations:

```javascript
// 1. Sort by property
arr.slice().sort((a, b) => a.age - b.age);

// 2. Sort by nested property
arr.slice().sort((a, b) => a.user.age - b.user.age);

// 3. Sort by callback
arr.slice().sort((a, b) => fn(a) - fn(b));
```

For senior-level interviews, go one step further:

- Explain mutation versus immutability.
- Explain stable sorting.
- Know when to precompute expensive keys.
- Handle nested properties safely.
- Discuss missing values and mixed data types.
- Understand time and space complexity.

**My recommendation:** Master both the callback-based `sortBy(arr, fn)` and nested-property `sortBy(collection, "a.b.c")` implementations. They test different JavaScript skills and are both useful in real-world React applications.
