# find-the-nearest-power-of-2-for-every-array-element

```js
// Input: arr[] = {5, 2, 7, 12}
// Output: 4 2 8 16
// Explanation:
// The nearest power of arr[0] ( = 5) is 4.
// The nearest power of arr[1] ( = 2) is 2.
// The nearest power of arr[2] ( = 7) is 8.
// The nearest power of arr[3] ( = 12) are 8 and 16. Print 16, as it is the largest.

// Input: arr[] = {31, 13, 64}
// Output: 32 16 64

// JavaScript program to implement
// the above approach

// Function to find the nearest power of two
// for every element of the given array
function printNearestPowersOfTwo(numbers, arrayLength) {
  // Traverse the array
  for (let index = 0; index < arrayLength; index++) {
    // Calculate log of the
    // current array element
    var exponentFloor = parseInt(Math.log(numbers[index]) / Math.log(2));
    var lowerPowerOfTwo = parseInt(Math.pow(2, exponentFloor));
    var upperPowerOfTwo = parseInt(Math.pow(2, exponentFloor + 1));

    // Find the nearest
    if (numbers[index] - lowerPowerOfTwo < upperPowerOfTwo - numbers[index]) document.write(lowerPowerOfTwo + " ");
    else document.write(upperPowerOfTwo + " ");
  }
}

// Driver Code

var numbers = [5, 2, 7, 12];
var arrayLength = numbers.length;
printNearestPowersOfTwo(numbers, arrayLength);

// This code is contributed by todaysgaurav
```
