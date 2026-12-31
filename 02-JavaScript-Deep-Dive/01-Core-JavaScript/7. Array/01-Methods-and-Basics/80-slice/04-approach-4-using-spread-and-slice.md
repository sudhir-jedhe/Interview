# Approach 4 – Using spread and slice

### **Approach 4 – Using spread and slice**

```javascript
const arr = [1, 2, 3, 4, 5];

const result = [...arr].slice(1, 4);

console.log(result);
// [2, 3, 4]
```

This is redundant because `slice()` already creates a new array.

## **6. slice() vs splice() vs toSpliced()**

This is a very common interview question.

| Feature           | `slice()`           | `splice()`          | `toSpliced()`           |
| ----------------- | ------------------- | ------------------- | ----------------------- |
| Purpose           | Extract elements    | Add/remove elements | Non-mutating add/remove |
| Mutates original? | No                  | Yes                 | No                      |
| Returns           | New extracted array | Removed elements    | New modified array      |
| Changes length?   | No                  | Yes                 | Original unchanged      |
| Available since   | ES3                 | ES3                 | ES2023                  |

Example:

```javascript
const arr = [10, 20, 30, 40, 50];

// Extract
console.log(arr.slice(1, 3));
// [20, 30]

// Remove
const a = [...arr];
console.log(a.splice(1, 2));
// [20, 30]
console.log(a);
// [10, 40, 50]

// Non-mutating removal
console.log(arr.toSpliced(1, 2));
// [10, 40, 50]

// Original remains unchanged
console.log(arr);
// [10, 20, 30, 40, 50]
```

**Interview shortcut:**

- `slice()` = extract.
- `splice()` = modify.
- `toSpliced()` = return a modified copy.

## **7. Important advanced concepts**

### **A. slice() performs a shallow copy**

This is one of the most important concepts.

```javascript
const users = [
  { id: 1, name: "Alex" },
  { id: 2, name: "John" }
];

const copiedUsers = users.slice();

copiedUsers[0].name = "David";

console.log(users[0].name);
// David
```

Why?

`slice()` creates a new outer array, but the objects inside are still shared references.

**Reference relationship**

**Original array**

users

**Copied array**

copiedUsers

**Original array**

users

Both arrays reference the same nested user objects.

If you need independent nested objects, use an appropriate deep-cloning strategy, such as `structuredClone()` for supported data types.

### **B. slice() preserves sparse array holes**

```javascript
const arr = [1, , 3];

const result = arr.slice();

console.log(result);
// [1, <empty>, 3]

console.log(1 in result);
// false
```

Unlike spread syntax:

```javascript
const spreadResult = [...arr];

console.log(1 in spreadResult);
// true

console.log(spreadResult);
// [1, undefined, 3]
```

This distinction can matter when processing sparse arrays.

### **C. slice() works with array-like objects**

Native `slice()` is generic. It can be called on objects with a `length` property and indexed values.

```javascript
const obj = {
  0: "React",
  1: "JavaScript",
  2: "Node",
  length: 3
};

const result = Array.prototype.slice.call(obj, 1);

console.log(result);
// ["JavaScript", "Node"]
```

This is useful when working with legacy array-like collections.

### **D. slice() also exists on strings**

```javascript
const text = "JavaScript";

console.log(text.slice(0, 4));
// Java

console.log(text.slice(-6));
// Script
```

`String.prototype.slice()` extracts part of a string. It does not create an array.

## **8. Real-world React scenarios**

### **Scenario 1 – Pagination**

```javascript
function getPaginatedData(data, page, pageSize) {
  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  return data.slice(start, end);
}

const users = Array.from(
  { length: 25 },
  (_, i) => ({ id: i + 1 })
);

console.log(getPaginatedData(users, 2, 10));
// Users 11 through 20
```

### **Scenario 2 – Display the latest five notifications**

```javascript
const notifications = [
  "Notification 1",
  "Notification 2",
  "Notification 3",
  "Notification 4",
  "Notification 5",
  "Notification 6"
];

const latestFive = notifications.slice(-5);

console.log(latestFive);
```

### **Scenario 3 – Immutable React state update**

```javascript
function removeFirstItem(items) {
  return items.slice(1);
}

const [items, setItems] = useState([10, 20, 30, 40]);

function removeFirst() {
  setItems(current => current.slice(1));
}
```

### **Scenario 4 – Limit visible search results**

```javascript
const visibleResults = searchResults.slice(0, 10);
```

This displays the first ten results without changing the original list.

## **9. Time and space complexity**

Let `n` be the number of extracted elements.

| Operation              | Time complexity                  | Additional space |
| ---------------------- | -------------------------------- | ---------------- |
| `slice()` entire array | O(n)                             | O(n)             |
| `slice(start, end)`    | O(n) worst case                  | O(n)             |
| `slice(-3)`            | O(3) for three selected elements | O(3)             |
| `slice()` empty result | O(1)                             | O(1)             |

The complexity is proportional to the number of elements copied, not necessarily the original array length.

## **10. Interview edge cases**

Try predicting these outputs:

```javascript
console.log([1, 2, 3, 4].slice());
// [1, 2, 3, 4]

console.log([1, 2, 3, 4].slice(2, 2));
// []

console.log([1, 2, 3, 4].slice(-2));
// [3, 4]

console.log([1, 2, 3, 4].slice(0, -1));
// [1, 2, 3]

console.log([1, 2, 3, 4].slice(-3, -1));
// [2, 3]

console.log([1, 2, 3, 4].slice(10));
// []
```

## **11. Senior JavaScript interview questions**

**Interview practice**

15/15 revealed

1.Does slice() modify the original array?

No. It returns a new array containing the selected elements.

2.What happens when slice() is called without arguments?

It creates a shallow copy of the entire array.

3.What is the difference between slice(1, 4) and slice(1, 5)?

The first extracts indices 1, 2, and 3. The second extracts indices 1, 2, 3, and 4.

4.How do negative indices work?

They are calculated relative to the array length. For example, -1 represents the last index.

5.What happens when the start index is greater than the end index?

It returns an empty array.

6.Is slice() a deep copy or shallow copy?

It is a shallow copy. Nested objects and arrays retain their original references.

7.What is the difference between slice() and splice()?

slice() extracts elements without mutation. splice() adds or removes elements and mutates the original array.

8.Does slice() preserve holes in sparse arrays?

Yes. Empty slots remain empty slots in the resulting array.

9.Can slice() work on objects that are not arrays?

Yes. Array.prototype.slice.call() can operate on array-like objects with a length and indexed properties.

10.How can slice() be used for pagination?

Calculate the starting index using \`(page - 1) \* pageSize\`, then extract using slice(start, start + pageSize).

11.Does slice() copy nested objects?

No. It copies their references, not the nested objects themselves.

12.What is the difference between slice() and filter()?

slice() extracts a contiguous index range. filter() selects elements based on a callback condition and skips sparse holes.

13.How can you get the last three elements?

Use \`arr.slice(-3)\`, which extracts the final three elements.

14.What is the difference between slice() and toSpliced()?

slice() extracts a portion of an array. toSpliced() returns a modified copy after insertion or deletion.

15.How would you implement a basic slice() manually?

Normalize start and end indices, iterate from start up to but excluding end, and copy each selected element into a new array.

Hide all answers

## **12. Final interview takeaway**

Remember these five points:

1. `slice()` returns a new array.
2. The start index is inclusive and end index is exclusive.
3. Negative indices count from the end.
4. It performs a shallow copy and preserves sparse holes.
5. It is useful for pagination, immutable updates, and extracting portions of arrays.

**Senior-level interview answer:**

> The JavaScript `slice()` method extracts a portion of an array and returns a new shallow copy without modifying the original. It supports positive and negative indices, treats the end index as exclusive, and preserves sparse array holes. Its time and auxiliary space complexity are proportional to the number of elements copied.
