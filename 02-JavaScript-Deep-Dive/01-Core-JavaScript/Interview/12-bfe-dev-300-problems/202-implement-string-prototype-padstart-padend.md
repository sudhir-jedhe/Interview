# Implement String.prototype.padStart() & padEnd()

### 202. Implement `String.prototype.padStart()` & `padEnd()`

Pads the current string with another string until the resulting string reaches the given target length.

```javascript
String.prototype.myPadStart = function (targetLength, padString = ' ') {
  const str = String(this);
  const targetLen = Math.trunc(targetLength) || 0;

  if (str.length >= targetLen) return str;

  let pad = String(padString);
  if (pad === '') return str;

  const fillLen = targetLen - str.length;
  let repeated = '';

  while (repeated.length < fillLen) {
    repeated += pad;
  }

  return repeated.slice(0, fillLen) + str;
};

String.prototype.myPadEnd = function (targetLength, padString = ' ') {
  const str = String(this);
  const targetLen = Math.trunc(targetLength) || 0;

  if (str.length >= targetLen) return str;

  let pad = String(padString);
  if (pad === '') return str;

  const fillLen = targetLen - str.length;
  let repeated = '';

  while (repeated.length < fillLen) {
    repeated += pad;
  }

  return str + repeated.slice(0, fillLen);
};

```

---

