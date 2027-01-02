# check if an Array includes a value in JavaScript

```js
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
 
function checkElementPresence(targetElement) {
 
    for (let index = 0; index < numbers.length; index++) {
        if (numbers[index] == targetElement)
            return targetElement + " is present in the array.";
 
    }
    return targetElement + " is not present in the array.";
}
console.log(checkElementPresence(8));
/***************************************************** */

let searchElement = 41;
if (numbers.indexOf(searchElement) > 0)
    console.log(searchElement + " is present.");
else
    console.log(searchElement + " is not present.");

/***************************************** */
function binarySearch(sortedArray, leftIndex, rightIndex, targetValue) {
    if (rightIndex >= leftIndex) {
        let middleIndex = leftIndex + Math.floor((rightIndex - leftIndex) / 2);
 
        if (sortedArray[middleIndex] == targetValue)
            return middleIndex;
 
        if (sortedArray[middleIndex] > targetValue)
            return binarySearch(sortedArray, leftIndex, middleIndex - 1, targetValue);
 
        return binarySearch(sortedArray, middleIndex + 1, rightIndex, targetValue);
    }
 
    return -1;
 
}
 
let sortedNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
 
// To check if 85 is present or not
console.log("Is 85 present? " + (binarySearch(sortedNumbers, 0, sortedNumbers.length, 85) != -1));
 
// To check if 1 is present or not
console.log("Is 1 present? " + (binarySearch(sortedNumbers, 0, sortedNumbers.length, 1) != -1));


/*************************************** */
function containsElement(targetElement) {
 
    let matchingElements = numbers.filter(currentNumber => currentNumber == targetElement);
    if (matchingElements.length)
        return targetElement + " is present in the array.";
 
    return targetElement + " is not present in the array.";
}
console.log(containsElement(81));
```
