# modify-a-string-by-circularly-shifting-each-character-to-the-right-by-respective-frequencies

```js
// Input: S = “geeksforgeeks”
// Output: iiimugpsiiimu
// Explanation:
// Following changes are made on the string S:

// Frequency of ‘g’ is 2. Therefore, shifting the character ‘g’ by 2 becomes ‘i’.
// Frequency of ‘e’ is 4. Therefore, shifting the character ‘e’ by 4 becomes ‘i’.
// Frequency of ‘k’ is 2. Therefore, shifting the character ‘k’ by 2 becomes ‘m’.
// Frequency of ‘s’ is 2. Therefore, shifting the character ‘s’ by 2 becomes ‘u’.
// Frequency of ‘f’ is 1. Therefore, shifting the character ‘f’ by 1 becomes ‘g’.
// Frequency of ‘o’ is 1. Therefore, shifting the character ‘o’ by 1 becomes ‘p’.
// Frequency of ‘r’ is 1. Therefore, shifting the character ‘r’ by 1 becomes ‘s’.
// After the above shifting of characters, the string modifies to “iiimugpsiiimu”.

// Input: S = “aabcadb”
// Output: ddddded


<script>

// Javascript program for the above approach


// Function to replace the characters
// by its frequency of character in it
function shiftCharactersByFrequency(inputText)
{
 // Stores frequencies of characters
 // in the string inputText
 var charFrequencies = Array.from({length: 26}, () => 0);

 var textLength = inputText.length;
 var characters = inputText.split('');

 // Traverse the string characters
 for (var charIndex = 0; charIndex < textLength; charIndex++) {

  // Increment the frequency of
  // each character by 1
  charFrequencies[characters[charIndex].charCodeAt(0) - 
  'a'.charCodeAt(0)] += 1;
 }

 // Traverse the string characters
 for (var charIndex = 0; charIndex < textLength; charIndex++) {

  // Find the frequency of
  // the current character
  var shiftOffset = charFrequencies[characters[charIndex].charCodeAt(0) - 
  'a'.charCodeAt(0)] % 26;

  // Update the character
  if ((characters[charIndex].charCodeAt(0)) +
       shiftOffset <= ('z').charCodeAt(0))
   characters[charIndex] = String.fromCharCode((characters[charIndex].charCodeAt(0))
   + shiftOffset);

  else {
   shiftOffset = ((characters[charIndex].charCodeAt(0)) + shiftOffset) - 
   (('z').charCodeAt(0));
   characters[charIndex] = String.fromCharCode(('a').charCodeAt(0) + 
   shiftOffset - 1);
  }
 }

 // Print the resultant string
 document.write(characters.join(''));
}

// Driver Code
var sampleText = "geeksforgeeks";
shiftCharactersByFrequency(sampleText);

// This code contributed by shikhasingrajput 

</script>
```
