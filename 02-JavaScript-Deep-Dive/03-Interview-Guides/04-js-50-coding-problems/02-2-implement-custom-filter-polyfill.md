# Implement custom filter() polyfill

## **2. Implement custom **`filter()`** polyfill**

**Problem:** Return only elements that satisfy a condition.

```javascript
Array.prototype.myFilter = function (callback, thisArg) {
  if (this == null) {
    throw new TypeError("Invalid array");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const array = Object(this);
  const result = [];

  for (let i = 0; i < array.length; i++) {
    if (i in array) {
      const value = array[i];

      if (callback.call(thisArg, value, i, array)) {
        result.push(value);
      }
    }
  }

  return result;
};

const numbers = [1, 2, 3, 4, 5];

console.log(numbers.myFilter((num) => num % 2 === 0));

// [2, 4]
```

**Difference between map and filter:**

| map                                       | filter                           |
| ----------------------------------------- | -------------------------------- |
| Transforms elements                       | Selects elements                 |
| Output length usually equals input length | Output can be shorter            |
| Returns mapped values                     | Returns original matching values |

**Complexity:** O(n) time, O(k) output space, where k is the number of matching elements.

