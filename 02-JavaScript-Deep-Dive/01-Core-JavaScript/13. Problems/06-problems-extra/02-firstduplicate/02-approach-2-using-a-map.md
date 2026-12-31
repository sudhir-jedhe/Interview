# Approach 2: Using a Map

### Approach 2: Using a `Map`

```javascript
function firstDuplicateCharacter(str) {
  const charMap = new Map();

  for (let char of str) {
    // If the character is already in the map, return it
    if (charMap.has(char)) {
      return char;
    }
    // Otherwise, add the character to the map
    charMap.set(char, true);
  }

  return null;
}
```

### Explanation

- **Time Complexity**: O(n), where `n` is the length of the string.
- **Space Complexity**: O(n) due to the usage of a `Map`.
- Similar to the object approach, but here we use a `Map` instead of an object to track the characters.
- `charMap.has(char)` checks if the character is already stored in the map, and `charMap.set(char, true)` adds the character if it isn't found.

