# convert-decimal-to-binary

```js
/* 
Input : 7
Output : 111

Input : 10
Output : 1010
If the decimal number is 10.

The remainder when 10 is divided by 2 is zero. Therefore, binaryDigits[0] = 0.
Divide 10 by 2. The new number is 10/2 = 5.
The remainder when 5 is divided by 2 is 1. Therefore, binaryDigits[1] = 1.
Divide 5 by 2. The new number is 5/2 = 2.
The remainder, when 2 is divided by 2, is zero. Therefore, binaryDigits[2] = 0.
Divide 2 by 2. The new number is 2/2 = 1.
The remainder when 1 is divided by 2 is 1. Therefore, binaryDigits[3] = 1.
Divide 1 by 2. The new number is 1/2 = 0.
Since the number becomes = 0.
Print the array in reverse order. Therefore the equivalent binary number is 1010.

*/


function convertDecimalToBinary(decimalNumber) { 
 return (decimalNumber >>> 0).toString(2);  // right shift operator
} 

let bitwiseInputNumber = 10; 
let bitwiseBinaryResult = convertDecimalToBinary(bitwiseInputNumber); 
console.log( 
 "The binary representation of given number is:- " + bitwiseBinaryResult);


    /************************************* */

    function convertDecimalToBinary(decimalNumber) { 
        let binaryString = ''; 
    
        while (decimalNumber > 0) { 
            binaryString = (decimalNumber % 2) + binaryString; 
            decimalNumber = Math.floor(decimalNumber / 2); 
        } 
    
        return binaryString; 
    } 
    
    let loopInputNumber = 10; 
    let loopBinaryResult = convertDecimalToBinary(loopInputNumber); 
    console.log( 
        "The binary representation of given number is:- " + loopBinaryResult);

/***************************************************** */
function convertDecimalToBinary(decimalNumber) { 
 return decimalNumber.toString(2); 
} 

let builtInInputNumber = 10; 
let builtInBinaryResult = convertDecimalToBinary(builtInInputNumber); 
console.log("Binary representation:", builtInBinaryResult);

/************************************* */
function convertDecimalToBinary(remainingNumber) { 
 if (remainingNumber === 0) return "0"; 

 let binaryDigits = []; 
 for (; remainingNumber > 0; remainingNumber = Math.floor(remainingNumber / 2)) { 
  binaryDigits.unshift(remainingNumber % 2); 
 } 
 return binaryDigits.join(""); 
} 

let givenDecimalNumber = 10; 
let arrayBinaryResult = convertDecimalToBinary(givenDecimalNumber); 
console.log("The binary representation is: " + arrayBinaryResult);
```
