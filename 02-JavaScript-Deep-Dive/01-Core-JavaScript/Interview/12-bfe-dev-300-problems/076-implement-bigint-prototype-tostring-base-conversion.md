# Implement BigInt.prototype.toString() / Base Conversion

### 76. Implement `BigInt.prototype.toString()` / Base Conversion

Converts non-negative integer string `num` into target base (2 to 36).

```javascript
function changeBase(num, fromBase, toBase) {
  // Convert from input base to Decimal BigInt
  const digits = '0123456789abcdefghijklmnopqrstuvwxyz';
  let dec = 0n;
  const baseIn = BigInt(fromBase);

  for (const char of num.toLowerCase()) {
    const val = BigInt(digits.indexOf(char));
    dec = dec * baseIn + val;
  }

  if (dec === 0n) return '0';

  // Convert Decimal BigInt to output base
  let result = '';
  const baseOut = BigInt(toBase);

  while (dec > 0n) {
    const remainder = Number(dec % baseOut);
    result = digits[remainder] + result;
    dec = dec / baseOut;
  }

  return result;
}

```

---

