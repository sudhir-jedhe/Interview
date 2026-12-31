# **3. Implement **`myFilter()`

## **How native **`filter()`** works**

`filter()` checks each existing element and includes it in the result only when the callback returns a truthy value.

Unlike `map()`, the result does not preserve the original indexes or length.

### **Implementation**

```js
Array.prototype.myFilter = function (callback, thisArg) {
  if (this == null) {
    throw new TypeError("Cannot filter null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const source = Object(this);
  const length = source.length >>> 0;

  const result = [];

  for (let i = 0; i < length; i++) {
    if (i in source) {
      const value = source[i];

      if (callback.call(thisArg, value, i, source)) {
        result.push(value);
      }
    }
  }

  return result;
};
```

### **Example 1: Filter even numbers**

```js
const numbers = [1, 2, 3, 4, 5, 6];

const result = numbers.myFilter(number => number % 2 === 0);

console.log(result);
// [2, 4, 6]
```

### **Example 2: Filter employees**

```js
const employees = [
  { name: "Alex", salary: 50000, active: true },
  { name: "John", salary: 30000, active: false },
  { name: "Sam", salary: 70000, active: true }
];

const result = employees.myFilter(employee => {
  return employee.active && employee.salary > 40000;
});

console.log(result);
// [
//   { name: "Alex", salary: 50000, active: true },
//   { name: "Sam", salary: 70000, active: true }
// ]
```

### **Example 3: **`thisArg`

```js
const config = {
  minimumSalary: 40000
};

const employees = [
  { name: "Alex", salary: 50000 },
  { name: "John", salary: 30000 },
  { name: "Sam", salary: 70000 }
];

const result = employees.myFilter(function (employee) {
  return employee.salary >= this.minimumSalary;
}, config);

console.log(result);
// Alex and Sam
```

## **Tricky **`filter()`** test cases**

### **Test 1: Sparse arrays**

```js
const numbers = [1, , 3, , 5];

const result = numbers.myFilter(value => true);

console.log(result);
// [1, 3, 5]
```

Unlike `map()`, `filter()` produces a compact array containing only the accepted elements.

### **Test 2: Callback returns non-boolean values**

```js
const values = [0, 1, "", "hello", null, 10];

const result = values.myFilter(value => value);

console.log(result);
// [1, "hello", 10]
```

The callback result is converted to a boolean condition. It does not have to return literal `true` or `false`.

### **Test 3: Modifying the original array**

```js
const numbers = [1, 2, 3];

const result = numbers.myFilter((value, index, array) => {
  if (index === 0) {
    array.push(4);
  }

  return true;
});

console.log(result);
// [1, 2, 3]

console.log(numbers);
// [1, 2, 3, 4]
```

Again, the original length is captured before iteration.

### `map()`** vs **`filter()`** — important difference**

```js
const numbers = [1, 2, 3, 4];

const mapped = numbers.map(value => value > 2);

const filtered = numbers.filter(value => value > 2);

console.log(mapped);
// [false, false, true, true]

console.log(filtered);
// [3, 4]
```

- `map()` transforms each existing element.
- `filter()` decides which existing elements to retain.

