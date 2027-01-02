# find Lexicographically next String dictionary or alphabetical order

```js
/*
Input : test
Output : tesu
Explanation : The last character 't' is changed to 'u'.
Input : xyz
Output : xzz
Explanation : Since we can't increase last character, 
we increment previous character.
Input :  z
Output : za
Explanation : If string is empty, we return ‘a’. If string contains all characters as ‘z’, we append ‘a’ at the end.
Otherwise we find first character from end which is not z and increment it.
*/

function findLexicographicallyNextWord(characterList) { 
  
    // If string is empty. 
    if (characterList == "") 
        return "a"; 
  
    // Find first character from right 
    // which is not z. 
  
    let charIndex = characterList.length - 1; 
    while (characterList[charIndex] == 'z' && charIndex >= 0) 
        charIndex--; 
  
    // If all characters are 'z', append 
    // an 'a' at the end. 
    if (charIndex == -1) 
        characterList = characterList + 'a'; 
  
    // If there are some non-z characters 
    else
        characterList[charIndex] = String.fromCharCode(characterList[charIndex] 
            .charCodeAt(0) + 1); 
  
    return characterList.join(''); 
} 
  
// Driver code 
let inputCharacters = "abcd".split(''); 
console.log(findLexicographicallyNextWord(inputCharacters));
```
