# Implement BigDecimal.prototype.add() / Decimal Addition

### 126. Implement `BigDecimal.prototype.add()` / Decimal Addition

Adds two floating-point numbers represented as strings without precision loss.

```javascript
function addDecimal(num1, num2) {
  let [int1, frac1 = ''] = num1.split('.');
  let [int2, frac2 = ''] = num2.split('.');

  // Pad fractional parts to equal length
  const maxFracLen = Math.max(frac1.length, frac2.length);
  frac1 = frac1.padEnd(maxFracLen, '0');
  frac2 = frac2.padEnd(maxFracLen, '0');

  // Add fractions
  let fracSum = '';
  let carry = 0;

  for (let i = maxFracLen - 1; i >= 0; i--) {
    const sum = Number(frac1[i]) + Number(frac2[i]) + carry;
    fracSum = (sum % 10) + fracSum;
    carry = Math.floor(sum / 10);
  }

  // Add integers with remaining carry
  let intSum = '';
  let i = int1.length - 1;
  let j = int2.length - 1;

  while (i >= 0 || j >= 0 || carry > 0) {
    const d1 = i >= 0 ? Number(int1[i]) : 0;
    const d2 = j >= 0 ? Number(int2[j]) : 0;
    const sum = d1 + d2 + carry;
    intSum = (sum % 10) + intSum;
    carry = Math.floor(sum / 10);
    i--;
    j--;
  }

  // Strip trailing zeros from fractional part
  fracSum = fracSum.replace(/0+$/, '');

  return fracSum.length > 0 ? `${intSum}.${fracSum}` : intSum;
}

```

---

