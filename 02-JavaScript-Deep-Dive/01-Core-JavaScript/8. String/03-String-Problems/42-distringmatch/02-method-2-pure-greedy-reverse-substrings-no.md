# Method 2: Pure Greedy / Reverse Substrings (No Stack)

### Method 2: Pure Greedy / Reverse Substrings (No Stack)

#### Concept

Instead of using a stack, start with the initial sequence `"1234...N+1"`.

Whenever you encounter a sequence of consecutive `'D'`s starting at index `i` and ending at index `j`, **reverse the substring** from index `i` to `j + 1`.

#### Walkthrough for `pattern = "DDD"`

1. **Initial string:** `"1234"`
2. **Consecutive `'D'`s:** From index 0 to 2 (length 3).
3. **Action:** Reverse substring from index `0` to `3` (`"1234"` $\rightarrow$ `"4321"`).
4. **Result:** `"4321"`

#### Code Implementation

```javascript
/**
 * String Reversal Approach
 * Time Complexity: O(N)
 * Space Complexity: O(N)
 */
function smallestNumberGreedy(pattern) {
  const n = pattern.length;
  // Initialize result with digits "123...N+1"
  const arr = Array.from({ length: n + 1 }, (_, i) => String(i + 1));

  let i = 0;
  while (i < n) {
    if (pattern[i] === 'D') {
      let j = i;
      // Find the end of the consecutive 'D' segment
      while (j < n && pattern[j] === 'D') {
        j++;
      }
      
      // Reverse segment in-place from i to j
      reverse(arr, i, j);
      
      // Move pointer past the 'D' segment
      i = j;
    } else {
      i++;
    }
  }

  return arr.join('');
}

function reverse(arr, left, right) {
  while (left < right) {
    const temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;
    left++;
    right--;
  }
}

// --- Test Cases ---
console.log(smallestNumberGreedy("IIIDIDDD")); // Output: "123549876"

```

---

### Complexity Analysis

| Approach            | Time Complexity  | Space Complexity | Why?                                                                           |
| ------------------- | ---------------- | ---------------- | ------------------------------------------------------------------------------ |
| **Stack Approach**  | $\mathcal{O}(N)$ | $\mathcal{O}(N)$ | Each digit `1` through `N+1` is pushed and popped from the stack exactly once. |
| **Greedy Reversal** | $\mathcal{O}(N)$ | $\mathcal{O}(N)$ | Each index in the array is visited and reversed at most once.                  |

In **LeetCode 316: Remove Duplicate Letters** (and LeetCode 1081), you are given a string `s`. You must remove duplicate letters so that every letter appears **exactly once**, while ensuring the result is the **lexicographically smallest** possible without changing the original relative order of the characters.

---

### Key Intuition & Strategy

To get the lexicographically smallest result, we want **smaller characters to appear as early as possible**.

We use a **Monotonic Stack** with two helper tracking sets/maps:

1. **`lastIndex` Map:** Keeps track of the last index where each character appears in `s`.
2. **`seen` Set:** Keeps track of which characters are currently inside our stack to prevent duplicates.

#### The Monotonic Stack Rule

When processing character `c` at index `i`:

- If `c` is already in `seen`, **skip it** (we already have an instance of `c` in the result).
- While the top character of the stack is **greater than `c**` AND that top character **appears again later in the string** (`lastIndex[top] > i`):
- Pop the top character off the stack.
- Remove it from the `seen` set.

- Push `c` onto the stack and mark it as `seen`.

---

### Step-by-Step Code Implementation

```javascript
/**
 * @param {string} s
 * @return {string}
 */
function removeDuplicateLetters(s) {
  const stack = [];
  const seen = new Set();
  const lastIndex = new Map();

  // 1. Record the last occurrence index of each character
  for (let i = 0; i < s.length; i++) {
    lastIndex.set(s[i], i);
  }

  // 2. Iterate through the string and build the monotonic stack
  for (let i = 0; i < s.length; i++) {
    const char = s[i];

    // If character is already in our stack, skip it
    if (seen.has(char)) {
      continue;
    }

    // Monotonic Stack condition:
    // Pop top elements if they are larger than current char AND appear again later
    while (
      stack.length > 0 &&
      stack[stack.length - 1] > char &&
      lastIndex.get(stack[stack.length - 1]) > i
    ) {
      const popped = stack.pop();
      seen.delete(popped);
    }

    // Add current character to stack and mark as seen
    stack.push(char);
    seen.add(char);
  }

  return stack.join('');
}

// --- Test Cases ---
console.log(removeDuplicateLetters("bcabc"));    // Output: "abc"
console.log(removeDuplicateLetters("cbacdcbc")); // Output: "acdb"

```

---

### Example Walkthrough: `s = "cbacdcbc"`

- **Last Indices:** `c: 7, b: 6, a: 2, d: 4`

| Step  | Char  | Stack State            | `seen` Set     | Action / Reason                                                                              |
| ----- | ----- | ---------------------- | -------------- | -------------------------------------------------------------------------------------------- |
| `i=0` | `'c'` | `['c']`                | `{c}`          | Push `'c'`.                                                                                  |
| `i=1` | `'b'` | `['b']`                | `{b}`          | `'c' > 'b'` and `'c'` appears at `7 > 1` $\rightarrow$ Pop `'c'`, push `'b'`.                |
| `i=2` | `'a'` | `['a']`                | `{a}`          | `'b' > 'a'` and `'b'` appears at `6 > 2` $\rightarrow$ Pop `'b'`, push `'a'`.                |
| `i=3` | `'c'` | `['a', 'c']`           | `{a, c}`       | Push `'c'`.                                                                                  |
| `i=4` | `'d'` | `['a', 'c', 'd']`      | `{a, c, d}`    | Push `'d'`.                                                                                  |
| `i=5` | `'c'` | `['a', 'c', 'd']`      | `{a, c, d}`    | `'c'` already in `seen` $\rightarrow$ Skip.                                                  |
| `i=6` | `'b'` | `['a', 'c', 'd', 'b']` | `{a, c, d, b}` | `'d' > 'b'`, but `'d'` last index is `4 < 6` $\rightarrow$ **Cannot pop `'d'**`. Push `'b'`. |
| `i=7` | `'c'` | `['a', 'c', 'd', 'b']` | `{a, c, d, b}` | `'c'` already in `seen` $\rightarrow$ Skip.                                                  |

**Final Result:** `"acdb"`

---

### Complexity Analysis

- **Time Complexity:** $\mathcal{O}(N)$ where $N$ is the length of the string. Each character is pushed to and popped from the stack at most once.
- **Space Complexity:** $\mathcal{O}(1)$ or $\mathcal{O}(K)$ auxiliary space, where $K$ is the number of unique characters in the alphabet ($K \le 26$).
