# convert-float-decimal-to-octal-numbe

```js
// Input: Number = 123.45, No. of decimal places (Precision): 5
// Output: 173.34631

// Input: 7.1234, No. of decimal places (Precision): 7
// Output: 7.0771344

// Consider a float number: 123.45

// At first, separate the integer and decimal parts.
// For the integer part:
// The integer part of 123 in base 10 is directly converted to base 8 for octal
// 123 (base 10) = 173 (base 8)
// For the fractional part:
// First iteration: 0.45*8 = 3.6. Hence, the first octal digit is ‘3’.
// Second iteration: 0.6* 8 = 4.8. The second digit is ‘4’.
// Combine these two calculations:
// 123.45 (base 10) = 173.34 (base 8) …(approximate value).

// javaScript code for the above approach
// Function to convert the integer part
function convertIntegerPartToOctal(integerPart) {
  let octalIntegerPart = "";
  while (integerPart > 0) {
    const octalDigit = integerPart % 8;
    octalIntegerPart = octalDigit.toString() + octalIntegerPart;
    integerPart = Math.floor(integerPart / 8);
  }
  return octalIntegerPart;
}

// Function to convert the fractional part
function convertFractionalPartToOctal(fractionalPart, precision) {
  let octalFractionalPart = ".";
  while (precision > 0) {
    fractionalPart *= 8;
    const octalDigit = Math.floor(fractionalPart);
    octalFractionalPart += octalDigit.toString();
    fractionalPart -= octalDigit;
    precision--;
  }
  return octalFractionalPart;
}

// Function to convert float decimal to octal
function convertDecimalFloatToOctal(decimalNumber, precision) {
  const integerPart = Math.floor(decimalNumber);
  const fractionalPart = decimalNumber - integerPart;
  const octalIntegerPart = convertIntegerPartToOctal(integerPart);
  const octalFractionalPart = convertFractionalPartToOctal(
    fractionalPart,
    precision
  );
  return octalIntegerPart + octalFractionalPart;
}

// Driver code
const decimalInput = 123.45;
const decimalPrecision = 2;
const octalOutput = convertDecimalFloatToOctal(decimalInput, decimalPrecision);

// Output
console.log("Octal Number: " + octalOutput);
```
