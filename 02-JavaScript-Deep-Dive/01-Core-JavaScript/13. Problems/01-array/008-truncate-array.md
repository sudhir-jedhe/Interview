# **JavaScript – Truncate an Array**

There are three common ways to truncate an array in JavaScript:

1. Using the `length` property.
2. Using `splice()`.
3. Using `slice()`.

All three can reduce the number of elements, but they behave differently.

## **1. Using&#x20;**`length`**&#x20;property**

```javascript
const num = [1, 2, 3, 4, 5, 6];

num.length = 3;

console.log(num);
// [1, 2, 3]
```

**Explanation:**

- `num.length` represents the array's current length.
- Setting it to `3` removes elements from index `3` onward.
- This modifies the original array.

You can also clear the array:

```javascript
const num = [1, 2, 3, 4, 5, 6];

num.length = 0;

console.log(num);
// []
```

**Important:** Setting `length` to a smaller value truncates the array. Setting it to a larger value creates empty slots (sparse elements).

```javascript
const arr = [1, 2, 3];

arr.length = 5;

console.log(arr);
// [1, 2, 3, <2 empty items>]
```

## **2. Using&#x20;**`splice()`

```javascript
const num = [1, 2, 3, 4, 5, 6];

num.splice(4);

console.log(num);
// [1, 2, 3, 4]
```

**Explanation:**

Syntax:

```javascript
array.splice(start, deleteCount, ...items);
```

In your example:

```javascript
num.splice(4);
```

- Starts deleting at index `4`.
- Deletes all remaining elements because `deleteCount` is omitted.
- Modifies the original array.

More examples:

```javascript
const arr = [1, 2, 3, 4, 5, 6];

// Remove everything from index 3.
arr.splice(3);

console.log(arr);
// [1, 2, 3]
```

Remove only two elements:

```javascript
const arr = [1, 2, 3, 4, 5, 6];

arr.splice(2, 2);

console.log(arr);
// [1, 2, 5, 6]
```

## **3. Using&#x20;**`slice()`

```javascript
let arr = ["Geeksforgeeks", "Geek", "GFG", "gfg", "G"];

arr = arr.slice(0, 2);

console.log(arr);
// ["Geeksforgeeks", "Geek"]
```

**Explanation:**

Syntax:

```javascript
array.slice(start, end);
```

- `start` is the starting index (inclusive).
- `end` is the ending index (exclusive).
- Returns a new array.
- Does not modify the original array.

For example:

```javascript
const arr = [1, 2, 3, 4, 5, 6];

const result = arr.slice(0, 3);

console.log(result); // [1, 2, 3]
console.log(arr); // [1, 2, 3, 4, 5, 6]
```

## **4. Comparison of all three approaches**

| Feature                  | `length` | `splice()` | `slice()`                 |
| ------------------------ | -------- | ---------- | ------------------------- |
| Modifies original array  | Yes      | Yes        | No                        |
| Returns removed elements | No       | Yes        | Returns selected elements |
| Mutating method          | Yes      | Yes        | No                        |
| Can truncate array       | Yes      | Yes        | Creates truncated copy    |
| Can insert elements      | No       | Yes        | No                        |
| Can clear array          | Yes      | Yes        | No (without reassignment) |

## **5. Alternative: Remove elements from the beginning**

You can also truncate an array from the beginning using `shift()` or `splice()`.

```javascript
const arr = [1, 2, 3, 4, 5];

arr.splice(0, 2);

console.log(arr);
// [3, 4, 5]
```

Or use `slice()`:

```javascript
const arr = [1, 2, 3, 4, 5];

const result = arr.slice(2);

console.log(result);
// [3, 4, 5]
```

## **6. Interview questions**

1. What happens if you set `array.length = 0`?
2. What is the difference between `splice()` and `slice()`?
3. How can you truncate an array without modifying the original?
4. What happens when you increase the array's `length`?
5. How can you remove the last three elements using `splice()`?
6. What is the difference between `delete arr[2]` and `arr.splice(2, 1)`?
7. Why is `const arr` still allowed to use `arr.length = 3`?
8. What is a sparse array, and how does truncating or extending `length` affect it?

**Interview takeaway:** Use `length` for direct truncation, `splice()` for in-place removal, and `slice()` when you need a new truncated array without modifying the original.&#x20;

# **JavaScript Array Truncation – 8 Interview Questions**

Let's understand each question with examples, code, and important interview points.

## **1. What happens if you set&#x20;**`array.length = 0`**?**

It removes all elements from the array and makes its length zero.

```javascript
const arr = [10, 20, 30, 40];

arr.length = 0;

console.log(arr); // []
console.log(arr.length); // 0
```

**Important points:**

- It modifies the original array.
- It does not create a new array.
- It removes all indexed elements.
- Other references to the same array also see the change.

Example:

```javascript
const arr = [1, 2, 3];
const another = arr;

arr.length = 0;

console.log(arr); // []
console.log(another); // []
console.log(arr === another); // true
```

**Interview question:** How can you clear an array while preserving its reference?

```javascript
arr.length = 0;
```

This is useful when multiple parts of an application share the same array reference.

## **2. What is the difference between&#x20;**`splice()`**&#x20;and&#x20;**`slice()`**?**

| Feature             | `splice()`                | `slice()`        |
| ------------------- | ------------------------- | ---------------- |
| Purpose             | Add/remove elements       | Extract elements |
| Mutates original    | Yes                       | No               |
| Return value        | Removed elements          | New array        |
| Parameters          | start, deleteCount, items | start, end       |
| Can insert elements | Yes                       | No               |

### `splice()`**&#x20;example**

```javascript
const arr = [10, 20, 30, 40, 50];

const removed = arr.splice(1, 2);

console.log(arr);
// [10, 40, 50]

console.log(removed);
// [20, 30]
```

### `slice()`**&#x20;example**

```javascript
const arr = [10, 20, 30, 40, 50];

const result = arr.slice(1, 3);

console.log(arr);
// [10, 20, 30, 40, 50]

console.log(result);
// [20, 30]
```

**Remember:**

- `splice()` changes the original array.
- `slice()` returns a shallow copy.

## **3. How can you truncate an array without modifying the original?**

Use `slice()`.

```javascript
const arr = [1, 2, 3, 4, 5, 6];

const result = arr.slice(0, 3);

console.log(result);
// [1, 2, 3]

console.log(arr);
// [1, 2, 3, 4, 5, 6]
```

### **Reusable function**

```javascript
function truncateArray(arr, size) {
  return arr.slice(0, size);
}

console.log(truncateArray([1, 2, 3, 4, 5], 3));
// [1, 2, 3]
```

### **Handle negative sizes**

By default, `slice()` supports negative indexes, which count from the end.

If the requirement is to treat negative sizes as zero:

```javascript
function truncateArray(arr, size) {
  return arr.slice(0, Math.max(0, size));
}

console.log(truncateArray([1, 2, 3, 4], -2));
// []
```

## **4. What happens when you increase the array's&#x20;**`length`**?**

Increasing the length creates empty slots, also called **holes**.

```javascript
const arr = [10, 20, 30];

arr.length = 5;

console.log(arr);
// [10, 20, 30, <2 empty items>]

console.log(arr.length);
// 5
```

These empty slots are not actual elements containing `undefined`.

Let's compare:

```javascript
const arr1 = [10, , 30];

const arr2 = [10, undefined, 30];

console.log(1 in arr1); // false
console.log(1 in arr2); // true
```

Both return `undefined` when accessed at index 1:

```javascript
console.log(arr1[1]); // undefined
console.log(arr2[1]); // undefined
```

But their property existence differs.

**Interview takeaway:** A hole and an explicit `undefined` are not the same thing.

## **5. How can you remove the last three elements using&#x20;**`splice()`**?**

Use a negative starting index.

```javascript
const arr = [1, 2, 3, 4, 5, 6];

arr.splice(-3);

console.log(arr);
// [1, 2, 3]
```

Why?

- `-3` means start three positions from the end.
- `deleteCount` is omitted.
- Therefore, all remaining elements are removed.

Another approach:

```javascript
const arr = [1, 2, 3, 4, 5, 6];

arr.splice(arr.length - 3, 3);

console.log(arr);
// [1, 2, 3]
```

Both modify the original array.

## **6. What is the difference between&#x20;**`delete arr[2]`**&#x20;and&#x20;**`arr.splice(2, 1)`**?**

This is an important JavaScript interview question.

### **Using&#x20;**`delete`

```javascript
const arr = [10, 20, 30, 40];

delete arr[2];

console.log(arr);
// [10, 20, empty, 40]

console.log(arr.length);
// 4
```

`delete` removes the property at index 2 but does not change the array length or shift other elements.

### **Using&#x20;**`splice()`

```javascript
const arr = [10, 20, 30, 40];

arr.splice(2, 1);

console.log(arr);
// [10, 20, 40]

console.log(arr.length);
// 3
```

`splice()` removes the element and shifts subsequent elements to the left.

### **Comparison**

| Feature                  | `delete arr[2]` | `splice(2, 1)`          |
| ------------------------ | --------------- | ----------------------- |
| Removes element property | Yes             | Yes                     |
| Reduces length           | No              | Yes                     |
| Shifts elements          | No              | Yes                     |
| Creates a hole           | Yes             | No                      |
| Returns removed value    | Boolean         | Array of removed values |

**Interview takeaway:** Use `splice()` when you want to remove an array element and maintain a dense array.

## **7. Why is&#x20;**`const arr`**&#x20;still allowed to use&#x20;**`arr.length = 3`**?**

Because `const` prevents reassignment of the variable, not modification of the object it references.

Example:

```javascript
const arr = [1, 2, 3, 4, 5];

arr.length = 3;

console.log(arr);
// [1, 2, 3]
```

This is allowed because we are modifying the existing array.

But reassignment is not allowed:

```javascript
const arr = [1, 2, 3];

arr = [4, 5, 6];
// TypeError: Assignment to constant variable
```

### **Compare&#x20;**`let`**&#x20;and&#x20;**`const`

```javascript
// let allows reassignment.
let arr1 = [1, 2, 3];

arr1 = [4, 5, 6]; // Allowed

// const prevents reassignment.
const arr2 = [1, 2, 3];

arr2.push(4); // Allowed
arr2.length = 2; // Allowed

// arr2 = [4, 5]; // Not allowed
```

**Remember:**

- `const` → binding cannot be reassigned.
- Array contents → can still be modified.
- `Object.freeze()` can prevent ordinary modifications to an array's elements and length, but it is shallow.

## **8. What is a sparse array, and how does truncating or extending&#x20;**`length`**&#x20;affect it?**

A sparse array is an array containing missing indexes (holes).

### **Creating a sparse array**

```javascript
const arr = [];

arr[0] = 10;
arr[3] = 40;

console.log(arr);
// [10, empty × 2, 40]

console.log(arr.length);
// 4
```

Indexes 1 and 2 do not exist.

### **Increasing length**

```javascript
const arr = [10, 20];

arr.length = 5;

console.log(arr);
// [10, 20, empty × 3]
```

Increasing length creates holes.

### **Decreasing length**

```javascript
const arr = [10, 20, 30, 40, 50];

arr.length = 2;

console.log(arr);
// [10, 20]
```

Decreasing length removes elements at indexes 2 and above, including any holes.

### **Difference between array iteration methods**

Sparse arrays behave differently with different methods.

```javascript
const arr = [10, , 30];

console.log(arr.map((x) => x * 2));
// [20, empty, 60]

console.log(arr.filter((x) => true));
// [10, 30]

console.log(arr.find((x) => x === undefined));
// undefined

console.log([...arr]);
// [10, undefined, 30]
```

| Method          | Behavior with holes                   |
| --------------- | ------------------------------------- |
| `map()`         | Skips holes; preserves them in result |
| `filter()`      | Skips holes; result is dense          |
| `forEach()`     | Skips holes                           |
| `find()`        | Visits holes as `undefined`           |
| `includes()`    | Treats holes as `undefined`           |
| `for...of`      | Yields `undefined` for holes          |
| `Object.keys()` | Does not list holes                   |

# **Final interview revision**

| Question                  | Key concept                |
| ------------------------- | -------------------------- |
| `length = 0`              | Clear array in place       |
| `splice()` vs `slice()`   | Mutating vs non-mutating   |
| Truncate without mutation | `slice()`                  |
| Increase `length`         | Creates holes              |
| Remove last three         | `splice(-3)`               |
| `delete` vs `splice`      | Hole vs shifting           |
| `const` array mutation    | Binding vs object mutation |
| Sparse array              | Missing indexed properties |

## **Test your understanding**

**Array interview quiz**

**1. What is the result of \`const a=[1,2,3]; a.length=5; console.log(2 in a)\`?**

true

false

undefined

**2. What does \`delete arr[1]\` do?**

Shifts remaining elements

Creates a hole without reducing length

Clears the array

**3. Which method returns a new array without modifying the original?**

splice()

slice()

pop()

**4. Can you modify a const array's elements?**

No, never

Yes, but cannot reassign the binding

Only with push()

Check answers

One correction to keep in mind: in the first quiz question, index 2 already exists in `[1, 2, 3]`. Increasing its length to 5 does not remove that element, so `2 in a` is true.
