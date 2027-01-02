# convert-a-number-into-array

```js
let inputNumber = 235345;

// Getting the string as a parameter
// and typecasting it into an integer
let parseDigit = (digitChar) => Number(digitChar);

let digits = Array.from(String(inputNumber), parseDigit);

// Print the result array
console.log(digits);
// [2, 3, 5, 3, 4, 5 ]

/********************************************* */
// Declare a variable and store an
// integer value
let inputNumber = 235345;

// Here we are typecasting inputNumber
// Splitting inputNumber, so that
// we got an array of strings
// Then use map function to
// convert the array of strings
// into array of numbers

let digits = String(inputNumber)
  .split("")
  .map((digitChar) => {
    return Number(digitChar);
  });

console.log(digits);

/************************************************************* */
let inputNumber = 235345;

// number to string conversion
let numberAsString = "" + inputNumber;
// forming array with numbers as element
let digits = [...numberAsString].reduce((digitsAccumulator, digitChar) => digitsAccumulator.concat(+digitChar), []);

// Print the result array
console.log(digits);
```
