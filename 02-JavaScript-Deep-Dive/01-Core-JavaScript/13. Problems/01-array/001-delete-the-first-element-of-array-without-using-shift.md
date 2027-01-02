# **Delete the First Element of an Array Without Using&#x20;**`shift()`

Your code demonstrates two approaches to remove the first element of an array without using `shift()`:

1. Using `splice()`
2. Using `filter()`

Let's understand both approaches.

## **1. Using&#x20;**`splice(0, 1)`

```javascript
let words = ["Geeks", "GFG", "Geek", "GeeksForGeeks"];

console.log("Array: [" + words + "]");

function removeFirstElement() {
  words.splice(0, 1);
  console.log("Elements of Array: [" + words + "]");
}

removeFirstElement();
```

**Output:**

```plaintext
Array: [Geeks,GFG,Geek,GeeksForGeeks]
Elements of Array: [GFG,Geek,GeeksForGeeks]
```

### **Explanation**

```javascript
words.splice(0, 1);
```

Syntax:

```javascript
elements.splice(startIndex, deleteCount);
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
let words = ["Geeks", "GFG", "Geek", "GeeksForGeeks"];

console.log("Array: [" + words + "]");

function excludeFirstElement(currentWord, index) {
  return index > 0;
}

function removeFirstElement() {
  words = words.filter(excludeFirstElement);
  console.log("Elements of array = [" + words + "]");
}

removeFirstElement();
```

**Output:**

```plaintext
Array: [Geeks,GFG,Geek,GeeksForGeeks]
Elements of array = [GFG,Geek,GeeksForGeeks]
```

### **Explanation**

The important logic is:

```javascript
function excludeFirstElement(currentWord, index) {
  return index > 0;
}
```

The `filter()` callback receives three arguments:

```javascript
(currentElement, index, sourceArray);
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
function removeFirstElement(elements) {
  return elements.slice(1);
}

const remainingWords = removeFirstElement(words);

console.log(remainingWords);
```

- Starts copying elements from index `1`.
- Does not modify the original array.
- Time: O(n).
- Space: O(n).

### **Approach 2: Using a&#x20;**`for`**&#x20;loop**

```javascript
function removeFirstElement(elements) {
  const remainingElements = [];

  for (let index = 1; index < elements.length; index++) {
    remainingElements.push(elements[index]);
  }

  return remainingElements;
}

console.log(removeFirstElement(words));
```

- Manually copies elements except the first.
- Does not modify the original array.
- Time: O(n).
- Space: O(n).

### **Approach 3: Using&#x20;**`copyWithin()`**&#x20;and&#x20;**`pop()`

```javascript
function removeFirstElement(elements) {
  if (elements.length === 0) return;

  elements.copyWithin(0, 1);
  elements.pop();

  return elements;
}

console.log(removeFirstElement(words));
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
9. What is the difference between `delete numbers[0]` and `splice(0, 1)`?
10. How do these approaches behave when the array contains inherited indexed properties?

**Interview recommendation:** Use `splice(0, 1)` when you want to mutate the original array. Use `slice(1)` when you want a simple, non-mutating solution.

# **JavaScript Array – 10 Important Interview Questions and Answers**

These questions cover array mutation, memory behavior, sparse arrays, duplicate values, prototypes, and JavaScript internals.

## **1. What is the difference between&#x20;**`splice()`**&#x20;and&#x20;**`slice()`**?**

Both methods work with array elements, but their behavior is different.

### `splice()`**&#x20;– Mutates the original array**

```javascript
const numbers = [10, 20, 30, 40];

const removedNumbers = numbers.splice(1, 2);

console.log(numbers); // [10, 40]
console.log(removedNumbers); // [20, 30]
```

Syntax:

```javascript
numbers.splice(startIndex, deleteCount, firstItem, secondItem);
```

- Modifies the original array.
- Can remove, insert, and replace elements.
- Returns an array of removed elements.

### `slice()`**&#x20;– Does not mutate the original array**

```javascript
const numbers = [10, 20, 30, 40];

const extractedNumbers = numbers.slice(1, 3);

console.log(numbers); // [10, 20, 30, 40]
console.log(extractedNumbers); // [20, 30]
```

Syntax:

```javascript
numbers.slice(startIndex, endIndex);
```

- Does not modify the original array.
- Creates a shallow copy.
- `endIndex` is excluded.
- Returns a new array.

### **Comparison**

| Feature      | splice()                       | slice()              |
| ------------ | ------------------------------ | -------------------- |
| Mutation     | Yes                            | No                   |
| Purpose      | Add/remove/replace             | Extract/copy         |
| Return value | Removed elements               | Extracted elements   |
| Parameters   | startIndex, deleteCount, items | startIndex, endIndex |
| Complexity   | O(n)                           | O(n)                 |

**Interview follow-up:** Does `slice()` perform a deep copy?

No. It performs a shallow copy.

```javascript
const originalItems = [{ id: 1 }];

const copiedItems = originalItems.slice();

copiedItems[0].id = 100;

console.log(originalItems[0].id); // 100
```

Both arrays reference the same nested object.

## **2. Why does&#x20;**`filter()`**&#x20;create a new array?**

`filter()` is designed to produce a new array containing elements that satisfy a condition.

```javascript
const numbers = [1, 2, 3, 4, 5];

const numbersGreaterThanTwo = numbers.filter((currentNumber) => currentNumber > 2);

console.log(numbersGreaterThanTwo); // [3, 4, 5]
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
function filterArray(sourceArray, predicate) {
  const filteredElements = [];

  for (let index = 0; index < sourceArray.length; index++) {
    if (index in sourceArray && predicate(sourceArray[index], index, sourceArray)) {
      filteredElements.push(sourceArray[index]);
    }
  }

  return filteredElements;
}
```

**Important:** `filter()` creates a new array, but it does not deep-clone objects.

```javascript
const users = [{ name: "John" }];

const filteredUsers = users.filter(() => true);

console.log(filteredUsers === users); // false
console.log(filteredUsers[0] === users[0]); // true
```

## **3. What happens when the original array is empty?**

Consider:

```javascript
const emptyList = [];

const removedElements = emptyList.splice(0, 1);

console.log(emptyList); // []
console.log(removedElements); // []
```

`splice()` safely handles an empty array.

Using `filter()`:

```javascript
const emptyList = [];

const filteredElements = emptyList.filter((_, index) => index > 0);

console.log(filteredElements); // []
```

Using `slice()`:

```javascript
const emptyList = [];

const remainingElements = emptyList.slice(1);

console.log(remainingElements); // []
```

Using `shift()`:

```javascript
const emptyList = [];

const removedElement = emptyList.shift();

console.log(removedElement); // undefined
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
const words = ["Geeks"];

words.splice(0, 1);

console.log(words); // []
```

Using `filter()`:

```javascript
const words = ["Geeks"];

const remainingWords = words.filter((_, index) => index > 0);

console.log(remainingWords); // []
console.log(words); // ["Geeks"]
```

Using `slice()`:

```javascript
const words = ["Geeks"];

const remainingWords = words.slice(1);

console.log(remainingWords); // []
```

All three approaches successfully produce an empty result.

The difference is mutation:

- `splice()` modifies the original array.
- `filter()` and `slice()` preserve the original array.

## **5. Does&#x20;**`filter()`**&#x20;preserve sparse array holes?**

**No.&#x20;**`filter()`**&#x20;does not preserve the original positions of sparse holes.**

Consider:

```javascript
const sparseNumbers = [10, , 30, 40];

console.log(sparseNumbers.length); // 4
console.log(1 in sparseNumbers); // false

const filteredNumbers = sparseNumbers.filter(() => true);

console.log(filteredNumbers); // [10, 30, 40]
console.log(filteredNumbers.length); // 3
console.log(1 in filteredNumbers); // true
```

### **Why?**

`filter()` skips indexes that do not exist as properties.

It copies only elements that exist and satisfy the callback.

### **Compare with&#x20;**`slice()`

```javascript
const sparseNumbers = [10, , 30, 40];

const copiedNumbers = sparseNumbers.slice(0);

console.log(copiedNumbers); // [10, <empty>, 30, 40]
console.log(copiedNumbers.length); // 4

console.log(1 in copiedNumbers); // false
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
const numbersWithDuplicates = [10, 20, 10, 30, 10];

numbersWithDuplicates.splice(0, 1);

console.log(numbersWithDuplicates); // [20, 10, 30, 10]
```

`splice(0, 1)` removes the first element by index, regardless of whether its value occurs elsewhere.

Using `filter()`:

```javascript
const numbersWithDuplicates = [10, 20, 10, 30, 10];

const remainingNumbers = numbersWithDuplicates.filter((_, index) => index !== 0);

console.log(remainingNumbers); // [20, 10, 30, 10]
```

All remaining duplicates are preserved.

### **What if we use value-based filtering?**

```javascript
const numbersWithDuplicates = [10, 20, 10, 30, 10];

const numbersWithoutTen = numbersWithDuplicates.filter((currentNumber) => currentNumber !== 10);

console.log(numbersWithoutTen); // [20, 30]
```

This removes **all occurrences** of `10`, not just the first.

Remember:

- Index-based removal removes a particular position.
- Value-based filtering can remove multiple matching values.

## **7. How would you remove the first occurrence of a particular value instead of the first index?**

Suppose we want to remove only the first occurrence of `20`.

Input:

```javascript
const numbers = [10, 20, 30, 20, 40];
```

### **Approach 1: Using&#x20;**`indexOf()`**&#x20;and&#x20;**`splice()`

```javascript
function removeFirstOccurrence(numbers, targetValue) {
  const matchIndex = numbers.indexOf(targetValue);

  if (matchIndex !== -1) {
    numbers.splice(matchIndex, 1);
  }

  return numbers;
}

const numbers = [10, 20, 30, 20, 40];

console.log(removeFirstOccurrence(numbers, 20));
// [10, 30, 20, 40]
```

Time complexity: O(n).

Space complexity: O(1) auxiliary space.

### **Approach 2: Using&#x20;**`findIndex()`**&#x20;and&#x20;**`filter()`

```javascript
function removeFirstOccurrence(numbers, targetValue) {
  const matchIndex = numbers.findIndex((currentNumber) => currentNumber === targetValue);

  if (matchIndex === -1) return numbers;

  return numbers.filter((_, currentIndex) => currentIndex !== matchIndex);
}

const numbers = [10, 20, 30, 20, 40];

console.log(removeFirstOccurrence(numbers, 20));
// [10, 30, 20, 40]
```

Time complexity: O(n).

Space complexity: O(n).

### **Interview edge case:&#x20;**`NaN`

```javascript
const valuesWithNaN = [10, NaN, 20, NaN];

console.log(valuesWithNaN.indexOf(NaN)); // -1
console.log(valuesWithNaN.includes(NaN)); // true
console.log(valuesWithNaN.findIndex(Number.isNaN)); // 1
```

`indexOf()` uses strict equality, and `NaN !== NaN`.

If you need to find `NaN`, use `findIndex()` with `Number.isNaN()`.

## **8. How would you remove the first element without using any built-in array methods?**

We can manually shift elements one position to the left.

```javascript
function removeFirstElement(numbers) {
  if (numbers.length === 0) return numbers;

  for (let index = 0; index < numbers.length - 1; index++) {
    numbers[index] = numbers[index + 1];
  }

  numbers.length = numbers.length - 1;

  return numbers;
}

const numbers = [10, 20, 30, 40];

console.log(removeFirstElement(numbers));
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

## **9. What is the difference between&#x20;**`delete numbers[0]`**&#x20;and&#x20;**`splice(0, 1)`**?**

This is a very important JavaScript interview question.

### **Using&#x20;**`delete`

```javascript
const numbers = [10, 20, 30];

delete numbers[0];

console.log(numbers); // [empty, 20, 30]
console.log(numbers.length); // 3
console.log(0 in numbers); // false
```

`delete` removes the property at index `0`, but it does not change the array length.

The result is a sparse array.

### **Using&#x20;**`splice()`

```javascript
const numbers = [10, 20, 30];

numbers.splice(0, 1);

console.log(numbers); // [20, 30]
console.log(numbers.length); // 2
console.log(0 in numbers); // true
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
const sparseNumbers = [10, , 30];

Array.prototype[1] = 20;

console.log(sparseNumbers[1]); // 20
console.log(1 in sparseNumbers); // true

const filteredNumbers = sparseNumbers.filter(() => true);

console.log(filteredNumbers); // [10, 20, 30]

delete Array.prototype[1];
```

### **Why does&#x20;**`filter()`**&#x20;include&#x20;**`20`**?**

Although index `1` is a hole in the array itself, JavaScript finds the property through the prototype chain.

```javascript
Object.hasOwn(sparseNumbers, 1); // false

1 in sparseNumbers; // true
```

There is an important difference:

- `Object.hasOwn()` checks only the object's own properties.
- `in` checks both own and inherited properties.

### **Compare different methods**

Assume:

```javascript
const sparseNumbers = [10, , 30];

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
const sparseNumbers = [10, , 30];

Array.prototype[1] = 20;

const doubledNumbers = sparseNumbers.map((currentNumber) => currentNumber * 2);

console.log(doubledNumbers); // [20, 40, 60]

console.log(Object.hasOwn(doubledNumbers, 1)); // true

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

const numbers = [1, 2, 3];\
const slicedNumbers = numbers.slice(1);\
slicedNumbers[0] = 100;\
console.log(numbers);

[1, 2, 3]

[1, 100, 3]

[100, 2, 3]

**Question 2. What is the output?**

const sparseNumbers = [10, , 30];\
console.log(sparseNumbers.filter(() => true).length);

3

2

1

**Question 3. What is the output?**

const numbers = [10, 20, 30];\
delete numbers[0];\
console.log(numbers.length);

2

0

3

**Question 4. What is the output?**

const numbers = [10, 20, 10, 30];\
console.log(numbers.filter(currentNumber => currentNumber !== 10));

[20, 30]

[10, 20, 30]

[20, 10, 30]

**Question 5. What is the output?**

const sparseNumbers = [10, , 30];\
Array.prototype[1] = 20;\
console.log(sparseNumbers.filter(() => true));\
delete Array.prototype[1];

[10, 30]

[10, 20, 30]

[10, empty, 30]

Submit answers

These concepts are particularly useful when implementing JavaScript polyfills and solving senior-level array manipulation interview problems.
