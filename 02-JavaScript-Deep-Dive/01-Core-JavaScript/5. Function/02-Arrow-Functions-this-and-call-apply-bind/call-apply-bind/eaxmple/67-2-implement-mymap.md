# **2. Implement **`myMap()`

## **How native **`map()`** works**

Native `map()`:

1. Validates that the receiver is not null or undefined.
2. Converts the receiver to an object.
3. Reads and normalizes its length.
4. Creates a new result array with that length.
5. Checks whether each index exists using `HasProperty`.
6. Invokes the callback for existing indexes only.
7. Stores the callback result at the corresponding index.

**Important:** `map()` skips holes in sparse arrays, preserving those holes in the result.

## **Implementation**

```js
Array.prototype.myMap = function (callback, thisArg) {
  if (this == null) {
    throw new TypeError("Cannot map null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const source = Object(this);
  const length = source.length >>> 0;

  const result = new Array(length);

  for (let i = 0; i < length; i++) {
    if (i in source) {
      result[i] = callback.call(thisArg, source[i], i, source);
    }
  }

  return result;
};
```

### **Example 1: Transform values**

```js
const numbers = [1, 2, 3, 4];

const result = numbers.myMap((value) => {
  return value * 2;
});

console.log(result);
// [2, 4, 6, 8]
```

### **Example 2: Callback arguments**

```js
const users = ["Alex", "John", "Sam"];

const result = users.myMap((value, index, array) => {
  return `${index}: ${value} (total: ${array.length})`;
});

console.log(result);
```

Output:

```text
[
  "0: Alex (total: 3)",
  "1: John (total: 3)",
  "2: Sam (total: 3)"
]
```

The callback receives:

- `value`: Current element.
- `index`: Current index.
- `array`: Original source array.

### **Example 3: **`thisArg`

```js
const multiplier = {
  factor: 5
};

const numbers = [1, 2, 3];

const result = numbers.myMap(function (value) {
  return value * this.factor;
}, multiplier);

console.log(result);
// [5, 10, 15]
```

**Interview point:** Use a regular callback function when you want `thisArg` to control `this`. An arrow callback has lexical `this` and ignores the supplied `thisArg`.

## **Tricky **`map()`** test cases**

### **Test 1: Sparse arrays**

```js
const numbers = [1, , 3];

const result = numbers.myMap(value => value * 2);

console.log(result);
// [2, empty, 6]

console.log(1 in result);
// false
```

Why? The method checks whether the index exists before invoking the callback.

### **Test 2: Modifying the original array**

```js
const numbers = [1, 2, 3];

const result = numbers.myMap((value, index, array) => {
  if (index === 0) {
    array.push(4);
  }

  return value * 2;
});

console.log(result);
// [2, 4, 6]

console.log(numbers);
// [1, 2, 3, 4]
```

The initial length is captured before iteration. Appended elements beyond that length are not visited.

### **Test 3: Changing an upcoming element**

```js
const numbers = [1, 2, 3];

const result = numbers.myMap((value, index, array) => {
  if (index === 0) {
    array[1] = 100;
  }

  return value;
});

console.log(result);
// [1, 100, 3]
```

The value is read when its index is visited, not copied at the start.

