# check-if-two-strings-are-equal-with-backspace-characters

```js
Given two strings firstString and secondString in a text editor, check if they are equal. Each string contains # which represents backspace characters.

All the characters before backspace character will be deleted.

Example
Input:
"ab#c"
"ad#c"

Output:
trueCopy
Both first and second strings becomes ac and thus equal after characters before backspace # are removed.

As the backspace removes the character before it.

Iterate the string in the reverse order that is from the end.
If backspace character # is encountered then keep its count.
Remove all the characters till the count of backspace characters.
As there can be multiple backspaces and/or they can be present in any order. We just have to count them and remove the count of character before them.

Function to remove the characters from the string.


const resolveBackspaces = (inputString) => {
    // Split the string into an array of characters
    let characters = inputString.split('');

    let pendingBackspaces = 0;

    for (let charIndex = characters.length - 1; charIndex >= 0; charIndex--) {
        // If backspace increase the count and mark the current as empty
        if (characters[charIndex] === '#') {
          characters[charIndex] = '';
          pendingBackspaces++;
        } else {
          // Remove the characters by marking them empty
          if (pendingBackspaces) {
             characters[charIndex] = '';
             pendingBackspaces--;
          }
        }
    }

    // Join to form the string again.
    return characters.join('');
}

const areStringsEqualAfterBackspace = (firstString, secondString) => { 
    return resolveBackspaces(firstString) === resolveBackspaces(secondString);
};

Input:
console.log(areStringsEqualAfterBackspace('ab##', 'c#d#'));
console.log(areStringsEqualAfterBackspace('a##c', '#a#c'));
console.log(areStringsEqualAfterBackspace('a#c', 'b'));

Output:
true
true
false
```
