# random-number-in-given-range

```js
// Function to generate random number
function generateRandomFloatInRange(minValue, maxValue) {
  return Math.random() * (maxValue - minValue) + minValue;
}

console.log("Random Number between 1 and 5: ");

// Function call
console.log(generateRandomFloatInRange(1, 5));

/************************************** */
// Function to generate random number
function generateRandomIntInRange(minValue, maxValue) {
  return Math.floor(Math.random() * (maxValue - minValue) + minValue);
}

console.log("Random Number between 1 and 100: ");

// Function call
console.log(generateRandomIntInRange(1, 100));

/****************************************** */
// Function to generate random number
function generateRandomInclusiveIntInRange(minValue, maxValue) {
  const lowerBound = Math.ceil(minValue);
  const upperBound = Math.floor(maxValue);
  return Math.floor(Math.random() * (upperBound - lowerBound + 1)) + lowerBound;
}

console.log("Random Number between 1 and 10: ");

// Function call
console.log(generateRandomInclusiveIntInRange(1, 10));
```
