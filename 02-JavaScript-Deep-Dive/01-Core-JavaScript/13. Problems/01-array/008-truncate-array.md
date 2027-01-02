# **JavaScript – Truncate an Array**

There are three common ways to truncate an array in JavaScript:

1. Using the `length` property.
2. Using `splice()`.
3. Using `slice()`.

All three can reduce the number of elements, but they behave differently.

## **1. Using&#x20;**`length`**&#x20;property**

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

numbers.length = 3;

console.log(numbers);
// [1, 2, 3]
```

**Explanation:**

- `numbers.length` represents the array's current length.
- Setting it to `3` removes elements from index `3` onward.
- This modifies the original array.

You can also clear the array:

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

numbers.length = 0;

console.log(numbers);
// []
```

**Important:** Setting `length` to a smaller value truncates the array. Setting it to a larger value creates empty slots (sparse elements).

```javascript
const numbers = [1, 2, 3];

numbers.length = 5;

console.log(numbers);
// [1, 2, 3, <2 empty items>]
```

## **2. Using&#x20;**`splice()`

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

numbers.splice(4);

console.log(numbers);
// [1, 2, 3, 4]
```

**Explanation:**

Syntax:

```javascript
array.splice(start, deleteCount, ...items);
```

In your example:

```javascript
numbers.splice(4);
```

- Starts deleting at index `4`.
- Deletes all remaining elements because `deleteCount` is omitted.
- Modifies the original array.

More examples:

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

// Remove everything from index 3.
numbers.splice(3);

console.log(numbers);
// [1, 2, 3]
```

Remove only two elements:

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

numbers.splice(2, 2);

console.log(numbers);
// [1, 2, 5, 6]
```

## **3. Using&#x20;**`slice()`

```javascript
let words = ["Geeksforgeeks", "Geek", "GFG", "gfg", "G"];

words = words.slice(0, 2);

console.log(words);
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
const numbers = [1, 2, 3, 4, 5, 6];

const truncatedNumbers = numbers.slice(0, 3);

console.log(truncatedNumbers); // [1, 2, 3]
console.log(numbers); // [1, 2, 3, 4, 5, 6]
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
const numbers = [1, 2, 3, 4, 5];

numbers.splice(0, 2);

console.log(numbers);
// [3, 4, 5]
```

Or use `slice()`:

```javascript
const numbers = [1, 2, 3, 4, 5];

const remainingNumbers = numbers.slice(2);

console.log(remainingNumbers);
// [3, 4, 5]
```

## **6. Interview questions**

1. What happens if you set `array.length = 0`?
2. What is the difference between `splice()` and `slice()`?
3. How can you truncate an array without modifying the original?
4. What happens when you increase the array's `length`?
5. How can you remove the last three elements using `splice()`?
6. What is the difference between `delete numbers[2]` and `numbers.splice(2, 1)`?
7. Why is `const numbers` still allowed to use `numbers.length = 3`?
8. What is a sparse array, and how does truncating or extending `length` affect it?

**Interview takeaway:** Use `length` for direct truncation, `splice()` for in-place removal, and `slice()` when you need a new truncated array without modifying the original.&#x20;

# **JavaScript Array Truncation – 8 Interview Questions**

Let's understand each question with examples, code, and important interview points.

## **1. What happens if you set&#x20;**`array.length = 0`**?**

It removes all elements from the array and makes its length zero.

```javascript
const numbers = [10, 20, 30, 40];

numbers.length = 0;

console.log(numbers); // []
console.log(numbers.length); // 0
```

**Important points:**

- It modifies the original array.
- It does not create a new array.
- It removes all indexed elements.
- Other references to the same array also see the change.

Example:

```javascript
const numbers = [1, 2, 3];
const sharedReference = numbers;

numbers.length = 0;

console.log(numbers); // []
console.log(sharedReference); // []
console.log(numbers === sharedReference); // true
```

**Interview question:** How can you clear an array while preserving its reference?

```javascript
numbers.length = 0;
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
const numbers = [10, 20, 30, 40, 50];

const removedNumbers = numbers.splice(1, 2);

console.log(numbers);
// [10, 40, 50]

console.log(removedNumbers);
// [20, 30]
```

### `slice()`**&#x20;example**

```javascript
const numbers = [10, 20, 30, 40, 50];

const extractedNumbers = numbers.slice(1, 3);

console.log(numbers);
// [10, 20, 30, 40, 50]

console.log(extractedNumbers);
// [20, 30]
```

**Remember:**

- `splice()` changes the original array.
- `slice()` returns a shallow copy.

## **3. How can you truncate an array without modifying the original?**

Use `slice()`.

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

const truncatedNumbers = numbers.slice(0, 3);

console.log(truncatedNumbers);
// [1, 2, 3]

console.log(numbers);
// [1, 2, 3, 4, 5, 6]
```

### **Reusable function**

```javascript
function truncateArray(items, maxLength) {
  return items.slice(0, maxLength);
}

console.log(truncateArray([1, 2, 3, 4, 5], 3));
// [1, 2, 3]
```

### **Handle negative sizes**

By default, `slice()` supports negative indexes, which count from the end.

If the requirement is to treat negative sizes as zero:

```javascript
function truncateArray(items, maxLength) {
  return items.slice(0, Math.max(0, maxLength));
}

console.log(truncateArray([1, 2, 3, 4], -2));
// []
```

## **4. What happens when you increase the array's&#x20;**`length`**?**

Increasing the length creates empty slots, also called **holes**.

```javascript
const numbers = [10, 20, 30];

numbers.length = 5;

console.log(numbers);
// [10, 20, 30, <2 empty items>]

console.log(numbers.length);
// 5
```

These empty slots are not actual elements containing `undefined`.

Let's compare:

```javascript
const arrayWithHole = [10, , 30];

const arrayWithUndefined = [10, undefined, 30];

console.log(1 in arrayWithHole); // false
console.log(1 in arrayWithUndefined); // true
```

Both return `undefined` when accessed at index 1:

```javascript
console.log(arrayWithHole[1]); // undefined
console.log(arrayWithUndefined[1]); // undefined
```

But their property existence differs.

**Interview takeaway:** A hole and an explicit `undefined` are not the same thing.

## **5. How can you remove the last three elements using&#x20;**`splice()`**?**

Use a negative starting index.

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

numbers.splice(-3);

console.log(numbers);
// [1, 2, 3]
```

Why?

- `-3` means start three positions from the end.
- `deleteCount` is omitted.
- Therefore, all remaining elements are removed.

Another approach:

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

numbers.splice(numbers.length - 3, 3);

console.log(numbers);
// [1, 2, 3]
```

Both modify the original array.

## **6. What is the difference between&#x20;**`delete numbers[2]`**&#x20;and&#x20;**`numbers.splice(2, 1)`**?**

This is an important JavaScript interview question.

### **Using&#x20;**`delete`

```javascript
const numbers = [10, 20, 30, 40];

delete numbers[2];

console.log(numbers);
// [10, 20, empty, 40]

console.log(numbers.length);
// 4
```

`delete` removes the property at index 2 but does not change the array length or shift other elements.

### **Using&#x20;**`splice()`

```javascript
const numbers = [10, 20, 30, 40];

numbers.splice(2, 1);

console.log(numbers);
// [10, 20, 40]

console.log(numbers.length);
// 3
```

`splice()` removes the element and shifts subsequent elements to the left.

### **Comparison**

| Feature                  | `delete numbers[2]` | `splice(2, 1)`          |
| ------------------------ | ------------------- | ----------------------- |
| Removes element property | Yes                 | Yes                     |
| Reduces length           | No                  | Yes                     |
| Shifts elements          | No                  | Yes                     |
| Creates a hole           | Yes                 | No                      |
| Returns removed value    | Boolean             | Array of removed values |

**Interview takeaway:** Use `splice()` when you want to remove an array element and maintain a dense array.

## **7. Why is&#x20;**`const numbers`**&#x20;still allowed to use&#x20;**`numbers.length = 3`**?**

Because `const` prevents reassignment of the variable, not modification of the object it references.

Example:

```javascript
const numbers = [1, 2, 3, 4, 5];

numbers.length = 3;

console.log(numbers);
// [1, 2, 3]
```

This is allowed because we are modifying the existing array.

But reassignment is not allowed:

```javascript
const numbers = [1, 2, 3];

numbers = [4, 5, 6];
// TypeError: Assignment to constant variable
```

### **Compare&#x20;**`let`**&#x20;and&#x20;**`const`

```javascript
// let allows reassignment.
let mutableNumbers = [1, 2, 3];

mutableNumbers = [4, 5, 6]; // Allowed

// const prevents reassignment.
const constantNumbers = [1, 2, 3];

constantNumbers.push(4); // Allowed
constantNumbers.length = 2; // Allowed

// constantNumbers = [4, 5]; // Not allowed
```

**Remember:**

- `const` → binding cannot be reassigned.
- Array contents → can still be modified.
- `Object.freeze()` can prevent ordinary modifications to an array's elements and length, but it is shallow.

## **8. What is a sparse array, and how does truncating or extending&#x20;**`length`**&#x20;affect it?**

A sparse array is an array containing missing indexes (holes).

### **Creating a sparse array**

```javascript
const sparseArray = [];

sparseArray[0] = 10;
sparseArray[3] = 40;

console.log(sparseArray);
// [10, empty × 2, 40]

console.log(sparseArray.length);
// 4
```

Indexes 1 and 2 do not exist.

### **Increasing length**

```javascript
const numbers = [10, 20];

numbers.length = 5;

console.log(numbers);
// [10, 20, empty × 3]
```

Increasing length creates holes.

### **Decreasing length**

```javascript
const numbers = [10, 20, 30, 40, 50];

numbers.length = 2;

console.log(numbers);
// [10, 20]
```

Decreasing length removes elements at indexes 2 and above, including any holes.

### **Difference between array iteration methods**

Sparse arrays behave differently with different methods.

```javascript
const sparseArray = [10, , 30];

console.log(sparseArray.map((element) => element * 2));
// [20, empty, 60]

console.log(sparseArray.filter((element) => true));
// [10, 30]

console.log(sparseArray.find((element) => element === undefined));
// undefined

console.log([...sparseArray]);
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

**1. What is the result of \`const numbers=[1,2,3]; numbers.length=5; console.log(2 in numbers)\`?**

true

false

undefined

**2. What does \`delete numbers[1]\` do?**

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

One correction to keep in mind: in the first quiz question, index 2 already exists in `[1, 2, 3]`. Increasing its length to 5 does not remove that element, so `2 in numbers` is true.
