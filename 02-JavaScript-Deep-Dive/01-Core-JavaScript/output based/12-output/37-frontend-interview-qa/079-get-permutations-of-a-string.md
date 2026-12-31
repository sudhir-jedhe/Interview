# Get Permutations of a String

### 20. Get Permutations of a String

Backtracking algorithm to generate all $n!$ unique permutations.

```javascript
function getPermutations(str) {
  const results = [];
  const chars = [...str];

  function backtrack(start) {
    if (start === chars.length - 1) {
      results.push(chars.join(''));
      return;
    }

    const seen = new Set();
    for (let i = start; i < chars.length; i++) {
      if (seen.has(chars[i])) continue; // Avoid duplicate branches
      seen.add(chars[i]);

      [chars[start], chars[i]] = [chars[i], chars[start]];
      backtrack(start + 1);
      [chars[start], chars[i]] = [chars[i], chars[start]]; // Backtrack
    }
  }

  backtrack(0);
  return results;
}

```

#### [JS: Answer for Algorithm Beginners Level](http://www.thatjsdude.com/interview/js1.html)

## JavaScript for Intermediate Level Developer

