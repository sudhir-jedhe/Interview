# generate-a-n-digit-number

```js
function generateFiveDigitNumber() {
  // 5digit
  const minFiveDigitValue = 10000;
  const maxFiveDigitValue = 99999;
  return (
    Math.floor(Math.random() * (maxFiveDigitValue - minFiveDigitValue + 1)) +
    minFiveDigitValue
  );
}

// 6 digit
// Math.random()).substring(2, 8)
```
