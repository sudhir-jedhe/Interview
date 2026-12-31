# **Sum of Digits in JavaScript**

The goal is to calculate the sum of all individual digits in a number.

**Example:**

```javascript
Input: 12345
Output: 15

// 1 + 2 + 3 + 4 + 5 = 15
```

## **1. Approach 1: Using&#x20;**`%`**&#x20;and&#x20;**`Math.floor()`**&#x20;(Recommended)**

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

console.log(sumOfDigits(12345)); // 15
console.log(sumOfDigits(987));   // 24
console.log(sumOfDigits(0));     // 0
```

**How it works:**

- `n % 10` extracts the last digit.
- `Math.floor(n / 10)` removes the last digit.
- Repeat until the number becomes zero.

## **2. Approach 2: Convert Number to String**

```javascript
function sumOfDigits(n) {
  return Math.abs(n)
    .toString()
    .split("")
    .reduce((sum, digit) => sum + Number(digit), 0);
}

console.log(sumOfDigits(12345)); // 15
```

This is concise and easy to understand.

## **3. Approach 3: Using Recursion**

```javascript
function sumOfDigits(n) {
  n = Math.abs(n);

  if (n === 0) return 0;

  return (n % 10) + sumOfDigits(Math.floor(n / 10));
}

console.log(sumOfDigits(12345)); // 15
```

Recursion repeatedly extracts the last digit until the number reaches zero.

## **4. Dry run**

Input: `1234`

| Iteration | Number | Last digit | Sum |
| --------- | ------ | ---------- | --- |
| 1         | 1234   | 4          | 4   |
| 2         | 123    | 3          | 7   |
| 3         | 12     | 2          | 9   |
| 4         | 1      | 1          | 10  |

Final answer: 10

## **5. Complexity comparison**

| Approach        | Time     | Auxiliary space     |
| --------------- | -------- | ------------------- |
| While loop      | O(log n) | O(1)                |
| String + reduce | O(log n) | O(log n)            |
| Recursion       | O(log n) | O(log n) call stack |

## **6. Important variations**

**Sum of digits until a single digit (Digital Root):**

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

console.log(digitalRoot(9875)); // 2
// 9 + 8 + 7 + 5 = 29
// 2 + 9 = 11
// 1 + 1 = 2
```

**Note:** For integers beyond `Number.MAX_SAFE_INTEGER`, use `BigInt` or string-based processing to avoid precision issues.

## **7. Senior JavaScript interview questions**

**Interview practice**

10/10 revealed

1.How do you extract the last digit of a number?

Use n % 10.

2.How do you remove the last digit?

Use Math.floor(n / 10) for non-negative integers.

3.What is the time complexity?

O(log₁₀ n), because one digit is processed per iteration.

4.How do you handle negative numbers?

Use Math.abs(n) if the requirement is to sum the digits without considering the sign.

5.What happens when input is zero?

The sum is zero.

6.What is the difference between sum of digits and digital root?

Sum of digits adds digits once. Digital root repeatedly adds digits until one digit remains.

7.Can you solve this without loops?

Yes, using recursion or the mathematical digital-root formula.

8.What is the digital-root formula for positive integers?

For n > 0, digitalRoot(n) = 1 + ((n - 1) % 9).

9.Why can Number lose precision?

JavaScript Number cannot represent all integers exactly beyond Number.MAX_SAFE_INTEGER.

10.How would you calculate digit sum for a BigInt?

Use n % 10n and n / 10n, with 10n as the divisor.

Hide all answers

**Interview tip:** Practice the `% 10` and `/ 10` technique. It is useful for digit sum, digit count, reversing numbers, and palindrome-number problems.
