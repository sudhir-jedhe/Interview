### **Approach 3: Using **`map()`

```javascript
function transformArray(arr) {
  let current = [...arr];

  while (true) {
    let changed = false;

    const next = current.map((value, i) => {
      if (i === 0 || i === current.length - 1) {
        return value;
      }

      const prev = current[i - 1];
      const right = current[i + 1];

      if (
        (value < prev && value < right) ||
        (value > prev && value > right)
      ) {
        changed = true;
        return (prev + right) / 2;
      }

      return value;
    });

    if (!changed) return current;

    current = next;
  }
}
```

**Advantages**

- Declarative.
- Naturally supports simultaneous updates.
- Original array remains unchanged.

**Disadvantages**

- Allocates a new array on every iteration.
- Slightly more allocation overhead than a carefully managed loop.

## **4. Dry run**

Input:

```javascript
[5, 12, 3, 8, 9]
```

**Iteration 1**

# **5**

Index 0

# **12**

Max

# **3**

Min

# **8**

Index 3

# **9**

Index 4

- `12` → `(5 + 3) / 2 = 4`
- `3` → `(12 + 8) / 2 = 10`\
  **Result after iteration 1**

  **5**

  **4**

  **10**

  **8**

  **9**

  **Iteration 2**
- `4` is a local minimum → `(5 + 10) / 2 = 7.5`
- `10` is a local maximum → `(4 + 8) / 2 = 6`\
  **Result after iteration 2**

  **5**

  **7.5**

  **6**

  **8**

  **9**

  Further iterations continue until no local minimum or maximum remains.

This demonstrates why repeated transformation is necessary: changing one local extreme can create another local extreme in a later iteration.

## **5. Complexity analysis**

Let:

- `n` = array length.
- `k` = number of iterations until stabilization.

| Approach            | Time complexity | Auxiliary space                      |
| ------------------- | --------------- | ------------------------------------ |
| In-place loop       | O(n × k)        | O(1)                                 |
| Copy + nested loops | O(n × k)        | O(n)                                 |
| Recursive           | O(n × k)        | O(n × k) worst-case stack and copies |
| `map()`             | O(n × k)        | O(n) per iteration                   |

**Important correction:** O(n²) is not automatically guaranteed by the implementation. It assumes the number of iterations is O(n). More generally, the complexity is O(n × k).

Also, because the values are floating-point numbers, convergence and termination deserve attention. A production implementation should define a maximum number of iterations or a tolerance if approximate stabilization is acceptable.

## **6. Important edge cases**

| Input             | Expected behavior        |
| ----------------- | ------------------------ |
| `[]`              | `[]`                     |
| `[5]`             | `[5]`                    |
| `[5, 10]`         | `[5, 10]`                |
| `[1, 2, 1]`       | `[1, 1, 1]`              |
| `[1, 1, 1]`       | No change                |
| `[1, 2, 3, 4]`    | No change                |
| `[4, 3, 2, 1]`    | No change                |
| `[1, 5, 1, 5, 1]` | Repeated transformations |
| `[1, 2.5, 1]`     | `[1, 1, 1]`              |

Additional validation to consider:

```javascript
function validateArray(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("Input must be an array");
  }

  if (!arr.every(Number.isFinite)) {
    throw new TypeError("Array must contain finite numbers");
  }
}
```

## **7. Real-world scenarios**

1. **Signal smoothing:** Reduce sudden peaks and dips in sensor readings.
2. **Time-series processing:** Smooth fluctuations in measurements.
3. **Image processing:** Apply neighborhood-based transformations to pixel values.
4. **Financial data analysis:** Experiment with smoothing numerical observations.
5. **Scientific computing:** Iteratively update values based on neighboring observations.

These are conceptual applications. Actual signal-processing algorithms often use carefully specified filters rather than repeatedly replacing local extrema.

## **8. Senior JavaScript interview questions**

**Interview practice**

15/15 revealed

1.What is a local minimum?

An element smaller than both its immediate neighbors.

2.What is a local maximum?

An element larger than both its immediate neighbors.

3.Why are the first and last elements excluded?

They don't have two immediate neighbors.

4.Why do we need a while loop?

One transformation can create new local extrema, requiring additional passes.

5.What is the problem with updating the original array immediately?

Later elements in the same pass may use modified neighbor values. This creates sequential rather than simultaneous updates.

6.How do you implement simultaneous updates?

Read from the previous iteration's array and write replacements into a separate next array.

7.What is the time complexity?

O(n × k), where k is the number of transformation rounds.

8.Why can recursion be risky?

A large number of rounds can exhaust the JavaScript call stack.

9.How do you prevent an infinite loop?

Set a maximum iteration count and define a convergence or termination policy.

10.What happens with equal neighboring values?

Strict comparisons do not classify the current value as a local minimum or maximum.

11.Can the algorithm modify the original array?

Yes, the in-place version does. The copy-based version returns a new array.

12.Why might floating-point precision matter?

Averages can produce fractional values, and repeated operations can accumulate rounding errors.

13.Can this algorithm be parallelized?

Within one round, simultaneous replacements can be computed independently from the previous array. Rounds themselves depend on earlier results.

14.How would you support a custom transformation function?

Accept a callback that calculates the replacement value based on previous, current, and next elements.

15.How would you optimize this for a very large array?

Track affected neighboring indices and update only potentially affected positions, while preserving the exact iteration semantics.

Hide all answers

## **9. Recommended interview answer**

For a senior JavaScript interview, I would explain:

- Identify local minimums and maximums using strict comparisons.
- Replace them with the average of their neighbors.
- Clarify whether updates should happen sequentially or simultaneously.
- Use a separate array for simultaneous updates.
- Repeat until no elements change.
- Discuss O(n × k) time and O(n) auxiliary space.
- Address floating-point behavior and termination limits.

**Most important interview insight:** Always clarify whether changes within one iteration should affect subsequent calculations in that same iteration. That single requirement changes the algorithm's implementation and output.
