# check-whether-the-product-of-every-subsequence-is-a-perfect-square-or-not

```js
// Input: numbers[] = {1, 4, 100}
// Output: Yes
// Explanation:
// Following are the subsequences of the given array numbers[]:

// {1}, the product is equal to 1, and is a perfect square.
// {1, 4}, the product is equal to 4, and is a perfect square.
// {1, 100}, the product is equal to 100 and is a perfect square.
// {1, 4, 100}, the product is equal to 400 and is a perfect square.
// {4}, the product is equal to 4 and is a perfect square.
// {4, 100}, the product is equal to 400 and is a perfect square.
// {100}, the product is equal to 100 and is a perfect square.
// Therefore, print “Yes”.

// Input: numbers[] = {1, 3}
// Output: No

// Javascript program for the above approach

// Function to check if the product of
// every subsequence of the array is a
// perfect square or not
function areAllSubsequenceProductsSquares(numbers, arrayLength) {
  // Traverse the given array
  for (let index = 0; index < arrayLength; index++) {
    // If numbers[index] is a perfect
    // square or not
    let squareRoot = Math.sqrt(numbers[index]);

    if (squareRoot * squareRoot != numbers[index]) {
      return "No";
    }
  }

  // Return "Yes"
  return "Yes";
}

// Driver Code
let inputNumbers = [1, 4, 100];
let arrayLength = inputNumbers.length;

document.write(areAllSubsequenceProductsSquares(inputNumbers, arrayLength));

// This code is contributed by target_2
```
