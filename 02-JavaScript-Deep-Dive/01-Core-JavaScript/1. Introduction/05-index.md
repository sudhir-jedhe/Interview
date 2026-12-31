# **JavaScript Code Review – Strings, Arithmetic, Even/Odd & Prime Numbers**

Your code is correct and covers four basic JavaScript concepts. Let's review the output, execution and possible improvements.

## **1. String concatenation and subtraction**

```javascript
let a = "10";
console.log(a);

let b = "20";
console.log(b);

let c = a + b;
console.log(c);

const sum = (x, y) => {
  return x - y;
};

console.log(sum(a, b));
```

<details><summary>Show Output</summary>


```plaintext
10
20
1020
-10
```

**Explanation:**

- `a` and `b` are strings.
- The `+` operator performs string concatenation when both operands are strings.
- The `-` operator converts numeric strings into numbers before subtraction.

| Expression              | Result   | Type   |
| ----------------------- | -------- | ------ |
| `a + b`                 | `"1020"` | string |
| `a - b`                 | `-10`    | number |
| `Number(a) + Number(b)` | `30`     | number |

**Interview question:** Why does `+` concatenate strings but `-` performs subtraction?

Because JavaScript applies different coercion rules:

- `+` supports both string concatenation and numeric addition.
- `-` performs numeric conversion before subtraction.


</details>

## **2. Even and odd numbers**

```javascript
let evenArray = [];
let oddArray = [];

for (let i = 0; i < 5; i++) {
  const even = i % 2 === 0;

  if (even) {
    console.log("even", i);
    evenArray.push(i);
  } else {
    console.log("odd", i);
    oddArray.push(i);
  }
}

console.log("evenArray", evenArray);
console.log("oddArray", oddArray);
```

<details><summary>Show Output</summary>


```plaintext
even 0
odd 1
even 2
odd 3
even 4
evenArray [0, 2, 4]
oddArray [1, 3]
```

**Explanation:**

The modulus operator `%` returns the remainder after division.

| Number | Expression    | Result |
| ------ | ------------- | ------ |
| 0      | `0 % 2 === 0` | Even   |
| 1      | `1 % 2 === 0` | Odd    |
| 2      | `2 % 2 === 0` | Even   |
| 3      | `3 % 2 === 0` | Odd    |
| 4      | `4 % 2 === 0` | Even   |

Complexity

- Time: O(n)
- Space: O(n), because you store the numbers in two arrays.


Here are 4 alternative ways to separate even and odd numbers.


</details>

### **1. Using **`filter()`** – Recommended**

```javascript
const arr = [0, 1, 2, 3, 4];

const evenArray = arr.filter(num => num % 2 === 0);
const oddArray = arr.filter(num => num % 2 !== 0);

console.log(evenArray); // [0, 2, 4]
console.log(oddArray);  // [1, 3]
```

### **2. Using **`for...of`

```javascript
const evenArray = [];
const oddArray = [];

for (const num of [0, 1, 2, 3, 4]) {
  (num % 2 === 0 ? evenArray : oddArray).push(num);
}

console.log(evenArray); // [0, 2, 4]
console.log(oddArray);  // [1, 3]
```

### **3. Using **`reduce()`

```javascript
const result = [0, 1, 2, 3, 4].reduce(
  (acc, num) => {
    acc[num % 2 === 0 ? "even" : "odd"].push(num);
    return acc;
  },
  { even: [], odd: [] }
);

console.log(result.even); // [0, 2, 4]
console.log(result.odd);  // [1, 3]
```

### **4. Using **`forEach()`

```javascript
const evenArray = [];
const oddArray = [];

[0, 1, 2, 3, 4].forEach(num => {
  if (num % 2 === 0) {
    evenArray.push(num);
  } else {
    oddArray.push(num);
  }
});

console.log(evenArray); // [0, 2, 4]
console.log(oddArray);  // [1, 3]
```

### **Comparison**

| Method      | Best use                         |
| ----------- | -------------------------------- |
| `filter()`  | Simple filtering                 |
| `for...of`  | Readable iteration               |
| `reduce()`  | Grouping into one object         |
| `forEach()` | Performing actions for each item |

**Interview recommendation:** Use `filter()` for this problem. Use `reduce()` when you want to group multiple categories in a single pass.

## **3. Prime numbers between 2 and 19**

Your implementation:

```javascript
let primeArray = [];

for (let i = 2; i < 20; i++) {
  let isPrime = true;

  for (let j = 2; j < i; j++) {
    if (i % j === 0) {
      isPrime = false;
      break;
    }
  }

  if (isPrime) {
    primeArray.push(i);
  }
}

console.log("primeArray", primeArray);
```

<details><summary>Show Output</summary>


```plaintext
primeArray [2, 3, 5, 7, 11, 13, 17, 19]
```

**How does the logic work?**

A prime number is a whole number greater than 1 that has exactly two positive factors: 1 and itself.

19

19 is prime, so its factor tree ends at a single node.

\\(n\\)

Give feedback

For example:

- 5 is prime because it is divisible only by 1 and 5.
- 6 is not prime because it is divisible by 1, 2, 3 and 6.
- 7 is prime because it is divisible only by 1 and 7.


</details>

### **Optimization for senior-level interviews**

You don't need to check every number from `2` to `i - 1`.

You only need to check divisors up to the square root of `i`.

**Optimized implementation:**

```javascript
function isPrime(num) {
  if (num <= 1) return false;

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

const primeArray = [];

for (let i = 2; i < 20; i++) {
  if (isPrime(i)) {
    primeArray.push(i);
  }
}

console.log(primeArray);
```

Output:

```plaintext
[2, 3, 5, 7, 11, 13, 17, 19]
```

**Prime numbers between 2 and 19:**

```plaintext
[2, 3, 5, 7, 11, 13, 17, 19]
```

### **1. Using **`for`** loop**

```javascript
const primeArray = [];

for (let i = 2; i < 20; i++) {
  let isPrime = true;

  for (let j = 2; j <= Math.sqrt(i); j++) {
    if (i % j === 0) {
      isPrime = false;
      break;
    }
  }

  if (isPrime) {
    primeArray.push(i);
  }
}

console.log(primeArray);
```

### **2. Using **`filter()`

```javascript
const numbers = Array.from({ length: 18 }, (_, i) => i + 2);

const primeArray = numbers.filter(num => {
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
});

console.log(primeArray);
```

### **3. Using a reusable function**

```javascript
function isPrime(num) {
  if (num < 2) return false;

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }

  return true;
}

for (let i = 2; i < 20; i++) {
  if (isPrime(i)) {
    console.log(i);
  }
}
```

### **Prime number visualization**

19

19 is prime, so its factor tree ends at a single node.

\\(n\\)

Give feedback

**Interview tip:** Checking divisors only up to `Math.sqrt(num)` improves the divisor-checking loop from O(n) to O(√n) per number.


**Why check only up to the square root?**

If a number has a divisor greater than its square root, it must also have a corresponding divisor smaller than its square root.

For example, 36 has factor pairs:

- 2 × 18
- 3 × 12
- 4 × 9
- 6 × 6

Therefore, checking beyond the square root is unnecessary.

| Implementation | Time complexity per number |
| -------------- | -------------------------- |
| Original       | O(n)                       |
| Optimized      | O(√n)                      |

## **4. Senior JavaScript interview questions**

Try answering these based on your code.

1. What is the difference between `==` and `===`?
2. Why does `"10" + "20"` return `"1020"`?
3. What is the output of `"10" - "20" + "5"`?
4. What is the difference between `%` and `/`?
5. Is `0` an even number?
6. Why is 1 not a prime number?
7. Why do we use `break` inside the prime-number loop?
8. Why is checking up to `Math.sqrt(num)` sufficient?
9. How would you find prime numbers between 1 and 100?
10. How would you separate even and odd numbers using `filter()` instead of a `for` loop?

**Recommended next practice:** Implement the prime-number solution using `Array.filter()`, and compare its readability with your current loop-based implementation.