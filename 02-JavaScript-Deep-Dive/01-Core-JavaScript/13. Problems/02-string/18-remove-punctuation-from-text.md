# remove-punctuation-from-text

```js
// Input : %welcome' to @geeksforgeek<s
// Output : welcome to geeksforgeeks

/*      ! " # $ % & ' ( ) * + , - . / : ; ? @ [ \ ] ^ _ ` { | } ~   */

function removePunctuationWithRegex(inputText) {
  return inputText.replace(/[!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~]/g, "");
}
const regexSampleText = "Welcome, to the geeksforgeeks!!!";
console.log(removePunctuationWithRegex(regexSampleText));

/******************************** */
function removePunctuationWithLoop(inputText) {
  let cleanedText = "";
  for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
    const currentCharacter = inputText.charAt(charIndex);
    if (!isPunctuation(currentCharacter)) {
      cleanedText += currentCharacter;
    }
  }
  return cleanedText;
}

function isPunctuation(character) {
  const punctuationCharacters = "!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~";
  return punctuationCharacters.includes(character);
}
const loopSampleText = "Welcome, to the geeksforgeeks!!!";
console.log(removePunctuationWithLoop(loopSampleText));
```
