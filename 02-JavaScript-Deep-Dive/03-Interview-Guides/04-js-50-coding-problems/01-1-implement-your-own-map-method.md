# Implement your own map() method

## **1. Implement your own **`map()`** method**

**Problem:** Create a custom implementation of `Array.prototype.map()`.

`map()` transforms every array element and returns a new array without modifying the original.

```javascript
Array.prototype.myMap = function (callback, thisArg) {
  if (this == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const array = Object(this);
  const result = new Array(array.length);

  for (let i = 0; i < array.length; i++) {
    if (i in array) {
      result[i] = callback.call(thisArg, array[i], i, array);
    }
  }

  return result;
};

const numbers = [1, 2, 3, 4];

const result = numbers.myMap((num) => num * 2);

console.log(result);
// [2, 4, 6, 8]
```

**How it works:**

1. Validate the callback.
2. Convert the receiver to an object.
3. Create a result array of the same length.
4. Iterate over existing indexes.
5. Invoke the callback with value, index and original array.
6. Return the new array.

**Optimization and edge cases:**

- Preserve sparse array holes using `if (i in array)`.
- Support `thisArg`.
- Do not mutate the original array.
- Native array methods have specification details beyond this educational implementation.

**Complexity:** O(n) time, O(n) output space.

