# find-the-largest-number-that-can-be-formed-by-changing-at-most-k-digits

```js
// Input: str = “569431”, K = 3
// Output: 999931
// Replace first, second and fourth digits with 9.
// Input: str = “5687”, K = 2
// Output: 9987

// JavaScript implementation of the approach
// Function to return the maximum number
// that can be formed by changing
// at most remainingChanges digits in digitCharacters
function findLargestNumberAfterReplacements(digitCharacters, digitCount, remainingChanges) {
  // For every digit of the number
  for (var digitIndex = 0; digitIndex < digitCount; digitIndex++) {
    // If no more digits can be replaced
    if (remainingChanges < 1) break;

    // If current digit is not already 9
    if (digitCharacters[digitIndex] !== "9") {
      // Replace it with 9
      digitCharacters[digitIndex] = "9";

      // One digit has been used
      remainingChanges--;
    }
  }
  return digitCharacters.join("");
}

// Driver code
var numberString = "569431";
var digitCount = numberString.length;
var maxChanges = 3;

document.write(
  findLargestNumberAfterReplacements(numberString.split(""), digitCount, maxChanges),
);
```
