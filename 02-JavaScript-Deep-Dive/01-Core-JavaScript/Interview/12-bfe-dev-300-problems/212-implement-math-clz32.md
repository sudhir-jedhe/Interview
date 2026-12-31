# Implement Math.clz32()

### 212. Implement `Math.clz32()`

Returns the number of leading zero bits in the 32-bit unsigned binary representation of a number.

```javascript
function myMathClz32(x) {
  // Convert to 32-bit unsigned integer
  let n = x >>> 0;
  if (n === 0) return 32;

  let count = 0;
  // Binary search bit inspection
  if ((n & 0xffff0000) === 0) { count += 16; n <<= 16; }
  if ((n & 0xff000000) === 0) { count += 8;  n <<= 8;  }
  if ((n & 0xf0000000) === 0) { count += 4;  n <<= 4;  }
  if ((n & 0xc0000000) === 0) { count += 2;  n <<= 2;  }
  if ((n & 0x80000000) === 0) { count += 1; }

  return count;
}

```

---

