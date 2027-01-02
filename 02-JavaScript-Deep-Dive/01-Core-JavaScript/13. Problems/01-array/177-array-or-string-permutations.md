# array-or-string-permutations

```js
Home
JavaScript
Array
Array or string permutations
Calculate all permutations of a JavaScript array or string

A problem I've struggled with in my earlier days as a developer was generating all permutations of an array's elements or a string's characters. This is a classic problem that can be solved using recursion, even if fairly inefficiently.

⚠️  Warning
The following implementations are mainly for demonstration purposes. If you need to implement something similar in a production environment, you should consider using a more efficient algorithm. As execution time increases exponentially with each entry, anything more than 8 to 10 entries may cause your environment to hang.

Array permutations
Using recursion, we can generate all permutations of an array's elements, including duplicates. The base cases for the recursive function are when the array's length is equal to 2 or 1. In this case, we return the array itself or an array with the elements swapped, respectively.

For all other cases, we use Array.prototype.reduce() to iterate over the array's elements, creating all the partial permutations for the rest of the elements. We then use Array.prototype.map() to combine the current element with each partial permutation, and Array.prototype.reduce() to combine all permutations in one array.

const generateArrayPermutations = items => {
  if (items.length <= 2) {
    return items.length === 2 ? [items, [items[1], items[0]]] : items;
  }
  return items.reduce(
    (accumulatedPermutations, currentItem, currentIndex) =>
      accumulatedPermutations.concat(
        generateArrayPermutations([
          ...items.slice(0, currentIndex),
          ...items.slice(currentIndex + 1),
        ]).map(partialPermutation => [currentItem, ...partialPermutation])
      ),
    []
  );
};

generateArrayPermutations([1, 33, 5]);
// [ [1, 33, 5], [1, 5, 33], [33, 1, 5], [33, 5, 1], [5, 1, 33], [5, 33, 1] ]
String permutations
A similar technique can be used for a string. The base cases are identical and the algorithm is generally the same. The only significant difference is the use of String.prototype.split() to convert the string into an array of characters, and String.prototype.join() to convert the array of characters back into a string.

const generateStringPermutations = inputString => {
  if (inputString.length <= 2) {
    return inputString.length === 2
      ? [inputString, inputString[1] + inputString[0]]
      : [inputString];
  }
  return inputString
    .split('')
    .reduce(
      (accumulatedPermutations, currentCharacter, charIndex) =>
        accumulatedPermutations.concat(
          generateStringPermutations(
            inputString.slice(0, charIndex) + inputString.slice(charIndex + 1)
          ).map(partialPermutation => currentCharacter + partialPermutation)
        ),
      []
    );
};

generateStringPermutations('abc'); // ['abc', 'acb', 'bac', 'bca', 'cab', 'cba']
```
