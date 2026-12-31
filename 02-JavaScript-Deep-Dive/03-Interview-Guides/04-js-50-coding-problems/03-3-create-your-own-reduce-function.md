# Create your own reduce() function

## **3. Create your own **`reduce()`** function**

**Problem:** Implement an accumulator-based array operation.

```javascript
Array.prototype.myReduce = function (callback, initialValue) {
  if (this == null) {
    throw new TypeError("Invalid array");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const array = Object(this);
  const length = array.length;

  let accumulator;
  let startIndex = 0;

  if (arguments.length >= 2) {
    accumulator = initialValue;
  } else {
    while (startIndex < length && !(startIndex in array)) {
      startIndex++;
    }

    if (startIndex >= length) {
      throw new TypeError("Reduce of empty array with no initial value");
    }

    accumulator = array[startIndex];
    startIndex++;
  }

  for (let i = startIndex; i < length; i++) {
    if (i in array) {
      accumulator = callback(accumulator, array[i], i, array);
    }
  }

  return accumulator;
};

const numbers = [1, 2, 3, 4];

const total = numbers.myReduce((sum, num) => sum + num, 0);

console.log(total); // 10
```

**Important interview edge cases:**

- Empty array with initial value: returns the initial value.
- Empty array without initial value: throws TypeError.
- Sparse arrays: skips missing indexes.
- `initialValue` can itself be `undefined`; argument presence determines whether it was supplied.

**Complexity:** O(n) time, O(1) additional space.

