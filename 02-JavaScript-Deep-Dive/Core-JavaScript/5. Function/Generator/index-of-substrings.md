***index-of-substrings.md***

// Find all indexes of a substring in a JavaScript string
Here's the complete and well-commented code for the `indexOfSubstrings` generator function, which efficiently finds all occurrences of a substring within a string:

```javascript
/**
 * Generator function to find all indices of a substring in a string.
 * @param {string} str - The string to search in.
 * @param {string} searchValue - The substring to find.
 * @returns {Generator<number>} - A generator yielding indices of each occurrence of the substring.
 */
const indexOfSubstrings = function* (str, searchValue) {
  let i = 0; // Initialize the search index.
  while (true) {
    // Find the next occurrence of the substring.
    const r = str.indexOf(searchValue, i);

    if (r !== -1) {
      yield r; // Yield the index of the substring occurrence.
      i = r + 1; // Update the search index to continue from the next character.
    } else {
      return; // Exit the generator if no more occurrences are found.
    }
  }
};

// Example usage:
console.log([...indexOfSubstrings('tiktok tok tok tik tok tik', 'tik')]); // [0, 15, 23]
console.log([...indexOfSubstrings('tutut tut tut', 'tut')]); // [0, 2, 6, 10]
console.log([...indexOfSubstrings('hello', 'hi')]); // []
```

---

### **How it Works**

1. **Using `indexOf` with `fromIndex`**:
   - The `indexOf` method is used to find the first occurrence of `searchValue` starting from `i`.
   - If the substring is found, its index is yielded using `yield`.

2. **Updating the Search Index**:
   - After yielding, the search index `i` is updated to `r + 1` to avoid overlapping results.

3. **Terminating the Generator**:
   - If `indexOf` returns `-1` (no occurrence found), the generator exits using `return`.

---

### **Benefits of this Approach**

1. **Efficiency**: The generator doesn't calculate all occurrences upfront; it computes them as needed, which can save memory for large strings.
2. **Flexibility**: The generator allows for lazy evaluation, meaning you can consume results one at a time if needed.
3. **Versatility**: You can use it with spread syntax (`[...]`), `for...of`, or manually call `next()`.

---

### **More Usage Examples**

#### Find all indices of `"aa"` in `"aaaaa"`

```javascript
console.log([...indexOfSubstrings('aaaaa', 'aa')]); // [0, 1, 2, 3]
```

#### Using with `for...of`

```javascript
for (let index of indexOfSubstrings('tutut tut tut', 'tut')) {
  console.log(index); // Logs: 0, 2, 6, 10
}
```

This implementation is a flexible and powerful way to find all occurrences of a substring in a string!

*******************

# **JavaScript&#x20;**`indexOfSubstrings()`**&#x20;– Find All Substring Positions Using a Generator**

Your implementation is a good example of combining JavaScript string methods with generators and lazy evaluation.

It finds every occurrence of a substring and yields its starting index one at a time.

There is one important detail to understand: **your implementation supports overlapping matches**, because it updates the search position using `r + 1` rather than `r + searchValue.length`.

Let's break it down.

## **1. Understanding the original implementation**

```javascript
const indexOfSubstrings = function* (str, searchValue) {
  let i = 0;

  while (true) {
    const r = str.indexOf(searchValue, i);

    if (r !== -1) {
      yield r;
      i = r + 1;
    } else {
      return;
    }
  }
};
```

### **Explanation**

| Code                          | Purpose                                |
| ----------------------------- | -------------------------------------- |
| `function*`                   | Creates a generator function           |
| `let i = 0`                   | Starting search position               |
| `str.indexOf(searchValue, i)` | Finds the next occurrence              |
| `r !== -1`                    | Checks whether a match exists          |
| `yield r`                     | Returns the matching index             |
| `i = r + 1`                   | Continues searching, allowing overlaps |
| `return`                      | Ends the generator                     |

## **2. Execution walkthrough**

Consider:

```javascript
const result = indexOfSubstrings("tutut tut tut", "tut");

console.log([...result]);
```

Expected output:

```javascript
[0, 2, 6, 10]
```

Execution:

| Iteration | Search position `i` | `indexOf()` result | Yielded index |
| --------- | ------------------- | ------------------ | ------------- |
| 1         | 0                   | 0                  | 0             |
| 2         | 1                   | 2                  | 2             |
| 3         | 3                   | 6                  | 6             |
| 4         | 7                   | 10                 | 10            |
| 5         | 11                  | -1                 | Stop          |

Notice:

```javascript
i = r + 1;
```

After finding the match at index `0`, the next search begins at index `1`.

This allows overlapping matches.

## **3. Understanding overlapping substring matches**

Consider:

```javascript
console.log([...indexOfSubstrings("aaaaa", "aa")]);
```

Output:

```javascript
[0, 1, 2, 3]
```

Why?

**String:&#x20;**`aaaaa`

# **a**

0

# **a**

1

# **a**

2

# **a**

3

# **a**

4

Matching positions

- Index 0: `aa`
- Index 1: `aa`
- Index 2: `aa`
- Index 3: `aa`

Each match starts one character after the previous match.

### **What if overlapping matches are not required?**

Change:

```javascript
i = r + 1;
```

To:

```javascript
i = r + searchValue.length;
```

Example:

```javascript
function* indexOfNonOverlapping(str, searchValue) {
  let i = 0;

  while (true) {
    const index = str.indexOf(searchValue, i);

    if (index === -1) return;

    yield index;

    i = index + searchValue.length;
  }
}

console.log([...indexOfNonOverlapping("aaaaa", "aa")]);

// [0, 2]
```

This is an important distinction in substring-search interview questions.

## **4. Important edge cases in the original code**

Your implementation needs additional input validation.

| Input                         | Original behavior                              | Recommended behavior               |
| ----------------------------- | ---------------------------------------------- | ---------------------------------- |
| Empty source string           | No matches for non-empty search                | Return empty iterator              |
| Empty search string           | Can loop indefinitely                          | Reject or define explicit behavior |
| Empty search and empty source | Can loop indefinitely                          | Reject or define explicit behavior |
| Missing search value          | May be converted to `"undefined"` by `indexOf` | Validate                           |
| Non-string input              | May throw or behave unexpectedly               | Validate                           |
| Overlapping matches           | Supported                                      | Preserve if required               |

### **Critical issue: empty search string**

Consider:

```javascript
console.log([...indexOfSubstrings("hello", "")]);
```

This can run indefinitely.

Why?

For an empty search string:

```javascript
"hello".indexOf("", 0); // 0
"hello".indexOf("", 1); // 1
```

Eventually, `indexOf()` continues returning valid positions even at the end of the string.

We must explicitly handle an empty search string.

## **5. Improved implementation**

Here is a safer version that preserves overlapping matches.

```javascript
function* indexOfSubstrings(str, searchValue) {
  if (typeof str !== "string") {
    throw new TypeError("Source must be a string");
  }

  if (typeof searchValue !== "string") {
    throw new TypeError("Search value must be a string");
  }

  if (searchValue.length === 0) {
    throw new RangeError("Search value cannot be empty");
  }

  let i = 0;

  while (true) {
    const index = str.indexOf(searchValue, i);

    if (index === -1) {
      return;
    }

    yield index;

    // Increment by one to allow overlapping matches.
    i = index + 1;
  }
}
```

### **Test cases**

```javascript
console.log([...indexOfSubstrings("tiktok tok tok tik tok tik", "tik")]);
// [0, 15, 23]

console.log([...indexOfSubstrings("tutut tut tut", "tut")]);
// [0, 2, 6, 10]

console.log([...indexOfSubstrings("aaaaa", "aa")]);
// [0, 1, 2, 3]

console.log([...indexOfSubstrings("hello", "hi")]);
// []

console.log([...indexOfSubstrings("hello", "l")]);
// [2, 3]

console.log([...indexOfSubstrings("", "a")]);
// []
```

## **6. Why use a generator instead of returning an array?**

Compare these implementations.

**Normal function:**

```javascript
function findIndexes(str, searchValue) {
  const result = [];
  let index = 0;

  while (true) {
    index = str.indexOf(searchValue, index);

    if (index === -1) break;

    result.push(index);
    index++;
  }

  return result;
}
```

**Generator function:**

```javascript
function* findIndexes(str, searchValue) {
  let index = 0;

  while (true) {
    index = str.indexOf(searchValue, index);

    if (index === -1) return;

    yield index;
    index++;
  }
}
```

| Feature           | Normal function            | Generator                       |
| ----------------- | -------------------------- | ------------------------------- |
| Returns           | Array                      | Generator object                |
| Execution         | Calculates all results     | Calculates on demand            |
| Memory            | O(k)                       | O(1) additional generator state |
| Early termination | Results already calculated | Can stop early                  |
| Iteration         | Loop over returned array   | `for...of` or `.next()`         |

Here, `k` represents the number of matches.

## **7. Real-world use cases**

### **A. Find all occurrences of a search term**

```javascript
const text = "React is popular. React is flexible. React is powerful.";

console.log([...indexOfSubstrings(text, "React")]);

// [0, 19, 38]
```

### **B. Find occurrences in a large text file**

A generator can be useful when a consumer only needs the first few matching positions.

```javascript
const text = "error warning error success error";

let count = 0;

for (const index of indexOfSubstrings(text, "error")) {
  console.log("Error found at:", index);

  count++;

  if (count === 2) break;
}
```

### **C. Count occurrences**

```javascript
function countOccurrences(str, searchValue) {
  let count = 0;

  for (const index of indexOfSubstrings(str, searchValue)) {
    count++;
  }

  return count;
}

console.log(countOccurrences("banana", "ana"));

// 2
```

The result is `2` because overlapping matches are included.

## **8. Complexity analysis**

Let:

- `n` = source string length.
- `m` = search substring length.
- `k` = number of matches.

| Operation                    | Complexity                 |
| ---------------------------- | -------------------------- |
| One `indexOf()` search       | Engine-dependent           |
| Full search                  | Worst case can be O(n × m) |
| Generator state              | O(1) additional space      |
| Convert all matches to array | O(k) additional space      |

JavaScript does not specify a particular algorithm or complexity for `String.prototype.indexOf()`, so avoid claiming that the complete search is always O(n).

## **9. Senior JavaScript interview questions**

**Q1. Why use&#x20;**`indexOf()`**&#x20;instead of&#x20;**`includes()`**?**

`includes()` returns a boolean indicating whether a substring exists. `indexOf()` returns the actual position, which is necessary for finding indexes.

**Q2. How do you find overlapping matches?**

Increment the next search position by one:

```javascript
i = index + 1;
```

**Q3. How do you find non-overlapping matches?**

Increment by the search substring length:

```javascript
i = index + searchValue.length;
```

**Q4. Why can an empty search string cause an infinite loop?**

Because `indexOf("", position)` can keep returning valid positions, including the string's length. The search position must be handled explicitly.

**Q5. Does&#x20;**`indexOf()`**&#x20;support case-insensitive matching?**

No. It performs case-sensitive matching. A basic case-insensitive approach is:

```javascript
const index = str.toLowerCase().indexOf(searchValue.toLowerCase());
```

However, this can change string positions for some Unicode characters when case conversion changes string length.

**Q6. Does JavaScript&#x20;**`indexOf()`**&#x20;work with Unicode characters?**

It returns UTF-16 code-unit indexes, not Unicode code-point indexes or grapheme-cluster indexes. This matters for emoji and some characters outside the Basic Multilingual Plane.

## **10. Final interview takeaway**

> I implemented a generator that finds all occurrences of a substring using `String.prototype.indexOf()`. Instead of storing all indexes in an array, it yields each matching position lazily. By incrementing the search position by one, it supports overlapping matches. For non-overlapping matches, I can increment by the search substring length. I also handle empty search strings to prevent infinite iteration.

**Key concepts demonstrated:** Generators, lazy evaluation, string manipulation, `indexOf()`, overlapping matches, edge-case handling, and memory efficiency.
