# Remove Smallest and Largest Elements from an Array

```js
// Using reduce() method  
let inputArray = [3, 1, 7, 9, 2, 8, 4, 6, 5]; 
let smallestElement = Math.min(...inputArray); 
let largestElement = Math.max(...inputArray); 
inputArray = 
    inputArray.reduce((newArray, currentElement) => { 
        if (currentElement !== smallestElement && 
            currentElement !== largestElement) { 
            newArray.push(currentElement); 
        } 
        return newArray; 
    }, []) 
  
console.log(inputArray);


/*************************************** */
//Using For loop 
let inputArray = [10, 45, 78, 23, 44, 11, 67]; 
let smallestElement = Math.min(...inputArray); 
let largestElement = Math.max(...inputArray); 
let newArray = []; 
  
for (let index = 0; index < inputArray.length; index++) { 
    if (inputArray[index] !== smallestElement && 
        inputArray[index] !== largestElement) { 
        newArray.push(inputArray[index]); 
    } 
} 
  
console.log(newArray);

/************************************* */
// Without using Math.min() and Math.max() 
let inputArray = [10, 5, 4, 6, 8, 1, 3, 9, 2]; 
let smallestElement = Infinity; 
let largestElement = -Infinity; 
  
for (let currentNumber of inputArray) { 
    if (currentNumber < smallestElement) smallestElement = currentNumber; 
    if (currentNumber > largestElement) largestElement = currentNumber; 
} 
  
let newArray = 
    inputArray.filter( 
        currentNumber => currentNumber !== smallestElement && currentNumber !== largestElement); 
  
console.log(newArray);

/************************** */
function removeMinAndMax(numbers) { 
    numbers.sort((firstNumber, secondNumber) => firstNumber - secondNumber); 
    numbers = numbers.slice(1, numbers.length - 1); 
    return numbers; 
} 
  
const sampleNumbers = [10, 5, 4, 6, 8, 1, 3, 9, 2]; 
const trimmedNumbers = removeMinAndMax(sampleNumbers); 
console.log(trimmedNumbers);
```
