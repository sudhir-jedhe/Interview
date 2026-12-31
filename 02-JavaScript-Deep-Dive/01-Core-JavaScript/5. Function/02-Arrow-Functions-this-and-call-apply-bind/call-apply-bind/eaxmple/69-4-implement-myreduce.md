# **4. Implement **`myReduce()`

`reduce()` is one of the most frequently asked JavaScript interview questions.

## **How native **`reduce()`** works**

`reduce()` executes a reducer callback for each existing element and carries an accumulator between iterations.

Its callback receives four arguments:

```text
callback(accumulator, currentValue, currentIndex, array)
```

There are two different execution paths:

**When an initial value is supplied:**

- The initial value becomes the accumulator.
- Iteration starts at index `0`.

**When no initial value is supplied:**

- The first existing array element becomes the accumulator.
- Iteration begins after that element.
- An empty array throws a `TypeError`.

A particularly important detail: explicitly passing `undefined` counts as supplying an initial value.

## **Implementation**

```js
Array.prototype.myReduce = function (callback, initialValue) {
  if (this == null) {
    throw new TypeError("Cannot reduce null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const source = Object(this);
  const length = source.length >>> 0;

  let accumulator;
  let index = 0;

  // Check whether an initial value was supplied.
  if (arguments.length >= 2) {
    accumulator = initialValue;
  } else {
    // Find the first existing element.
    while (index < length && !(index in source)) {
      index++;
    }

    if (index >= length) {
      throw new TypeError(
        "Reduce of empty array with no initial value"
      );
    }

    accumulator = source[index];
    index++;
  }

  // Process remaining existing elements.
  for (; index < length; index++) {
    if (index in source) {
      accumulator = callback(
        accumulator,
        source[index],
        index,
        source
      );
    }
  }

  return accumulator;
};
```

### **Example 1: Sum of numbers**

```js
const numbers = [10, 20, 30, 40];

const result = numbers.myReduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, 0);

console.log(result);
// 100
```

Execution walkthrough:

| Iteration | Accumulator | Current value | New accumulator |
| --------- | ----------- | ------------- | --------------- |
| Initial   | 0           | —             | 0               |
| 1         | 0           | 10            | 10              |
| 2         | 10          | 20            | 30              |
| 3         | 30          | 30            | 60              |
| 4         | 60          | 40            | 100             |

### **Example 2: Reduce without an initial value**

```js
const numbers = [10, 20, 30];

const result = numbers.myReduce((acc, current) => {
  return acc + current;
});

console.log(result);
// 60
```

Here, `10` is the initial accumulator. The callback first runs at index `1`.

### **Example 3: Count occurrences**

```js
const fruits = [
  "apple",
  "banana",
  "apple",
  "orange",
  "banana",
  "apple"
];

const result = fruits.myReduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;

  return acc;
}, {});

console.log(result);
// {
//   apple: 3,
//   banana: 2,
//   orange: 1
// }
```

### **Example 4: Group employees by department**

```js
const employees = [
  { name: "Alex", department: "IT" },
  { name: "John", department: "HR" },
  { name: "Sam", department: "IT" },
  { name: "Mike", department: "HR" }
];

const grouped = employees.myReduce((acc, employee) => {
  const department = employee.department;

  if (!acc[department]) {
    acc[department] = [];
  }

  acc[department].push(employee);

  return acc;
}, {});

console.log(grouped);
```

Result:

```text
{
  IT: [
    { name: "Alex", department: "IT" },
    { name: "Sam", department: "IT" }
  ],
  HR: [
    { name: "John", department: "HR" },
    { name: "Mike", department: "HR" }
  ]
}
```

## **Tricky **`reduce()`** test cases**

### **Test 1: Empty array with initial value**

```js
console.log([].myReduce((acc, value) => acc + value, 100));
// 100
```

No callback invocation occurs. The initial accumulator is returned.

### **Test 2: Empty array without initial value**

```js
[].myReduce((acc, value) => acc + value);
```

TypeError

An empty array without an initial value has no element to use as the accumulator.

### **Test 3: Explicitly passing **`undefined`

```js
const numbers = [10, 20, 30];

const result = numbers.myReduce((acc, value) => {
  return (acc ?? 0) + value;
}, undefined);

console.log(result);
// 60
```

This is different from omitting the initial value.

- Omitted initial value: first existing element becomes accumulator.
- Explicit `undefined`: `undefined` is the initial accumulator, and iteration starts at index zero.

### **Test 4: Sparse arrays**

```js
const numbers = [, , 10, 20];

const result = numbers.myReduce((acc, value) => {
  return acc + value;
});

console.log(result);
// 30
```

The first existing element (`10`) becomes the accumulator. Holes are skipped.

### **Test 5: Returning the accumulator**

```js
const numbers = [1, 2, 3];

const result = numbers.myReduce((acc, value) => {
  acc.push(value * 2);
  return acc;
}, []);

console.log(result);
// [2, 4, 6]
```

The reducer must return the next accumulator. Forgetting the return statement can cause the next iteration's accumulator to become `undefined`.

### **Test 6: Object accumulation**

```js
const numbers = [1, 2, 3];

const result = numbers.myReduce((acc, value) => {
  acc.total += value;
  return acc;
}, { total: 0 });

console.log(result);
// { total: 6 }
```

The accumulator can be an object, array, string, number, or any other value.

