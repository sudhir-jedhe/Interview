# Implement BigInt Division

### 114. Implement `BigInt` Division

Computes the quotient string of two non-negative large integer strings $num1 \div num2$ (where $num2 > 0$).

```javascript
function divide(num1, num2) {
  // Pad/handle big integer division via native BigInt or standard digit-by-digit long division
  const a = BigInt(num1);
  const b = BigInt(num2);

  if (b === 0n) throw new Error('Division by zero');
  return (a / b).toString();
}

```

---

