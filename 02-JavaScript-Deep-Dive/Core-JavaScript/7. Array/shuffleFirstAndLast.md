***shuffleFirstAndLast.md***

To shuffle the first and last elements of an array in JavaScript, you can swap the first and last elements directly. Here's an example:

### Example Code

```javascript
function shuffleFirstAndLast(arr) {
  if (arr.length <= 1) return arr; // If the array has 1 or fewer elements, no swap is needed

  // Swap the first and last elements
  let temp = arr[0];
  arr[0] = arr[arr.length - 1];
  arr[arr.length - 1] = temp;

  return arr;
}

// Example usage:
const array = [1, 2, 3, 4, 5];
console.log(shuffleFirstAndLast(array)); // Output: [5, 2, 3, 4, 1]
```

### Explanation

- **Step 1**: We check if the array has one or fewer elements. If that's the case, we return the array as it is because swapping doesn't make sense for a single element or an empty array.
- **Step 2**: We store the first element in a temporary variable (`temp`).
- **Step 3**: We assign the last element to the first position (`arr[0] = arr[arr.length - 1]`).
- **Step 4**: We assign the stored first element to the last position (`arr[arr.length - 1] = temp`).

This simple swap modifies the original array by switching the first and last elements.

### Edge Cases

- **Empty array**: The function returns the same array (empty array) since there's no element to swap.
- **Single element array**: No swap is performed, and the same array is returned.

Yes, there are alternative ways to swap the first and last elements of an array in JavaScript. Below are a few more approaches:

### 1. Using Destructuring Assignment

You can use JavaScript's destructuring assignment to swap the first and last elements of the array.

```javascript
function shuffleFirstAndLast(arr) {
  if (arr.length <= 1) return arr; // No swap needed for arrays with 0 or 1 element

  // Destructuring assignment to swap first and last elements
  [arr[0], arr[arr.length - 1]] = [arr[arr.length - 1], arr[0]];

  return arr;
}

// Example usage:
const array = [1, 2, 3, 4, 5];
console.log(shuffleFirstAndLast(array)); // Output: [5, 2, 3, 4, 1]
```

### Explanation

- **Destructuring** allows you to assign the first and last elements of the array to each other in one line, swapping them directly.

---

### 2. Using Array Methods (Pop & Unshift)

You can manipulate the array using `pop()` and `unshift()` to remove the last and first elements, then add them back in reverse order.

```javascript
function shuffleFirstAndLast(arr) {
  if (arr.length <= 1) return arr; // No swap needed for arrays with 0 or 1 element

  // Remove first and last elements using pop() and shift()
  let first = arr.shift();
  let last = arr.pop();

  // Add them back in reversed order
  arr.unshift(last);
  arr.push(first);

  return arr;
}

// Example usage:
const array = [1, 2, 3, 4, 5];
console.log(shuffleFirstAndLast(array)); // Output: [5, 2, 3, 4, 1]
```

### Explanation

- **`shift()`** removes the first element of the array.
- **`pop()`** removes the last element of the array.
- **`unshift()`** adds the last element back at the beginning of the array.
- **`push()`** adds the first element back to the end of the array.

---

### 3. Using a Temporary Array for Immutability

If you prefer not to mutate the original array, you can create a new array where the first and last elements are swapped.

```javascript
function shuffleFirstAndLast(arr) {
  if (arr.length <= 1) return arr; // No swap needed for arrays with 0 or 1 element

  // Create a new array with swapped first and last elements
  const [first, ...middle] = arr;
  const last = arr[arr.length - 1];
  return [last, ...middle.slice(0, -1), first];
}

// Example usage:
const array = [1, 2, 3, 4, 5];
console.log(shuffleFirstAndLast(array)); // Output: [5, 2, 3, 4, 1]
```

### Explanation

- **Destructuring** allows you to separate the first element (`first`) and the rest of the array (`middle`).
- We take the last element of the original array, and then use `slice` to combine the last element and the first element into a new array, ensuring immutability.

---

### 4. Using `reverse()` (with Caution)

This method is a bit unconventional and not typically used for swapping first and last elements, but you can reverse the entire array and then reverse it again. However, this approach changes the entire array order and should be used with caution.

```javascript
function shuffleFirstAndLast(arr) {
  if (arr.length <= 1) return arr; // No swap needed for arrays with 0 or 1 element

  return arr.reverse().reverse();
}

// Example usage:
const array = [1, 2, 3, 4, 5];
console.log(shuffleFirstAndLast(array)); // Output: [5, 2, 3, 4, 1]
```

### Explanation

- **Reversing** the array twice can technically "swap" the first and last elements but reverses the whole array, so it's not ideal for cases where you want to maintain the original order of the elements besides swapping the first and last.

---

### Conclusion

- **Destructuring** and **array methods (`shift()`, `pop()`, `unshift()`, and `push()`)** provide clean, direct, and easy-to-understand solutions for swapping the first and last elements.
- If you want to avoid mutating the original array, **creating a new array** is the best option.

# `shuffleFirstAndLast.md`**&#x20;– Swap First and Last Elements in JavaScript**

Your basic swapping implementation is correct. However, there are two important corrections:

1. Your function performs a **swap**, not a random shuffle. A shuffle usually means rearranging elements randomly.
2. Your `reverse().reverse()` alternative is incorrect for this task. Reversing twice restores the original array; it does not swap only the first and last elements.

Let's review the approaches, complexity, and interview variations.

## **1. Recommended approach – Temporary variable**

Best for in-place swapping

```javascript
function swapFirstAndLast(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("Expected an array");
  }

  if (arr.length <= 1) {
    return arr;
  }

  const lastIndex = arr.length - 1;

  const temp = arr[0];
  arr[0] = arr[lastIndex];
  arr[lastIndex] = temp;

  return arr;
}

const arr = [1, 2, 3, 4, 5];

console.log(swapFirstAndLast(arr));
// [5, 2, 3, 4, 1]

console.log(arr);
// [5, 2, 3, 4, 1]
```

### **How it works**

Initial array:

```plaintext
[1, 2, 3, 4, 5]
```

Step 1: Store the first element.

```javascript
temp = 1;
```

Step 2: Move the last element to the first position.

```javascript
arr[0] = 5;
```

Step 3: Move the stored first element to the last position.

```javascript
arr[4] = 1;
```

Final array:

```plaintext
[5, 2, 3, 4, 1]
```

**Complexity:**

- Time: O(1)
- Extra space: O(1)
- Mutates original array.

## **2. Alternative approaches**

### **Approach 1 – Destructuring assignment**

This is the cleanest syntax for swapping two positions.

```javascript
function swapFirstAndLast(arr) {
  if (arr.length <= 1) return arr;

  const lastIndex = arr.length - 1;

  [arr[0], arr[lastIndex]] =
    [arr[lastIndex], arr[0]];

  return arr;
}

console.log(swapFirstAndLast([1, 2, 3, 4, 5]));
// [5, 2, 3, 4, 1]
```

JavaScript evaluates the right-hand side before assigning the left-hand side, so no temporary variable is needed in your code.

- Time: O(1)
- Extra space: O(1) auxiliary, ignoring the small temporary array used by the destructuring expression.
- Mutates original array.

### **Approach 2 – Using pop(), shift(), unshift(), and push()**

Your original alternative works, but the explanation should say that it uses `shift()` and `pop()`, not `pop()` and `unshift()` for removal.

```javascript
function swapFirstAndLast(arr) {
  if (arr.length <= 1) return arr;

  const first = arr.shift();
  const last = arr.pop();

  arr.unshift(last);
  arr.push(first);

  return arr;
}

console.log(swapFirstAndLast([1, 2, 3, 4, 5]));
// [5, 2, 3, 4, 1]
```

**Complexity:**

- Time: O(n), because `shift()` and `unshift()` move array elements.
- Extra space: O(1) auxiliary.
- Mutates original array.

This is less efficient than direct index swapping.

### **Approach 3 – Immutable approach using slice()**

If you don't want to modify the original array:

```javascript
function swapFirstAndLast(arr) {
  if (arr.length <= 1) return [...arr];

  const result = arr.slice();

  const lastIndex = result.length - 1;

  [result[0], result[lastIndex]] =
    [result[lastIndex], result[0]];

  return result;
}

const original = [1, 2, 3, 4, 5];

const result = swapFirstAndLast(original);

console.log(result);
// [5, 2, 3, 4, 1]

console.log(original);
// [1, 2, 3, 4, 5]
```

- Time: O(n), because copying the array takes O(n).
- Extra space: O(n).
- Does not mutate original array.

### **Approach 4 – Using map()**

```javascript
function swapFirstAndLast(arr) {
  return arr.map((value, index) => {
    if (index === 0) {
      return arr[arr.length - 1];
    }

    if (index === arr.length - 1) {
      return arr[0];
    }

    return value;
  });
}

console.log(swapFirstAndLast([1, 2, 3, 4, 5]));
// [5, 2, 3, 4, 1]
```

- Time: O(n).
- Extra space: O(n) for the output array.
- Does not mutate original array.
- Preserves sparse array holes in the mapped output.

### **Approach 5 – Using spread and slice()**

Your original immutable approach is also valid:

```javascript
function swapFirstAndLast(arr) {
  if (arr.length <= 1) return [...arr];

  const [first, ...middle] = arr;
  const last = arr[arr.length - 1];

  return [
    last,
    ...middle.slice(0, -1),
    first
  ];
}

console.log(swapFirstAndLast([1, 2, 3, 4, 5]));
// [5, 2, 3, 4, 1]
```

- Time: O(n).
- Extra space: O(n).
- Does not mutate the original.

For performance and readability, the `slice()` copy followed by destructuring is generally easier to maintain.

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
