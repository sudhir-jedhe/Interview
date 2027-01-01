# **Delete the First Element of an Array Without Using&#x20;**`shift()`

Your code demonstrates two approaches to remove the first element of an array without using `shift()`:

1. Using `splice()`
2. Using `filter()`

Let's understand both approaches.

## **1. Using&#x20;**`splice(0, 1)`

```javascript
let Arr = ["Geeks", "GFG", "Geek", "GeeksForGeeks"];

console.log("Array: [" + Arr + "]");

function myGFG() {
  Arr.splice(0, 1);
  console.log("Elements of Array: [" + Arr + "]");
}

myGFG();
```

**Output:**

```plaintext
Array: [Geeks,GFG,Geek,GeeksForGeeks]
Elements of Array: [GFG,Geek,GeeksForGeeks]
```

### **Explanation**

```javascript
Arr.splice(0, 1);
```

Syntax:

```javascript
array.splice(startIndex, deleteCount);
```

- `startIndex = 0`: Start removing from the first element.
- `deleteCount = 1`: Remove one element.

**Important points:**

- `splice()` modifies the original array.
- It returns a new array containing the removed elements.
- Remaining elements are shifted to fill the removed position.
- Time Complexity: O(n).
- Space Complexity: O(1) auxiliary space (excluding the returned removed-elements array).

## **2. Using&#x20;**`filter()`

```javascript
let Arr = ["Geeks", "GFG", "Geek", "GeeksForGeeks"];

console.log("Array: [" + Arr + "]");

function removeFirst(element, index) {
  return index > 0;
}

function myGFG() {
  Arr = Arr.filter(removeFirst);
  console.log("Elements of array = [" + Arr + "]");
}

myGFG();
```

**Output:**

```plaintext
Array: [Geeks,GFG,Geek,GeeksForGeeks]
Elements of array = [GFG,Geek,GeeksForGeeks]
```

### **Explanation**

The important logic is:

```javascript
function removeFirst(element, index) {
  return index > 0;
}
```

The `filter()` callback receives three arguments:

```javascript
(element, index, array);
```

| Element       | Index | Condition | Result |
| ------------- | ----- | --------- | ------ |
| Geeks         | 0     | 0 > 0     | false  |
| GFG           | 1     | 1 > 0     | true   |
| Geek          | 2     | 2 > 0     | true   |
| GeeksForGeeks | 3     | 3 > 0     | true   |

Therefore, the first element is excluded.

**Important points:**

- `filter()` does not modify the original array.
- It creates a new array.
- It returns elements for which the callback returns `true`.
- Time Complexity: O(n).
- Space Complexity: O(n).

## **3. Alternative approaches (interview perspective)**

### **Approach 1: Using&#x20;**`slice()`

```javascript
function removeFirst(arr) {
  return arr.slice(1);
}

const result = removeFirst(Arr);

console.log(result);
```

- Starts copying elements from index `1`.
- Does not modify the original array.
- Time: O(n).
- Space: O(n).

### **Approach 2: Using a&#x20;**`for`**&#x20;loop**

```javascript
function removeFirst(arr) {
  const result = [];

  for (let i = 1; i < arr.length; i++) {
    result.push(arr[i]);
  }

  return result;
}

console.log(removeFirst(Arr));
```

- Manually copies elements except the first.
- Does not modify the original array.
- Time: O(n).
- Space: O(n).

### **Approach 3: Using&#x20;**`copyWithin()`**&#x20;and&#x20;**`pop()`

```javascript
function removeFirst(arr) {
  if (arr.length === 0) return;

  arr.copyWithin(0, 1);
  arr.pop();

  return arr;
}

console.log(removeFirst(Arr));
```

- Copies elements one position to the left.
- Removes the final duplicate element.
- Modifies the original array.
- Time: O(n).
- Auxiliary space: O(1).

## **4. Comparison of approaches**

| Method                   | Mutates original? | Time | Auxiliary space |
| ------------------------ | ----------------- | ---- | --------------- |
| `splice()`               | Yes               | O(n) | O(1)\*          |
| `filter()`               | No                | O(n) | O(n)            |
| `slice()`                | No                | O(n) | O(n)            |
| `for` loop               | No                | O(n) | O(n)            |
| `copyWithin()` + `pop()` | Yes               | O(n) | O(1)            |

_`splice()` also returns an array containing removed elements._

## **5. Senior JavaScript interview follow-up questions**

1. What is the difference between `splice()` and `slice()`?
2. Why does `filter()` create a new array?
3. What happens when the original array is empty?
4. What happens when the array contains only one element?
5. Does `filter()` preserve sparse array holes?
6. What happens if the array contains duplicate values?
7. How would you remove the first occurrence of a particular value instead of the first index?
8. How would you remove the first element without using any built-in array methods?
9. What is the difference between `delete arr[0]` and `splice(0, 1)`?
10. How do these approaches behave when the array contains inherited indexed properties?

**Interview recommendation:** Use `splice(0, 1)` when you want to mutate the original array. Use `slice(1)` when you want a simple, non-mutating solution.

# **JavaScript Array – 10 Important Interview Questions and Answers**

These questions cover array mutation, memory behavior, sparse arrays, duplicate values, prototypes, and JavaScript internals.

## **1. What is the difference between&#x20;**`splice()`**&#x20;and&#x20;**`slice()`**?**

Both methods work with array elements, but their behavior is different.

### `splice()`**&#x20;– Mutates the original array**

```javascript
const arr = [10, 20, 30, 40];

const removed = arr.splice(1, 2);

console.log(arr); // [10, 40]
console.log(removed); // [20, 30]
```

Syntax:

```javascript
arr.splice(start, deleteCount, item1, item2);
```

- Modifies the original array.
- Can remove, insert, and replace elements.
- Returns an array of removed elements.

### `slice()`**&#x20;– Does not mutate the original array**

```javascript
const arr = [10, 20, 30, 40];

const result = arr.slice(1, 3);

console.log(arr); // [10, 20, 30, 40]
console.log(result); // [20, 30]
```

Syntax:

```javascript
arr.slice(start, end);
```

- Does not modify the original array.
- Creates a shallow copy.
- `end` is excluded.
- Returns a new array.

### **Comparison**

| Feature      | splice()                  | slice()            |
| ------------ | ------------------------- | ------------------ |
| Mutation     | Yes                       | No                 |
| Purpose      | Add/remove/replace        | Extract/copy       |
| Return value | Removed elements          | Extracted elements |
| Parameters   | start, deleteCount, items | start, end         |
| Complexity   | O(n)                      | O(n)               |

**Interview follow-up:** Does `slice()` perform a deep copy?

No. It performs a shallow copy.

```javascript
const original = [{ id: 1 }];

const copied = original.slice();

copied[0].id = 100;

console.log(original[0].id); // 100
```

Both arrays reference the same nested object.

## **2. Why does&#x20;**`filter()`**&#x20;create a new array?**

`filter()` is designed to produce a new array containing elements that satisfy a condition.

```javascript
const numbers = [1, 2, 3, 4, 5];

const result = numbers.filter((num) => num > 2);

console.log(result); // [3, 4, 5]
console.log(numbers); // [1, 2, 3, 4, 5]
```

### **Internal working**

Conceptually, JavaScript performs the following operations:

1. Creates a new result array.
2. Iterates through the source array.
3. Checks whether each existing indexed property satisfies the condition.
4. Adds matching values to the result array.
5. Returns the new array.

Simplified implementation:

```javascript
function customFilter(arr, callback) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    if (i in arr && callback(arr[i], i, arr)) {
      result.push(arr[i]);
    }
  }

  return result;
}
```

**Important:** `filter()` creates a new array, but it does not deep-clone objects.

```javascript
const users = [{ name: "John" }];

const result = users.filter(() => true);

console.log(result === users); // false
console.log(result[0] === users[0]); // true
```

## **3. What happens when the original array is empty?**

Consider:

```javascript
const arr = [];

const result = arr.splice(0, 1);

console.log(arr); // []
console.log(result); // []
```

`splice()` safely handles an empty array.

Using `filter()`:

```javascript
const arr = [];

const result = arr.filter((_, index) => index > 0);

console.log(result); // []
```

Using `slice()`:

```javascript
const arr = [];

const result = arr.slice(1);

console.log(result); // []
```

Using `shift()`:

```javascript
const arr = [];

const result = arr.shift();

console.log(result); // undefined
```

### **Important distinction**

| Method       | Empty array return |
| ------------ | ------------------ |
| splice(0, 1) | `[]`               |
| filter()     | `[]`               |
| slice(1)     | `[]`               |
| shift()      | `undefined`        |

## **4. What happens when the array contains only one element?**

```javascript
const arr = ["Geeks"];

arr.splice(0, 1);

console.log(arr); // []
```

Using `filter()`:

```javascript
const arr = ["Geeks"];

const result = arr.filter((_, index) => index > 0);

console.log(result); // []
console.log(arr); // ["Geeks"]
```

Using `slice()`:

```javascript
const arr = ["Geeks"];

const result = arr.slice(1);

console.log(result); // []
```

All three approaches successfully produce an empty result.

The difference is mutation:

- `splice()` modifies the original array.
- `filter()` and `slice()` preserve the original array.

## **5. Does&#x20;**`filter()`**&#x20;preserve sparse array holes?**

**No.&#x20;**`filter()`**&#x20;does not preserve the original positions of sparse holes.**

Consider:

```javascript
const arr = [10, , 30, 40];

console.log(arr.length); // 4
console.log(1 in arr); // false

const result = arr.filter(() => true);

console.log(result); // [10, 30, 40]
console.log(result.length); // 3
console.log(1 in result); // true
```

### **Why?**

`filter()` skips indexes that do not exist as properties.

It copies only elements that exist and satisfy the callback.

### **Compare with&#x20;**`slice()`

```javascript
const arr = [10, , 30, 40];

const result = arr.slice(0);

console.log(result); // [10, <empty>, 30, 40]
console.log(result.length); // 4

console.log(1 in result); // false
```

`slice()` preserves holes.

### **Interview concept**

| Method   | Sparse holes               |
| -------- | -------------------------- |
| filter() | Removes holes from result  |
| slice()  | Preserves holes            |
| splice() | Preserves unaffected holes |
| map()    | Preserves holes            |

**Advanced point:** These methods generally check property existence using `HasProperty` semantics. Therefore, an inherited indexed property can also be visited.

## **6. What happens if the array contains duplicate values?**

Consider:

```javascript
const arr = [10, 20, 10, 30, 10];

arr.splice(0, 1);

console.log(arr); // [20, 10, 30, 10]
```

`splice(0, 1)` removes the first element by index, regardless of whether its value occurs elsewhere.

Using `filter()`:

```javascript
const arr = [10, 20, 10, 30, 10];

const result = arr.filter((_, index) => index !== 0);

console.log(result); // [20, 10, 30, 10]
```

All remaining duplicates are preserved.

### **What if we use value-based filtering?**

```javascript
const arr = [10, 20, 10, 30, 10];

const result = arr.filter((value) => value !== 10);

console.log(result); // [20, 30]
```

This removes **all occurrences** of `10`, not just the first.

Remember:

- Index-based removal removes a particular position.
- Value-based filtering can remove multiple matching values.

## **7. How would you remove the first occurrence of a particular value instead of the first index?**

Suppose we want to remove only the first occurrence of `20`.

Input:

```javascript
const arr = [10, 20, 30, 20, 40];
```

### **Approach 1: Using&#x20;**`indexOf()`**&#x20;and&#x20;**`splice()`

```javascript
function removeFirstOccurrence(arr, target) {
  const index = arr.indexOf(target);

  if (index !== -1) {
    arr.splice(index, 1);
  }

  return arr;
}

const arr = [10, 20, 30, 20, 40];

console.log(removeFirstOccurrence(arr, 20));
// [10, 30, 20, 40]
```

Time complexity: O(n).

Space complexity: O(1) auxiliary space.

### **Approach 2: Using&#x20;**`findIndex()`**&#x20;and&#x20;**`filter()`

```javascript
function removeFirstOccurrence(arr, target) {
  const index = arr.findIndex((value) => value === target);

  if (index === -1) return arr;

  return arr.filter((_, i) => i !== index);
}

const arr = [10, 20, 30, 20, 40];

console.log(removeFirstOccurrence(arr, 20));
// [10, 30, 20, 40]
```

Time complexity: O(n).

Space complexity: O(n).

### **Interview edge case:&#x20;**`NaN`

```javascript
const arr = [10, NaN, 20, NaN];

console.log(arr.indexOf(NaN)); // -1
console.log(arr.includes(NaN)); // true
console.log(arr.findIndex(Number.isNaN)); // 1
```

`indexOf()` uses strict equality, and `NaN !== NaN`.

If you need to find `NaN`, use `findIndex()` with `Number.isNaN()`.

## **8. How would you remove the first element without using any built-in array methods?**

We can manually shift elements one position to the left.

```javascript
function removeFirst(arr) {
  if (arr.length === 0) return arr;

  for (let i = 0; i < arr.length - 1; i++) {
    arr[i] = arr[i + 1];
  }

  arr.length = arr.length - 1;

  return arr;
}

const arr = [10, 20, 30, 40];

console.log(removeFirst(arr));
// [20, 30, 40]
```

### **Explanation**

Initially:

```plaintext
Index:  0   1   2   3
Value: 10  20  30  40
```

After shifting:

```plaintext
Index:  0   1   2   3
Value: 20  30  40  40
```

After reducing the length:

```plaintext
Index:  0   1   2
Value: 20  30  40
```

### **Complexity**

- Time: O(n).
- Auxiliary space: O(1).
- Mutates the original array.

**Important edge case:** This basic implementation assumes a dense array containing ordinary writable indexed properties. A fully general implementation must also account for sparse holes and property descriptors.

## **9. What is the difference between&#x20;**`delete arr[0]`**&#x20;and&#x20;**`splice(0, 1)`**?**

This is a very important JavaScript interview question.

### **Using&#x20;**`delete`

```javascript
const arr = [10, 20, 30];

delete arr[0];

console.log(arr); // [empty, 20, 30]
console.log(arr.length); // 3
console.log(0 in arr); // false
```

`delete` removes the property at index `0`, but it does not change the array length.

The result is a sparse array.

### **Using&#x20;**`splice()`

```javascript
const arr = [10, 20, 30];

arr.splice(0, 1);

console.log(arr); // [20, 30]
console.log(arr.length); // 2
console.log(0 in arr); // true
```

`splice()` removes the element and shifts the remaining elements.

### **Comparison**

| Feature              | delete | splice               |
| -------------------- | ------ | -------------------- |
| Removes property     | Yes    | Yes                  |
| Changes array length | No     | Yes                  |
| Shifts elements      | No     | Yes                  |
| Creates a hole       | Yes    | No, for dense arrays |
| Mutates original     | Yes    | Yes                  |

**Interview tip:** Avoid using `delete` when your intention is to remove an array element while maintaining a contiguous array.

## **10. How do these approaches behave when the array contains inherited indexed properties?**

This is an advanced JavaScript prototype-chain question.

Consider:

```javascript
const arr = [10, , 30];

Array.prototype[1] = 20;

console.log(arr[1]); // 20
console.log(1 in arr); // true

const result = arr.filter(() => true);

console.log(result); // [10, 20, 30]

delete Array.prototype[1];
```

### **Why does&#x20;**`filter()`**&#x20;include&#x20;**`20`**?**

Although index `1` is a hole in the array itself, JavaScript finds the property through the prototype chain.

```javascript
Object.hasOwn(arr, 1); // false

1 in arr; // true
```

There is an important difference:

- `Object.hasOwn()` checks only the object's own properties.
- `in` checks both own and inherited properties.

### **Compare different methods**

Assume:

```javascript
const arr = [10, , 30];

Array.prototype[1] = 20;
```

| Method     | Behavior                                                                                 |
| ---------- | ---------------------------------------------------------------------------------------- |
| `filter()` | Visits inherited index and includes its value if accepted                                |
| `map()`    | Visits inherited index and creates an own property in the result                         |
| `slice()`  | Copies inherited indexed value into the result                                           |
| `splice()` | Uses property-existence checks and can move inherited values into own indexed properties |
| `for...of` | Reads indexed values, including inherited values                                         |

For example:

```javascript
const arr = [10, , 30];

Array.prototype[1] = 20;

const result = arr.map((value) => value * 2);

console.log(result); // [20, 40, 60]

console.log(Object.hasOwn(result, 1)); // true

delete Array.prototype[1];
```

**Important distinction:** `filter()`, `map()`, `slice()`, and `splice()` use property-existence checks, which include inherited properties. `for...of` retrieves values through ordinary property access.

Always clean up prototype modifications in examples and tests because they can affect unrelated arrays.

# **11. Quick interview revision**

**Important JavaScript concepts**

| Concept           | Remember                                 |
| ----------------- | ---------------------------------------- |
| Mutation          | `splice()` changes original              |
| Non-mutation      | `slice()`, `filter()`                    |
| Shallow copy      | Nested objects remain shared             |
| Sparse arrays     | Holes are missing properties             |
| `delete`          | Creates holes without reducing length    |
| `in`              | Checks prototype chain                   |
| `Object.hasOwn()` | Checks own properties                    |
| `NaN`             | Cannot be found using `indexOf()`        |
| Duplicates        | Index removal differs from value removal |
| Complexity        | Array front removal generally O(n)       |

## **12. Practice questions**

Try answering these without executing the code first.

**JavaScript knowledge check**

0/5 answered

**Question 1. What is the output?**

const arr = [1, 2, 3];\
const result = arr.slice(1);\
result[0] = 100;\
console.log(arr);

[1, 2, 3]

[1, 100, 3]

[100, 2, 3]

**Question 2. What is the output?**

const arr = [10, , 30];\
console.log(arr.filter(() => true).length);

3

2

1

**Question 3. What is the output?**

const arr = [10, 20, 30];\
delete arr[0];\
console.log(arr.length);

2

0

3

**Question 4. What is the output?**

const arr = [10, 20, 10, 30];\
console.log(arr.filter(x => x !== 10));

[20, 30]

[10, 20, 30]

[20, 10, 30]

**Question 5. What is the output?**

const arr = [10, , 30];\
Array.prototype[1] = 20;\
console.log(arr.filter(() => true));\
delete Array.prototype[1];

[10, 30]

[10, 20, 30]

[10, empty, 30]

Submit answers

These concepts are particularly useful when implementing JavaScript polyfills and solving senior-level array manipulation interview problems.
