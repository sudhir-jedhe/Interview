# parse-float-with-two-decimal-places

```js
let parsedFloat = parseFloat("10.547892");
let roundedFloatString = parseFloat("10.547892").toFixed(2);
console.log("Without using toFixed() method");
console.log(parsedFloat);
console.log("Using toFixed() method");
console.log(roundedFloatString);
// Without using toFixed() method
// 10.547892
// Using toFixed() method
// 10.55

/********************************* */

function truncateFloatToDecimals(numericInput, decimalPlaces) {
  const numberText = numericInput.toString();
  const truncatedText = numberText.slice(
    0,
    numberText.indexOf(".") + decimalPlaces + 1
  );
  return Number(truncatedText);
}
console.log(truncateFloatToDecimals("10.547892", 2)); //10.54
```
