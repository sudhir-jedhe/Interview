# Option 1: Track Seen Characters at the Current Level (HashSet)

### Option 1: Track Seen Characters at the Current Level (HashSet)

Use a `Set` inside the loop for the current level of recursion. Before swapping index `left` with index `i`, check if the character at index `i` has already been placed at index `left`.

```js
let permuteUnique = (str) => {
  let arr = str.split("");

  let helper = (left, right) => {
    if (left === right) {
      console.log(arr.join(""));
      return;
    }

    let seen = new Set(); // Tracks characters placed at 'left' in this branch

    for (let i = left; i <= right; i++) {
      let char = arr[i];

      // Skip if this character was already swapped into position 'left'
      if (seen.has(char)) continue;
      seen.add(char);

      [arr[left], arr[i]] = [arr[i], arr[left]]; // Swap
      helper(left + 1, right);                  // Recurse
      [arr[left], arr[i]] = [arr[i], arr[left]]; // Backtrack
    }
  };

  helper(0, arr.length - 1);
};

// Test with duplicates
permuteUnique("AAB");
// Output:
// "AAB"
// "ABA"
// "BAA"

```

---

