# range-of-numbers-and-characters

```js
const startNumber = 1;
const endNumber = 8;
const numbers = Array.from(
  { length: endNumber - startNumber + 1 },
  (unusedValue, index) => startNumber + index
);

const startChar = "A";
const endChar = "G";
const startCharCode = startChar.charCodeAt(0);
const endCharCode = endChar.charCodeAt(0);
const characters = Array.from(
  { length: endCharCode - startCharCode + 1 },
  (unusedValue, index) => String.fromCharCode(startCharCode + index)
);

console.log(numbers);
console.log(characters);
// [
//     1, 2, 3, 4,
//     5, 6, 7, 8
//   ]
//   [
//     'A', 'B', 'C',
//     'D', 'E', 'F',
//     'G'
//   ]

/*************************** */

function generateNumberRange(rangeStart, rangeEnd) {
  const numberRange = [];

  for (let offset in [...Array(rangeEnd - rangeStart + 1)]) {
    numberRange.push(Number(offset) + rangeStart);
  }

  return numberRange;
}

const generatedNumbers = generateNumberRange(1, 8);
console.log(generatedNumbers);
/******************************** */
const firstChar = "A";
const lastChar = "G";
const characterRange = [];

for (
  let charCode = firstChar.charCodeAt(0);
  charCode <= lastChar.charCodeAt(0);
  charCode++
) {
  characterRange.push(String.fromCharCode(charCode));
}

console.log(characterRange);
```
