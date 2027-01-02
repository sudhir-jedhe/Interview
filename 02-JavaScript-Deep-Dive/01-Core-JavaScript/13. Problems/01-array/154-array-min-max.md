# array-min-max

```js
Min & max value of a numeric array
When working with numeric arrays in JavaScript, you might find yourself in need of finding the minimum or maximum value. Luckily, JavaScript's Math built-in object has got you covered. You can simply use Math.min() or Math.max() combined with the spread operator (...), as both functions accept any number of arguments.

const numbers = [2, 4, 6, 8, 1, 3, 5, 7];

Math.max(...numbers); // 8
Math.min(...numbers); // 1
N min & max values of a numeric array
What if you need to find the count minimum or maximum values? Turns out it's almost as easy.

For either one of the operations, we'll first need to sort the array in ascending or descending order. This can be done using Array.prototype.sort() and the appropriate comparator function. However, we'll need to create a shallow clone of the array first using the spread operator (...) to avoid mutating the original array.

Then, we can use Array.prototype.slice() to get the first count elements of the sorted array. If count is not provided, we'll get the first element of the array. If count is greater than or equal to the length of the array, we'll get the original array back.

const getMinValues = (numbers, count = 1) =>
  [...numbers]
    .sort((firstNumber, secondNumber) => firstNumber - secondNumber)
    .slice(0, count);
const getMaxValues = (numbers, count = 1) =>
  [...numbers]
    .sort((firstNumber, secondNumber) => secondNumber - firstNumber)
    .slice(0, count);

getMinValues([1, 2, 3]); // [1]
getMinValues([1, 2, 3], 2); // [1, 2]
getMaxValues([1, 2, 3]); // [3]
getMaxValues([1, 2, 3], 2); // [3, 2]
Min & max value of an array based on function
For more complex cases, such as finding the min/max value in an array of objects, you will have to use Array.prototype.map(). Given an appropriate function or a property name, you can map the array to an array of values and then use the same approach as above.

const findMinBy = (items, selector) =>
  Math.min(
    ...items.map(typeof selector === 'function' ? selector : item => item[selector])
  );
const findMaxBy = (items, selector) =>
  Math.max(
    ...items.map(typeof selector === 'function' ? selector : item => item[selector])
  );

findMinBy([{ n: 4 }, { n: 2 }, { n: 8 }, { n: 6 }], item => item.n); // 2
findMinBy([{ n: 4 }, { n: 2 }, { n: 8 }, { n: 6 }], 'n'); // 2
findMaxBy([{ n: 4 }, { n: 2 }, { n: 8 }, { n: 6 }], item => item.n); // 8
findMaxBy([{ n: 4 }, { n: 2 }, { n: 8 }, { n: 6 }], 'n'); // 8
```
