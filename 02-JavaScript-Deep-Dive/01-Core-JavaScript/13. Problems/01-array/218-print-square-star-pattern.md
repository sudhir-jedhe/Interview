# print-square-star-pattern

```js
// Function for printing
// star square pattern
// in console

function printSquarePattern(patternSize) {
  for (let rowIndex = 1; rowIndex <= patternSize; rowIndex++) {
    let rowLine = "";
    for (let colIndex = 1; colIndex <= patternSize; colIndex++) {
      rowLine += "* ";
    }
    console.log(rowLine);
  }
}

// Square pattern size variable
let patternSize = 5;

// Calling function for pattern printing
printSquarePattern(patternSize);

/************************** */
// Creating variable
let starRow = "";
// Function for printing square star pattern
function printSquareFromRow(sideLength) {
  // First loop for row
  for (let colIndex = 1; colIndex <= sideLength; colIndex++) {
    starRow += "* ";
  }
  // Second loop for column
  for (let rowIndex = 1; rowIndex <= sideLength; rowIndex++) {
    console.log(starRow);
  }
}

let squareSideLength = 5;
// Calling function for printing pattern
printSquareFromRow(squareSideLength);

/******************************************* */

// Function for printing square pattern
function printRepeatedRowSquare(sideLength) {
  const repeatedRow = "* ".repeat(sideLength);
  // For loop
  for (let rowIndex = 0; rowIndex < sideLength; rowIndex++) {
    console.log(repeatedRow);
  }
}
let repeatedSquareSize = 5;
// Calling function printRepeatedRowSquare
printRepeatedRowSquare(repeatedSquareSize);

/******************************* */
// Javascript program for
// printing square of stars
// in console

function printJoinedArraySquare(sideLength) {
  const starCells = Array(sideLength).fill("*");
  for (let rowIndex = 0; rowIndex < sideLength; rowIndex++) {
    console.log(starCells.join(" "));
  }
}

// Calling function
let arraySquareSize = 5;
printJoinedArraySquare(arraySquareSize);

/*************************** */
// Javascript program for
// printing square of stars
// in console

let templateSquareSize = 3;
const rowOfSquare = "* ".repeat(templateSquareSize);

// Using template literal
// \n is used for next line

const squarePatternOutput = `${rowOfSquare}\n`.repeat(templateSquareSize);

// Printing square
console.log(squarePatternOutput);
```
