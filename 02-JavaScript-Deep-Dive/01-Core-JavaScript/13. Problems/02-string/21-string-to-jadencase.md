# string-to-jadencase

```js
Input: "How can mirrors be real if our eyes aren't real";

Output: "How Can Mirrors Be Real If Our Eyes Aren't Real";

let toJadenCase = (sentence) => {
  //create an array of words
  let words = sentence.split(" ");

  //create an empty array to store the converted words
  let jadenCasedWords = [];

  //loop through each words
  for (let wordIndex = 0; wordIndex < words.length; wordIndex++) {
    //splite each words to an array of characters
    let wordCharacters = words[wordIndex].split("");

    //convert the first letter to uppercase
    let firstCharacter = wordCharacters[0];
    wordCharacters[0] = firstCharacter.toUpperCase();

    //push the converted word
    jadenCasedWords.push(wordCharacters.join(""));
  }
  //Join the converted words and return the string
  return jadenCasedWords.join(" ");
};

/************************** */
let toJadenCase = (sentence) => {
  return sentence
    .split(" ")
    .map(function (currentWord) {
      return currentWord.charAt(0).toUpperCase() + currentWord.slice(1);
    })
    .join(" ");
};

/************************************** */
let toJadenCase = (sentence) => {
  return sentence.replace(/(^|\s)[a-z]/g, (matchedChar) => {
    return matchedChar.toUpperCase();
  });
};
```
