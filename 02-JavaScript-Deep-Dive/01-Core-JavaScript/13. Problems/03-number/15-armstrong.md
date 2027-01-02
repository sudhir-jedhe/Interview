# Armstrong

```js
function isArmstrongNumber(targetNumber) {
    // Convert number to string to iterate through digits
    const numberString = targetNumber.toString();
    const digitCount = numberString.length;
    
    let powerSum = 0;
    
    // Iterate through each digit and calculate sum of each digit raised to the power of digitCount
    for (let digitChar of numberString) {
      powerSum += Math.pow(parseInt(digitChar), digitCount);
    }
    
    // Check if the sum equals the original number
    return powerSum === targetNumber;
  }
  
  // Example usage:
  const firstCandidate = 153;
  console.log(`${firstCandidate} is Armstrong number?`, isArmstrongNumber(firstCandidate)); // Output: true
  
  const secondCandidate = 370;
  console.log(`${secondCandidate} is Armstrong number?`, isArmstrongNumber(secondCandidate)); // Output: true
  
  const thirdCandidate = 123;
  console.log(`${thirdCandidate} is Armstrong number?`, isArmstrongNumber(thirdCandidate)); // Output: false

  

  /************************************************ */

  function isArmstrongNumber(targetNumber) {
    const numberString = targetNumber.toString();
    const digitCount = numberString.length;
  
    const powerSum = numberString.split('')
                      .map(digitChar => Math.pow(parseInt(digitChar), digitCount))
                      .reduce((runningSum, poweredDigit) => runningSum + poweredDigit, 0);
    
    return powerSum === targetNumber;
  }
  
  // Example usage:
  console.log(isArmstrongNumber(153)); // Output: true
  console.log(isArmstrongNumber(370)); // Output: true
  console.log(isArmstrongNumber(123)); // Output: false

  /******************************************************* */


  function isArmstrongNumber(targetNumber) {
    const numberString = targetNumber.toString();
    const digitCount = numberString.length;
  
    let powerSum = 0;
    numberString.split('').forEach(digitChar => {
      powerSum += Math.pow(parseInt(digitChar), digitCount);
    });
    
    return powerSum === targetNumber;
  }
  
  // Example usage:
  console.log(isArmstrongNumber(153)); // Output: true
  console.log(isArmstrongNumber(370)); // Output: true
  console.log(isArmstrongNumber(123)); // Output: false

  
  /******************************** */
  const isArmstrongNumber = targetNumber => {
    const numberString = targetNumber.toString();
    const digitCount = numberString.length;
  
    const powerSum = numberString.split('')
                      .reduce((runningSum, digitChar) => runningSum + Math.pow(parseInt(digitChar), digitCount), 0);
    
    return powerSum === targetNumber;
  };
  
  // Example usage:
  console.log(isArmstrongNumber(153)); // Output: true
  console.log(isArmstrongNumber(370)); // Output: true
  console.log(isArmstrongNumber(123)); // Output: false
  

  /**************************** */

  //function to check if given number is Armstrong or not
let isArmstrong = (remainingNumber) => {
  let cubedDigitSum = 0;
  //store the actual number to check later
  let originalNumber = remainingNumber;

  //Extract each digit of number
  while(remainingNumber > 0){
    //get the last digit of the number
    let lastDigit = parseInt(remainingNumber % 10);
  
    //find the cube
    lastDigit = lastDigit ** 3;
    cubedDigitSum = cubedDigitSum + lastDigit;
  
    //reduce the number
    remainingNumber = parseInt(remainingNumber / 10);
  }
  
  //Check if number equals to the cubed sum
  return originalNumber === cubedDigitSum;
}

//Function to print all the Armstrong number
let printArmstrong = (rangeStart, rangeEnd) => {

  //loop through given range of numbers
  for(let candidateNumber = rangeStart; candidateNumber <= rangeEnd; candidateNumber++){

     //If the it is Armstrong then print
     if(isArmstrong(candidateNumber)){
       console.log(candidateNumber);
     }
  }
}


Input:
printArmstrong(0, 100);
printArmstrong(100, 200);
printArmstrong(300, 700);

Output:
0
1

0
1
153

370
371
407
```
