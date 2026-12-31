# Approach 4: Using a Set and find

### Approach 4: Using a `Set` and `find`

```javascript
function firstDuplicate(str) {
  let set = new Set();
  let duplicate = [...str].find((char) => {
    if (set.has(char)) {
      return char;
    }
    set.add(char);
  });
  return duplicate ? duplicate : null;
}
```

### Explanation

- **Time Complexity**: O(n), where `n` is the length of the string.
- **Space Complexity**: O(n) due to the usage of a `Set`.
- Here, you convert the string to an array using `[...]` and then use the `find` method to check if a character has already been added to the set.
- If a character is found in the set, it returns it as the first duplicate.

### Example Usage

```javascript
const inputString = "abcdefgahij";
const firstDuplicate = firstDuplicateCharacter(inputString);
console.log("First duplicate character:", firstDuplicate); // Output: "a"

const inputString2 = "abcdefgabc";
const firstDuplicate2 = firstDuplicateCharacter(inputString2);
console.log("First duplicate character:", firstDuplicate2); // Output: "a"

const inputString3 = "abcdefe";
console.log(firstDuplicate(inputString3)); // Output: "e"
```

### Comparison of Approaches

- **Efficiency**: All these approaches have a time complexity of **O(n)**, where `n` is the length of the string, making them efficient for larger inputs.
- **Space Complexity**:
  - The approaches using an object (`charCount`) or `Map` have **O(n)** space complexity.
  - The approach using a `Set` also has **O(n)** space complexity, as it stores each unique character.

### Conclusion

- All approaches you provided are valid for finding the first duplicate character in a string.
- The **Set-based** solution (`Approach 4`) and the **Map-based** solutions (`Approach 2` and `Approach 3`) are the most elegant and concise for this problem.
- Among these, using a `Set` (`Approach 4`) is slightly more modern and easier to read, while still being efficient.

If you want the simplest and most readable version, I recommend using the **Set-based approach** (`Approach 4`).
