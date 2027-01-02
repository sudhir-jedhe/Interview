# integer-is-positive-negative-or-zero

```js
// Function for number checking
function checkNumberSign(targetNumber) {
  if (targetNumber > 0) {
    console.log("Positive number");
  } else if (targetNumber < 0) {
    console.log("Negative number");
  } else {
    console.log("Zero");
  }
}

// Variables holding values
const negativeSample = -5;
const positiveSample = 5;
const zeroSample = 0;

checkNumberSign(negativeSample); // Negative number
checkNumberSign(positiveSample); // Positive number
checkNumberSign(zeroSample); // Zero
/************************************************ */
const testInteger = 0;

// Using ternary operator
// for solving the
// problem
const signClassification =
  testInteger < 0 ? "Negative" : testInteger > 0 ? "Positive" : "Zero";

// Printing result in
// console
console.log(signClassification);

/*************************** */

// JavaScript program for checking if number
// is positive, negative or zero

const candidateInteger = 10;

// Switch-case statement
switch (candidateInteger / candidateInteger) {
  case 1:
    console.log("Positive nunber");
    break;
  case -1:
    console.log("Negative number");
    break;
  case 0:
    console.log("Zero");
    break;
}
```
