# longest-string-in-an-array

```js
// Input array of strings
let sortInputStrings = ["A_Copmuter_Science_Portal", "GeeksforGeeks", "GFG", "geeks"];

// It compares the length of an element with
// every other element and after sorting
// them in decreasing order it returns the
// first element.
function findLongestStringBySort() {
  return sortInputStrings.sort(function (firstString, secondString) {
    return secondString.length - firstString.length;
  })[0];
}

// Display output
console.log(findLongestStringBySort());

/******************************************** */

// Input array of strings
let reduceInputStrings = ["A_Copmuter_Science_Portal", "GeeksforGeeks", "GFG", "geeks"];

// It compares the length of a element with
// every other element and return it if its
// greater than every other element.
function findLongestStringByReduce() {
  return reduceInputStrings.reduce(function (longestString, currentString) {
    return longestString.length > currentString.length ? longestString : currentString;
  });
}

// Display output
console.log(findLongestStringByReduce());

/**************************************************************** */
// Input array of strings
let loopInputStrings = ["A_Copmuter_Science_Portal", "GeeksforGeeks", "GFG", "geeks"];

// It compares the length of a string with
// every other string and return it if its
// greater than every other string.
function findLongestStringByLoop() {
  let longestString = "";
  for (let index = 0; index < loopInputStrings.length; index++) {
    if (typeof loopInputStrings[index] === "string" && loopInputStrings[index].length > longestString.length) {
      longestString = loopInputStrings[index];
    }
  }
  return longestString;
}

// Display output
console.log(findLongestStringByLoop());

export const findLongestWord = (sentence) => {
  if (!sentence) return null;
  const words = sentence.split(" ");

  let longestWord = null;
  let longestWordIndex = null;

  words.forEach((word, index) => {
    if (!longestWord || word.length > longestWord.length) {
      longestWord = word;
      longestWordIndex = index;
    } else if (word.length === longestWord.length && index < longestWordIndex) {
      longestWord = word;
      longestWordIndex = index;
    }
  });

  return longestWord;
};

findLongest(["cat", "dog", "elephant"]); // Output: 'elephant'
findLongest(["apple", "banana", "pear"]); // Output: 'banana'
findLongest(["", "a", "aa", "aaa"]); // Output: 'aaa'
findLongest([]); // Output: null

export const findLongest = (strings) => {
  if (strings.length === 0) return "";
  let longestString = null;
  for (let index = 0; index < strings.length; index++) {
    if (longestString === null || strings[index].length > longestString.length) {
      longestString = strings[index];
    }
  }
  return longestString;
};

export const findLongest = (strings) => {
  return strings.reduce((longestString, currentString) => {
    return currentString.length > longestString.length ? currentString : longestString;
  }, "");
};
```
