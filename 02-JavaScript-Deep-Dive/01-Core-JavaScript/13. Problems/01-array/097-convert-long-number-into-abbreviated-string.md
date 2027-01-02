# convert-long-number-into-abbreviated-string

```js
// 1234 to 1.2k
// Input number
let inputNumber = 123287342;
// Display input number
console.log(inputNumber);

// Function to convert number
function abbreviateNumber(numberValue) {
  // Thousands, millions, billions etc..
  let suffixes = ["", "k", "m", "b", "t"];

  // Dividing the value by 3.
  let suffixIndex = Math.floor(("" + numberValue).length / 3);

  // Calculating the precised value.
  let scaledValue = parseFloat(
    (suffixIndex != 0
      ? numberValue / Math.pow(1000, suffixIndex)
      : numberValue
    ).toPrecision(2)
  );

  if (scaledValue % 1 != 0) {
    scaledValue = scaledValue.toFixed(1);
  }

  // Appending the letter to precised val.
  return scaledValue + suffixes[suffixIndex];
}

// Function to show converted output
function displayAbbreviatedNumber() {
  // Display output
  console.log("Number = " + abbreviateNumber(inputNumber));
}

displayAbbreviatedNumber();

/******************************************************** */
// Input number
let largeNumber = 1232873425;

// Display input number
console.log(largeNumber);

// Function to convert
let formatCompactNumber = (value) => {
  if (value < 1e3) return value;
  if (value >= 1e3 && value < 1e6) return +(value / 1e3).toFixed(1) + "K";
  if (value >= 1e6 && value < 1e9) return +(value / 1e6).toFixed(1) + "M";
  if (value >= 1e9 && value < 1e12) return +(value / 1e9).toFixed(1) + "B";
  if (value >= 1e12) return +(value / 1e12).toFixed(1) + "T";
};

// Function to display converted output
function logCompactNumber() {
  // Display output
  console.log("Number = " + formatCompactNumber(largeNumber));
}

// Funcion call
logCompactNumber();
```
