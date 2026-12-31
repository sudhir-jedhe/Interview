# **5. Implement **`myFlat()`

`flat()` creates a new array by flattening nested arrays to a specified depth.

Native behavior:

```js
const numbers = [1, [2, [3, [4]]]];

console.log(numbers.flat());
// [1, 2, [3, [4]]]

console.log(numbers.flat(2));
// [1, 2, 3, [4]]

console.log(numbers.flat(Infinity));
// [1, 2, 3, 4]
```

Default depth is `1`.

## **Implementation using recursion**

```js
Array.prototype.myFlat = function (depth = 1) {
  if (this == null) {
    throw new TypeError("Cannot flat null or undefined");
  }

  const source = Object(this);
  const length = source.length >>> 0;

  const result = [];

  function flatten(array, currentDepth) {
    for (let i = 0; i < array.length; i++) {
      // Skip holes in sparse arrays.
      if (!(i in array)) {
        continue;
      }

      const value = array[i];

      if (Array.isArray(value) && currentDepth > 0) {
        flatten(value, currentDepth - 1);
      } else {
        result.push(value);
      }
    }
  }

  const normalizedDepth = Number.isNaN(Number(depth))
    ? 0
    : Math.trunc(Number(depth));

  flatten(source, normalizedDepth);

  return result;
};
```

This is an educational implementation. It handles ordinary arrays and depth values, but does not fully reproduce native `flat()` behavior for custom species, proxies, and every specification-level conversion edge case.

### **Example 1: Default depth**

```js
const numbers = [1, [2, 3], [4, 5]];

console.log(numbers.myFlat());
// [1, 2, 3, 4, 5]
```

### **Example 2: Depth 2**

```js
const numbers = [
  1,
  [2, [3, 4]],
  [5, [6, [7]]]
];

console.log(numbers.myFlat(2));
// [1, 2, 3, 4, 5, 6, [7]]
```

### **Example 3: Infinite depth**

```js
const numbers = [
  1,
  [2, [3, [4, [5]]]]
];

console.log(numbers.myFlat(Infinity));
// [1, 2, 3, 4, 5]
```

### **Example 4: Negative depth**

```js
const numbers = [1, [2, [3]]];

console.log(numbers.myFlat(-1));
// [1, [2, [3]]]
```

A negative depth behaves like zero: no nested array is flattened.

## **Tricky **`flat()`** test cases**

### **Test 1: Sparse arrays**

```js
const numbers = [1, , 3, [4, , 6]];

console.log(numbers.myFlat());
// [1, 3, 4, 6]
```

Native `flat()` removes holes from arrays at the levels being flattened.

### **Test 2: Flatten only arrays**

```js
const data = [
  1,
  { values: [2, 3] },
  [4, 5]
];

console.log(data.myFlat());
// [1, { values: [2, 3] }, 4, 5]
```

`flat()` does not recursively flatten arrays inside objects.

### **Test 3: Strings are not flattened**

```js
const data = [
  "hello",
  ["react", "javascript"]
];

console.log(data.myFlat());
// ["hello", "react", "javascript"]
```

A string is not treated as a nested array or iterable.

### **Test 4: Depth zero**

```js
const data = [1, [2, [3]]];

console.log(data.myFlat(0));
// [1, [2, [3]]]
```

### **Test 5: Original array remains unchanged**

```js
const data = [1, [2, [3]]];

const result = data.myFlat(Infinity);

console.log(data);
// [1, [2, [3]]]

console.log(result);
// [1, 2, 3]
```

`flat()` creates a new outer array. It does not deep-clone objects or other retained values.

### **Test 6: Nested array reference**

```js
const nested = [2, 3];

const data = [1, nested];

const result = data.myFlat();

console.log(result);
// [1, 2, 3]
```

The nested array is expanded into the result. Objects within the array would retain their original references.

