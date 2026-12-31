# Verify a Word as a Palindrome

### 13. Verify a Word as a Palindrome

Two-pointer comparison ignoring non-alphanumeric characters and case.

```javascript
function isPalindrome(str) {
  const clean = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  let left = 0;
  let right = clean.length - 1;

  while (left < right) {
    if (clean[left] !== clean[right]) {
      return false;
    }
    left++;
    right--;
  }
  return true;
}

```

---

