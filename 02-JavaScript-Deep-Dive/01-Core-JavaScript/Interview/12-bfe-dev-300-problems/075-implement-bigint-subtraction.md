# Implement BigInt Subtraction

### 75. Implement BigInt Subtraction

Subtracts non-negative integer `num2` from `num1` (assuming `num1 >= num2`), represented as strings.

```javascript
function subtract(num1, num2) {
  let i = num1.length - 1;
  let j = num2.length - 1;
  let borrow = 0;
  const result = [];

  while (i >= 0) {
    const digit1 = Number(num1[i]) - borrow;
    const digit2 = j >= 0 ? Number(num2[j]) : 0;

    if (digit1 < digit2) {
      result.push(digit1 + 10 - digit2);
      borrow = 1;
    } else {
      result.push(digit1 - digit2);
      borrow = 0;
    }

    i--;
    j--;
  }

  // Remove leading zeros
  while (result.length > 1 && result[result.length - 1] === 0) {
    result.pop();
  }

  return result.reverse().join('');
}

```

---

