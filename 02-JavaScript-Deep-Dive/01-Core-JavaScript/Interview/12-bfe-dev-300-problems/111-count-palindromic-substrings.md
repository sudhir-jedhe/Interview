# Count Palindromic Substrings

### 111. Count Palindromic Substrings

Finds the total number of contiguous substrings that read the same forwards and backwards by expanding around possible centers in $O(n^2)$ time.

```javascript
function countPalindromes(str) {
  let count = 0;

  function expandAroundCenter(left, right) {
    while (left >= 0 && right < str.length && str[left] === str[right]) {
      count++;
      left--;
      right++;
    }
  }

  for (let i = 0; i < str.length; i++) {
    expandAroundCenter(i, i);     // Odd-length palindromes
    expandAroundCenter(i, i + 1); // Even-length palindromes
  }

  return count;
}

```

---

