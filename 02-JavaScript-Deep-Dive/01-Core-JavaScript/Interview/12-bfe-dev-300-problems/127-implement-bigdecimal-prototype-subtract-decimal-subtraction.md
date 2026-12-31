# Implement BigDecimal.prototype.subtract() / Decimal Subtraction

### 127. Implement `BigDecimal.prototype.subtract()` / Decimal Subtraction

Subtracts floating-point string `num2` from `num1` (assuming `num1 >= num2`).

```javascript
function subtractDecimal(num1, num2) {
  let [int1, frac1 = ''] = num1.split('.');
  let [int2, frac2 = ''] = num2.split('.');

  const maxFracLen = Math.max(frac1.length, frac2.length);
  frac1 = frac1.padEnd(maxFracLen, '0');
  frac2 = frac2.padEnd(maxFracLen, '0');

  let fracDiff = '';
  let borrow = 0;

  for (let i = maxFracLen - 1; i >= 0; i--) {
    let diff = Number(frac1[i]) - borrow - Number(frac2[i]);
    if (diff < 0) {
      diff += 10;
      borrow = 1;
    } else {
      borrow = 0;
    }
    fracDiff = diff + fracDiff;
  }

  let intDiff = '';
  let i = int1.length - 1;
  let j = int2.length - 1;

  while (i >= 0) {
    let d1 = Number(int1[i]) - borrow;
    let d2 = j >= 0 ? Number(int2[j]) : 0;

    if (d1 < d2) {
      d1 += 10;
      borrow = 1;
    } else {
      borrow = 0;
    }

    intDiff = (d1 - d2) + intDiff;
    i--;
    j--;
  }

  // Clean leading zeros in integer and trailing zeros in fraction
  intDiff = intDiff.replace(/^0+/, '') || '0';
  fracDiff = fracDiff.replace(/0+$/, '');

  return fracDiff.length > 0 ? `${intDiff}.${fracDiff}` : intDiff;
}

```

---

