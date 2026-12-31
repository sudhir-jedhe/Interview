***rest.md***

It looks like you're implementing a function called `_rest`, which is designed to mimic the behavior of `Array.prototype.slice()` but for the "rest" of the array after a given index. This is essentially what `_.rest` does in libraries like **Lodash**.

### **Explanation:**

The function `_rest` takes two parameters:

1. `list`: The array (or array-like object) from which to extract the "rest" of the elements.
2. `number`: The index from which to begin extracting the elements. If `number` is not provided, it defaults to `1`, which means the first element will be excluded.

The function uses `Array.prototype.slice` to extract all elements starting from the provided index onward. If no index is provided, it starts from index `1`, effectively removing the first element.

### **Code Breakdown:**

```javascript
const slice = Array.prototype.slice; // Grab slice method from Array.prototype

function _rest(list, number) {
    return slice.call(list, number || 1); // Use slice with list and number or 1 as default
}

module.exports = _rest;  // Export _rest function to make it usable elsewhere
```

### **How It Works:**

1. `slice.call(list, number || 1)` invokes `slice` with `list` (which can be an array or array-like object) and the starting index. If `number` is not provided, it defaults to `1` (so it skips the first item).
2. The `slice` method returns a shallow copy of the elements from `list`, starting from index `number` onward.

### **Examples:**

```javascript
const _rest = require('./rest');  // Assuming _rest function is in rest.js file

let arr = [1, 2, 3, 4, 5];

console.log(_rest(arr));  // [2, 3, 4, 5]
console.log(_rest(arr, 2));  // [3, 4, 5]
```

### **In Comparison to Other Functions:**

The `_.rest` method in Lodash or Underscore works similarly:

- Lodash: `_.rest([1, 2, 3])` returns `[2, 3]`
- Underscore: `_.rest([1, 2, 3])` returns `[2, 3]`

This is effectively the "rest" of the array after the first element (or any specified number of elements).

### **Note:**

- The function works for both real arrays and array-like objects (such as `arguments` in functions).
- It's a simple utility to extract the "rest" of an array without modifying the original array.

Let me know if you'd like further explanations or examples!

Your `_rest` implementation is correct for the basic use case: returning all elements after a specified starting index.

However, there are some important JavaScript details to correct, especially around default parameters, falsy values, negative indexes, and the difference between Lodash, Underscore, and JavaScript's native `slice()`.

# **1. Review your implementation**

Your original code:

```javascript
const slice = Array.prototype.slice;

function _rest(list, number) {
  return slice.call(list, number || 1);
}

module.exports = _rest;
```

Example:

```javascript
_rest([1, 2, 3, 4, 5]);
// [2, 3, 4, 5]

_rest([1, 2, 3, 4, 5], 2);
// [3, 4, 5]
```

**Important issue:**

```javascript
number || 1
```

uses the default value whenever `number` is falsy.

For example:

```javascript
_rest([1, 2, 3], 0);
```

Expected when explicitly passing zero:

```javascript
[1, 2, 3]
```

But your implementation returns:

```javascript
[2, 3]
```

because `0 || 1` evaluates to `1`.

# **2. Recommended implementation**

Use a default parameter:

```javascript
function rest(list, start = 1) {
  return Array.prototype.slice.call(list, start);
}

module.exports = rest;
```

Or use `Array.from()` if you specifically want to support iterable inputs as well as array-like inputs:

```javascript
function rest(list, start = 1) {
  return Array.from(list).slice(start);
}
```

The first implementation is closer to native `slice()` behavior for array-like objects. The second also accepts iterables such as Sets and generators.

Examples:

```javascript
rest([1, 2, 3, 4, 5]);
// [2, 3, 4, 5]

rest([1, 2, 3, 4, 5], 2);
// [3, 4, 5]

rest([1, 2, 3, 4, 5], 0);
// [1, 2, 3, 4, 5]

rest([1, 2, 3, 4, 5], -2);
// [4, 5]
```

# **3. Understand how&#x20;**`slice()`**&#x20;handles indexes**

JavaScript's `slice(start)` supports positive and negative indexes.

Given:

```javascript
const arr = [10, 20, 30, 40, 50];
```

| Start | Result             |
| ----- | ------------------ |
| `0`   | `[10,20,30,40,50]` |
| `1`   | `[20,30,40,50]`    |
| `2`   | `[30,40,50]`       |
| `-1`  | `[50]`             |
| `-2`  | `[40,50]`          |
| `-5`  | `[10,20,30,40,50]` |
| `10`  | `[]`               |

Negative indexes count from the end of the array.

For an array of length 5:

\\[ \text{effectiveStart} = \max(5 + start, 0) \\]

for a negative starting index.

# **4. Approach 2: Using a for loop**

You can implement the same functionality without using `slice()`.

```javascript
function restUsingLoop(arr, start = 1) {
  const result = [];

  const n = arr.length;

  let index = start < 0
    ? Math.max(n + start, 0)
    : Math.min(start, n);

  for (let i = index; i < n; i++) {
    result.push(arr[i]);
  }

  return result;
}
```

This version assumes `start` is a finite integer.

Example:

```javascript
restUsingLoop([10, 20, 30, 40, 50], 2);
// [30, 40, 50]
```

- Time: O(n) for the returned portion, with O(n) worst-case time.
- Space: O(n) for the result.

One subtle difference: this simple loop reads holes as `undefined` and pushes them into the result. Native `slice()` preserves sparse holes. A fully native-compatible implementation needs additional property-existence handling.

# **5. Approach 3: Using array destructuring**

If your requirement is simply to remove the first element and return the remaining elements, destructuring is concise.

```javascript
function restUsingDestructuring(arr) {
  const [, ...rest] = arr;
  return rest;
}

console.log(restUsingDestructuring([10, 20, 30, 40]));
// [20, 30, 40]
```

To support a configurable number of skipped elements:

```javascript
function restUsingDestructuring(arr, start = 1) {
  return [...arr].slice(start);
}
```

This supports iterable inputs through the spread operator, but it first copies the entire iterable.

# **6. Approach 4: Using&#x20;**`Array.from()`

`Array.from()` is useful when you want to support array-like objects and iterable objects.

```javascript
function restUsingArrayFrom(list, start = 1) {
  return Array.from(list).slice(start);
}
```

Examples:

```javascript
restUsingArrayFrom("HELLO");
// ["E", "L", "L", "O"]

restUsingArrayFrom(new Set([10, 20, 30, 40]));
// [20, 30, 40]
```

Note that strings and Sets are iterable, but they are not ordinary arrays.

# **7. Important correction: Lodash vs. Underscore**

Your comparison needs one correction.

| Library / method              | Purpose                                                             |
| ----------------------------- | ------------------------------------------------------------------- |
| Underscore `_.rest(array, n)` | Returns array elements after the first `n` elements; default is 1.  |
| Lodash `_.tail(array)`        | Returns all elements except the first.                              |
| Lodash `_.drop(array, n)`     | Drops the first `n` elements; default is 1.                         |
| Lodash `_.rest(func)`         | Creates a function that collects remaining arguments into an array. |

For Lodash, use:

```javascript
_.tail([1, 2, 3]);
// [2, 3]

_.drop([1, 2, 3], 2);
// [3]
```

`_.rest()` in Lodash is a function-argument utility, not the array-tail utility.

# **8. Difference between rest parameters and your&#x20;**`_rest`**&#x20;function**

JavaScript also has a feature called **rest parameters**.

```javascript
function sum(first, ...remaining) {
  console.log(first);
  console.log(remaining);
}

sum(10, 20, 30, 40);

// first: 10
// remaining: [20, 30, 40]
```

Your `_rest()` function extracts elements from an existing collection.

Rest parameters collect remaining function arguments.

They are related concepts, but they solve different problems.

# **9. Edge cases to test**

Using the recommended implementation:

```javascript
function rest(list, start = 1) {
  return Array.prototype.slice.call(list, start);
}
```

| Input     | Start   | Output    |
| --------- | ------- | --------- |
| `[1,2,3]` | omitted | `[2,3]`   |
| `[1,2,3]` | `0`     | `[1,2,3]` |
| `[1,2,3]` | `1`     | `[2,3]`   |
| `[1,2,3]` | `2`     | `[3]`     |
| `[1,2,3]` | `5`     | `[]`      |
| `[1,2,3]` | `-1`    | `[3]`     |
| `[]`      | omitted | `[]`      |
| `[1,2,3]` | `-5`    | `[1,2,3]` |

One more important point: `slice()` returns a shallow copy. Nested objects are not cloned.

```javascript
const original = [{ id: 1 }, { id: 2 }];

const result = rest(original, 0);

console.log(result === original); // false
console.log(result[0] === original[0]); // true
```

# **10. Complexity comparison**

| Approach               | Time            | Extra space  | Supports iterables? |
| ---------------------- | --------------- | ------------ | ------------------- |
| `slice.call()`         | O(n) worst case | O(n) output  | No                  |
| For loop               | O(n) worst case | O(n) output  | No                  |
| Destructuring          | O(n)            | O(n)         | Yes                 |
| `Array.from().slice()` | O(n)            | O(n) or more | Yes                 |

# **11. Senior JavaScript interview questions**

**Interview practice**

15/15 revealed

1.What is the difference between slice() and splice()?

slice() returns a shallow copy without modifying the original. splice() modifies the original by removing, replacing, or inserting elements.

2.Why is number || 1 problematic?

Because zero is falsy. Passing zero should return the entire array, but number || 1 changes it to one.

3.What is the difference between || and ???

|| uses the right-hand value for any falsy left-hand value. ?? uses it only when the left-hand value is null or undefined.

4.What does slice(-2) return?

The last two elements of the array.

5.Does slice() mutate the original array?

No. It creates a shallow copy of the selected portion.

6.Can Array.prototype.slice.call() work on arguments?

Yes. arguments is array-like, so slice can be borrowed to create an array from it.

7.Does slice() work directly on a Set?

No. A Set is iterable but does not have array-like indexed elements and a length property. Array.from(set) can convert it first.

8.What is the difference between rest parameters and a rest utility function?

Rest parameters collect remaining function arguments. A rest utility extracts a portion of an existing collection.

9.What is the difference between Lodash \_.tail() and \_.drop()?

\_.tail() returns everything except the first element. \_.drop() removes a configurable number of elements from the beginning.

10.Does slice() perform a deep copy?

No. It creates a shallow copy, preserving references to nested objects.

11.How does slice() handle negative indexes?

It calculates the index relative to the end of the collection, bounded between zero and its length.

12.What happens if start is greater than the array length?

slice() returns an empty array.

13.Does slice() preserve sparse array holes?

Yes. It preserves missing indexed properties in the copied range.

14.How would you implement rest for a generator?

Convert the generator to an array using Array.from(), then call slice(). Be aware that this consumes the generator.

15.How would you implement a non-mutating drop-first function?

Return arr.slice(1), or use a configurable start parameter with slice().

Hide all answers

## **Final interview takeaway**

For your notes, I recommend keeping this implementation as the primary solution:

```javascript
function rest(arr, start = 1) {
  return Array.prototype.slice.call(arr, start);
}
```

Remember:

- `slice()` does not mutate.
- `splice()` mutates.
- `start = 1` handles omitted or `undefined` arguments correctly.
- `Array.from()` is useful for iterable inputs.
- Lodash `_.drop()` / `_.tail()` are the array utilities to compare against.
