# Converting Arrays of Arrays to Arrays of Objects

### Converting Arrays of Arrays to Arrays of Objects

You've provided an example of converting an array of arrays into an array of objects in two different scenarios. Let's break down and explain each part.

---

### 1. **Converting an Array of Key-Value Pairs to Objects**

Given the array:

```javascript
const arrayOfArrays = [
  ["name", "Alice"],
  ["age", 30],
  ["city", "New York"],
];
```

You can convert this array into an array of objects using `Array.prototype.map()` in combination with destructuring:

```javascript
const arrayOfObjects = arrayOfArrays.map(([key, value]) => ({ [key]: value }));

console.log(arrayOfObjects);
// Output: [{ name: 'Alice' }, { age: 30 }, { city: 'New York' }]
```

**Explanation:**

- `map(([key, value]) => ({ [key]: value }))` destructures each sub-array into `key` and `value`, and then constructs an object where the `key` becomes the property name and the `value` becomes the property value.
- The resulting array contains multiple objects where each object has a single property.

---

### 2. **Converting an Array of Arrays to an Array of Objects with Specific Keys**

Now, given the following `users` array:

```javascript
const users = [
  ["David", "USA", 30],
  ["Billy", "Japan", 35],
  ["Mike", "Singapore", 50],
];
```

You want to map each sub-array to an object with keys like `name`, `country`, and `age`. You can achieve this in a couple of ways:

