# number-of-substrings-with-each-character-occurring-even-time

```js
// Input: S = “abbaa”
// Output: 4
// Explanation:
// The substrings having frequency of each character is even are {“abba”, “aa”, “bb”, “bbaa”}.
// Therefore, the count is 4.

// Input: S = “geeksforgeeks”
// Output: 2

// Define a function to find the number of substrings with an even number of characters
function countEvenFrequencySubstrings(inputString, stringLength) {
  let evenSubstringCount = 0; // Counter variable

  // Nested for loop for traversing all possible substrings
  for (let startIndex = 0; startIndex < stringLength; startIndex++) {
    for (let endIndex = startIndex; endIndex < stringLength; endIndex++) {
      let xorAccumulator = 0;
      // For loop to XOR all characters in the current substring
      for (let charIndex = startIndex; charIndex <= endIndex; charIndex++) {
        xorAccumulator ^= inputString.charCodeAt(charIndex);
      }
      // Increment counter if the XOR of the substring is zero
      if (xorAccumulator == 0) evenSubstringCount++;
    }
  }

  console.log("Number of substring with even number of characters is : " + evenSubstringCount); // Output the result
}

// Main function
function runExample() {
  let inputString = "abbaa"; // Initialize the string
  let stringLength = inputString.length;

  countEvenFrequencySubstrings(inputString, stringLength); // Call the function to find the number of substrings with even number of characters
}

// Call the main function
runExample();

/************************************************************************************* */

// JavaScript program for the above approach
// Function to count substrings having
// even frequency of each character
function countEvenFrequencySubstrings(inputString, stringLength) {
  // Stores the total
  // count of substrings
  var evenSubstringCount = 0;

  // Traverse the range [0, stringLength]:
  for (var startIndex = 0; startIndex < stringLength; startIndex++) {
    // Traverse the range [startIndex + 1, stringLength]
    for (var endIndex = startIndex + 1; endIndex <= stringLength; endIndex++) {
      // Stores the substring over
      // the range of indices [startIndex, endIndex]
      var currentSubstring = inputString.substring(startIndex, endIndex);

      // Stores the frequency of characters
      var charFrequencies = {};

      // Count frequency of each character

      var characters = currentSubstring.split("");

      for (const character of characters) {
        charFrequencies[character] = (charFrequencies[character] ? charFrequencies[character] : 0) + 1;
      }

      var hasOddFrequency = 0;

      // Traverse the dictionary
      for (const [character, frequency] of Object.entries(charFrequencies)) {
        // If any of the characters
        // have odd count
        if (charFrequencies[character] % 2 != 0) {
          hasOddFrequency = 1;
          break;
        }
      }

      // Otherwise
      if (hasOddFrequency == 0) evenSubstringCount += 1;
    }
  }

  // Return count
  return evenSubstringCount;
}

// Driver Code
var inputString = "abbaa";
var stringLength = inputString.length;

document.write(countEvenFrequencySubstrings(inputString, stringLength));

// This code is contributed by rdtank

/*********************************************************************************** */

// JavaScript program for the above approach

// Function to count substrings having
// even frequency of each character
function countEvenFrequencySubstrings(inputString, stringLength) {
  // Stores the count of each parity bitmask
  let prefixMaskCounts = new Map();
  prefixMaskCounts.set(0, 1);

  // Stores bitmask
  let currentBitmask = 0;

  // Stores the count of substrings
  // with even count of each character
  let evenSubstringCount = 0;

  // Traverse the string inputString
  for (let charIndex = 0; charIndex < stringLength; charIndex++) {
    // Flip the ord(charIndex)-97 bits in currentBitmask
    currentBitmask ^= 1 << (inputString[charIndex].charCodeAt(0) - 97);

    if (!prefixMaskCounts.has(currentBitmask)) prefixMaskCounts.set(currentBitmask, 0);

    // Increment the count by prefixMaskCounts[currentBitmask]
    evenSubstringCount += prefixMaskCounts.get(currentBitmask);

    // Increment count of currentBitmask in prefixMaskCounts
    prefixMaskCounts.set(currentBitmask, prefixMaskCounts.get(currentBitmask) == null ? 0 : prefixMaskCounts.get(currentBitmask) + 1);
  }

  // Return the total count obtained
  return evenSubstringCount;
}

// Driver code
let inputString = "abbaa";
let stringLength = inputString.length;

document.write(countEvenFrequencySubstrings(inputString, stringLength));
```
