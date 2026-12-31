# Iterative Approach (Stack-Based, Safe for Deep Nesting)

Here is the JavaScript implementation of the custom `flat` utility. It does not use `flat`, `map`, `reduce`, `concat`, or `join`, does not mutate the input array, and preserves the exact behavior of `Array.prototype.flat`.

---

### 1. Iterative Approach (Stack-Based, Safe for Deep Nesting)

Because the nesting depth can reach up to 1000, recursive calls in JavaScript can risk hitting the maximum call stack limit (often $\sim 10^4$, but can be lower depending on the engine/environment). An explicit stack handles arbitrary depth safely.

```javascript
/**
 * Flattens an array up to the specified depth without using
 * flat, map, reduce, concat, or join.
 *
 * @param {Array} values - The input array to flatten.
 * @param {number} [depth=1] - Non-negative integer depth limit.
 * @returns {Array} A new flattened array.
 */
function customFlat(values, depth = 1) {
  if (depth < 0) {
    throw new RangeError('Depth must be a non-negative integer.');
  }

  const result = [];

  // Each stack frame stores: [element, remainingDepth]
  // Push elements in reverse so that index 0 is popped and processed first
  const stack = [];
  for (let i = values.length - 1; i >= 0; i--) {
    stack.push([values[i], depth]);
  }

  while (stack.length > 0) {
    const [current, remDepth] = stack.pop();

    if (Array.isArray(current) && remDepth > 0) {
      for (let i = current.length - 1; i >= 0; i--) {
        stack.push([current[i], remDepth - 1]);
      }
    } else {
      result.push(current);
    }
  }

  return result;
}

```

---

### 2. Recursive Approach

If you prefer a clean recursive traversal:

```javascript
/**
 * Recursive variant of customFlat.
 */
function customFlatRecursive(values, depth = 1) {
  if (depth < 0) {
    throw new RangeError('Depth must be a non-negative integer.');
  }

  const result = [];

  function helper(items, currentDepth) {
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (Array.isArray(item) && currentDepth > 0) {
        helper(item, currentDepth - 1);
      } else {
        result.push(item);
      }
    }
  }

  helper(values, depth);
  return result;
}

```

---

### Verification and Edge Cases

```javascript
// Test 1: depth = 0 returns a shallow copy
const input1 = [1, [2, 3], [4, [5]]];
const res1 = customFlat(input1, 0);
console.log(res1); // [1, [2, 3], [4, [5]]]
console.log(res1 !== input1); // true (not mutated, new array instance)

// Test 2: depth = 1 (default)
console.log(customFlat([1, 2, [3, 4, [5, 6]]])); 
// [1, 2, 3, 4, [5, 6]]

// Test 3: depth = 2
console.log(customFlat([1, 2, [3, 4, [5, 6]]], 2)); 
// [1, 2, 3, 4, 5, 6]

// Test 4: Empty arrays and empty nested arrays
console.log(customFlat([], 5)); // []
console.log(customFlat([1, [], [2, []]], 1)); // [1, 2, []]

// Test 5: Depth larger than actual nesting
console.log(customFlat([1, [2, [3]]], 10)); // [1, 2, 3]

// Test 6: Verify input immutability
const original = [1, [2, [3, 4]]];
customFlat(original, 2);
console.log(JSON.stringify(original)); // [1,[2,[3,4]]] (unchanged)

```

---

### Complexity Analysis

* **Time Complexity:** $O(N)$, where $N$ is the total count of all elements and nested array wrappers visited across all levels.
* **Space Complexity:** $O(N)$ auxiliary memory for the returned array and the stack traversal.
