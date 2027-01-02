# custom string tokenizer

```js
class CustomTokenizer {
  constructor(sourceText, delimiters) {
    this.sourceText = sourceText;
    this.delimiters = delimiters;
    this.currentPosition = 0;
  }

  nextToken() {
    while (this.currentPosition < this.sourceText.length) {
      const currentChar = this.sourceText[this.currentPosition];
      if (this.delimiters.includes(currentChar)) {
        this.currentPosition++;
        continue;
      }

      const tokenStartIndex = this.currentPosition;
      while (
        this.currentPosition < this.sourceText.length &&
        !this.delimiters.includes(this.sourceText[this.currentPosition])
      ) {
        this.currentPosition++;
      }

      const extractedToken = this.sourceText.substring(
        tokenStartIndex,
        this.currentPosition
      );
      return extractedToken;
    }

    return null;
  }
}

const sampleSentence = "This is an example sentence!";
const sentenceDelimiters = [" ", ","];

const customTokenizer = new CustomTokenizer(sampleSentence, sentenceDelimiters);

while (true) {
  const nextExtractedToken = customTokenizer.nextToken();
  if (nextExtractedToken === null) {
    break;
  }

  console.log(nextExtractedToken);
}

// This
// is
// an
// example
// sentence!

const sampleText = "this is some string";
String.prototype.customSplit = (separator = "") => {
  const splitTokens = [];
  let currentToken = "";
  for (let charIndex = 0; charIndex < sampleText.length; charIndex++) {
    const currentChar = sampleText[charIndex];
    if (currentChar === separator || (separator === "" && currentToken)) {
      splitTokens.push(currentToken);
      currentToken = "";
    }
    if (currentChar !== separator) {
      currentToken += currentChar;
    }
  }
  if (currentToken) {
    splitTokens.push(currentToken);
    currentToken = "";
  }
  return splitTokens;
};
console.log(sampleText.customSplit(" "));



/***************************************** */

class StringTokenizer {
  constructor(delimiter) {
      this.delimiter = delimiter; // Set the delimiter for tokenization
  }

  // Tokenize the input string
  tokenize(inputText) {
      if (typeof inputText !== 'string') {
          throw new TypeError('Input must be a string');
      }

      // Split the input string by the delimiter
      return inputText.split(this.delimiter).map(token => token.trim()).filter(token => token !== '');
  }
}

// Example usage
const commaTokenizer = new StringTokenizer(','); // Create a tokenizer with a comma as the delimiter

const fruitListText = 'apple, banana, cherry, date,   fig,   grape';
const fruitTokens = commaTokenizer.tokenize(fruitListText);

console.log(fruitTokens); // Output: [ 'apple', 'banana', 'cherry', 'date', 'fig', 'grape' ]


/*********************************** */


class EnhancedStringTokenizer {
  constructor(delimiters) {
      this.delimiters = delimiters; // Set an array of delimiters
  }

  // Create a regex from the delimiters
  createRegex() {
      const escapedDelimiters = this.delimiters.map(delimiter => delimiter.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')); // Escape special characters
      return new RegExp(`[${escapedDelimiters.join('')}]`);
  }

  // Tokenize the input string
  tokenize(inputText) {
      if (typeof inputText !== 'string') {
          throw new TypeError('Input must be a string');
      }

      const delimiterRegex = this.createRegex();
      return inputText.split(delimiterRegex).map(token => token.trim()).filter(token => token !== '');
  }
}

// Example usage
const enhancedTokenizer = new EnhancedStringTokenizer([',', ' ']); // Create a tokenizer with comma and space as delimiters

const mixedDelimiterText = 'apple, banana cherry, date,   fig,   grape';
const parsedTokens = enhancedTokenizer.tokenize(mixedDelimiterText);

console.log(parsedTokens); // Output: [ 'apple', 'banana', 'cherry', 'date', 'fig', 'grape' ]



/****************************** */

/**
 * @param {string} expression
 * @return {Generator}
 */
function* tokenize(expression) {
  let tokenBuffer = ''
  
  for (let charIndex = 0; charIndex < expression.length; charIndex++) {
    const currentChar = expression[charIndex]
    
    switch (currentChar) {
      case ' ':
        continue
      case '+':
      case '-':
      case '*':
      case '/':
      case '(':
      case ')':
        if (tokenBuffer != '') {
          yield tokenBuffer
          tokenBuffer = ''
        }
        yield currentChar
        continue
      default:
        tokenBuffer += currentChar
    }
  }
  
  if (tokenBuffer != '') {
    yield tokenBuffer
  }
}


/**************** */


function* tokenizeWithRegex(expression) {
  const matchedTokens = expression.match(/(\d+)|[\+\-\*\/\(\)]/g)
  for (const currentToken of matchedTokens) { yield currentToken }
}
```
