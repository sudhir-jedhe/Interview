***reverse.md***

It looks like you're exploring various ways to implement the **reverse** functionality for arrays in JavaScript. You've provided a number of approaches, and I'll break them down and clarify what they do. Some methods attempt to reverse an array by mutating it, others do it immutably, and a few try to implement the custom reverse method inline.

```javascript
const originalArray = [1, 2, 3, 4, 5];
const reversedArray = originalArray.reverse()
console.log(reversedArray); // Output: [5, 4, 3, 2, 1]
console.log(originalArray); // Output: [5, 4, 3, 2, 1]  mutate original
 
```

```javascript
const originalArray = [1, 2, 3, 4, 5];
const toReversedArray = originalArray.toReversed()
console.log(reversedArray); // Output: [5, 4, 3, 2, 1]
console.log(originalArray); // Output: [1, 2, 3, 4, 5] not  mutate original
```

### 1. **Custom Reverse Method Using Swapping**

This is a simple approach to reversing an array in place by swapping the elements from the start and the end:

```javascript
Array.prototype.customReverse = function () {
  let left = 0;
  let right = this.length - 1;

  while (left < right) {
    [this[left], this[right]] = [this[right], this[left]]; // Swap elements
    left++;
    right--;
  }
  return this; // Return the modified array
};
```

**Explanation:**

- This method directly modifies the array in place.
- It uses two pointers (`left` and `right`) to traverse the array from both ends, swapping the values until the pointers meet in the middle.

**Example:**

```javascript
const arr = [1, 2, 3, 4, 5];
console.log(arr.customReverse()); // Output: [5, 4, 3, 2, 1]
```

---

### 2. **Using `reverse` Method** (Built-in JS Method)

JavaScript provides a built-in method `.reverse()` that reverses the array in place:

```javascript
let numbers_array = [1, 2, 3, 4, 5];
numbers_array.reverse();
console.log(numbers_array); // Output: [5, 4, 3, 2, 1]
```

This method directly mutates the original array.

---

### 3. **Reversing Using `for` Loop**

You can reverse an array by iterating over it in reverse order and pushing each element into a new array:

```javascript
let original_array = [1, 2, 3, 4];
let reversed_array = [];

for (let i = original_array.length - 1; i >= 0; i--) {
  reversed_array.push(original_array[i]);
}

console.log(reversed_array); // Output: [4, 3, 2, 1]
```

**Explanation:**

- This method doesn't modify the original array but creates a new array (`reversed_array`) and populates it in reverse order.

---

### 4. **Using `forEach` Method with `unshift`**

Another way to reverse an array is by iterating through it and using `unshift` to add each element to the front of a new array:

```javascript
let original_array = [1, 2, 3, 4];
let reversed_array = [];

original_array.forEach((element) => {
  reversed_array.unshift(element); // Insert at the beginning
});

console.log(reversed_array); // Output: [4, 3, 2, 1]
```

**Explanation:**

- `unshift` adds the element to the front of the new array, thus reversing the order.
- This method works but can be less efficient for large arrays due to the re-indexing of the array each time `unshift` is called.

---

### 5. **Reversing Using `reduce` Method**

You can use `reduce` to build a new array in reverse order:

```javascript
let original_array = [1, 2, 3, 4];
let reversed_array = original_array.reduce((acc, item) => [item].concat(acc), []);

console.log(reversed_array); // Output: [4, 3, 2, 1]
```

**Explanation:**

- This method iterates through the array and concatenates each item to the front of an accumulator array (`acc`), effectively reversing the order.

---

### 6. **Reversing Using `map` Method**

You can also reverse an array by mapping the elements to a new array based on their reverse index:

```javascript
let array = [1, 2, 3, 4, 5];
let reverse_array = array.map((item, idx) => array[array.length - 1 - idx]);

console.log(reverse_array); // Output: [5, 4, 3, 2, 1]
```

**Explanation:**

- This method works by mapping each element to the corresponding element in the reversed array, based on the calculated index.

---

### 7. **Handling `null` or `undefined` in Custom Reverse**

In the example below, a `customReverse` function is defined to handle `null` or `undefined` cases and ensure that the reversal logic works safely:

```javascript
function customReverse() {
  "use strict";

  if (this === null || this === undefined) {
    throw new TypeError("Array.prototype.reverse called on null or undefined");
  }

  const list = Object(this); // Convert `this` to an object if it is not
  const length = list.length || 0;

  if (!length) {
    return this;
  }

  const mid = parseInt(length / 2);
  let temp;
  let i = 0;
  let j;

  while (i < mid) {
    j = length - i - 1;
    const lowerExists = Object.prototype.hasOwnProperty.call(list, i);
    const upperExists = Object.prototype.hasOwnProperty.call(list, j);

    if (lowerExists && upperExists) {
      temp = this[i];
      this[i] = this[j];
      this[j] = temp;
    } else if (!lowerExists && upperExists) {
      this[i] = this[j];
      delete this[j];
    } else if (lowerExists && !upperExists) {
      this[j] = this[i];
      delete this[i];
    }

    i++;
  }

  return this;
}

Array.prototype.customReverse = customReverse;
```

**Explanation:**

- This method checks for null or undefined values before proceeding with the reversal.
- It uses `Object.prototype.hasOwnProperty` to check whether the elements exist in the object, then swaps elements accordingly.

---

### 8. **Incorrect Swap Example**

```javascript
function customReverse() {
  "use strict";

  function swap(a, b) {
    let temp = a;
    a = b;
    b = temp;
  }

  let i = 0;
  let j = this.length;

  while (i < j) {
    swap(this[i], this[j]); // Incorrect swap logic
    i++;
    j--;
  }

  return this;
}

Array.prototype.customReverse = customReverse;
```

**Note:**

- The issue with the `swap` function here is that it only swaps the values `a` and `b` in a local scope, not in the original array. The proper way to swap would be to use array indices to mutate the actual elements of the array.

### Final Thoughts

- Your first implementation of `customReverse` using `left` and `right` pointers is the most efficient and correct one for swapping elements in place.
- Other methods, such as using `forEach`, `reduce`, and `map`, create new arrays and are often less efficient.
- The built-in `reverse()` method is the most optimized for reversing arrays in JavaScript.

Let me know if you need more detailed explanations or improvements!

Your `reverse.md` covers most common JavaScript approaches. The two-pointer swapping implementation is correct and is the best custom in-place solution.

There are a few important corrections and senior-level JavaScript details worth adding:

1. Your `toReversed()` example logs `reversedArray` instead of `toReversedArray`.
2. `reverse()` mutates the original array, while `toReversed()` returns a new array.
3. The custom implementation added to `Array.prototype` works, but modifying built-in prototypes is generally discouraged in production.
4. The `null`/`undefined` implementation needs some corrections to behave more like the native method, especially for sparse arrays and generic array-like objects.
5. `reduce()` with `concat()` repeatedly creates arrays and can be less efficient than a simple loop.

# **1. Built-in reverse methods**

## **A.&#x20;**`reverse()`**&#x20;– mutates original array**

```javascript
const originalArray = [1, 2, 3, 4, 5];

const reversedArray = originalArray.reverse();

console.log(reversedArray);
// [5, 4, 3, 2, 1]

console.log(originalArray);
// [5, 4, 3, 2, 1]
```

- Time: O(n)
- Extra space: O(1) auxiliary space at the algorithm level.
- Mutates original: Yes.

## **B.&#x20;**`toReversed()`**&#x20;– immutable reverse**

```javascript
const originalArray = [1, 2, 3, 4, 5];

const reversedArray = originalArray.toReversed();

console.log(reversedArray);
// [5, 4, 3, 2, 1]

console.log(originalArray);
// [1, 2, 3, 4, 5]
```

- Time: O(n)
- Extra space: O(n).
- Mutates original: No.
- Availability: ES2023; check runtime support if targeting older browsers or Node.js versions.

**Important:** Both methods perform a shallow reversal. They do not clone nested objects.

```javascript
const original = [{ id: 1 }, { id: 2 }];
const reversed = original.toReversed();

console.log(reversed[0] === original[1]); // true
```

# **2. Custom reverse using two pointers**

Best custom in-place approach

Your implementation is correct:

```javascript
function customReverse(arr) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    [arr[left], arr[right]] = [arr[right], arr[left]];

    left++;
    right--;
  }

  return arr;
}

console.log(customReverse([1, 2, 3, 4, 5]));
// [5, 4, 3, 2, 1]
```

### **Dry run**

Input:

```javascript
[1, 2, 3, 4, 5]
```

| Iteration | Left | Right | Array         |
| --------- | ---- | ----- | ------------- |
| Initial   | 0    | 4     | `[1,2,3,4,5]` |
| 1         | 0    | 4     | `[5,2,3,4,1]` |
| 2         | 1    | 3     | `[5,4,3,2,1]` |
| Stop      | 2    | 2     | `[5,4,3,2,1]` |

The pointers meet in the middle, so no further swaps are required.

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1).

# **3. Reverse using a for loop**

Your approach is correct and creates a new array.

```javascript
function reverseArray(arr) {
  const result = [];

  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }

  return result;
}

console.log(reverseArray([1, 2, 3, 4]));
// [4, 3, 2, 1]
```

Complexity:

- Time: O(n).
- Space: O(n).

This is a good alternative when you must preserve the original array.

# **4. Reverse using&#x20;**`forEach()`**&#x20;and&#x20;**`unshift()`

Your implementation works for ordinary dense arrays:

```javascript
function reverseUsingForEach(arr) {
  const result = [];

  arr.forEach((item) => {
    result.unshift(item);
  });

  return result;
}

console.log(reverseUsingForEach([1, 2, 3, 4]));
// [4, 3, 2, 1]
```

**Why is this less efficient?**

`unshift()` inserts at index zero and shifts existing elements to the right.

For example:

```javascript
result.unshift(1); // [1]
result.unshift(2); // [2, 1]
result.unshift(3); // [3, 2, 1]
result.unshift(4); // [4, 3, 2, 1]
```

- Time: O(n²) in the typical array cost model.
- Space: O(n).
- Mutates original: No.

Avoid this approach for large arrays.

# **5. Reverse using&#x20;**`reduce()`

Your implementation is correct for dense arrays:

```javascript
function reverseUsingReduce(arr) {
  return arr.reduce((acc, item) => {
    return [item].concat(acc);
  }, []);
}

console.log(reverseUsingReduce([1, 2, 3, 4]));
// [4, 3, 2, 1]
```

However, each `concat()` creates a new array and copies the accumulated elements.

This results in O(n²) total work.

A better use of `reduce()` is to preallocate the output:

```javascript
function reverseUsingReduce(arr) {
  return arr.reduce((result, item, index) => {
    result[arr.length - 1 - index] = item;
    return result;
  }, new Array(arr.length));
}
```

- Time: O(n).
- Space: O(n).
- Does not mutate the input.

# **6. Reverse using&#x20;**`map()`

Your approach:

```javascript
function reverseUsingMap(arr) {
  return arr.map((item, index) => {
    return arr[arr.length - 1 - index];
  });
}

console.log(reverseUsingMap([1, 2, 3, 4, 5]));
// [5, 4, 3, 2, 1]
```

This is correct for dense arrays.

- Time: O(n).
- Space: O(n).
- Does not mutate the input.

**Important sparse-array limitation:** `map()` skips holes in the original array. The resulting hole positions are based on the original array's positions, not necessarily their reversed positions. Therefore, this is not a fully equivalent replacement for native `reverse()` on sparse arrays.

# **7. Another approach: Recursive reverse**

A recursive approach is useful for understanding recursion, although it is not recommended for large arrays.

```javascript
function reverseRecursive(arr) {
  if (arr.length <= 1) return arr;

  return [
    arr[arr.length - 1],
    ...reverseRecursive(arr.slice(0, -1))
  ];
}

console.log(reverseRecursive([1, 2, 3, 4]));
// [4, 3, 2, 1]
```

Complexity:

- Time: O(n²), because `slice()` and array spreading repeatedly copy elements.
- Space: O(n²) overall allocation, plus O(n) recursion depth.

This is primarily an educational approach. JavaScript does not guarantee tail-call optimization in typical runtimes, so deep recursion can cause a stack overflow.

# **8. Custom reverse: important sparse-array behavior**

Your advanced implementation tries to reproduce native `reverse()` behavior for sparse arrays.

Consider:

```javascript
const arr = [1, , 3, 4];

arr.reverse();

console.log(arr);
// [4, 3, <empty>, 1]
```

A hole is not the same as an explicit `undefined`.

```javascript
const arr = [1, undefined, 3];

console.log(1 in arr); // true
console.log(0 in arr); // true
```

For a hole:

```javascript
const arr = [1, , 3];

console.log(1 in arr); // false
```

Native `reverse()` preserves this distinction while moving elements.

Your custom implementation has some limitations:

- It checks own properties with `hasOwnProperty`, whereas native reversal uses property-existence checks that include inherited indexed properties.
- `length || 0` is not equivalent to the native array-like length conversion.
- Generic array-like objects and accessor properties can behave differently.
- It does not fully reproduce native error handling and property descriptor behavior.

For an interview question asking you to implement reverse for ordinary arrays, use the simple two-pointer implementation. Only reproduce native specification behavior if the interviewer explicitly asks for it.

# **9. Why your incorrect swap example fails**

Your example:

```javascript
function swap(a, b) {
  let temp = a;
  a = b;
  b = temp;
}
```

JavaScript passes argument values to functions. Reassigning local parameters does not update the original array.

For example:

```javascript
let x = 10;
let y = 20;

swap(x, y);

console.log(x, y);
// 10, 20
```

**Correct solution: pass the array and indices.**

```javascript
function swap(arr, i, j) {
  const temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
}
```

Then:

```javascript
function customReverse(arr) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    swap(arr, left, right);
    left++;
    right--;
  }

  return arr;
}
```

Also, your incorrect example initializes `j = this.length`. The last valid index is `this.length - 1`, so it would need that correction too.

# **10. Comparison of all approaches**

| Approach                  | Time  | Extra space    | Mutates input? |
| ------------------------- | ----- | -------------- | -------------- |
| `reverse()`               | O(n)  | O(1) auxiliary | Yes            |
| `toReversed()`            | O(n)  | O(n)           | No             |
| Two pointers              | O(n)  | O(1)           | Yes            |
| Reverse for loop + push   | O(n)  | O(n)           | No             |
| `forEach()` + `unshift()` | O(n²) | O(n)           | No             |
| `reduce()` + concat       | O(n²) | O(n)           | No             |
| `reduce()` + index        | O(n)  | O(n)           | No             |
| `map()`                   | O(n)  | O(n)           | No             |
| Recursion + slice         | O(n²) | O(n²) overall  | No             |

*Complexities assume ordinary dense arrays and the usual JavaScript array cost model.*

# **11. Should you extend&#x20;**`Array.prototype`**?**

You wrote:

```javascript
Array.prototype.customReverse = function () {
  // implementation
};
```

This works, but generally avoid modifying built-in prototypes in production because:

- It can conflict with other libraries.
- It changes behavior globally.
- Enumerable properties can interfere with object iteration.
- It makes code harder to maintain.

For interview practice, prefer a standalone function:

```javascript
function customReverse(arr) {
  // implementation
}
```

If extending a prototype is explicitly required, define the method as non-enumerable using `Object.defineProperty()`.

# **12. Important edge cases to test**

```javascript
customReverse([]);
// []

customReverse([1]);
// [1]

customReverse([1, 2]);
// [2, 1]

customReverse([1, 2, 3]);
// [3, 2, 1]

customReverse([1, 2, 3, 4]);
// [4, 3, 2, 1]

customReverse(["a", "b", "c"]);
// ["c", "b", "a"]

customReverse([null, undefined, 10]);
// [10, undefined, null]
```

Also test:

- Arrays containing objects.
- Arrays containing duplicate values.
- Sparse arrays, if native-like behavior is required.
- Whether the original array should be mutated.
- Frozen arrays: native in-place reversal cannot modify a frozen array and throws in strict mode.

# **13. Senior JavaScript interview questions**

Try answering before revealing the answers.

**Interview practice**

15/15 revealed

1.What is the difference between reverse() and toReversed()?

reverse() modifies the original array. toReversed() returns a new reversed array and leaves the original unchanged.

2.Does reverse() perform a deep copy?

No. It only changes element positions. Object references inside the array remain the same.

3.What is the time complexity of reverse()?

O(n), because approximately half the elements need to be swapped.

4.Why does the two-pointer approach stop when left >= right?

Every pair has been swapped once. The middle element of an odd-length array does not need to move.

5.Can you reverse an array without using another array?

Yes. Use two pointers and swap elements in place. Auxiliary space is O(1).

6.Why is unshift() less efficient for repeated insertion?

It may shift existing elements to make room at the beginning, resulting in O(n²) total work when repeatedly used.

7.Why is reduce() with concat() potentially O(n²)?

Each iteration creates a new array and copies previously accumulated elements.

8.What is the difference between a sparse array and an array containing undefined?

A sparse array has missing indexed properties. An explicit undefined value is an existing property whose value is undefined.

9.Does map() visit empty slots?

No. map() skips holes, so it does not automatically reproduce native reverse() behavior for sparse arrays.

10.Why does passing an array value to swap(a,b) not modify the original elements?

The parameters receive values. Reassigning local variables does not update the caller's array positions. Pass the array and indices instead.

11.Why should we avoid modifying Array.prototype?

It can cause global side effects, conflicts with other libraries, and unexpected iteration behavior.

12.How would you reverse an array immutably in older JavaScript environments?

Use a loop to populate a new array from the last index to the first, or use a copied array followed by reverse().

13.What happens when you reverse an array containing objects?

The references move to different positions, but the objects themselves are not cloned or modified.

14.How would you reverse an array in React state?

Use a new array, for example setItems(previous => previous.toReversed()). For older environments, use setItems(previous => [...previous].reverse()).

15.Can reverse() be used on array-like objects?

Yes. The native method is generic and operates on objects with a length and indexed properties, subject to writable/configurable property requirements.

Hide all answers

# **Final interview takeaway**

For a senior JavaScript interview, remember:

- **Built-in:** `reverse()` for in-place reversal.
- **Immutable:** `toReversed()` for a new reversed array.
- **Algorithm:** Two pointers for an O(n) time, O(1) auxiliary-space custom solution.
- **Performance:** Avoid repeated `unshift()` and `concat()` in loops.
- **JavaScript internals:** Understand sparse arrays, shallow copies, and prototype modification.

The two-pointer approach is the implementation you should be comfortable writing and explaining without assistance.
