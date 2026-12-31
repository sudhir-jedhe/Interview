# Find all Anagrams in a String (Sliding Window)

### 289. Find all Anagrams in a String (Sliding Window)

Returns all starting indices of substrings in `s` that are anagrams of pattern `p`.

```javascript
function findAnagrams(s, p) {
  const result = [];
  if (s.length < p.length) return result;

  const pCount = new Array(26).fill(0);
  const sCount = new Array(26).fill(0);
  const aCode = 'a'.charCodeAt(0);

  for (let i = 0; i < p.length; i++) {
    pCount[p.charCodeAt(i) - aCode]++;
    sCount[s.charCodeAt(i) - aCode]++;
  }

  const matches = () => pCount.every((val, idx) => val === sCount[idx]);

  for (let i = 0; i <= s.length - p.length; i++) {
    if (matches()) {
      result.push(i);
    }
    // Slide window
    sCount[s.charCodeAt(i) - aCode]--;
    if (i + p.length < s.length) {
      sCount[s.charCodeAt(i + p.length) - aCode]++;
    }
  }

  return result;
}

```

---

