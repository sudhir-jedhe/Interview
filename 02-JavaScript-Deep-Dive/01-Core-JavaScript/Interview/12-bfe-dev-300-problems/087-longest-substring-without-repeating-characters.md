# Longest Substring Without Repeating Characters

### 87. Longest Substring Without Repeating Characters

Sliding window approach to find the maximum length of unique characters in $O(N)$ time.

```javascript
function lengthOfLongestSubstring(s) {
  const charMap = new Map();
  let maxLength = 0;
  let left = 0;

  for (let right = 0; right < s.length; right++) {
    const char = s[right];

    if (charMap.has(char) && charMap.get(char) >= left) {
      left = charMap.get(char) + 1;
    }

    charMap.set(char, right);
    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
}

```

---

