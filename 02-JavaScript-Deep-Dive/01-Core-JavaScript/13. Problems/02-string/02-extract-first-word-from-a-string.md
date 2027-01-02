# extract-first-word-from-a-string

```js
let sentence = "Geeks For Geeks"; 
let firstWord = sentence.split(' ')[0]; 
console.log(firstWord); 

/*********************** */

let sentence = "Geeks For Geeks"; 
let firstSpaceIndex = sentence.indexOf(' '); 
let firstWord = 
 sentence.substring(0, firstSpaceIndex !== -1 ? 
  firstSpaceIndex : sentence.length); 
console.log(firstWord); 


/********************** */
let sentence = "Geeks For Geeks"; 
let firstWordMatch = sentence.match(/^\S+/); 
let firstWord = firstWordMatch ? firstWordMatch[0] : ''; 
console.log(firstWord); 


/**************** */
let sentence = "Geeks For Geeks"; 
let firstSpaceIndex = sentence.indexOf(' '); 
let firstWord = 
 firstSpaceIndex !== -1 ? 
  sentence.slice(0, firstSpaceIndex) : sentence; 
console.log(firstWord); 
```
