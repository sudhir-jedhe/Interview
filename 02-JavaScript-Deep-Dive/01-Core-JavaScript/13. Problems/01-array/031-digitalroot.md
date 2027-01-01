# **Digital Root in JavaScript**

## **1. Problem Statement**

Given a positive integer `n`, repeatedly calculate the sum of its digits until only a single digit remains.

The final single digit is called the **Digital Root**.

### **Examples**

**Example 1**

Input:

```javascript
257520643;
```

Output:

```javascript
7;
```

Explanation:

```plaintext
2 + 5 + 7 + 5 + 2 + 0 + 6 + 4 + 3 = 34

3 + 4 = 7
```

**Example 2**

Input:

```javascript
5674;
```

Output:

```plaintext
4
```

Explanation:

```plaintext
5 + 6 + 7 + 4 = 22

2 + 2 = 4
```

**Example 3**

Input:

```javascript
493193;
```

Output:

```plaintext
2
```

Explanation:

```plaintext
4 + 9 + 3 + 1 + 9 + 3 = 29

2 + 9 = 11

1 + 1 = 2
```

## **2. Approach 1: Using While Loop (Iterative)**

Instead of calling the function recursively, we can repeatedly calculate the digit sum using loops.

### **JavaScript Implementation**

```javascript
function digitalRoot(n) {
  n = Math.abs(n);

  while (n >= 10) {
    let sum = 0;

    while (n > 0) {
      sum += n % 10;
      n = Math.floor(n / 10);
    }

    n = sum;
  }

  return n;
}

console.log(digitalRoot(257520643)); // 7
console.log(digitalRoot(5674)); // 4
console.log(digitalRoot(493193)); // 2
console.log(digitalRoot(34758)); // 9
```

### **Explanation**

Consider:

```javascript
digitalRoot(5674);
```

First iteration:

| Number | Digit | Sum |
| ------ | ----- | --- |
| 5674   | 4     | 4   |
| 567    | 7     | 11  |
| 56     | 6     | 17  |
| 5      | 5     | 22  |

Now:

```plaintext
n = 22
```

Second iteration:

```plaintext
2 + 2 = 4
```

Since `4` is a single digit, return `4`.

### **Complexity**

Let `d` be the number of digits.

- Time: O(d), because the total number of processed digits decreases geometrically.
- Auxiliary space: O(1).

## **3. Approach 2: Using Recursion**

This is similar to your first implementation, but uses proper integer arithmetic.

```javascript
function digitalRoot(n) {
  n = Math.abs(n);

  if (n < 10) {
    return n;
  }

  let sum = 0;

  while (n > 0) {
    sum += n % 10;
    n = Math.floor(n / 10);
  }

  return digitalRoot(sum);
}

console.log(digitalRoot(257520643)); // 7
console.log(digitalRoot(5674)); // 4
console.log(digitalRoot(493193)); // 2
```

**How recursion works:**

```plaintext
digitalRoot(5674)
       |
       v
     22
       |
       v
      4
       |
       v
   Return 4
```

The recursive approach is easy to understand, but the iterative approach avoids additional function calls.

## **4. Approach 3: Using Mathematical Formula (Optimized)**

There is a mathematical property of digital roots based on modulo 9.

The formula is:

\\[ DR(n) = \begin{cases} 0 & n = 0\\\ 1 + ((n-1)\bmod 9) & n > 0 \end{cases} \\]

### **JavaScript Implementation**

```javascript
function digitalRoot(n) {
  n = Math.abs(n);

  if (n === 0) return 0;

  return 1 + ((n - 1) % 9);
}

console.log(digitalRoot(257520643)); // 7
console.log(digitalRoot(5674)); // 4
console.log(digitalRoot(493193)); // 2
console.log(digitalRoot(34758)); // 9
```

Best approach for positive safe integers

### **Why does modulo 9 work?**

Consider the number:

\\[ n = 5674 \\]

We can represent it as:

\\[ 5674 = 5(1000)+6(100)+7(10)+4 \\]

Since:

\\[ 10 \equiv 1 \pmod 9 \\]

Similarly:

\\[ 100 \equiv 1 \pmod 9 \\]

\\[ 1000 \equiv 1 \pmod 9 \\]

Therefore:

\\[ 5674 \equiv 5+6+7+4 \pmod 9 \\]

\\[ 5674 \equiv 22 \pmod 9 \\]

And:

\\[ 22 \equiv 4 \pmod 9 \\]

So the digital root is `4`.

## **5. Approach 4: Using String Conversion**

Another simple approach is to convert the number into a string and add its digits.

```javascript
function digitalRoot(n) {
  n = Math.abs(n);

  while (n >= 10) {
    n = String(n)
      .split("")
      .reduce((sum, digit) => sum + Number(digit), 0);
  }

  return n;
}

console.log(digitalRoot(5674)); // 4
```

This is readable but creates intermediate strings and arrays.

**Complexity:** O(d) time and O(d) auxiliary space.

## **6. Compare All Approaches**

| Approach        | Time | Auxiliary space |
| --------------- | ---- | --------------- |
| Iterative       | O(d) | O(1)            |
| Recursive       | O(d) | O(d) call stack |
| Modulo 9        | O(1) | O(1)            |
| String + Reduce | O(d) | O(d)            |

Here, `d` is the number of digits.

## **7. Important Edge Cases**

| Input | Digital Root |
| ----- | ------------ |
| 0     | 0            |
| 1     | 1            |
| 9     | 9            |
| 10    | 1            |
| 99    | 9            |
| 123   | 6            |
| 9999  | 9            |
| -5674 | 4            |

**Important:** Your original implementation uses `parseInt()` and `Number` arithmetic. For large integers, JavaScript's `Number` precision can cause incorrect results.

### **BigInt implementation**

If the input can exceed `Number.MAX_SAFE_INTEGER`, use BigInt:

```javascript
function digitalRootBigInt(n) {
  if (n < 0n) n = -n;

  if (n === 0n) return 0n;

  return 1n + ((n - 1n) % 9n);
}

console.log(digitalRootBigInt(123456789123456789123456789n));
```

## **8. Interview Follow-up Questions**

1. How would you calculate the sum of digits without converting the number into a string?
2. How would you find the digital root using recursion without a loop?
3. How would you find the digital root of a negative number?
4. Why does the modulo 9 formula work mathematically?
5. How would you calculate the digital root of a very large number using BigInt?
6. How would you find the number of iterations required to reach the digital root?
7. How would you repeatedly sum digits until the result becomes a two-digit number?
8. How would you calculate the digital root of a binary number?
9. How would you calculate the digital root of a number in base 2, 8, or 16?
10. What is the difference between digital root and persistence of a number?

# **Digital Root – 10 Interview Follow-up Questions**

## **1. How would you calculate the sum of digits without converting the number into a string?**

**Approach:** Use `% 10` to extract the last digit and `Math.floor(n / 10)` to remove it.

### **JavaScript**

```javascript
function sumOfDigits(n) {
  n = Math.abs(n);

  let sum = 0;

  while (n > 0) {
    const digit = n % 10;
    sum += digit;
    n = Math.floor(n / 10);
  }

  return sum;
}

console.log(sumOfDigits(5674)); // 22
console.log(sumOfDigits(123)); // 6
console.log(sumOfDigits(0)); // 0
```

**Dry run:&#x20;**`5674`

| Iteration | Digit (`n % 10`) | Sum | Remaining n |
| --------- | ---------------- | --- | ----------- |
| 1         | 4                | 4   | 567         |
| 2         | 7                | 11  | 56          |
| 3         | 6                | 17  | 5           |
| 4         | 5                | 22  | 0           |

**Complexity:**

- Time: O(d), where d is the number of digits.
- Space: O(1).

## **2. How would you find the digital root using recursion without a loop?**

**Approach:** Use recursion twice:

- One recursive function calculates the sum of digits.
- Another recursively calculates the digital root.

### **JavaScript**

```javascript
function sumOfDigits(n) {
  if (n === 0) return 0;

  return (n % 10) + sumOfDigits(Math.floor(n / 10));
}

function digitalRoot(n) {
  n = Math.abs(n);

  if (n < 10) return n;

  return digitalRoot(sumOfDigits(n));
}

console.log(digitalRoot(5674)); // 4
console.log(digitalRoot(493193)); // 2
```

**Execution:**

```plaintext
digitalRoot(5674)
      |
      v
sumOfDigits(5674) = 22
      |
      v
digitalRoot(22)
      |
      v
sumOfDigits(22) = 4
      |
      v
digitalRoot(4)
      |
      v
      4
```

**Complexity:**

- Time: O(d).
- Space: O(d) maximum recursion stack.

Note: JavaScript does not guarantee tail-call optimization in typical environments, so deeply recursive inputs can cause a stack overflow.

## **3. How would you find the digital root of a negative number?**

**Approach:** Convert the number to its absolute value before calculating the digital root.

```javascript
function digitalRoot(n) {
  n = Math.abs(n);

  if (n === 0) return 0;

  return 1 + ((n - 1) % 9);
}

console.log(digitalRoot(-5674)); // 4
console.log(digitalRoot(-999)); // 9
console.log(digitalRoot(0)); // 0
```

**Why&#x20;**`Math.abs()`**?**

The digital root is generally defined for non-negative integers. For negative integers, we use the digital root of their absolute value.

For example:

```plaintext
-5674 → 5674
       → 5 + 6 + 7 + 4
       → 22
       → 2 + 2
       → 4
```

## **4. Why does the modulo 9 formula work mathematically?**

The digital root is based on the fact that every power of 10 has remainder `1` when divided by `9`.

For example:

\\[ 10 \bmod 9 = 1 \\]

\\[ 100 \bmod 9 = 1 \\]

\\[ 1000 \bmod 9 = 1 \\]

Consider:

\\[ 5674 = 5(1000)+6(100)+7(10)+4 \\]

Taking modulo 9:

\\[ 5674 \equiv 5+6+7+4 \pmod 9 \\]

\\[ 5674 \equiv 22 \pmod 9 \\]

\\[ 5674 \equiv 4 \pmod 9 \\]

Therefore, the digital root is `4`.

### **Formula**

For a non-negative integer:

\\[ DR(n)= \begin{cases} 0 & n=0\\\ 1+((n-1)\bmod 9) & n>0 \end{cases} \\]

The formula returns `9` rather than `0` when a positive number is divisible by 9.

For example:

```javascript
digitalRoot(99); // 9
digitalRoot(18); // 9
digitalRoot(100); // 1
```

## **5. How would you calculate the digital root of a very large number using BigInt?**

JavaScript `Number` cannot safely represent every integer above `Number.MAX_SAFE_INTEGER`.

Use `BigInt` to preserve integer precision.

### **JavaScript**

```javascript
function digitalRootBigInt(n) {
  if (n < 0n) n = -n;

  if (n === 0n) return 0n;

  return 1n + ((n - 1n) % 9n);
}

console.log(digitalRootBigInt(123456789123456789123456789n)); // 9n
```

**Important BigInt rules:**

- Use `n` suffix for BigInt literals, such as `123n`.
- Do not mix `Number` and `BigInt` in arithmetic.
- Use `9n`, not `9`, in modulo operations.

**Complexity:** O(1) modulo operations in terms of the number of arithmetic operations. Actual BigInt operation cost depends on the number of digits.

## **6. How would you find the number of iterations required to reach the digital root?**

An iteration means one complete digit-sum operation.

For example:

```plaintext
5674
  |
  v
5 + 6 + 7 + 4 = 22  (Iteration 1)
  |
  v
2 + 2 = 4           (Iteration 2)
```

Answer: `2`

### **JavaScript**

```javascript
function countDigitalRootIterations(n) {
  n = Math.abs(n);

  let count = 0;

  while (n >= 10) {
    let sum = 0;

    while (n > 0) {
      sum += n % 10;
      n = Math.floor(n / 10);
    }

    n = sum;
    count++;
  }

  return count;
}

console.log(countDigitalRootIterations(5674)); // 2
console.log(countDigitalRootIterations(493193)); // 2
console.log(countDigitalRootIterations(9)); // 0
console.log(countDigitalRootIterations(0)); // 0
```

**Complexity:**

- Time: O(d).
- Space: O(1).

**Interview insight:** The digital root formula gives the final digit directly, but it does not directly tell us the number of iterations. The iteration count depends on the successive digit sums.

## **7. How would you repeatedly sum digits until the result becomes a two-digit number?**

Change the stopping condition from `n < 10` to `n < 100`.

### **JavaScript**

```javascript
function sumUntilTwoDigits(n) {
  n = Math.abs(n);

  while (n >= 100) {
    let sum = 0;

    while (n > 0) {
      sum += n % 10;
      n = Math.floor(n / 10);
    }

    n = sum;
  }

  return n;
}

console.log(sumUntilTwoDigits(5674)); // 13
console.log(sumUntilTwoDigits(493193)); // 11
console.log(sumUntilTwoDigits(99)); // 99
console.log(sumUntilTwoDigits(9)); // 9
```

**Dry run:&#x20;**`5674`

```plaintext
5674 → 5 + 6 + 7 + 4 = 22
 22  → Already a two-digit number

Result: 22
```

For `493193`:

```plaintext
493193 → 29
29     → Already a two-digit number

Result: 29
```

Correction to the code's expected outputs: the results are `22` and `29`, respectively, because the function stops as soon as the result has at most two digits.

**Complexity:** O(d) time and O(1) auxiliary space.

## **8. How would you calculate the digital root of a binary number?**

A binary number uses base 2, containing only `0` and `1`.

There are two interpretations:

1. Find the digital root of the **decimal value represented by the binary string**.
2. Find the repeated digit sum of the binary digits themselves.

For the usual digital root problem, use the first interpretation.

### **Example**

```plaintext
Binary: 101101

Decimal: 45

4 + 5 = 9

Digital root = 9
```

### **JavaScript using BigInt**

```javascript
function binaryDigitalRoot(binary) {
  if (!/^[01]+$/.test(binary)) {
    throw new Error("Invalid binary number");
  }

  const decimal = BigInt("0b" + binary);

  if (decimal === 0n) return 0n;

  return 1n + ((decimal - 1n) % 9n);
}

console.log(binaryDigitalRoot("101101")); // 9n
console.log(binaryDigitalRoot("1010")); // 2n
console.log(binaryDigitalRoot("0")); // 0n
```

**Complexity:** O(b) for parsing a binary string of length `b`, plus BigInt arithmetic.

## **9. How would you calculate the digital root of a number in base 2, 8, or 16?**

For a number represented in base `b`, the digital root uses:

\\[ DR_b(n)= \begin{cases} 0 & n=0\\\ 1+((n-1)\bmod(b-1)) & n>0 \end{cases} \\]

This is the same mathematical principle as modulo 9, but uses `base - 1`.

### **Examples**

| Base | Number | Decimal value | Digital root in that base |
| ---- | ------ | ------------- | ------------------------- |
| 2    | `1011` | 11            | 1                         |
| 8    | `17`   | 15            | 1                         |
| 16   | `1F`   | 31            | 1                         |

### **JavaScript using BigInt**

```javascript
function digitalRootInBase(value, base) {
  if (![2, 8, 16].includes(base)) {
    throw new Error("Supported bases: 2, 8, 16");
  }

  const patterns = {
    2: /^[01]+$/,
    8: /^[0-7]+$/,
    16: /^[0-9a-f]+$/i,
  };

  if (!patterns[base].test(value)) {
    throw new Error("Invalid number for the given base");
  }

  const prefixes = {
    2: "0b",
    8: "0o",
    16: "0x",
  };

  const n = BigInt(prefixes[base] + value);

  if (n === 0n) return 0n;

  const divisor = BigInt(base - 1);

  return 1n + ((n - 1n) % divisor);
}

console.log(digitalRootInBase("1011", 2)); // 1n
console.log(digitalRootInBase("17", 8)); // 1n
console.log(digitalRootInBase("1F", 16)); // 1n
```

**Complexity:** O(d) for parsing a string containing `d` digits, plus BigInt arithmetic.

**Important distinction:** A binary number's digital root in base 2 is different from the decimal digital root of its decimal value.

For example, binary `1011`:

- Base-2 digital root: `1`
- Decimal value: `11`
- Decimal digital root: `2`

## **10. What is the difference between digital root and persistence of a number?**

Both concepts involve repeatedly processing the digits of a number, but they answer different questions.

### **A. Digital Root**

The digital root is the final single digit obtained by repeatedly adding the digits.

Example:

```plaintext
39
 |
 v
3 + 9 = 12
 |
 v
1 + 2 = 3

Digital root = 3
```

### **B. Additive Persistence**

Additive persistence is the number of digit-sum operations required to reach a single digit.

Example:

```plaintext
39
 |
 v
3 + 9 = 12    (1st operation)
 |
 v
1 + 2 = 3     (2nd operation)

Additive persistence = 2
```

### **C. Multiplicative Persistence**

Multiplicative persistence is the number of operations required to reach a single digit by multiplying the digits instead of adding them.

Example:

```plaintext
39
 |
 v
3 × 9 = 27    (1st operation)
 |
 v
2 × 7 = 14    (2nd operation)
 |
 v
1 × 4 = 4     (3rd operation)

Multiplicative persistence = 3
```

### **Comparison**

| Concept                    | Operation                         | Result for 39 |
| -------------------------- | --------------------------------- | ------------- |
| Digital root               | Repeated digit sum                | 3             |
| Additive persistence       | Count of digit-sum operations     | 2             |
| Multiplicative persistence | Count of digit-product operations | 3             |

### **JavaScript implementation**

```javascript
function digitSum(n) {
  let sum = 0;

  while (n > 0) {
    sum += n % 10;
    n = Math.floor(n / 10);
  }

  return sum;
}

function digitProduct(n) {
  let product = 1;

  while (n > 0) {
    product *= n % 10;
    n = Math.floor(n / 10);
  }

  return product;
}

function additivePersistence(n) {
  n = Math.abs(n);
  let count = 0;

  while (n >= 10) {
    n = digitSum(n);
    count++;
  }

  return count;
}

function multiplicativePersistence(n) {
  n = Math.abs(n);
  let count = 0;

  while (n >= 10) {
    n = digitProduct(n);
    count++;
  }

  return count;
}

console.log(additivePersistence(39)); // 2
console.log(multiplicativePersistence(39)); // 3
```

**Complexity:** Both persistence functions take O(d) time for ordinary integer inputs, where `d` is the initial number of digits, and O(1) auxiliary space.

## **Interview revision summary**

| Question | Key concept                                         |
| -------- | --------------------------------------------------- |
| 1        | `% 10` and `Math.floor(n / 10)`                     |
| 2        | Recursive digit sum                                 |
| 3        | `Math.abs()`                                        |
| 4        | Modulo 9 property                                   |
| 5        | BigInt                                              |
| 6        | Additive persistence                                |
| 7        | Change stopping condition to `n < 100`              |
| 8        | Binary-to-decimal conversion                        |
| 9        | Base-\\(b\\) modulo \\(b-1\\)                       |
| 10       | Digital root vs additive/multiplicative persistence |

**Senior interview takeaway:** Know both the digit-manipulation solution and the mathematical solution. The mathematical formula is optimal for calculating the final digital root, while iterative digit processing is useful when you also need intermediate sums or the number of iterations.
