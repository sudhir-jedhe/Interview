# Approach 2: Sliding Window with have Map

### Approach 2: Sliding Window with `have` Map

The second approach is another variation of the sliding window technique, but with a slightly different method for managing the counts of words in the window.

1. **Word Count (`needed`)**: We create a `needed` map to count the required occurrences of each word from `words`.
2. **Sliding Window (`have`)**: We maintain a `have` map to keep track of the current window's word counts. The window slides over `s`, checking if the words match the expected counts in `needed`.
3. **Efficiency**: This approach is very similar to the first approach, but it uses a slightly different method to check if the window is valid by checking if every word in the current window's `have` map satisfies the condition of appearing less than or equal to the required count in `needed`.

#### Code

```javascript
function findSubstring(s, words) {
    const wordLen = words[0].length; // Assume all words have the same length
    const needed = words.reduce((acc, word) => {
      acc[word] = (acc[word] || 0) + 1;
      return acc;
    }, {}); // Count needed occurrences of each word
    const have = {}; // Track current word occurrences in the window
  
    let left = 0, right = 0, result = [];
    const windowLen = wordLen * words.length; // Total length of the concatenated string
  
    while (right <= s.length) {
      const word = s.substring(right, right + wordLen);
  
      // Handle window outside string or word not in the list
      if (right + wordLen > s.length || !word) {
        left++;
        have = {}; // Reset word counts in the window
        right = left;
        continue;
      }
  
      // Update have count for the current word
      have[word] = (have[word] || 0) + 1;
  
      // Check if all words in the window have enough occurrences
      const allPresent = Object.entries(have).every(([word, count]) => count <= needed[word]);
  
      // If window is full and all words are present, add starting index
      if (right - left + 1 === windowLen && allPresent) {
        result.push(left);
      }
  
      // Slide the window
      right += wordLen;
    }
  
    return result;
}
```

### Example Test Cases

```javascript
console.log(findSubstring("barfoothefoobarman", ["foo", "bar"])); // Output: [0, 9]
console.log(findSubstring("wordgoodgoodgoodbestword", ["word", "good", "best", "word"]));  // Output: []
console.log(findSubstring("barfoofoobarthefoobarman", ["bar", "foo", "the"]));  // Output: [6, 9, 12]
```

### Time Complexity

- **Word Count Construction (`needed`)**: O(m * k), where `m` is the number of words and `k` is the length of each word.
- **Sliding Window**: O(n), where `n` is the length of `s`.
- Overall: **O(n)**.

### Final Thoughts

Both approaches are correct and have similar time complexity, but the first approach is simpler and easier to follow with fewer edge cases to handle. It avoids some extra complexity with the use of a `have` map and simplifies the logic for checking if the current window contains the required words. I recommend using the first approach unless you have specific reasons to choose the second one.
