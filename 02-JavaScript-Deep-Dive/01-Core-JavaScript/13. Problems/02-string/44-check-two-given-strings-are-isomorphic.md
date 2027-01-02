# check-two-given-strings-are-isomorphic

```js
// firstString = 'ABCA'
// secondString = 'XYZX'
// 'A' maps to 'X'
// 'B' maps to 'Y'
// 'C' maps to 'Z'

// firstString = 'ABCA'
// secondString = 'WXYZ'
// 'A' maps to 'W'
// 'B' maps to 'X'
// 'C' maps to 'Y'
// 'A' again maps to 'Z'

function isStringIsomorphic(firstString, secondString) {
  if (firstString.length !== secondString.length) {
    return false;
  }
  for (let firstIndex = 0; firstIndex < firstString.length; firstIndex++) {
    for (let secondIndex = firstIndex + 1; secondIndex < firstString.length; secondIndex++) {
      if (
        (firstString[firstIndex] === firstString[secondIndex] && secondString[firstIndex] !== secondString[secondIndex]) ||
        (firstString[firstIndex] !== firstString[secondIndex] && secondString[firstIndex] === secondString[secondIndex])
      ) {
        return false;
      }
    }
  }
  return true;
}

const firstSampleString = "ABCA";
const secondSampleString = "XYZX";
console.log(isStringIsomorphic(firstSampleString, secondSampleString));

/******************************************** */

// JavaScript program for above approach

// Function to check isomorphic strings
function isIsomorphic(firstString, secondString) {
  // If length of strings are not equal then
  // they are not isomorphic
  if (firstString.length !== secondString.length) {
    return false;
  }

  // Map to store the mapping between
  // characters of first string to second
  const characterMapping = new Map();

  // Set to store the already mapped
  // character of second string
  const mappedSecondCharacters = new Set();

  for (let charIndex = 0; charIndex < firstString.length; charIndex++) {
    // Taking character at charIndex from both strings
    const firstCharacter = firstString.charAt(charIndex);
    const secondCharacter = secondString.charAt(charIndex);

    // If firstCharacter has already been mapped
    if (characterMapping.has(firstCharacter) == true) {
      // Then we have to check that
      // mapped character should be same
      if (characterMapping.get(firstCharacter) !== secondCharacter) {
        return false;
      }
    }

    // If firstCharacter is appearing for the first time
    else {
      // Check in mappedSecondCharacters that secondCharacter
      // is already there or not
      if (mappedSecondCharacters.has(secondCharacter)) {
        return false;
      }

      // If none of above condition is true
      // it means both firstCharacter and secondCharacter are
      // appearing for the first time
      // insert them into characterMapping
      characterMapping.set(firstCharacter, secondCharacter);
      mappedSecondCharacters.add(secondCharacter);
    }
  }
  return true;
}
const firstTestString = "ABCA";
const secondTestString = "XYZX";
console.log(isIsomorphic(firstTestString, secondTestString));


/************************* */

function areIsomorphic(firstString, secondString) {
  if (firstString.length !== secondString.length) return false;

  const firstToSecondMap = new Map();
  const secondToFirstMap = new Map();

  for (let charIndex = 0; charIndex < firstString.length; charIndex++) {
      const firstCharacter = firstString[charIndex];
      const secondCharacter = secondString[charIndex];

      // Check mapping from firstString to secondString
      if (!firstToSecondMap.has(firstCharacter)) {
          firstToSecondMap.set(firstCharacter, secondCharacter);
      } else if (firstToSecondMap.get(firstCharacter) !== secondCharacter) {
          return false; // Mismatch in mapping
      }

      // Check mapping from secondString to firstString
      if (!secondToFirstMap.has(secondCharacter)) {
          secondToFirstMap.set(secondCharacter, firstCharacter);
      } else if (secondToFirstMap.get(secondCharacter) !== firstCharacter) {
          return false; // Mismatch in mapping
      }
  }

  return true; // All characters match
}

// Example usage:
console.log(areIsomorphic("egg", "add")); // true
console.log(areIsomorphic("foo", "bar")); // false
console.log(areIsomorphic("paper", "title")); // true
console.log(areIsomorphic("abcd", "efgh")); // true
```
