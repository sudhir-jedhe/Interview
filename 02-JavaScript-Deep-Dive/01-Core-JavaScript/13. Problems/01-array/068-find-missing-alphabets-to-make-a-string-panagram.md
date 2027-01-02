# find-missing-alphabets-to-make-a-string-panagram

```js
An algorithm to find the missing alphabets to make a string Panagram.

We will find all the missing alphabets that will make the string panagram and return the missing characters in alphabetical order.

Panagram: A sentence containing every letter in the English alphabet.

let findMissingAlphabets = (inputText) => {
    //create a new array and initilize it with 0
    let presentLetters = new Array(26);
    presentLetters.fill(0, 0, 25);
    
    //convert the string to lowercase
    inputText.toLowerCase();
   
    //Mark the present string as true
    for(let charIndex = 0; charIndex < inputText.length; charIndex++){
       if (inputText[charIndex] >= 'a' && inputText[charIndex] <= 'z') {
            presentLetters[inputText[charIndex].charCodeAt(0) - 'a'.charCodeAt(0)] = true; 
       }
    }
    
   //Create the string of the missing alphabets
    let missingLetters = '';
    for(let alphabetIndex = 0; alphabetIndex < presentLetters.length; alphabetIndex++){
       if(!presentLetters[alphabetIndex]){
         missingLetters += String.fromCharCode(97 + alphabetIndex);
       }
    }
    
   return missingLetters;
  }

  Input:
console.log(findMissingAlphabets("Learn just don't study"));
console.log(findMissingAlphabets("Hi from learnersbucket"));

Output:
"bcfghiklmpqvwxz"
"dghjpqvwxyz"
```
