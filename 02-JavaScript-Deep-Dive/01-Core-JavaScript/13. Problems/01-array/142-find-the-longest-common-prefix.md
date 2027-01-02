# find-the-longest-common-prefix

```js
Given an array of strings we have to find the longest common prefix between them. If there is no prefix then return empty string.

Input: ["flower","flow","flight"]
Output: "fl"

Input: ["dog","racecar","car"]
Output: ""
There is no common prefix among the input strings.


const findLongestCommonPrefix = (words) => {
    //If empty array return empty string
    if(words.length === 0){
        return "";
    }
    
    //To track the prefix
    let commonPrefix = "";
    
    //Sort the string in ascending order
    words.sort((firstWord, secondWord) => ('' + firstWord).localeCompare(secondWord));
    
    //Get the smallest string.
    let firstSortedWord = words[0];
   
    //so that we have to iterate for it only.
    for(let charIndex = 0; charIndex < firstSortedWord.length; charIndex++){
          //Get the first letter
          let currentChar = firstSortedWord[charIndex];
         
          //Flag to check if prefix is present in the remaining string
          let matchesAllWords = true;
          
         for(let word of words){
            //Break if different letter
            if(word[charIndex] !== currentChar){
               matchesAllWords = false;
               break;
            }
         }
         
         //Break the loop if no prefix
         if(charIndex === 0 && !matchesAllWords){
             break;
         }
         
         //Add the prefix
         commonPrefix += matchesAllWords ? currentChar : ''; 
    }
    
   //return the prefix
   return commonPrefix;
};


/****************************** */

const findLongestCommonPrefix = (words) => {
    //If empty array
    if(words.length == 0) {
        return "";
    }
    
    //Get the first word
    let prefixCandidate = words[0];
    
    //look for prefix in each word
    for (const word of words) {
        while (word.indexOf(prefixCandidate) !== 0) {
            // remove one character from the end
            prefixCandidate = prefixCandidate.substring(0, prefixCandidate.length - 1);
            if (prefixCandidate === ""){
                break;
            }
        }
    }
    return prefixCandidate;
};


Input:
console.log(findLongestCommonPrefix(["flower","flow","flight"]));

Output:
"f1"
```
