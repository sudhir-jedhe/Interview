# mirror-characters-of-a-string

```js
// Input : N = 3
//         paradox
// Output : paizwlc
// We mirror characters from position 3 to end.

// Input : N = 6
//         pneumonia
// Output : pnefnlmrz

function reverseAlphabetFromPosition(inputString, startPosition) {
  let reverseAlphabet = "zyxwvutsrqponmlkjihgfedcba";
  let inputStringLength = inputString.length;
  let mirroredText = "";

  for (let charIndex = 0; charIndex < startPosition; charIndex++)
    mirroredText += inputString[charIndex];

  for (
    let charIndex = startPosition;
    charIndex < inputStringLength;
    charIndex++
  )
    mirroredText +=
      reverseAlphabet[
        inputString[charIndex].charCodeAt() - "a".charCodeAt()
      ];

  return mirroredText;
}

let givenString = "geeksforgeeks";
let startingPosition = 5;
console.log(reverseAlphabetFromPosition(givenString, startingPosition - 1));

/************************************************* */
let givenString = "geeksforgeeks";
let startingPosition = 5;
let mirroredString = "";
for (let charIndex = 0; charIndex < givenString.length; charIndex++) {
  if (charIndex >= startingPosition - 1) {
    mirroredString += String.fromCharCode(
      219 - givenString.charCodeAt(charIndex)
    );
  } else {
    mirroredString += givenString[charIndex];
  }
}
console.log(mirroredString);

/************************* */
let givenString = "geeksforgeeks";
let startingPosition = 5;
const mirrorMap = {
  a: "z",
  b: "y",
  c: "x",
  d: "w",
  e: "v",
  f: "u",
  g: "t",
  h: "s",
  i: "r",
  j: "q",
  k: "p",
  l: "o",
  m: "n",
  n: "m",
  o: "l",
  p: "k",
  q: "j",
  r: "i",
  s: "h",
  t: "g",
  u: "f",
  v: "e",
  w: "d",
  x: "c",
  y: "b",
  z: "a",
};

let mirroredString = "";
for (let currentChar of givenString) {
  startingPosition--;
  if (startingPosition > 0) {
    mirroredString += currentChar;
  } else mirroredString += mirrorMap[currentChar] || currentChar;
}
console.log(mirroredString);
```
