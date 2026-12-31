# Check Whether a String is a Substring of a Bigger String

### 19. Check Whether a String is a Substring of a Bigger String

* **Native method:**

```javascript
const isSubstring = (bigger, sub) => bigger.includes(sub);

```

* **Knuth-Morris-Pratt (KMP) linear scan ($O(n + m)$ time):**

```javascript
function kmpSearch(text, pattern) {
  if (!pattern) return true;
  const lps = computeLPS(pattern);
  let i = 0;
  let j = 0;

  while (i < text.length) {
    if (text[i] === pattern[j]) {
      i++;
      j++;
      if (j === pattern.length) return true;
    } else if (j > 0) {
      j = lps[j - 1];
    } else {
      i++;
    }
  }
  return false;
}

function computeLPS(pattern) {
  const lps = Array(pattern.length).fill(0);
  let len = 0;
  let i = 1;
  while (i < pattern.length) {
    if (pattern[i] === pattern[len]) {
      lps[i++] = ++len;
    } else if (len > 0) {
      len = lps[len - 1];
    } else {
      lps[i++] = 0;
    }
  }
  return lps;
}

```

---

