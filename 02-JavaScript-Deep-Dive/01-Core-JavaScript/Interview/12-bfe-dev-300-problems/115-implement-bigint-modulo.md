# Implement BigInt Modulo

### 115. Implement `BigInt` Modulo

Computes the remainder of dividing non-negative integer string `num1` by `num2`.

```javascript
function modulo(num1, num2) {
  const a = BigInt(num1);
  const b = BigInt(num2);

  if (b === 0n) throw new Error('Division by zero');
  return (a % b).toString();
}

```

---

