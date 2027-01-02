# find-the-length-of-longest-balanced-subsequence

```js
/*
Input : S = "()())"
Output : 4
()() is the longest balanced subsequence 
of length 4.
Input : s = "()(((((()"
Output : 4
*/

function findLongestBalancedSubsequenceLength(parenthesesString) { 
 const openIndexStack = []; 
 let maxBalancedLength = 0; 
 let currentIndex = -1; 

 for (const currentChar of parenthesesString) { 
  currentIndex++; 

  currentChar === '(' ? openIndexStack.push(currentIndex) : 
   currentChar === ')' && openIndexStack.length > 0 ? ( 
    openIndexStack.pop(), 
    maxBalancedLength = Math.max(maxBalancedLength, currentIndex - 
     (openIndexStack.length > 0 
      ? openIndexStack[openIndexStack.length - 1] : -1)) 
   ) : null; 
 } 

 return maxBalancedLength; 
} 

const inputParentheses = "(()())"; 
console.log(findLongestBalancedSubsequenceLength(inputParentheses));


/****************************** */
function findLongestBalancedSubsequenceLength(parenthesesString, stringLength) { 
 let invalidOpenBraces = 0; 
 let invalidCloseBraces = 0; 

 for (let charIndex = 0; charIndex < stringLength; charIndex++) { 
  if (parenthesesString[charIndex] == '(') { 
   invalidOpenBraces++; 
  } else { 
   if (invalidOpenBraces == 0) { 
    invalidCloseBraces++; 
   } else { 
    invalidOpenBraces--; 
   } 
  } 
 } 
 return stringLength - (invalidOpenBraces + invalidCloseBraces); 
} 

let parenthesesInput = "()(((((()"; 
let inputLength = parenthesesInput.length; 
console.log(findLongestBalancedSubsequenceLength(parenthesesInput, inputLength));
```
