***toReversed.md***

In JavaScript, there isn't a built-in `Array.toReversed()` method, but you can easily implement a custom method that returns a new array with elements in reverse order.

Here’s how you could implement such a method:

### Custom `toReversed()` Method

You can create this method on `Array.prototype` so that it works on any array instance. This method will return a new array with the elements in reverse order without modifying the original array.

```javascript
// Adding toReversed to Array.prototype
Array.prototype.toReversed = function() {
    return [...this].reverse(); // Return a shallow copy of the array and reverse it
};

// Example usage:
const arr = [1, 2, 3, 4, 5];
const reversedArr = arr.toReversed();

console.log(reversedArr); // Output: [5, 4, 3, 2, 1]
console.log(arr);         // Output: [1, 2, 3, 4, 5] (Original array is unchanged)
```

### Explanation

- **`Array.prototype.toReversed`**: We extend the `Array.prototype` to add the `toReversed` method.
- **`[...this]`**: This creates a shallow copy of the array to avoid mutating the original array.
- **`.reverse()`**: This method reverses the newly created array.
- The original array is not modified, as the method returns a new array with reversed elements.

### Why not mutate the array?

If we used `.reverse()` directly on `this`, it would mutate the original array. Returning a copy ensures that the original array remains unchanged, which is often preferred to avoid side effects.

### Example

```javascript
const numbers = [10, 20, 30, 40];
console.log(numbers.toReversed()); // [40, 30, 20, 10]
console.log(numbers);              // [10, 20, 30, 40] (Original array is unchanged)
```

### Performance Considerations

- **Shallow Copying**: Since we're using `[...this]` to create a shallow copy of the array before reversing it, this is generally fine for most use cases. However, if the array is large and contains complex objects, this might add overhead due to the shallow copy.
  
This method should work effectively for most scenarios where you need a reversed copy of the array without altering the original.

# **toReversed.md – Implementation, alternative approaches and interview preparation**

Your implementation is correct in principle, but there is one important correction:

**JavaScript already provides a built-in&#x20;**`Array.prototype.toReversed()`**&#x20;method.**

It was introduced in **ES2023**. It returns a new array without modifying the original array.

## **1. Recommended approach – Built-in&#x20;**`toReversed()`

```javascript
const arr = [1, 2, 3, 4, 5];

const result = arr.toReversed();

console.log(result);
// [5, 4, 3, 2, 1]

console.log(arr);
// [1, 2, 3, 4, 5]
```

### **Difference between&#x20;**`reverse()`**&#x20;and&#x20;**`toReversed()`

| Feature                | `reverse()`    | `toReversed()` |
| ---------------------- | -------------- | -------------- |
| Mutates original array | Yes            | No             |
| Returns an array       | Yes            | Yes            |
| Creates a new array    | No             | Yes            |
| Introduced             | ES1            | ES2023         |
| Time complexity        | O(n)           | O(n)           |
| Extra space            | O(1) auxiliary | O(n)           |

Example:

```javascript
const arr = [1, 2, 3];

const a = arr.reverse();

console.log(a);   // [3, 2, 1]
console.log(arr); // [3, 2, 1]
```

Compare:

```javascript
const arr = [1, 2, 3];

const b = arr.toReversed();

console.log(b);   // [3, 2, 1]
console.log(arr); // [1, 2, 3]
```

## **2. Alternative implementations**

### **Approach 1: Spread + reverse**

Your original approach.

```javascript
function toReversed(arr) {
  return [...arr].reverse();
}

console.log(toReversed([1, 2, 3, 4]));
// [4, 3, 2, 1]
```

**How it works:**

1. Spread creates a shallow copy.
2. `reverse()` modifies the copied array.
3. The copied array is returned.

Complexity: O(n) time, O(n) space.

### **Approach 2: Using&#x20;**`slice()`**&#x20;+ reverse**

```javascript
function toReversed(arr) {
  return arr.slice().reverse();
}

console.log(toReversed([1, 2, 3, 4]));
// [4, 3, 2, 1]
```

`slice()` without arguments creates a shallow copy.

Complexity: O(n) time, O(n) space.

### **Approach 3: Using a&#x20;**`for`**&#x20;loop**

```javascript
function toReversed(arr) {
  const result = [];

  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }

  return result;
}

console.log(toReversed([1, 2, 3, 4]));
// [4, 3, 2, 1]
```

**Advantages:**

- Easy to understand.
- No dependency on `reverse()`.
- Explicit iteration.

Complexity: O(n) time, O(n) space.

### **Approach 4: Using&#x20;**`reduce()`

```javascript
function toReversed(arr) {
  return arr.reduce(
    (result, value) => [value, ...result],
    []
  );
}

console.log(toReversed([1, 2, 3, 4]));
// [4, 3, 2, 1]
```

This is concise but inefficient because each spread creates another array.

- Time complexity: O(n²) in typical implementations.
- Space complexity: O(n²) cumulative allocation.

Avoid this approach for large arrays.

### **Approach 5: Using&#x20;**`reduceRight()`

```javascript
function toReversed(arr) {
  return arr.reduceRight((result, value) => {
    result.push(value);
    return result;
  }, []);
}

console.log(toReversed([1, 2, 3, 4]));
// [4, 3, 2, 1]
```

This is a good functional alternative.

- Time: O(n)
- Space: O(n)

## **3. Manual implementation using two pointers**

This is useful for understanding the reversal algorithm.

```javascript
function toReversed(arr) {
  const result = [...arr];

  let left = 0;
  let right = result.length - 1;

  while (left < right) {
    [result[left], result[right]] =
      [result[right], result[left]];

    left++;
    right--;
  }

  return result;
}

console.log(toReversed([1, 2, 3, 4, 5]));
// [5, 4, 3, 2, 1]
```

The two pointers move toward the center, swapping corresponding elements.

**Two-pointer dry run**

Input: [10, 20, 30, 40, 50]

1

**First swap**

10

50

2

**Second swap**

20

40

3

**Middle element remains**

30

30

Result: [50, 40, 30, 20, 10]

## **4. Important JavaScript edge cases**

### **A. Shallow copy versus deep copy**

```javascript
const users = [
  { id: 1 },
  { id: 2 }
];

const reversed = users.toReversed();

console.log(reversed);
// [{ id: 2 }, { id: 1 }]

reversed[0].id = 100;

console.log(users[1].id);
// 100
```

Why?

`toReversed()` creates a new array, but object references are shared.

It does not deep-clone nested objects.

### **B. Empty array**

```javascript
[].toReversed();

// []
```

### **C. Single element**

```javascript
[10].toReversed();

// [10]
```

### **D. Sparse arrays**

```javascript
const arr = [1, , 3];

console.log(arr.toReversed());
// [3, undefined, 1]
```

Unlike `reverse()`, `toReversed()` reads array elements and creates a dense result. Empty slots become explicit `undefined` values.

### **E. Strings**

```javascript
const value = "hello";

console.log([...value].reverse().join(""));
// "olleh"
```

For Unicode text containing combined characters or emoji sequences, this simple approach may reverse code points rather than user-perceived characters. `Intl.Segmenter` can be used for grapheme-aware reversal.

## **5. Important ES2023 immutable array methods**

JavaScript introduced several non-mutating array methods.

| Mutating method         | Non-mutating alternative |
| ----------------------- | ------------------------ |
| `reverse()`             | `toReversed()`           |
| `sort()`                | `toSorted()`             |
| `splice()`              | `toSpliced()`            |
| Direct index assignment | `with()`                 |

Example:

```javascript
const numbers = [3, 1, 2];

console.log(numbers.toSorted());
// [1, 2, 3]

console.log(numbers);
// [3, 1, 2]
```

These methods are particularly useful in React because immutable updates make state changes easier to reason about.

### **React example**

```javascript
function UserList({ users }) {
  const reversedUsers = users.toReversed();

  return (
    <ul>
      {reversedUsers.map(user => (
        <li key={user.id}>
          {user.name}
        </li>
      ))}
    </ul>
  );
}
```

You avoid accidentally mutating props.

## **6. Complexity comparison**

Let `n` be the array length.

| Approach              | Time  | Extra space                 |
| --------------------- | ----- | --------------------------- |
| Native `toReversed()` | O(n)  | O(n)                        |
| Spread + reverse      | O(n)  | O(n)                        |
| Slice + reverse       | O(n)  | O(n)                        |
| For loop              | O(n)  | O(n)                        |
| ReduceRight           | O(n)  | O(n)                        |
| Reduce + spread       | O(n²) | O(n²) cumulative allocation |
| Two pointers on copy  | O(n)  | O(n)                        |

**Best choices:**

- Modern JavaScript: `toReversed()`.
- Compatibility with older environments: `[...arr].reverse()`.
- Algorithm interview: two pointers.

## **7. Senior JavaScript interview questions**

**Interview practice**

15/15 revealed

1.Does toReversed() mutate the original array?

No. It returns a new array.

2.What is the difference between reverse() and toReversed()?

reverse() modifies the original array, while toReversed() creates and returns a reversed copy.

3.When was toReversed() introduced?

ECMAScript 2023.

4.Does toReversed() perform a deep copy?

No. It copies array elements, but nested objects remain shared references.

5.What is the time complexity of toReversed()?

O(n), because it processes all array elements.

6.Why is reduce() with spread potentially O(n²)?

Each iteration copies an increasingly large accumulator array.

7.What is the difference between slice() and spread for copying arrays?

Both make shallow copies of ordinary arrays, but spread uses iteration while slice uses array slicing semantics.

8.How does toReversed() handle sparse arrays?

It creates a dense result, converting empty slots into undefined values.

9.How can you reverse an array without using built-in reverse methods?

Copy the array and use two pointers to swap elements from both ends.

10.Why is mutating React state arrays problematic?

React relies on state identity and immutable update patterns. Mutations can cause missed updates and unpredictable behavior.

11.Does reversing an array of objects change object properties?

No. It changes element order, but the object references are shared.

12.How do you reverse a string in JavaScript?

For basic strings, [...str].reverse().join(''). For grapheme-aware Unicode text, use Intl.Segmenter.

13.What is the difference between toSorted() and sort()?

toSorted() returns a sorted copy, while sort() sorts the original array in place.

14.What happens when toReversed() is called on an array-like object?

The generic Array.prototype.toReversed method can operate on array-like objects by reading their length and indexed properties.

15.How would you support environments without toReversed()?

Use [...arr].reverse() or Array.from(arr).reverse().

Hide all answers

## **8. Recommended interview answer**

If asked to implement a non-mutating reverse operation:

```javascript
function toReversed(arr) {
  const result = new Array(arr.length);

  for (let i = 0; i < arr.length; i++) {
    result[i] = arr[arr.length - 1 - i];
  }

  return result;
}
```

Explain:

1. Create a new array of the same length.
2. Read elements from the original array in reverse index order.
3. Store them in the new array.
4. Return the new array without modifying the input.

**Senior-level takeaway:** Know the native ES2023 method, understand shallow copying, sparse-array behavior, immutability in React, and the two-pointer implementation.
