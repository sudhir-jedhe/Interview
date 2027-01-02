# convert-given-strings-into-t-by-replacing-characters-in-between-strings-any-number-of-time

```js
// Input: arr[] = {“abc”, “abb”, “acc”}, T = “abc”
// Output: Yes
// Explanation:
// Below is one of the possible way to make the all strings in the array to the string T is:

// Remove character at index 2 of the string arr[1](= “abb”) and then insert it at the index 1 of the string arr[2](= “acc”). After this the array modifies to {“abc”, “”ab”, “abcc”}.
// Remove character at index 3 of the string arr[2](= “abcc”) and then insert it at the index 2 of the string arr[1]( = “ab”). After this the array modifies to {“abc”, “”abc”, “abc”}.
// After the above steps, all the strings of the array arr[] are equal to the string T(= abc). Therefore, print Yes.

// Input: arr[] = {“abc”, “bbb”, “ccc”}, T = “abc”
// Output: No

// Javascript program for the above approach

// Function to check if it possible
// to make all the strings equal to
// the targetString
function canFormTargetStrings(stringCount, strings, targetString) {
  // Stores the frequency of all
  // the strings in the array strings[]
  let sourceCharCounts = new Array(256).fill(0);

  // Stores the frequency of the
  // targetString
  let targetCharCounts = new Array(256).fill(0);

  // Iterate over the characters
  // of the targetString
  for (let currentChar of targetString) {
    targetCharCounts[currentChar.charCodeAt(0) - "a".charCodeAt(0)]++;
  }

  // Iterate in the range [0, stringCount-1]
  for (let stringIndex = 0; stringIndex < stringCount; stringIndex++) {
    // Iterate over the characters
    // of the string strings[stringIndex]
    for (let currentChar of strings[stringIndex]) {
      sourceCharCounts[currentChar.charCodeAt(0) - "a".charCodeAt(0)]++;
    }
  }

  for (let charCodeIndex = 0; charCodeIndex < 256; charCodeIndex++) {
    // If targetCharCounts[charCodeIndex] is 0 and
    // sourceCharCounts[charCodeIndex] is not 0
    if (
      targetCharCounts[charCodeIndex] == 0 &&
      sourceCharCounts[charCodeIndex] != 0
    ) {
      return "No";
    }

    // If sourceCharCounts[charCodeIndex] is 0 and
    // targetCharCounts[charCodeIndex] is not 0
    else if (
      sourceCharCounts[charCodeIndex] == 0 &&
      targetCharCounts[charCodeIndex] != 0
    ) {
      return "No";
    }

    // If sourceCharCounts[charCodeIndex] is not targetCharCounts[charCodeIndex]*stringCount
    else if (
      targetCharCounts[charCodeIndex] != 0 &&
      sourceCharCounts[charCodeIndex] !=
        targetCharCounts[charCodeIndex] * stringCount
    ) {
      return "No";
    }
  }

  // Otherwise, return "Yes"
  return "Yes";
}

// Driver Code

let inputStrings = ["abc", "abb", "acc"];
let targetWord = "abc";
let totalStrings = inputStrings.length;
document.write(canFormTargetStrings(totalStrings, inputStrings, targetWord));
```
