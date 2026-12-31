# **1. JavaScript Coding Challenges**

## **1️⃣ Remove duplicate elements without **`includes()`** or **`Set`

**Input:**

```javascript
const arr = [1, 2, 3, 2, 4, 1, 5];
```

<details><summary>Show Expected Output</summary>


```javascript
[1, 2, 3, 4, 5];
```


</details>

### **Solution 1: Using nested loops**

```javascript
function removeDuplicates(arr) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    let isDuplicate = false;

    for (let j = 0; j < result.length; j++) {
      if (arr[i] === result[j]) {
        isDuplicate = true;
        break;
      }
    }

    if (!isDuplicate) {
      result[result.length] = arr[i];
    }
  }

  return result;
}

console.log(removeDuplicates([1, 2, 3, 2, 4, 1, 5]));
```

**Complexity:**

- Time: O(n²)
- Space: O(n)

### **Solution 2: Using an object as a lookup table**

```javascript
function removeDuplicates(arr) {
  const seen = Object.create(null);
  const result = [];

  for (const item of arr) {
    const key = typeof item + ":" + String(item);

    if (!seen[key]) {
      seen[key] = true;
      result[result.length] = item;
    }
  }

  return result;
}
```

This second solution is suitable for primitive values such as strings and numbers, but the key conversion can collide for certain values. For a general array, the nested-loop implementation is safer.

**Interview follow-up:** How would you handle objects?

```javascript
const users = [
  { id: 1, name: "A" },
  { id: 2, name: "B" },
  { id: 1, name: "A" },
];

function uniqueById(arr) {
  const result = [];

  for (const user of arr) {
    let found = false;

    for (const existing of result) {
      if (existing.id === user.id) {
        found = true;
        break;
      }
    }

    if (!found) result[result.length] = user;
  }

  return result;
}
```

## **2️⃣ Reverse a string without using **`reverse()`

**Input:**

```javascript
const str = "javascript";
```

<details><summary>Show Expected Output</summary>


```plaintext
tpircsavaj
```


</details>

### **Solution 1: Using a for loop**

```javascript
function reverseString(str) {
  let result = "";

  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }

  return result;
}

console.log(reverseString("javascript"));
```

### **Solution 2: Using two pointers**

```javascript
function reverseString(str) {
  const arr = str.split("");

  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const temp = arr[left];

    arr[left] = arr[right];
    arr[right] = temp;

    left++;
    right--;
  }

  return arr.join("");
}

console.log(reverseString("javascript"));
```

**Complexity:**

| Approach     | Time | Space |
| ------------ | ---- | ----- |
| For loop     | O(n) | O(n)  |
| Two pointers | O(n) | O(n)  |

Note: These basic solutions reverse UTF-16 code units, not necessarily complete Unicode characters such as emoji or combined accented characters.

