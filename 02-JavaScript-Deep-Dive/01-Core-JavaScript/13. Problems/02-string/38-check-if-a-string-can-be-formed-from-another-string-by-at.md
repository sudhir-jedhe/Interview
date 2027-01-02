# check-if-a-string-can-be-formed-from-another-string-by-at-most-x-circular-clockwise-shifts

```js
// Input: S1 = “abcd”, S2 = “dddd”, X = 3
// Output: Yes
// Explanation:
// Given string S1 can be converted to string S2 as-
// Character “a” – Shift 3 times – “d”
// Character “b” – Shift 2 times – “d”
// Character “c” – Shift 1 times – “d”
// Character “d” – Shift 0 times – “d”

// Input: S1 = “you”, S2 = “ara”, X = 6
// Output: Yes
// Explanation:
// Given string S1 can be converted to string S2 as –
// Character “y” – Circular Shift 2 times – “a”
// Character “o” – Shift 3 times – “r”
// Character “u” – Circular Shift 6 times – “a”

// Javascript implementation to check
// that a given string can be
// converted to another string
// by circular clockwise shift
// of each character by atmost
// X times

// Function to check that all
// characters of sourceText can be
// converted to targetText by circular
// clockwise shift atmost maxShifts times
function canConvertByCircularShifts(sourceText, targetText, maxShifts) {
  let shiftDistance = 0,
    textLength;
  textLength = sourceText.length;

  // Check for all characters of
  // the strings whether the
  // difference between their
  // ascii values is less than
  // maxShifts or not
  for (let charIndex = 0; charIndex < textLength; charIndex++) {
    // If both the characters
    // are same
    if (sourceText[charIndex] == targetText[charIndex]) continue;

    // Calculate the difference
    // between the ASCII values
    // of the characters
    shiftDistance =
      (targetText[charIndex].charCodeAt(0) -
        sourceText[charIndex].charCodeAt(0) +
        26) %
      26;

    // If difference exceeds maxShifts
    if (shiftDistance > maxShifts) {
      document.write("NO<br>");
      return;
    }
  }
  document.write("YES<br>");
}

// Driver Code
let sourceString = "you";
let targetString = "ara";
let maxAllowedShifts = 6;

// Function call
canConvertByCircularShifts(sourceString, targetString, maxAllowedShifts);

// This code is contributed by avanitrachhadiya2155
```
