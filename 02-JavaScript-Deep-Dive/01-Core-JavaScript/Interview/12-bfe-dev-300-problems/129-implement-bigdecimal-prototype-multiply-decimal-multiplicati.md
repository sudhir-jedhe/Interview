# Implement BigDecimal.prototype.multiply() / Decimal Multiplication

### 129. Implement `BigDecimal.prototype.multiply()` / Decimal Multiplication

Multiplies two arbitrary precision decimal numbers represented as strings.

```javascript
function multiplyDecimal(num1, num2) {
  const [int1, frac1 = ''] = num1.split('.');
  const [int2, frac2 = ''] = num2.split('.');

  const totalDecimals = frac1.length + frac2.length;
  const digits1 = int1 + frac1;
  const digits2 = int2 + frac2;

  // Multiply as integers using BigInt
  const product = (BigInt(digits1) * BigInt(digits2)).toString();

  if (totalDecimals === 0) return product;

  // Insert decimal point according to precision offset
  const padded = product.padStart(totalDecimals + 1, '0');
  const splitIndex = padded.length - totalDecimals;

  let intPart = padded.slice(0, splitIndex) || '0';
  let fracPart = padded.slice(splitIndex).replace(/0+$/, '');

  return fracPart ? `${intPart}.${fracPart}` : intPart;
}

```

---

