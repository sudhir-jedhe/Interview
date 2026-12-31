# Option 2: Frequency Map (Used by LeetCode / Production)

### Option 2: Frequency Map (Used by LeetCode / Production)

Sort the characters first or create a frequency count map. This approach generates permutations in lexicographical (alphabetical) order and avoids swapping entirely by building the string character by character.

```js
let permuteUniqueFreq = (str) => {
  // Build frequency map of characters
  let freqMap = {};
  for (let char of str) {
    freqMap[char] = (freqMap[char] || 0) + 1;
  }

  let helper = (currentPermutation) => {
    if (currentPermutation.length === str.length) {
      console.log(currentPermutation);
      return;
    }

    for (let char in freqMap) {
      if (freqMap[char] > 0) {
        freqMap[char]--; // Choose
        helper(currentPermutation + char); // Recurse
        freqMap[char]++; // Backtrack
      }
    }
  };

  helper("");
};

permuteUniqueFreq("AAB");
// Output:
// "AAB"
// "ABA"
// "BAA"

```

### Which one should you use?

* **Option 1 (HashSet):** Best if you want to keep your existing swap-based structure with minimal modifications.
* **Option 2 (Frequency Map):** Best for performance when strings have many duplicate characters, as it naturally produces sorted, unique results without extra set lookups during swapping.

To return an array of permutations instead of printing them, pass a collector array down through the recursion (or collect results using an accumulator) and push the complete string into it at the base case.

Here is how to update both options:

### Updated Option 1: In-Place Swap with Collector Array

```js
let permuteUnique = (str) => {
  let result = [];
  let arr = str.split("");

  let helper = (left, right) => {
    if (left === right) {
      result.push(arr.join("")); // Push result instead of logging
      return;
    }

    let seen = new Set();

    for (let i = left; i <= right; i++) {
      let char = arr[i];

      if (seen.has(char)) continue;
      seen.add(char);

      [arr[left], arr[i]] = [arr[i], arr[left]]; // Swap
      helper(left + 1, right);                  // Recurse
      [arr[left], arr[i]] = [arr[i], arr[left]]; // Backtrack
    }
  };

  helper(0, arr.length - 1);
  return result; // Return the collected array
};

// Usage
const permutations = permuteUnique("AAB");
console.log(permutations); 
// Output: ['AAB', 'ABA', 'BAA']

```

---

### Updated Option 2: Frequency Map with Collector Array

```js
let permuteUniqueFreq = (str) => {
  let result = [];
  let freqMap = {};

  for (let char of str) {
    freqMap[char] = (freqMap[char] || 0) + 1;
  }

  let helper = (currentPermutation) => {
    if (currentPermutation.length === str.length) {
      result.push(currentPermutation); // Push result instead of logging
      return;
    }

    for (let char in freqMap) {
      if (freqMap[char] > 0) {
        freqMap[char]--; // Choose
        helper(currentPermutation + char); // Recurse
        freqMap[char]++; // Backtrack
      }
    }
  };

  helper("");
  return result; // Return the collected array
};

// Usage
const permutations = permuteUniqueFreq("AAB");
console.log(permutations);
// Output: ['AAB', 'ABA', 'BAA']

```
