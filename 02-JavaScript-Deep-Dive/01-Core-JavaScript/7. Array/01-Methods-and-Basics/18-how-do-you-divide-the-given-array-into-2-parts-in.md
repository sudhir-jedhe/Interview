# Divide an array into two equal parts

You can divide an array into **2 parts in JavaScript** using the `slice()` method.

## **1. Divide an array into two equal parts**

```javascript
const arr = [1, 2, 3, 4, 5, 6];

const mid = Math.ceil(arr.length / 2);

const firstHalf = arr.slice(0, mid);
const secondHalf = arr.slice(mid);

console.log(firstHalf);  // [1, 2, 3]
console.log(secondHalf); // [4, 5, 6]
```

**Explanation:**

- `Math.ceil()` calculates the middle index.
- `slice(0, mid)` extracts the first half.
- `slice(mid)` extracts the remaining elements.

## **2. Divide an array when the length is odd**

```javascript
const arr = [10, 20, 30, 40, 50];

const mid = Math.ceil(arr.length / 2);

const firstHalf = arr.slice(0, mid);
const secondHalf = arr.slice(mid);

console.log(firstHalf);  // [10, 20, 30]
console.log(secondHalf); // [40, 50]
```

Here, the first part contains one extra element.

## **3. Using a reusable function**

```javascript
function divideArray(arr) {
  const mid = Math.ceil(arr.length / 2);

  return [
    arr.slice(0, mid),
    arr.slice(mid)
  ];
}

console.log(divideArray([1, 2, 3, 4, 5, 6]));
```

Output:

```javascript
[
  [1, 2, 3],
  [4, 5, 6]
]
```

## **4. Divide at a specific position**

If you want to divide the array after the third element:

```javascript
const arr = [1, 2, 3, 4, 5, 6];

const first = arr.slice(0, 3);
const second = arr.slice(3);

console.log(first);  // [1, 2, 3]
console.log(second); // [4, 5, 6]
```

## **5. Interview question: What is the difference between **`slice()`** and **`splice()`**?**

| slice()                        | splice()                                |
| ------------------------------ | --------------------------------------- |
| Does not modify original array | Modifies original array                 |
| Returns extracted elements     | Returns removed elements                |
| Used to copy or divide arrays  | Used to add, remove or replace elements |

**Time complexity:** Dividing an array using `slice()` takes O(n) time overall and creates new arrays.

## **Practice question**

What will be the output?

```javascript
const arr = [1, 2, 3, 4, 5, 6, 7];

const mid = Math.floor(arr.length / 2);

console.log(arr.slice(0, mid));
console.log(arr.slice(mid));
```

Think about how `Math.floor()` differs from `Math.ceil()` when the array has an odd number of elements.

*************

### **Practice question – Answer**

```javascript
const arr = [1, 2, 3, 4, 5, 6, 7];

const mid = Math.floor(arr.length / 2);

console.log(arr.slice(0, mid));
console.log(arr.slice(mid));
```

<details><summary>Show Output</summary>


```javascript
[1, 2, 3]
[4, 5, 6, 7]
```


</details>

### **Why?**

- `arr.length = 7`
- `7 / 2 = 3.5`
- `Math.floor(3.5) = 3`
- `slice(0, 3)` returns the first 3 elements.
- `slice(3)` returns the remaining 4 elements.

### **Math.floor() vs Math.ceil()**

| Method          | Middle index | First part | Second part |
| --------------- | ------------ | ---------- | ----------- |
| Math.floor(7/2) | 3            | 3 elements | 4 elements  |
| Math.ceil(7/2)  | 4            | 4 elements | 3 elements  |

**Senior React/JavaScript interview tip:** Remember that `slice()` does not mutate the original array, making it useful when working with React state and immutable data updates.
