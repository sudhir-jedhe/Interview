# rearrange-array-such-that-even-positioned-are-greater-than-odd

```js
//Using Reverse Iteration
function rearrangeArrayUsingReverseIteration(arrayInput) {
  const arrayLength = arrayInput.length;
  const descendingNumbers = arrayInput
    .slice()
    .sort((firstValue, secondValue) => secondValue - firstValue);
  const rearrangedArray = [];
  for (let currentIndex = 0; currentIndex < arrayLength; currentIndex++) {
    if (currentIndex % 2 === 0) {
      rearrangedArray[currentIndex] = descendingNumbers.pop();
    } else {
      rearrangedArray[currentIndex] = descendingNumbers.shift();
    }
  }
  return rearrangedArray;
}
const inputArray = [2, 4, 3, 5, 6];
const rearrangedArray = rearrangeArrayUsingReverseIteration(inputArray);
console.log(rearrangedArray); //  [2, 6, 3, 5, 4 ]

/************************************************** */
// Using Element Swapping
function rearrangeArrayUsingElementSwapping(numbers, arrayLength) {
  for (let currentIndex = 0; currentIndex < arrayLength - 1; currentIndex++) {
    if (currentIndex % 2 === 0) {
      if (numbers[currentIndex] > numbers[currentIndex + 1]) {
        [numbers[currentIndex], numbers[currentIndex + 1]] = [
          numbers[currentIndex + 1],
          numbers[currentIndex],
        ];
      }
    }
    if (currentIndex % 2 !== 0) {
      if (numbers[currentIndex] < numbers[currentIndex + 1]) {
        [numbers[currentIndex], numbers[currentIndex + 1]] = [
          numbers[currentIndex + 1],
          numbers[currentIndex],
        ];
      }
    }
  }
}
let sampleNumbers = [2, 1, 4, 3, 6, 5, 8, 7];
let sampleLength = sampleNumbers.length;
rearrangeArrayUsingElementSwapping(sampleNumbers, sampleLength);
console.log(`[${sampleNumbers.join(", ")}]`);
```
