# Approach 6 – Using reverse() – Why your version is wrong

### **Approach 6 – Using reverse() – Why your version is wrong**

Your original code:

```javascript
return arr.reverse().reverse();
```

Actually restores the original array.

Example:

```plaintext
Original:       [1, 2, 3, 4, 5]
After reverse:  [5, 4, 3, 2, 1]
After reverse:  [1, 2, 3, 4, 5]
```

It does not swap only the first and last elements.

## **3. What if the interviewer means random shuffle?**

There is an important difference:

- **Swap first and last:** Deterministically exchange two positions.
- **Shuffle array:** Randomly rearrange all elements.

For a proper random shuffle, use Fisher–Yates:

```javascript
function shuffleArray(arr) {
  const result = [...arr];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

console.log(shuffleArray([1, 2, 3, 4, 5]));
// Example: [3, 1, 5, 2, 4]
```

- Time: O(n).
- Extra space: O(n) for the copied array.
- Produces a uniformly random permutation under the usual assumptions of `Math.random()`.

## **4. Important edge cases**

| Input             | Result            |
| ----------------- | ----------------- |
| `[]`              | `[]`              |
| `[10]`            | `[10]`            |
| `[10, 20]`        | `[20, 10]`        |
| `[1, 2, 3]`       | `[3, 2, 1]`       |
| `[1, 2, 3, 4, 5]` | `[5, 2, 3, 4, 1]` |
| `["A", "B", "C"]` | `["C", "B", "A"]` |

### **Special case: Sparse arrays**

```javascript
const arr = [1, , 3];

console.log(arr.length); // 3
console.log(1 in arr);    // false
```

A normal assignment-based swap can turn a hole at either endpoint into an explicit `undefined` value. This matters only if preserving sparse-array structure is part of the requirement.

### **React scenario – Immutable state update**

When updating React state, avoid mutating the existing array.

```javascript
function swapItems(items) {
  if (items.length <= 1) return items;

  const result = [...items];

  const last = result.length - 1;

  [result[0], result[last]] =
    [result[last], result[0]];

  return result;
}

// Usage:
setItems(previousItems => swapItems(previousItems));
```

This creates a new array reference, allowing React to detect the state change.

## **5. Complexity comparison**

| Approach             | Time | Extra space    | Mutates original? |
| -------------------- | ---- | -------------- | ----------------- |
| Temporary variable   | O(1) | O(1)           | Yes               |
| Destructuring        | O(1) | O(1) auxiliary | Yes               |
| `shift()` + `pop()`  | O(n) | O(1) auxiliary | Yes               |
| `slice()` + swap     | O(n) | O(n)           | No                |
| `map()`              | O(n) | O(n)           | No                |
| Spread + slice       | O(n) | O(n)           | No                |
| Fisher–Yates shuffle | O(n) | O(n) with copy | No                |

## **6. Senior JavaScript interview questions**

**Interview practice**

12/12 revealed

1.What is the difference between swapping and shuffling?

Swapping exchanges specific positions. Shuffling randomly rearranges the elements.

2.What is the time complexity of swapping two array elements directly?

O(1) time and O(1) auxiliary space.

3.Why is destructuring useful for swapping?

It evaluates the right-hand values before assigning them, so a separate temporary variable is unnecessary.

4.Does destructuring create a temporary array?

The array literal on the right-hand side creates a temporary array, although the auxiliary space remains constant.

5.Why is shift() slower than direct index assignment?

shift() moves the remaining elements to fill the first position, requiring O(n) work.

6.How can you swap elements without modifying the original array?

Create a shallow copy using slice() or spread, then swap the two positions in the copy.

7.Why should React state arrays not be mutated directly?

React relies on state identity comparisons. Mutating an existing array can prevent the expected update from being detected.

8.What happens when the array is empty?

There are no first or last elements to swap, so return an empty array or the original array, depending on the function's contract.

9.What is the Fisher–Yates algorithm?

It iterates backward through an array and swaps each position with a randomly selected position from the unprocessed portion.

10.Why is reverse().reverse() not a valid first-last swap?

The second reverse restores the original order, so no net change occurs.

11.Does slice() create a deep copy?

No. It creates a shallow copy. Nested objects remain shared references.

12.What happens when you swap the endpoints of a sparse array?

Ordinary assignments can convert missing positions into explicit undefined properties. Preserving holes requires handling property presence separately.

Hide all answers

## **7. Final interview takeaway**

For a senior JavaScript interview, remember these three solutions:

```javascript
// 1. In-place swap: O(1)
[arr[0], arr[arr.length - 1]] =
  [arr[arr.length - 1], arr[0]];

// 2. Immutable swap: O(n)
const copy = [...arr];
[copy[0], copy[copy.length - 1]] =
  [copy[copy.length - 1], copy[0]];

// 3. Random shuffle: Fisher–Yates, O(n)
```

**Recommendation:** Use direct destructuring for an in-place swap and a copied array for immutable updates. Use Fisher–Yates only when the requirement is a genuinely random shuffle.
