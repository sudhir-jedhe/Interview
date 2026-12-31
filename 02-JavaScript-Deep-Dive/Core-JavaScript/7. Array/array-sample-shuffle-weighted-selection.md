***array-sample-shuffle-weighted-selection.md***

### Sampling, Shuffling, and Weighted Selection in JavaScript Arrays

When working with arrays in JavaScript, there are common tasks such as randomly selecting elements, shuffling the order of elements, or selecting based on weighted probabilities. These operations are essential for tasks like random sampling, games, simulations, and algorithms that need stochastic behavior. Below are solutions for these tasks using different methods.

---

### 1. **Shuffle an Array**

Shuffling an array is a way to reorder the elements randomly. The **Fisher-Yates Shuffle** (also known as the **Knuth Shuffle**) is the most efficient and unbiased way to achieve this.

**Fisher-Yates Shuffle Algorithm**:

- This algorithm loops through the array from the last element to the first, and for each element, swaps it with a randomly chosen element that comes before it (including itself).

Here's the implementation:

```javascript
const shuffle = ([...arr]) => {
  let m = arr.length;
  while (m) {
    const i = Math.floor(Math.random() * m--);  // Random index within the current range
    [arr[m], arr[i]] = [arr[i], arr[m]];       // Swap elements at indices m and i
  }
  return arr;
};

const foo = [1, 2, 3];
shuffle(foo);  // [2, 3, 1], the array is shuffled in place
console.log(foo); // Original array remains unchanged
```

- **Why Fisher-Yates?**: This method is unbiased because every permutation of the array is equally likely, and it has an **O(n)** time complexity, making it very efficient for large arrays.

---

### 2. **Sample a Random Element from an Array**

To sample a random element from an array, we can generate a random index between `0` and the array's length, and return the element at that index.

```javascript
const sample = arr => arr[Math.floor(Math.random() * arr.length)];

console.log(sample([3, 7, 9, 11]));  // Random element, e.g., 9
```

- `Math.random()` generates a number between `0` and `1`.
- `Math.floor(Math.random() * arr.length)` scales that number to be a valid array index (between `0` and `arr.length - 1`).

---

### 3. **Sample Multiple Random Elements from an Array**

To sample multiple elements, we can shuffle the array and then take the first `n` elements. If no `n` is provided, it defaults to 1.

```javascript
const shuffle = ([...arr]) => {
  let m = arr.length;
  while (m) {
    const i = Math.floor(Math.random() * m--);
    [arr[m], arr[i]] = [arr[i], arr[m]];
  }
  return arr;
};

const sampleSize = ([...arr], n = 1) => shuffle(arr).slice(0, n);

console.log(sampleSize([1, 2, 3], 2));  // Sample 2 elements: [3, 1]
console.log(sampleSize([1, 2, 3], 4));  // Sample all elements: [2, 3, 1]
```

- **How it works**:
  - `shuffle(arr)` randomizes the array.
  - `.slice(0, n)` then returns the first `n` elements from the shuffled array.

---

### 4. **Weighted Sample from an Array**

In some cases, you may want to sample elements based on different weights or probabilities. For example, an item with a higher weight should have a higher chance of being selected.

To implement this:

1. Use the `weights` array to create cumulative sums (partial sums).
2. Generate a random number between `0` and `1` (like a roll of a die).
3. Use `findIndex` to find the index corresponding to the random number, based on the cumulative weights.

Here's how you can implement **weighted sampling**:

```javascript
const weightedSample = (arr, weights) => {
  let roll = Math.random();  // Generate a random number between 0 and 1
  return arr[
    weights
      .reduce((acc, w, i) => (i === 0 ? [w] : [...acc, acc[acc.length - 1] + w]), [])
      .findIndex((v, i, s) => roll >= (i === 0 ? 0 : s[i - 1]) && roll < v)
  ];
};

console.log(weightedSample([3, 7, 9, 11], [0.1, 0.2, 0.6, 0.1]));  // Randomly returns 3, 7, 9, or 11 based on weights
```

### Explanation

- `weights.reduce()` computes cumulative sums, so each value is compared against the running total.
- `findIndex()` locates the element whose cumulative sum covers the random number (`roll`).
- **The `weights` array** defines the probability distribution for the elements in `arr`. For example, if `arr = [3, 7, 9, 11]` and `weights = [0.1, 0.2, 0.6, 0.1]`, the probability of selecting `9` is 60%, and the probability of selecting `7` is 20%, and so on.

### Key Notes

- **Why cumulative sums?**: By converting the weights to cumulative sums, we create intervals that correspond to the relative probability of each element being selected.
- **Efficiency**: This method has a time complexity of **O(n)** for the `reduce` and `findIndex`, making it efficient enough for moderate-sized arrays and weighted selections.

---

### Summary

1. **Shuffle**: Use the Fisher-Yates algorithm for an unbiased and efficient array shuffle.
2. **Random Element Selection**: Use `Math.random()` to sample a single random element from the array.
3. **Multiple Random Elements**: Shuffle the array and slice the first `n` elements.
4. **Weighted Sampling**: Generate cumulative sums from weights and use a random number to select an element based on the weight distribution.

Each of these techniques is simple to implement and useful for a wide range of problems, from random sampling to implementing weighted lotteries.

# **JavaScript: Array Sampling, Shuffling, and Weighted Selection**

Your notes cover four important algorithms. The Fisher–Yates shuffle is correct, but there are some improvements needed in the sampling and weighted-selection implementations.

Let's review each approach, understand the algorithms, compare alternatives, and cover senior-level interview scenarios.

## **1. Shuffle an array – Fisher-Yates algorithm**

**Problem:** Randomly reorder array elements so that every possible permutation has an equal probability of occurring.

### **Approach 1: Fisher-Yates (recommended)**

```javascript
function shuffle(arr) {
    const result = [...arr];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

const numbers = [1, 2, 3, 4, 5];

console.log(shuffle(numbers));
console.log(numbers); // Original remains unchanged
```

### **Dry run**

Input:

```javascript
[1, 2, 3, 4]
```

Suppose the random indexes generated are:

| Iteration | i   | j   | Array after swapping |
| --------- | --- | --- | -------------------- |
| 1         | 3   | 1   | [1, 4, 3, 2]         |
| 2         | 2   | 0   | [3, 4, 1, 2]         |
| 3         | 1   | 1   | [3, 4, 1, 2]         |

Final output:

```javascript
[3, 4, 1, 2]
```

### **Why is Fisher-Yates unbiased?**

At each iteration:

- First, one of n elements is selected for the last position.
- Then one of the remaining n-1 elements is selected for the previous position.
- This continues until the first position remains.

The number of possible permutations is:

\\[ n \times (n-1) \times \cdots \times 1 = n! \\]

Each permutation has probability:

\\[ P = \frac{1}{n!} \\]

This assumes the random integer selection is uniform.

### **Approach 2: Using sort() with Math.random()**

```javascript
function shuffleUsingSort(arr) {
    return [...arr].sort(() => Math.random() - 0.5);
}
```

This is shorter but **not uniformly unbiased**. The sorting algorithm expects a consistent comparator, whereas a random comparator violates that requirement.

| Approach               | Time                 | Uniformly unbiased                            |
| ---------------------- | -------------------- | --------------------------------------------- |
| Fisher-Yates           | O(n)                 | Yes, assuming uniform random index generation |
| Random sort comparator | Typically O(n log n) | No                                            |

**Interview recommendation:** Always use Fisher-Yates.

## **2. Sample a random element from an array**

**Problem:** Select one random element without changing the original array.

### **Approach 1: Using Math.random()**

```javascript
function sample(arr) {
    if (arr.length === 0) {
        return undefined;
    }

    const randomIndex = Math.floor(
        Math.random() * arr.length
    );

    return arr[randomIndex];
}

console.log(sample([3, 7, 9, 11]));
```

### **How does random index generation work?**

`Math.random()` produces a number in the range:

\\[ 0 \leq r < 1 \\]

Multiplying by the array length and applying `Math.floor()` produces an integer index between zero and `length - 1`.

For an array of length 4:

| Random value | Calculation     | Index |
| ------------ | --------------- | ----- |
| 0.12         | floor(0.12 × 4) | 0     |
| 0.35         | floor(0.35 × 4) | 1     |
| 0.65         | floor(0.65 × 4) | 2     |
| 0.92         | floor(0.92 × 4) | 3     |

**Complexity:**

- Time: O(1)
- Extra space: O(1)

### **Important edge cases**

```javascript
console.log(sample([]));       // undefined
console.log(sample([10]));     // 10
console.log(sample([10, 20])); // 10 or 20
```

Note: For sparse arrays, a randomly selected index may point to a hole. If you need to sample only actual existing elements, first account for occupied indexes.

## **3. Sample multiple random elements from an array**

**Problem:** Select `k` random elements without replacement.

Without replacement means the same array position cannot be selected twice.

### **Approach 1: Shuffle and slice**

```javascript
function shuffle(arr) {
    const result = [...arr];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

function sampleSize(arr, k = 1) {
    if (!Number.isInteger(k) || k < 0) {
        throw new RangeError("k must be a non-negative integer");
    }

    return shuffle(arr).slice(0, k);
}

console.log(sampleSize([1, 2, 3, 4, 5], 3));
```

If k exceeds the array length, this implementation returns all available elements in shuffled order.

**Complexity:**

- Time: O(n)
- Space: O(n)

### **Approach 2: Partial Fisher-Yates (more efficient for small k)**

If you only need three random elements from a million-element array, shuffling the entire array is unnecessary.

```javascript
function sampleSizeOptimized(arr, k) {
    if (!Number.isInteger(k) || k < 0) {
        throw new RangeError("k must be a non-negative integer");
    }

    if (k > arr.length) {
        throw new RangeError("k cannot exceed array length");
    }

    const result = [...arr];

    for (let i = 0; i < k; i++) {
        const j = i + Math.floor(
            Math.random() * (result.length - i)
        );

        [result[i], result[j]] = [result[j], result[i]];
    }

    return result.slice(0, k);
}

console.log(sampleSizeOptimized([1, 2, 3, 4, 5], 2));
```

**Complexity:**

| Approach                                | Time                    | Space          |
| --------------------------------------- | ----------------------- | -------------- |
| Full Fisher-Yates                       | O(n)                    | O(n)           |
| Partial Fisher-Yates                    | O(n + k) including copy | O(n)           |
| Partial Fisher-Yates with mutable input | O(k)                    | O(1) auxiliary |

The optimized version still copies the input array. If modifying the input is allowed, the copying cost can be removed.

## **4. Weighted random selection**

**Problem:** Select an element based on its probability weight.

Example:

```javascript
const items = [3, 7, 9, 11];

const weights = [0.1, 0.2, 0.6, 0.1];
```

Expected probabilities:

| Item | Weight | Probability |
| ---- | ------ | ----------- |
| 3    | 0.1    | 10%         |
| 7    | 0.2    | 20%         |
| 9    | 0.6    | 60%         |
| 11   | 0.1    | 10%         |

### **Approach 1: Cumulative weights with a linear search**

This is a simpler and more reliable implementation than the original code in your notes.

```javascript
function weightedSample(arr, weights) {
    if (arr.length === 0 || arr.length !== weights.length) {
        throw new Error("Invalid array or weights");
    }

    if (weights.some(w => !Number.isFinite(w) || w < 0)) {
        throw new Error("Weights must be finite and non-negative");
    }

    const totalWeight = weights.reduce(
        (sum, weight) => sum + weight,
        0
    );

    if (!Number.isFinite(totalWeight) || totalWeight <= 0) {
        throw new Error("Total weight must be positive and finite");
    }

    let random = Math.random() * totalWeight;

    for (let i = 0; i < weights.length; i++) {
        random -= weights[i];

        if (random < 0) {
            return arr[i];
        }
    }

    return arr[arr.length - 1];
}
```

Example:

```javascript
console.log(
    weightedSample(
        [3, 7, 9, 11],
        [0.1, 0.2, 0.6, 0.1]
    )
);
```

### **Dry run**

Weights:

```javascript
[0.1, 0.2, 0.6, 0.1]
```

Cumulative weights:

```javascript
[0.1, 0.3, 0.9, 1.0]
```

Suppose the random number is `0.65`.

**Probability intervals**

**Item 3**

10%

0.0 to 0.1

**Item 7**

20%

0.1 to 0.3

**Item 9**

60%

0.3 to 0.9

**Item 11**

10%

0.9 to 1.0

0.65 selects Item 9

Since `0.65` falls between `0.3` and `0.9`, item `9` is selected.

**Complexity:**

- Building the total weight: O(n)
- Searching: O(n)
- Total: O(n)
- Extra space: O(1)

## **5. Weighted selection using prefix sums and binary search**

If you need to perform thousands of weighted selections using the same weights, recalculating cumulative sums each time is inefficient.

Precompute cumulative weights once and use binary search.

```javascript
function createWeightedSampler(arr, weights) {
    if (arr.length === 0 || arr.length !== weights.length) {
        throw new Error("Invalid array or weights");
    }

    const prefix = [];
    let total = 0;

    for (const weight of weights) {
        if (!Number.isFinite(weight) || weight < 0) {
            throw new Error("Invalid weight");
        }

        total += weight;

        if (!Number.isFinite(total)) {
            throw new Error("Total weight overflow");
        }

        prefix.push(total);
    }

    if (total <= 0) {
        throw new Error("Total weight must be positive");
    }

    return function sample() {
        const target = Math.random() * total;

        let left = 0;
        let right = prefix.length - 1;

        while (left < right) {
            const mid = Math.floor((left + right) / 2);

            if (target < prefix[mid]) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }

        return arr[left];
    };
}
```

Usage:

```javascript
const sampleWeighted = createWeightedSampler(
    [3, 7, 9, 11],
    [0.1, 0.2, 0.6, 0.1]
);

console.log(sampleWeighted());
console.log(sampleWeighted());
console.log(sampleWeighted());
```

### **Complexity comparison**

| Operation      | Linear search                         | Binary search |
| -------------- | ------------------------------------- | ------------- |
| Preprocessing  | O(n)                                  | O(n)          |
| Each selection | O(n)                                  | O(log n)      |
| Extra space    | O(n) if prefix stored; O(1) otherwise | O(n)          |

**Interview takeaway:** Use prefix sums and binary search when the weight distribution is reused many times.

## **6. Important senior-level interview edge cases**

| Scenario                        | Expected behavior                                |
| ------------------------------- | ------------------------------------------------ |
| Empty array                     | Return undefined or throw, according to contract |
| Single element                  | Return that element                              |
| Sample size greater than length | Return all elements or throw                     |
| Negative weights                | Reject                                           |
| All weights zero                | Reject                                           |
| Weight equal to zero            | Never select that item                           |
| Weights do not sum to 1         | Normalize implicitly using total weight          |
| Duplicate array values          | Positions are sampled separately                 |
| Original array                  | Preserve it if API promises immutability         |
| Very large weights              | Validate total for numeric overflow              |

**Important correction:** Weighted selection does not require weights to add up to 1. The algorithm divides the random range using the total weight, so `[1, 2, 6, 1]` produces the same distribution as `[0.1, 0.2, 0.6, 0.1]`.

## **7. Security and randomness consideration**

`Math.random()` is suitable for ordinary non-security-sensitive randomization, such as shuffling a UI list or selecting a demo item.

It is not cryptographically secure. For security-sensitive random selection, use `crypto.getRandomValues()` with an unbiased bounded-integer generation method. A random sort comparator should not be used for either purpose.

## **8. Interview questions for practice**

1.Why is Fisher-Yates better than sort(() => Math.random() - 0.5)?Fisher-Yates is O(n) and gives each permutation equal probability under uniform random index selection. Random sort comparators are inconsistent and biased.2.Why does Fisher-Yates use Math.random() \* (i + 1)?The current position i must be allowed as a swap target. There are i + 1 valid indexes, from zero through i.3.How can you sample 5 elements from an array of one million elements efficiently?Use partial Fisher-Yates. It requires O(n) copying for an immutable input, followed by O(k) swaps. With a mutable input, it can take O(k) time.4.What is sampling with replacement versus without replacement?With replacement, the same position can be selected more than once. Without replacement, each selected position is excluded from subsequent selections.5.Why are cumulative weights useful?They turn weighted probabilities into non-overlapping intervals, allowing a single random number to identify an item.6.What happens if all weights are zero?No probability distribution can be formed. Reject the input.7.Can weights add up to more than 1?Yes. The algorithm uses each weight divided by the total weight implicitly.8.When should you use binary search for weighted sampling?When the weights remain unchanged across many selections. Precompute prefix sums once, then each selection takes O(log n).9.How would you shuffle an array without modifying the original?Copy it first using [...arr], then perform Fisher-Yates swaps on the copy.10.How do you test whether a shuffle is approximately uniform?Run many trials on a small array and count permutations or element-position frequencies. Statistical tests can detect large deviations, but finite tests cannot prove perfect uniformity.

## **9. Final revision cheat sheet**

| Problem                     | Recommended algorithm              | Complexity             |
| --------------------------- | ---------------------------------- | ---------------------- |
| Shuffle array               | Fisher-Yates                       | O(n)                   |
| Select one random item      | Random index                       | O(1)                   |
| Select k random items       | Partial Fisher-Yates               | O(n + k) with copying  |
| Weighted selection          | Cumulative weights + linear search | O(n) per selection     |
| Repeated weighted selection | Prefix sums + binary search        | O(log n) per selection |

**Most important senior-level concepts:** unbiased randomization, sampling with/without replacement, duplicate handling, weighted probability intervals, prefix sums, binary search, and preserving input immutability.
