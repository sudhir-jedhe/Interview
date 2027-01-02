# iterate-over-a-callback-n-times-in-javascript

```js
// callback function that print pattern
function printDecreasingPattern(currentLimit) {
  // base case for recursion
  if (currentLimit <= 1) {
    console.log("0" + currentLimit);
    return;
  }
  // string to store patterns
  let patternLine = "";
  // loop for generate pattern
  for (let stepIndex = 1; stepIndex <= currentLimit; stepIndex++) {
    patternLine += `0${stepIndex} `;
  }
  // printing patterns
  console.log(patternLine);

  // recursion call with decrement by 1
  return printDecreasingPattern(currentLimit - 1);
}

// function to run callback function
function executeCallbackWithCount(iterationCount, callback) {
  if (iterationCount == 0) {
    console.log("please provide value iterationCount greater than 0");
    return;
  }

  let remainingCount = iterationCount;
  //calling callback function
  callback(remainingCount);
}

// initialising test number
let targetCount = 4;
// calling main function to call callback function
executeCallbackWithCount(targetCount, printDecreasingPattern);

/************************************** */

// call back function that return factorial
function printFactorial(targetNumber) {
  let factorialValue = 1;
  // loop that generate factorial of number
  for (let multiplier = 1; multiplier <= targetNumber; multiplier++) {
    factorialValue *= multiplier;
  }
  // printing value of factorial
  console.log(`factorial of ${targetNumber} is `);
  console.log(factorialValue);
}

// function that iterate over callback function
function iterateCallbackNTimes(iterationCount, callback) {
  if (iterationCount <= 0) {
    console.log("invalid number");
    return;
  }
  let totalIterations = iterationCount;
  // iterating over callback function with for loop
  for (
    let currentIteration = totalIterations;
    currentIteration >= 1;
    currentIteration--
  )
    callback(currentIteration);
}

// initialising test variable
let inputNumber = 5;
// main function calling
iterateCallbackNTimes(inputNumber, printFactorial);
```
