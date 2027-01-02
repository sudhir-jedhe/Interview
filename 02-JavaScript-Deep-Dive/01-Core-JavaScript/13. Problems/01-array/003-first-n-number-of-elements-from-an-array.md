# **Get First N Number of Elements from an Array in JavaScript**

Your examples demonstrate four approaches to extract the first `n` elements from an array:

1. Using `slice()`
2. Using a `for` loop
3. Using `splice()`
4. Using `filter()`

Let's understand each approach, its internal behavior, complexity, and interview edge cases.

## **1. Problem statement**

Given an array and a number `n`, return the first `n` elements from the array.

**Input:**

```javascript
const numbers = [1, 2, 3, 4, 5, 6];
const elementCount = 3;
```

**Output:**

```javascript
[1, 2, 3];
```

**Explanation:** Extract the first three elements without including the remaining elements.

## **2. Approach 1: Using&#x20;**`slice()`

Recommended

```javascript
const numbers = [1, 2, 3, 4, 5, 6];
const elementCount = 3;

const selectedNumbers = numbers.slice(0, elementCount);

console.log(selectedNumbers); // [1, 2, 3]
console.log(numbers); // [1, 2, 3, 4, 5, 6]
```

### **Explanation**

Syntax:

```javascript
numbers.slice(startIndex, endIndex);
```

- `startIndex = 0`: Start from the first element.
- `endIndex = elementCount`: Stop before index `elementCount`.
- `endIndex` is exclusive.

For example:

```javascript
numbers.slice(0, 3);
```

**Array visualization**

**1**

0

**2**

1

**3**

2

**4**

3

**5**

4

**6**

5

Selected

Indexes 0, 1, 2

**Complexity:**

- Time: O(n) in the number of copied elements.
- Space: O(n) for the returned array.

More precisely, if `k` elements are extracted, time and additional space are O(k).

**Important:** `slice()` does not modify the original array and performs a shallow copy.

## **3. Approach 2: Using a&#x20;**`for`**&#x20;loop**

```javascript
const numbers = [1, 2, 3, 4, 5, 6];
const elementCount = 3;

const selectedNumbers = [];

for (let index = 0; index < elementCount; index++) {
  selectedNumbers.push(numbers[index]);
}

console.log(selectedNumbers); // [1, 2, 3]
```

### **Explanation**

The loop starts at index `0` and runs until `index` reaches `elementCount - 1`.

| Iteration | Index | Value | Result    |
| --------- | ----- | ----- | --------- |
| 1         | 0     | 1     | [1]       |
| 2         | 1     | 2     | [1, 2]    |
| 3         | 2     | 3     | [1, 2, 3] |

### **Important improvement**

Your implementation should validate `elementCount` and avoid reading beyond the array length.

```javascript
function getFirstElements(elements, elementCount) {
  const selectedElements = [];
  const clampedCount = Math.min(Math.max(0, elementCount), elements.length);

  for (let index = 0; index < clampedCount; index++) {
    selectedElements.push(elements[index]);
  }

  return selectedElements;
}

console.log(getFirstElements([1, 2, 3, 4], 3));
// [1, 2, 3]
```

This version assumes `elementCount` is a valid non-negative integer.

**Complexity:**

- Time: O(k).
- Space: O(k).

## **4. Approach 3: Using&#x20;**`splice()`

```javascript
const numbers = [1, 2, 3, 4, 5, 6];
const elementCount = 3;

numbers.splice(elementCount);

console.log(numbers); // [1, 2, 3]
```

### **Explanation**

Syntax:

```javascript
numbers.splice(startIndex, deleteCount);
```

When you provide only the starting index:

```javascript
numbers.splice(3);
```

JavaScript removes all elements starting at index `3` until the end.

**Before splice()**

**1**

**2**

**3**

**4**

**5**

**6**

Keep indexes 0–2; remove indexes 3–5.

**After splice(3)**

**1**

**2**

**3**

**Important points:**

- `splice()` modifies the original array.
- It returns the removed elements.
- It can remove, insert, or replace elements.

Example:

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

const removedNumbers = numbers.splice(3);

console.log(numbers); // [1, 2, 3]
console.log(removedNumbers); // [4, 5, 6]
```

**Complexity:**

- Time: O(n) in the number of removed elements.
- Space: O(n) for the returned removed-elements array.

Use this approach when you intentionally want to modify the original array.

## **5. Approach 4: Using&#x20;**`filter()`

```javascript
const numbers = [1, 2, 3, 4, 5, 6];
const elementCount = 4;

const selectedNumbers = numbers.filter((currentNumber, index) => index < elementCount);

console.log(selectedNumbers); // [1, 2, 3, 4]
```

### **Explanation**

The callback receives:

```javascript
(currentElement, index, sourceArray);
```

The condition:

```javascript
index < elementCount;
```

returns `true` for indexes `0`, `1`, `2`, and `3`.

| Index | Element | Condition | Result  |
| ----- | ------- | --------- | ------- |
| 0     | 1       | 0 < 4     | Include |
| 1     | 2       | 1 < 4     | Include |
| 2     | 3       | 2 < 4     | Include |
| 3     | 4       | 3 < 4     | Include |
| 4     | 5       | 4 < 4     | Exclude |
| 5     | 6       | 5 < 4     | Exclude |

**Important points:**

- `filter()` creates a new array.
- It does not modify the original array.
- It traverses the entire array, even after finding the first `n` elements.

**Complexity:**

- Time: O(N), where N is the original array length.
- Space: O(k), where k is the number of selected elements.

Unlike `slice()`, `filter()` visits all existing indexed properties up to the original array length.

## **6. Comparison of all approaches**

| Approach      | Mutates original? | Time   | Extra space |
| ------------- | ----------------- | ------ | ----------- |
| `slice(0, n)` | No                | O(k)   | O(k)        |
| `for` loop    | No                | O(k)   | O(k)        |
| `splice(n)`   | Yes               | O(N-k) | O(N-k)      |
| `filter()`    | No                | O(N)   | O(k)        |

Here:

- `N` = original array length.
- `k` = number of elements selected.

**Interview recommendation:** `slice(0, n)` is the cleanest solution when you need a new array containing the first `n` elements.

## **7. Important interview edge cases**

### **Case 1: Empty array**

```javascript
const emptyNumbers = [];

console.log(emptyNumbers.slice(0, 3));
// []
```

### **Case 2: n = 0**

```javascript
const numbers = [1, 2, 3, 4];

console.log(numbers.slice(0, 0));
// []
```

### **Case 3: n greater than array length**

```javascript
const numbers = [1, 2, 3];

console.log(numbers.slice(0, 10));
// [1, 2, 3]
```

`slice()` safely returns all available elements.

### **Case 4: Negative n**

```javascript
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.slice(0, -2));
// [1, 2, 3]
```

Negative `endIndex` counts backward from the end of the array.

### **Case 5: Original array should remain unchanged**

```javascript
const originalNumbers = [1, 2, 3, 4, 5];

const selectedNumbers = originalNumbers.slice(0, 3);

selectedNumbers.push(100);

console.log(selectedNumbers); // [1, 2, 3, 100]
console.log(originalNumbers); // [1, 2, 3, 4, 5]
```

### **Case 6: Sparse arrays**

```javascript
const sparseNumbers = [10, , 30, 40];

const slicedNumbers = sparseNumbers.slice(0, 3);

console.log(slicedNumbers); // [10, empty, 30]
console.log(slicedNumbers.length); // 3
console.log(1 in slicedNumbers); // false
```

`slice()` preserves holes in the selected range, while `filter()` skips holes and compacts the result.

## **8. Senior JavaScript interview follow-up questions**

1. What is the difference between `slice(0, n)` and `splice(n)`?
2. Why is `filter()` less efficient than `slice()` for this problem?
3. What happens when `n` is negative?
4. What happens when `n` is greater than the array length?
5. Does `slice()` create a deep copy or shallow copy?
6. How would you implement this without using any built-in array methods?
7. How would you extract the last `n` elements?
8. How would you extract every second element from the first `n` elements?
9. How would you get the first `n` elements without modifying the original array and preserving sparse holes?
10. What happens if the array is modified while iterating through it?

## **9. Practice challenge**

Try these interview questions before checking the answers.

**Test your understanding**

0/4 answered

**1. What is the output?**

[1, 2, 3, 4, 5].slice(0, 3)

[1, 2, 3]

[1, 2, 3, 4]

[0, 1, 2]

**2. What is the output?**

[1, 2, 3].slice(0, 10)

[1, 2, 3]

[1, 2, 3, undefined]

[]

**3. What is the output?**

const numbers = [1, 2, 3, 4];\
numbers.splice(2);\
console.log(numbers);

[1, 2]

[3, 4]

[1, 2, 3]

**4. What is the output?**

[1, 2, 3, 4].filter((currentNumber, index) => index < 2)

[1, 2]

[1, 2, 3]

[3, 4]

Check answers

**Key takeaway:** Understand the distinction between extracting elements (`slice`), removing elements (`splice`), selecting elements based on conditions (`filter`), and manually copying elements (`for` loop). These distinctions are frequently tested in JavaScript interviews.
