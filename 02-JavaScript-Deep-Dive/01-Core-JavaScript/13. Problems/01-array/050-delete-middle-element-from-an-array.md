# delete-middle-element-from-an-array

```js
// Input array
let numbers = [1, 2, 3, 4, 5, 6];

// Index of deleting element
let middleIndex = Math.floor(numbers.length / 2);
let arrayWithoutMiddle = [...numbers.slice(0, middleIndex), ...numbers.slice(middleIndex + 1)];

console.log(arrayWithoutMiddle);

/*********************************************** */

// Input array
let numbers = [1, 2, 3, 4, 5, 6];

// Index of deleting element
let middleIndex = Math.floor(numbers.length / 2);
numbers.splice(middleIndex, 1);

console.log(numbers);

/********************************************************** */

// Input array
let numbers = [1, 2, 3, 4, 5, 6];

// Index of deleting element
let middleIndex = Math.floor(numbers.length / 2);
delete numbers[middleIndex];

console.log(numbers);

/***************************************************************** */
// Input array
let numbers = [1, 2, 3, 4, 5, 6];

// Index of deleting element
let middleIndex = Math.floor(numbers.length / 2);
let arrayWithoutMiddle = numbers.filter((element, currentIndex) => currentIndex !== middleIndex);

console.log(arrayWithoutMiddle);
```
