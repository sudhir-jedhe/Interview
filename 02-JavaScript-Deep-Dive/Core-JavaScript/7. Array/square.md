***square.md***

```javascript
Array.prototype.square = function () {
  return this.map((number) => number ** 2);
};

const numbers = [1, 2, 3, 4, 5];

const squaredNumbers = numbers.square();

console.log(squaredNumbers); // [1, 4, 9, 16, 25]

```

### 1. **`cube`**: Cube each number in the array

```javascript
Array.prototype.cube = function () {
  return this.map((number) => number ** 3);
};

const cubedNumbers = numbers.cube();
console.log(cubedNumbers); // [1, 8, 27, 64, 125]
```

### 2. **`double`**: Double each number in the array

```javascript
Array.prototype.double = function () {
  return this.map((number) => number * 2);
};

const doubledNumbers = numbers.double();
console.log(doubledNumbers); // [2, 4, 6, 8, 10]
```

### 3. **`half`**: Divide each number in the array by 2

```javascript
Array.prototype.half = function () {
  return this.map((number) => number / 2);
};

const halvedNumbers = numbers.half();
console.log(halvedNumbers); // [0.5, 1, 1.5, 2, 2.5]
```

### 4. **`sum`**: Calculate the sum of all elements in the array

```javascript
Array.prototype.sum = function () {
  return this.reduce((acc, curr) => acc + curr, 0);
};

const totalSum = numbers.sum();
console.log(totalSum); // 15
```

### 5. **`average`**: Calculate the average of the array elements

```javascript
Array.prototype.average = function () {
  return this.sum() / this.length;
};

const average = numbers.average();
console.log(average); // 3
```

### 6. **`min`**: Find the minimum value in the array

```javascript
Array.prototype.min = function () {
  return Math.min(...this);
};

const minNumber = numbers.min();
console.log(minNumber); // 1
```

### 7. **`max`**: Find the maximum value in the array

```javascript
Array.prototype.max = function () {
  return Math.max(...this);
};

const maxNumber = numbers.max();
console.log(maxNumber); // 5
```

### 8. **`product`**: Multiply all elements in the array together

```javascript
Array.prototype.product = function () {
  return this.reduce((acc, curr) => acc * curr, 1);
};

const productOfNumbers = numbers.product();
console.log(productOfNumbers); // 120
```

### 9. **`round`**: Round each number to the nearest integer

```javascript
Array.prototype.round = function () {
  return this.map((number) => Math.round(number));
};

const roundedNumbers = [1.2, 2.5, 3.7, 4.4, 5.9];
const rounded = roundedNumbers.round();
console.log(rounded); // [1, 2, 4, 4, 6]
```

### 10. **`sqrt`**: Find the square root of each number

```javascript
Array.prototype.sqrt = function () {
  return this.map((number) => Math.sqrt(number));
};

const sqrtNumbers = numbers.sqrt();
console.log(sqrtNumbers); // [1, 1.414, 1.732, 2, 2.236]
```

### 11. **`log`**: Find the natural logarithm (base `e`) of each number

```javascript
Array.prototype.log = function () {
  return this.map((number) => Math.log(number));
};

const logNumbers = numbers.log();
console.log(logNumbers); // [0, 0.693, 1.099, 1.386, 1.609]
```

### 12. **`exp`**: Exponentiate each number to `e^x`

```javascript
Array.prototype.exp = function () {
  return this.map((number) => Math.exp(number));
};

const expNumbers = numbers.exp();
console.log(expNumbers); // [2.718, 7.389, 20.086, 54.598, 148.413]
```

### 13. **`invert`**: Invert (reciprocal) each number in the array

```javascript
Array.prototype.invert = function () {
  return this.map((number) => number === 0 ? 0 : 1 / number);
};

const invertedNumbers = numbers.invert();
console.log(invertedNumbers); // [1, 0.5, 0.333, 0.25, 0.2]
```

### 14. **`power`**: Raise each number to a given exponent

```javascript
Array.prototype.power = function (exp) {
  return this.map((number) => number ** exp);
};

const poweredNumbers = numbers.power(3); // Cube each number
console.log(poweredNumbers); // [1, 8, 27, 64, 125]
```

### 15. **`isPrime`**: Check if each number is a prime number

```javascript
Array.prototype.isPrime = function () {
  const isPrimeNumber = (n) => {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) return false;
    }
    return true;
  };

  return this.map(isPrimeNumber);
};

const primeNumbers = [2, 3, 4, 5, 6];
const primes = primeNumbers.isPrime();
console.log(primes); // [true, true, false, true, false]
```

---

### **Example Using Multiple Math Methods**

```javascript
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.square());  // [1, 4, 9, 16, 25]
console.log(numbers.double());  // [2, 4, 6, 8, 10]
console.log(numbers.sum());     // 15
console.log(numbers.product()); // 120
console.log(numbers.average()); // 3
console.log(numbers.min());     // 1
console.log(numbers.max());     // 5
```

These are just a few of the many mathematical operations you can implement for arrays. You can always extend them based on your needs or combine different operations for more complex tasks!

# `square.md`**&#x20;— Custom Mathematical Methods for JavaScript Arrays**

Your implementations demonstrate how to extend JavaScript arrays with mathematical operations using `map()`, `reduce()`, and `Math` methods.

Most implementations are logically correct for ordinary numeric arrays. However, there is one important design issue:

**Avoid directly adding custom methods to&#x20;**`Array.prototype`**&#x20;in production applications.**

It can create naming conflicts with other libraries, affect every array in the application, and introduce unexpected behavior in code that iterates over arrays.

Let's review the implementations, improve them, and explore alternative approaches.

## **1. Review of your 15 methods**

| Method      | Operation         | Review                                      |
| ----------- | ----------------- | ------------------------------------------- |
| `square()`  | \\(x^2\\)         | Correct                                     |
| `cube()`    | \\(x^3\\)         | Correct                                     |
| `double()`  | \\(x \times 2\\)  | Correct                                     |
| `half()`    | \\(x / 2\\)       | Correct                                     |
| `sum()`     | Sum of values     | Correct for numbers                         |
| `average()` | Arithmetic mean   | Needs empty-array handling                  |
| `min()`     | Minimum value     | Works, but spread has size limitations      |
| `max()`     | Maximum value     | Works, but spread has size limitations      |
| `product()` | Product of values | Correct for numbers                         |
| `round()`   | Nearest integer   | Correct                                     |
| `sqrt()`    | Square root       | Negative values produce `NaN`               |
| `log()`     | Natural logarithm | Zero and negative values need consideration |
| `exp()`     | \\(e^x\\)         | Correct                                     |
| `invert()`  | Reciprocal        | Zero handling is mathematically incorrect   |
| `power()`   | \\(x^n\\)         | Correct for supported numeric inputs        |
| `isPrime()` | Prime check       | Needs integer and finite-number validation  |

A few corrections are particularly important.

### **A. Average of an empty array**

Your original code:

```javascript
[].average(); // NaN
```

Better:

```javascript
average() {
    if (this.length === 0) {
        return 0; // Or throw an error, depending on requirements
    }

    return this.sum() / this.length;
}
```

Returning zero is a design choice, not a universal mathematical rule.

### **B. Inverse of zero**

Your original code:

```javascript
[0, 1, 2].invert();
// [0, 1, 0.5]
```

Mathematically, the reciprocal of zero is undefined. JavaScript represents division by zero as `Infinity` for positive zero.

A more accurate implementation:

```javascript
function invert(arr) {
    return arr.map(number => {
        if (number === 0) {
            return null; // Explicitly represent undefined reciprocal
        }

        return 1 / number;
    });
}
```

### **C. Prime number validation**

Your original implementation should reject decimals, `NaN`, and infinity.

```javascript
function isPrimeNumber(n) {
    if (!Number.isSafeInteger(n) || n <= 1) {
        return false;
    }

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}
```

### **D. Precision of square roots and logarithms**

Your displayed values such as `1.414` and `0.693` are rounded representations.

Actual JavaScript values are floating-point numbers:

```javascript
Math.sqrt(2); // 1.4142135623730951
Math.log(2);  // 0.6931471805599453
```

Use `toFixed()` when formatted decimal output is required.

## **2. Recommended approach: Utility functions instead of modifying Array.prototype**

The safest approach is to create reusable functions that accept an array.

```javascript
const ArrayMath = {
    square: arr => arr.map(x => x ** 2),

    cube: arr => arr.map(x => x ** 3),

    double: arr => arr.map(x => x * 2),

    half: arr => arr.map(x => x / 2),

    sum: arr => arr.reduce((total, x) => total + x, 0),

    average: arr =>
        arr.length === 0
            ? null
            : arr.reduce((total, x) => total + x, 0) / arr.length,

    min: arr =>
        arr.length === 0 ? null : arr.reduce((a, b) => Math.min(a, b)),

    max: arr =>
        arr.length === 0 ? null : arr.reduce((a, b) => Math.max(a, b)),

    product: arr => arr.reduce((total, x) => total * x, 1),

    round: arr => arr.map(Math.round),

    sqrt: arr => arr.map(Math.sqrt),

    log: arr => arr.map(Math.log),

    exp: arr => arr.map(Math.exp),

    invert: arr => arr.map(x => x === 0 ? null : 1 / x),

    power: (arr, exponent) => arr.map(x => x ** exponent),

    isPrime: arr => arr.map(isPrimeNumber)
};

function isPrimeNumber(n) {
    if (!Number.isSafeInteger(n) || n <= 1) {
        return false;
    }

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}

const numbers = [1, 2, 3, 4, 5];

console.log(ArrayMath.square(numbers));
// [1, 4, 9, 16, 25]

console.log(ArrayMath.sum(numbers));
// 15

console.log(ArrayMath.average(numbers));
// 3

console.log(ArrayMath.power(numbers, 3));
// [1, 8, 27, 64, 125]
```

This avoids global prototype modification.

**Production improvement:** Validate that all elements are finite numbers before performing mathematical operations. The examples above demonstrate the operations, rather than implementing a complete validation layer.

## **3. Alternative approach: Higher-order functions**

Instead of writing a separate `map()` implementation for every mathematical operation, create one reusable function.

```javascript
function transform(arr, operation) {
    return arr.map(operation);
}

const numbers = [1, 2, 3, 4, 5];

const square = n => n ** 2;
const cube = n => n ** 3;
const double = n => n * 2;
const half = n => n / 2;

console.log(transform(numbers, square));
// [1, 4, 9, 16, 25]

console.log(transform(numbers, cube));
// [1, 8, 27, 64, 125]

console.log(transform(numbers, double));
// [2, 4, 6, 8, 10]

console.log(transform(numbers, half));
// [0.5, 1, 1.5, 2, 2.5]
```

This is a good example of a **higher-order function** because `transform()` accepts another function as an argument.

### **Why is this useful?**

Suppose tomorrow you need:

- Absolute value
- Percentage calculation
- Discount calculation
- Tax calculation
- Custom rounding

You don't need to create another array method. Just pass a different operation.

## **4. Alternative approach: Generic aggregation using reduce()**

You can also reuse one function for operations that combine all array elements.

```javascript
function aggregate(arr, operation, initialValue) {
    return arr.reduce(operation, initialValue);
}

const numbers = [1, 2, 3, 4, 5];

const sum = aggregate(numbers, (a, b) => a + b, 0);

const product = aggregate(numbers, (a, b) => a * b, 1);

const maximum = aggregate(numbers, (a, b) => Math.max(a, b), -Infinity);

console.log(sum);     // 15
console.log(product); // 120
console.log(maximum); // 5
```

Notice the different initial values:

| Operation | Initial value |
| --------- | ------------- |
| Sum       | 0             |
| Product   | 1             |
| Maximum   | `-Infinity`   |
| Minimum   | `Infinity`    |

These are identity values for their respective operations.

## **5. Alternative: Create a custom Array class**

If the interview specifically asks you to implement custom array methods using OOP, you can extend the built-in `Array` class.

```javascript
class MathArray extends Array {
    square() {
        return this.map(x => x ** 2);
    }

    cube() {
        return this.map(x => x ** 3);
    }

    sum() {
        return this.reduce((total, x) => total + x, 0);
    }

    average() {
        return this.length === 0 ? null : this.sum() / this.length;
    }

    product() {
        return this.reduce((total, x) => total * x, 1);
    }
}

const numbers = new MathArray(1, 2, 3, 4, 5);

console.log(numbers.square());
// MathArray [1, 4, 9, 16, 25]

console.log(numbers.sum()); // 15
console.log(numbers.average()); // 3
```

**Important interview point:** Methods that use `map()` return an instance of the subclass by default because of JavaScript's species behavior. If you want ordinary arrays instead, you need to customize that behavior.

## **6. Complexity analysis**

Let `n` be the number of elements.

| Method            | Time   | Extra space                         |
| ----------------- | ------ | ----------------------------------- |
| `square()`        | O(n)   | O(n)                                |
| `cube()`          | O(n)   | O(n)                                |
| `double()`        | O(n)   | O(n)                                |
| `half()`          | O(n)   | O(n)                                |
| `sum()`           | O(n)   | O(1)                                |
| `average()`       | O(n)   | O(1)                                |
| `min()` / `max()` | O(n)   | O(1)                                |
| `product()`       | O(n)   | O(1)                                |
| `round()`         | O(n)   | O(n)                                |
| `sqrt()`          | O(n)   | O(n)                                |
| `log()`           | O(n)   | O(n)                                |
| `exp()`           | O(n)   | O(n)                                |
| `invert()`        | O(n)   | O(n)                                |
| `power()`         | O(n)   | O(n)                                |
| `isPrime()`       | O(n√m) | O(n) for the returned boolean array |

For `isPrime()`, `m` represents the largest number being tested. The complexity assumes ordinary trial division.

## **7. If the interviewer specifically asks to extend Array.prototype**

Sometimes the interview requirement is to implement:

```javascript
numbers.square();
numbers.cube();
numbers.sum();
```

In that case, you can use `Object.defineProperty()` rather than direct assignment.

```javascript
Object.defineProperty(Array.prototype, "square", {
    value: function () {
        return this.map(number => number ** 2);
    },
    writable: true,
    configurable: true,
    enumerable: false
});

const numbers = [1, 2, 3];

console.log(numbers.square()); // [1, 4, 9]
```

Why use `Object.defineProperty()`?

- `enumerable: false` prevents the custom method from appearing in normal enumerable property iteration.
- `writable: true` allows reassignment.
- `configurable: true` allows deletion or reconfiguration.

This is still a global prototype modification, so it is best limited to controlled exercises or environments where the extension is explicitly required.

## **8. Senior JavaScript interview questions**

**Interview practice**

15/15 revealed

1.What is the difference between map() and reduce()?

\`map()\` transforms every element and returns an array. \`reduce()\` accumulates elements into a single result or another data structure.

2.Why should we avoid modifying Array.prototype?

It changes behavior globally, can create naming conflicts, and can interfere with third-party libraries or application code.

3.What is a higher-order function?

A function that accepts another function as an argument, returns a function, or both.

4.Why does square() use map() instead of reduce()?

Because square() independently transforms every element without needing to accumulate a single result.

5.Why does sum() use an initial value of zero?

Zero is the additive identity. It also ensures that summing an empty array returns zero.

6.Why does product() use an initial value of one?

One is the multiplicative identity. Starting with zero would make every product zero.

7.What should average() return for an empty array?

It should have an explicitly defined behavior, such as returning null or throwing an error. Returning NaN implicitly is usually less clear.

8.What is the difference between static and instance methods?

Static methods belong to the class; instance methods are available through objects, typically via their prototype.

9.What happens when Math.sqrt() receives a negative number?

It returns NaN because the square root is not a real number.

10\. What does Math.log(0) return?

Negative Infinity. Math.log() returns NaN for negative real numbers.

11\. Why is the original invert() implementation questionable?

It replaces the reciprocal of zero with zero, even though division by zero is undefined mathematically. The application should explicitly handle that case.

12\. How can you optimize prime checking?

Check divisors only up to the square root, handle even numbers separately, and then test odd divisors.

13\. What is the difference between shallow copy and mutation in these methods?

Methods using map() create a new array and leave the original array structure unchanged. They do not deep-copy object elements.

14\. What is the benefit of extending the Array class?

It allows custom array behavior to be encapsulated in a dedicated subclass rather than changing the global Array prototype.

15\. How would you design a reusable mathematical array utility for a production application?

Use standalone utility functions or a dedicated module, validate inputs, define empty-array behavior, avoid global prototype changes, and add unit tests.

Hide all answers

## **9. Final interview takeaway**

Remember these four approaches:

1. **Array.prototype extension:** Demonstrates prototype understanding, but avoid it in production.
2. **Utility object:** Organizes reusable mathematical functions.
3. **Higher-order function:** Reduces repetitive transformation logic.
4. **Custom Array class:** Demonstrates inheritance and OOP concepts.

**My recommendation for a senior React/JavaScript interview:** Be comfortable implementing all four, but prefer utility functions or modules in real applications. They are easier to test, maintain, reuse, and reason about.
