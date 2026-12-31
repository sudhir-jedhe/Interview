# Problem Statement

```js
areAnagrams("cinema", "iceman"); // Output: true
areAnagrams("restful", "fluster"); // Output: true
areAnagrams("hello", "world"); // Output: false
areAnagrams("eat", "ate"); // Output: false

export const areAnagrams = (strOne, strTwo) => {
  strOne = strOne.toLowerCase();
  strTwo = strTwo.toLowerCase();

  if (strOne.length !== strTwo.length) {
    return false;
  }

  const sortedStrOne = strOne.split("").sort().join("");
  const sortedStrTwo = strTwo.split("").sort().join("");

  return sortedStrOne === sortedStrTwo;
};
```

```js
export const areAnagrams = (strOne, strTwo) => {
  if (strOne.length !== strTwo.length) return false;

  const s1 = strOne.toLowerCase();
  const s2 = strTwo.toLowerCase();
  const charCounts = {};

  for (let char of s1) {
    charCounts[char] = (charCounts[char] || 0) + 1;
  }

  for (let char of s2) {
    if (!charCounts[char]) return false;
    charCounts[char]--;
  }

  return true;
};
```

To ignore non-alphanumeric characters (spaces, punctuation, symbols), strip them out using a regular expression (`/[^a-z0-9]/g`) before running the comparison logic.

Here are the updated implementations for both the frequency map ($O(N)$) and sorting ($O(N \log N)$) approaches:

