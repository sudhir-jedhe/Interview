# Option 1: Frequency Map Approach ($O(N)$ — Optimal)

### Option 1: Frequency Map Approach ($O(N)$ — Optimal)

```js
export const areAnagrams = (strOne, strTwo) => {
  // Strip all non-alphanumeric characters and normalize to lowercase
  const s1 = strOne.toLowerCase().replace(/[^a-z0-9]/g, "");
  const s2 = strTwo.toLowerCase().replace(/[^a-z0-9]/g, "");

  if (s1.length !== s2.length) return false;

  const charCounts = {};

  for (let char of s1) {
    charCounts[char] = (charCounts[char] || 0) + 1;
  }

  for (let char of s2) {
    if (!charCounts[char]) return false;
    charCounts[char]--;
  }

  return true;
};

// Examples:
console.log(areAnagrams("A decimal point!", "I'm a dot in place.")); // true
console.log(areAnagrams("Dormitory!", "Dirty room?"));             // true
console.log(areAnagrams("Conversation", "Voices rant on!!"));      // true

```

---

