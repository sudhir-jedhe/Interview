# removeChars

```js
removeCharacters('ab') // 'a'
removeCharacters('abc') // ''
removeCharacters('cabbaabcca') // 'caa'

function removeCharacters(inputText) {
    const characterStack = []
  
    for (let charIndex = 0; charIndex < inputText.length; charIndex++) {
      const currentChar = inputText[charIndex]
      if (characterStack.length && currentChar === 'c' && characterStack[characterStack.length - 1] === 'a') {
        characterStack.pop()
      } else if (currentChar !== 'b') {
        characterStack.push(currentChar)
      }
    }
  
    return characterStack.join('')
  }


  function removeCharacters(inputText) {
    const filteredText = inputText.replace(/b|ac/gi, '');
    return inputText === filteredText ? filteredText : removeCharacters(filteredText);
  }


  function removeCharacters(inputText) {
    inputText = inputText.replace(/b|ac/g, '')
    if (!/ac/.test(inputText)) return inputText
    return removeCharacters(inputText)
  }

  

  /**
 * @param {string} inputText
 * @returns string
 */
// chars stack | current char
// '' | 'c'
// undefind 'c' !== ac, add 'c' to stack
// '[c]' | 'a'
// 'c' 'a' !== ac, add 'a' to stack
// 'c[a]' | 'a'
// 'a' 'a' !== ac, add 'a' to stack
// 'caa[a]' | 'c'
// 'a' 'c' === ac
// 'ca[a]' | 'c'
// 'a' 'c' === ac
// 'c[a]' | 'a'
// 'a', 'a' !== ac
function removeCharacters(inputText) {
    const characters = inputText.split('');
    // O(n)
    const withoutB = characters.reduce((remainingChars, currentChar) => {
      if (currentChar !== 'b') {
        return remainingChars.concat(currentChar);
      }
      return remainingChars;
    }, []);
    // O(n)
    const withoutAc = withoutB.reduce((remainingChars, currentChar) => {
      const previousChar = remainingChars.pop();
      if (!previousChar) {
        return remainingChars.concat(currentChar);
      }
      if (previousChar + currentChar === 'ac') {
        return remainingChars;
      }
      return remainingChars.concat(previousChar, currentChar);
    }, []);
    return withoutAc.join('');
  }

  

  /**
 * @param {string} inputText
 * @returns string
 */
function removeCharacters(inputText) {
    const cleanedText = inputText.replace(/b|ac/g, '')
    if (cleanedText.includes('ac')) {
      return removeCharacters(cleanedText)
    } else {
      return cleanedText
    }
  }
```
