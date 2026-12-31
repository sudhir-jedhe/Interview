***wordBreak .md***

```js
Input:
s = "applepenapple";
words = ["apple", "pen"];

s = "catsandog";
words = ["cats", "dog", "sand", "and", "cat"]

Output:
true
false

```

```js

const wordBreak = (s, wordDict) => {
    // Initiate the start index to run the loop
    let start = 0;

    //Recursive functions
    return wordBreakRecursive(s, wordDict, start);
};



const wordBreakRecursive = (s, wordDict, start) =>{

    // Create a wordDic Set * not necessary we can use array itself
    let wordSet = new Set(wordDict);

    // Check for the start and s.length
    if(start == s.length) {
        return true
    }

    // run the loop from start + 1 because last index of previous recursive plus + 1 to move forward
    // ex - apple which ends at index 4 so to run the loop which should start at code which is index 5
    for(let end = start + 1; end <= s.length; end++) {

        // Check for substring exist in word Dic and also check for recursive return true where we pass end index which is start of recursive function
        if(wordSet.has(s.substring(start, end)) && wordBreakRecursive(s, wordDict, end)) {
            return true;
        }
    }

    // Return false if we did not find any match and recursive function return false
    return false;

}

```

```js

Input
console.log(wordBreak("applepenapple",["apple", "pen"]);

Output:
true

```

```js

const wordBreak = (s, wordDict) => {
    // Initiate the start index to run the loop
    let start = 0;

    // Create a memo array
    const memo = new Array(s.length);

    //Recursive functions
    return wordBreakRecursive(s, wordDict, start, memo);
};

const wordBreakRecursive = (s, wordDict, start, memo) => {

    // Create a wordDic Set * not necessary we can use array itself
    let wordSet = new Set(wordDict);

    // Check for memo value
    // If memo value exist than we can directly keep the recursive and return the value so that we don't need to repeat the recursive path where we already pass
    if(memo[start] !== undefined) {
        return memo[start];
    }

    // Check for the start and s.length
    if(start == s.length) {
        return true
    }

    // run the loop from start + 1 because last index of previous recursive plus + 1 to move forward
    // ex - apple which ends at index 4 so to run the loop which should start at code which is index 5 
    for(let end = start + 1; end <= s.length; end++) {

        // Check for substring exist in word Dic and also check for recursive return true where we pass end index which is start of recursive function
        if(wordSet.has(s.substring(start, end)) && wordBreakRecursive(s, wordDict, end, memo)) {
            return memo[start] = true;
        }
    }
 // Return the memo for start index if did not match
    return memo[start] = false;

}

```

```js


const wordBreak = (s, wordDict) => {
    // Create a wordSet for faster lookup
    const wordSet = new Set(wordDict);
    
    // Create a memo array
    const memo = new Array(s.length);

    // Recursive function call
    return wordBreakRecursive(s, wordSet, 0, memo);
};

const wordBreakRecursive = (s, wordSet, start, memo) => {
    // Check for memo value
    if (memo[start] !== undefined) {
        return memo[start];
    }

    // If start reaches the end of the string, return true
    if (start === s.length) {
        return true;
    }

    // Loop through possible substrings from start to end
    for (let end = start + 1; end <= s.length; end++) {
        // Check if substring exists in wordDict and recursively call for the rest of the string
        if (wordSet.has(s.substring(start, end)) && wordBreakRecursive(s, wordSet, end, memo)) {
            return memo[start] = true;
        }
    }

    // Memoize and return false if no valid segmentation is found
    return memo[start] = false;
};

// Test Cases
console.log(wordBreak("applepenapple", ["apple", "pen"]));  // true
console.log(wordBreak("catsandog", ["cats", "dog", "sand", "and", "cat"]));  // false
```

# **Word Break – JavaScript Interview Explanation**

The **Word Break** problem is a classic Dynamic Programming (DP) problem. It tests recursion, backtracking, memoization, string manipulation, and optimization.

Your final memoized implementation is correct. However, there are a few improvements worth understanding for a senior JavaScript interview.

## **1. Problem understanding**

Given a string `s` and a dictionary of valid words, determine whether the string can be segmented into one or more dictionary words.

**Example 1**

```javascript
s = "applepenapple";
wordDict = ["apple", "pen"];
```

**apple**

\+

**pen**

\+

**apple**

Output: true

**Example 2**

```javascript
s = "catsandog";
wordDict = ["cats", "dog", "sand", "and", "cat"];
```

Possible prefixes include `cats` and `cat`, but neither path can completely segment the remaining string.

Output: false

**Important:** Every character must be included in a valid dictionary word. We cannot leave unused characters.

## **2. Approach 1 – Recursion / Brute Force**

Your first implementation uses recursion to try every possible substring.

### **Code**

```javascript
function wordBreak(s, wordDict) {
    const wordSet = new Set(wordDict);

    function solve(start) {
        // Successfully segmented the entire string
        if (start === s.length) {
            return true;
        }

        for (let end = start + 1; end <= s.length; end++) {
            const word = s.substring(start, end);

            if (
                wordSet.has(word) &&
                solve(end)
            ) {
                return true;
            }
        }

        return false;
    }

    return solve(0);
}
```

### **How recursion works**

The important idea is that `start` represents the position from which we need to find the next dictionary word.

For example:

```javascript
s = "applepenapple";
wordDict = ["apple", "pen"];
```

The recursion proceeds as follows:

**solve(0)**

Remaining: `applepenapple`

**Match: apple**

Call `solve(5)`

**Match: pen**

Call `solve(8)`

**Match: apple**

Call `solve(13)`

start === s.length → true

### **Why do we use&#x20;**`end = start + 1`**?**

```javascript
for (let end = start + 1; end <= s.length; end++)
```

Because we need to generate non-empty substrings.

For example, when `start = 0`:

| start | end | substring |
| ----- | --- | --------- |
| 0     | 1   | a         |
| 0     | 2   | ap        |
| 0     | 3   | app       |
| 0     | 4   | appl      |
| 0     | 5   | apple     |

Remember that JavaScript's `substring(start, end)` excludes the ending index.

### **Base condition**

```javascript
if (start === s.length) {
    return true;
}
```

If `start` reaches the string length, all characters have been successfully segmented.

### **Complexity**

Let:

- `n` = length of the input string.
- `m` = number of words in the dictionary.

The recursive approach can explore exponentially many segmentation paths. A common upper bound is O(2ⁿ) recursive paths, with additional substring creation and Set lookup costs.

Auxiliary recursion stack: O(n).

**Problem:** The same positions can be evaluated repeatedly, resulting in redundant work.

## **3. Approach 2 – Recursion + Memoization (Top-Down DP)**

This is the optimized version of your solution.

Instead of recalculating whether a suffix can be segmented, store the result for each starting index.

### **Code**

```javascript
function wordBreak(s, wordDict) {
    const wordSet = new Set(wordDict);
    const memo = new Array(s.length + 1);

    function solve(start) {
        // Already calculated
        if (memo[start] !== undefined) {
            return memo[start];
        }

        // Entire string successfully segmented
        if (start === s.length) {
            return true;
        }

        for (let end = start + 1; end <= s.length; end++) {
            const word = s.substring(start, end);

            if (
                wordSet.has(word) &&
                solve(end)
            ) {
                return memo[start] = true;
            }
        }

        return memo[start] = false;
    }

    return solve(0);
}
```

### **Why use memoization?**

Consider:

```javascript
s = "catsanddog";

wordDict = [
    "cat",
    "cats",
    "and",
    "sand",
    "dog"
];
```

There are two possible segmentation paths:

```plaintext
cat + sand + dog
cats + and + dog
```

Both paths eventually need to determine whether the suffix starting at index 7 (`dog`) can be segmented.

Without memoization, the same suffix may be processed multiple times.

With memoization:

```javascript
memo[7] = true;
```

The next time we reach index 7, we directly return the cached result.

### **Memo array example**

For:

```javascript
s = "applepenapple";
```

The relevant recursive states are:

| Index | Remaining string | Result |
| ----- | ---------------- | ------ |
| 0     | applepenapple    | true   |
| 5     | penapple         | true   |
| 8     | apple            | true   |
| 13    | empty string     | true   |

We store results by starting index rather than storing every substring.

### **Why initialize memo with&#x20;**`s.length + 1`**?**

```javascript
const memo = new Array(s.length + 1);
```

Because we also have the base state at `start === s.length`.

Your original `new Array(s.length)` works because the base case is checked before memo access. However, `s.length + 1` makes the state representation more complete.

### **Complexity**

For the common analysis that treats substring creation and hashing as O(1):

- Time: O(n²).
- Space: O(n + dictionary storage).

More precisely, JavaScript substring creation and string hashing can have costs depending on the engine and string length. A conservative bound for constructing and checking all candidate substrings can be higher than O(n²).

## **4. Approach 3 – Bottom-Up Dynamic Programming**

Instead of recursion, we can solve the problem iteratively using a DP array.

Define:

`dp[i] = true` if the first `i` characters of the string can be segmented into dictionary words.

### **Code**

```javascript
function wordBreak(s, wordDict) {
    const wordSet = new Set(wordDict);
    const n = s.length;

    const dp = new Array(n + 1).fill(false);

    // Empty string can always be segmented
    dp[0] = true;

    for (let i = 1; i <= n; i++) {
        for (let j = 0; j < i; j++) {

            const word = s.substring(j, i);

            if (dp[j] && wordSet.has(word)) {
                dp[i] = true;
                break;
            }
        }
    }

    return dp[n];
}
```

### **Dry run**

Input:

```javascript
s = "applepenapple";
wordDict = ["apple", "pen"];
```

We start with:

```javascript
dp = [
    true, false, false, false, false,
    false, false, false, false, false,
    false, false, false, false
];
```

As we process the string:

- At index 5, `"apple"` is found and `dp[0]` is true. Therefore, `dp[5] = true`.
- At index 8, `"pen"` is found and `dp[5]` is true. Therefore, `dp[8] = true`.
- At index 13, `"apple"` is found and `dp[8]` is true. Therefore, `dp[13] = true`.

**DP array – important positions**

Index

0

5

8

13

**DP value**

true

true

true

true

All other positions remain false for this example.

Final result:

```javascript
dp[s.length]; // true
```

### **Why does this work?**

For a position `i`, we try every earlier position `j`.

If:

1. The prefix ending at `j` can be segmented (`dp[j] === true`).
2. The substring from `j` to `i` exists in the dictionary.

Then the prefix ending at `i` can also be segmented.

### **Complexity**

| Complexity | Value                     |
| ---------- | ------------------------- |
| Time       | O(n²) candidate checks    |
| Space      | O(n + dictionary storage) |

As with memoization, actual string creation and hashing costs can increase the practical time.

## **5. Approach 4 – DP optimized using maximum dictionary word length**

In the previous DP solution, we check every possible substring.

But suppose our dictionary contains only:

```javascript
["apple", "pen", "cat"]
```

The longest dictionary word has length 5.

There is no reason to check substrings longer than 5 characters.

### **Code**

```javascript
function wordBreak(s, wordDict) {
    const wordSet = new Set(wordDict);

    const maxWordLength = Math.max(
        0,
        ...wordDict.map(word => word.length)
    );

    const n = s.length;
    const dp = new Array(n + 1).fill(false);

    dp[0] = true;

    for (let i = 1; i <= n; i++) {

        const start = Math.max(
            0,
            i - maxWordLength
        );

        for (let j = start; j < i; j++) {

            if (
                dp[j] &&
                wordSet.has(s.substring(j, i))
            ) {
                dp[i] = true;
                break;
            }
        }
    }

    return dp[n];
}
```

### **Complexity**

Let `L` be the maximum dictionary word length.

- Time: O(n × L) candidate checks.
- Space: O(n + dictionary storage).

This can be much faster when the dictionary words are relatively short compared with the input string.

## **6. Approach 5 – Breadth-First Search (BFS)**

We can also view Word Break as a graph problem.

- Each index represents a node.
- An edge from index `i` to index `j` exists if `s.substring(i, j)` is a dictionary word.
- We need to determine whether index `n` is reachable from index `0`.

### **Code**

```javascript
function wordBreak(s, wordDict) {
    const wordSet = new Set(wordDict);
    const visited = new Set();
    const queue = [0];

    let head = 0;

    while (head < queue.length) {
        const start = queue[head++];

        if (start === s.length) {
            return true;
        }

        if (visited.has(start)) {
            continue;
        }

        visited.add(start);

        for (let end = start + 1; end <= s.length; end++) {
            const word = s.substring(start, end);

            if (wordSet.has(word) && !visited.has(end)) {
                queue.push(end);
            }
        }
    }

    return false;
}
```

### **Example**

For:

```javascript
s = "applepenapple";
wordDict = ["apple", "pen"];
```

The graph contains these reachable positions:

```plaintext
0 → 5 → 8 → 13
```

Since position 13 is reachable, the answer is `true`.

### **Complexity**

- Time: O(n²) candidate checks, ignoring substring and hashing costs.
- Space: O(n) for the queue and visited set, excluding the dictionary.

**When to use BFS:** It is a useful alternative when you want to think about segmentation as reachability in a graph. For this problem, DP is usually easier to explain and implement.

## **7. Comparison of all approaches**

| Approach                | Time complexity\*      | Auxiliary space |
| ----------------------- | ---------------------- | --------------- |
| Recursion               | Exponential worst case | O(n) stack      |
| Memoization             | O(n²)                  | O(n)            |
| Bottom-up DP            | O(n²)                  | O(n)            |
| DP with max word length | O(n × L)               | O(n)            |
| BFS                     | O(n²)                  | O(n)            |

\*These are candidate-substring operation bounds under typical constant-time lookup assumptions. String construction and hashing may add costs.

**My recommendation:** Use top-down memoization or bottom-up DP in an interview. Bottom-up DP is particularly straightforward to explain because every state depends on previously computed states.

## **8. Improvements to your original implementation**

Your final version is the best of the three versions you shared, but there are two important improvements.

### **Improvement 1: Create the Set only once**

In your first two implementations, you have:

```javascript
const wordBreakRecursive = (s, wordDict, start, memo) => {
    let wordSet = new Set(wordDict);
};
```

This creates a new Set on every recursive call.

Instead, create it once in the main function and pass it to the recursive function:

```javascript
const wordSet = new Set(wordDict);
return wordBreakRecursive(s, wordSet, 0, memo);
```

### **Improvement 2: Avoid deep recursion for large strings**

Memoization prevents repeated calculations, but it does not eliminate recursion depth.

For very long strings, recursive calls can exceed the JavaScript call stack limit.

For production code handling potentially large input, bottom-up DP is generally safer.

## **9. Important edge cases**

```javascript
// 1. Normal successful segmentation
console.log(wordBreak("applepenapple", ["apple", "pen"]));
// true

// 2. Impossible segmentation
console.log(wordBreak("catsandog", [
    "cats", "dog", "sand", "and", "cat"
]));
// false

// 3. Empty string
console.log(wordBreak("", ["apple", "pen"]));
// true

// 4. Entire string is one dictionary word
console.log(wordBreak("javascript", ["javascript"]));
// true

// 5. No matching dictionary words
console.log(wordBreak("hello", ["world", "apple"]));
// false

// 6. Multiple possible segmentations
console.log(wordBreak("catsanddog", [
    "cat", "cats", "and", "sand", "dog"
]));
// true

// 7. Repeated characters
console.log(wordBreak("aaaaaaa", ["a", "aa"]));
// true

// 8. Empty dictionary
console.log(wordBreak("hello", []));
// false
```

Note: Returning `true` for an empty input string follows the conventional DP definition: the empty string can be segmented using zero words.

## **10. Advanced senior-level interview follow-up questions**

These are useful extensions to practise:

1. How would you return the actual words instead of only `true` or `false`?
2. How would you return all possible valid segmentations?
3. How would you optimize Word Break using a Trie?
4. What is the difference between Word Break I and Word Break II?
5. How would you handle case-insensitive dictionary matching?
6. How would you handle Unicode strings?
7. Why can memoization still cause stack overflow?
8. How would you solve this problem if the dictionary contains millions of words?
9. How would you implement Word Break without using `substring()`?
10. How would you handle dynamic dictionary updates?

**One important distinction:** Word Break I asks whether a valid segmentation exists. Word Break II asks you to return all valid segmentations, which is a more complex problem because there may be exponentially many answers.

# **Word Break – 10 Advanced Senior JavaScript Interview Questions**

We'll use this example throughout:

```javascript
const s = "catsanddog";

const wordDict = [
    "cat",
    "cats",
    "and",
    "sand",
    "dog"
];
```

There are two valid segmentations:

```plaintext
cat + sand + dog
cats + and + dog
```

## **1. How would you return the actual words instead of only&#x20;**`true`**&#x20;or&#x20;**`false`**?**

Instead of returning a boolean, we can store the words used to reach each position.

### **Approach: Top-down DP with memoization**

```javascript
function wordBreakWords(s, wordDict) {
    const wordSet = new Set(wordDict);
    const memo = new Map();

    function solve(start) {
        if (start === s.length) {
            return [];
        }

        if (memo.has(start)) {
            return memo.get(start);
        }

        for (let end = start + 1; end <= s.length; end++) {
            const word = s.slice(start, end);

            if (wordSet.has(word)) {
                const remaining = solve(end);

                if (remaining !== null) {
                    const result = [word, ...remaining];

                    memo.set(start, result);

                    return result;
                }
            }
        }

        memo.set(start, null);

        return null;
    }

    return solve(0);
}
```

Usage:

```javascript
console.log(
    wordBreakWords("catsanddog", [
        "cat", "cats", "and", "sand", "dog"
    ])
);
```

Output:

```javascript
["cat", "sand", "dog"]
```

Another valid answer is:

```javascript
["cats", "and", "dog"]
```

The algorithm returns the first valid segmentation it discovers.

### **Important concept**

Why do we use `null` instead of `[]` for failure?

- means successful segmentation of the empty remaining string.
- `null` means no valid segmentation exists.

This distinction is important for the base case.

**Complexity:** O(n²) candidate substring checks under typical constant-time lookup assumptions, plus the cost of constructing returned arrays and strings. Memoization stores results for up to O(n) starting positions.

## **2. How would you return all possible valid segmentations?**

This is Word Break II.

Instead of stopping at the first valid segmentation, explore every valid dictionary word and collect every successful result.

### **Implementation – Recursive DP with memoization**

```javascript
function wordBreakAll(s, wordDict) {
    const wordSet = new Set(wordDict);
    const memo = new Map();

    function solve(start) {
        if (start === s.length) {
            return [[]];
        }

        if (memo.has(start)) {
            return memo.get(start);
        }

        const results = [];

        for (let end = start + 1; end <= s.length; end++) {
            const word = s.slice(start, end);

            if (wordSet.has(word)) {
                const remainingResults = solve(end);

                for (const remaining of remainingResults) {
                    results.push([
                        word,
                        ...remaining
                    ]);
                }
            }
        }

        memo.set(start, results);

        return results;
    }

    return solve(0).map(words => words.join(" "));
}
```

Usage:

```javascript
console.log(
    wordBreakAll("catsanddog", [
        "cat", "cats", "and", "sand", "dog"
    ])
);
```

Output:

```javascript
[
    "cat sand dog",
    "cats and dog"
]
```

### **How does recursion work?**

**Segmentation decision tree**

**catsanddog**

**cat**

sand + dog

cat sand dog

**cats**

and + dog

cats and dog

### **Why return&#x20;**`[[]]`**&#x20;at the base case?**

```javascript
if (start === s.length) {
    return [[]];
}
```

This represents one valid way to segment an empty suffix: using zero additional words.

It allows the previous recursive call to append its current word.

If we returned `[]`, the previous call would have no successful result to combine.

### **Complexity**

Let `R` be the number of valid segmentations.

The number of answers can be exponential in the input length. For example, with repeated `a` characters and a dictionary containing `a`, `aa`, `aaa`, and so on, many segmentations are possible.

Therefore, no algorithm can return all answers in polynomial time in general.

The output itself can be exponentially large.

**Interview takeaway:** Memoization avoids recomputing suffixes, but it cannot eliminate the cost of generating all possible answers.

## **3. How would you optimize Word Break using a Trie?**

A Trie is a tree-based data structure used for efficient prefix searching.

Instead of generating every possible substring and checking it in a Set, we traverse the Trie character by character.

### **Step 1: Build a Trie**

```javascript
function buildTrie(words) {
    const root = {
        children: new Map(),
        isEnd: false
    };

    for (const word of words) {
        let node = root;

        for (const char of word) {
            if (!node.children.has(char)) {
                node.children.set(char, {
                    children: new Map(),
                    isEnd: false
                });
            }

            node = node.children.get(char);
        }

        node.isEnd = true;
    }

    return root;
}
```

### **Step 2: Use Trie with DP**

```javascript
function wordBreakTrie(s, wordDict) {
    const root = buildTrie(wordDict);
    const n = s.length;

    const dp = new Array(n + 1).fill(false);
    dp[0] = true;

    for (let i = 0; i < n; i++) {
        if (!dp[i]) continue;

        let node = root;

        for (let j = i; j < n; j++) {
            const char = s[j];

            if (!node.children.has(char)) {
                break;
            }

            node = node.children.get(char);

            if (node.isEnd) {
                dp[j + 1] = true;
            }
        }
    }

    return dp[n];
}
```

Usage:

```javascript
console.log(
    wordBreakTrie("catsanddog", [
        "cat", "cats", "and", "sand", "dog"
    ])
); // true
```

### **How does it work?**

Suppose:

```javascript
s = "catsanddog";
```

The Trie contains:

**Simplified Trie**

Root

c → a → t\*

c → a → t → s\*

s → a → n → d\*

a → n → d\*

d → o → g\*

\* indicates the end of a dictionary word. Shared prefixes are represented by shared Trie nodes in an actual Trie.

The algorithm:

1. Starts at index 0 because `dp[0]` is true.
2. Traverses the Trie and discovers `cat` and `cats`.
3. Marks the corresponding ending positions as reachable.
4. Continues searching from reachable positions.
5. Eventually reaches the end of the string.

### **Complexity**

Let:

- `n` = input string length.
- `L` = maximum dictionary word length.
- `D` = total number of characters across dictionary words.

| Operation    | Complexity    |
| ------------ | ------------- |
| Build Trie   | O(D) expected |
| DP traversal | O(n × L)      |
| Trie storage | O(D)          |
| DP storage   | O(n)          |

The Trie is particularly useful when many dictionary words share prefixes.

## **4. What is the difference between Word Break I and Word Break II?**

Both problems use the same dictionary segmentation concept, but their expected outputs differ.

| Feature           | Word Break I                 | Word Break II                 |
| ----------------- | ---------------------------- | ----------------------------- |
| Goal              | Check if segmentation exists | Find every valid segmentation |
| Return type       | Boolean                      | Array of strings              |
| Main techniques   | DP, memoization, BFS         | Backtracking + memoization    |
| Early termination | Yes                          | No                            |
| Output size       | One boolean                  | Potentially exponential       |

### **Word Break I**

```javascript
wordBreak(
    "catsanddog",
    ["cat", "cats", "and", "sand", "dog"]
);
```

Output:

```javascript
true
```

### **Word Break II**

```javascript
wordBreakAll(
    "catsanddog",
    ["cat", "cats", "and", "sand", "dog"]
);
```

Output:

```javascript
[
    "cat sand dog",
    "cats and dog"
]
```

**Interview takeaway:** Word Break I needs to find one successful path. Word Break II must explore all successful paths and collect their results.

## **5. How would you handle case-insensitive dictionary matching?**

JavaScript string comparisons are case-sensitive by default.

For example:

```javascript
console.log("Apple" === "apple");
// false
```

We can normalize both the input string and dictionary words before processing.

### **Implementation**

```javascript
function wordBreakCaseInsensitive(s, wordDict) {
    const normalizedString = s.toLowerCase();

    const wordSet = new Set(
        wordDict.map(word => word.toLowerCase())
    );

    const n = normalizedString.length;

    const dp = new Array(n + 1).fill(false);
    dp[0] = true;

    for (let i = 1; i <= n; i++) {
        for (let j = 0; j < i; j++) {
            if (
                dp[j] &&
                wordSet.has(normalizedString.slice(j, i))
            ) {
                dp[i] = true;
                break;
            }
        }
    }

    return dp[n];
}
```

Usage:

```javascript
console.log(
    wordBreakCaseInsensitive(
        "ApplePenApple",
        ["apple", "pen"]
    )
); // true
```

### **Important considerations**

- `toLowerCase()` performs case conversion, but it is not a complete solution for every language's case-folding rules.
- `toLocaleLowerCase()` can be useful when matching according to a particular locale.
- Unicode normalization may also be necessary.

For example, visually identical accented characters can have different Unicode representations.

```javascript
const a = "\u00E9";
const b = "e\u0301";

console.log(a === b); // false

console.log(
    a.normalize("NFC") === b.normalize("NFC")
); // true
```

For robust international text matching, normalize both the dictionary and input consistently, and choose case handling based on the language requirements.

## **6. How would you handle Unicode strings?**

JavaScript strings use UTF-16 internally. This means a character can occupy one or two UTF-16 code units.

For example:

```javascript
const s = "😀";

console.log(s.length);        // 2
console.log(Array.from(s).length); // 1
```

If we use `s.length` and `s[i]`, we may split a Unicode character into separate surrogate halves.

### **Solution: Use&#x20;**`Array.from()`

`Array.from()` iterates by Unicode code points.

```javascript
function wordBreakUnicode(s, wordDict) {
    const chars = Array.from(s);

    const wordSet = new Set(
        wordDict.map(word =>
            Array.from(word).join("")
        )
    );

    const n = chars.length;
    const dp = new Array(n + 1).fill(false);

    dp[0] = true;

    for (let i = 1; i <= n; i++) {
        for (let j = 0; j < i; j++) {
            if (!dp[j]) continue;

            const word = chars.slice(j, i).join("");

            if (wordSet.has(word)) {
                dp[i] = true;
                break;
            }
        }
    }

    return dp[n];
}
```

Example:

```javascript
console.log(
    wordBreakUnicode(
        "😀hello😀",
        ["😀", "hello"]
    )
); // true
```

### **What about visually combined characters?**

A user-perceived character (grapheme cluster) can contain multiple Unicode code points.

For example, an accented character can be represented as:

- One precomposed code point.
- A base character followed by a combining mark.

Normalize the input and dictionary consistently:

```javascript
const normalized = s.normalize("NFC");
```

For grapheme-level segmentation, use `Intl.Segmenter`:

```javascript
const segmenter = new Intl.Segmenter("en", {
    granularity: "grapheme"
});

const characters = Array.from(
    segmenter.segment("hello")
).map(item => item.segment);
```

**Senior-level takeaway:** Choose the correct unit of indexing: UTF-16 code units, Unicode code points, or grapheme clusters. They are not interchangeable.

## **7. Why can memoization still cause stack overflow?**

Memoization prevents repeated calculations, but it does not necessarily reduce recursion depth.

Consider:

```javascript
const s = "aaaaaaaaaa";

const wordDict = ["a"];
```

The recursive calls look like this:

```plaintext
solve(0)
  → solve(1)
    → solve(2)
      → solve(3)
        → solve(4)
          → ...
```

If the string has 100,000 characters and each character is a valid word, the recursive function may need approximately 100,000 nested calls.

Even though every state is calculated only once, the call stack can become too deep.

### **Important distinction**

| Optimization  | What it solves                         |
| ------------- | -------------------------------------- |
| Memoization   | Repeated calculations                  |
| Bottom-up DP  | Recursive call-stack dependency        |
| Trie          | Unnecessary substring candidate checks |
| Iterative BFS | Recursive traversal depth              |

### **Recommended solution**

Use bottom-up DP:

```javascript
function wordBreak(s, wordDict) {
    const wordSet = new Set(wordDict);
    const dp = new Array(s.length + 1).fill(false);

    dp[0] = true;

    for (let i = 1; i <= s.length; i++) {
        for (let j = 0; j < i; j++) {
            if (
                dp[j] &&
                wordSet.has(s.slice(j, i))
            ) {
                dp[i] = true;
                break;
            }
        }
    }

    return dp[s.length];
}
```

This avoids recursive calls entirely.

## **8. How would you solve this problem if the dictionary contains millions of words?**

A dictionary containing millions of words introduces performance and memory concerns.

A normal Set can still provide efficient average lookup, but we should avoid unnecessary substring generation and excessive memory usage.

### **Approach A: Trie**

Build a Trie once and use it to find valid prefixes.

Benefits:

- Prefix sharing.
- Stops searching as soon as a prefix does not exist.
- Avoids constructing every candidate substring.
- Useful for repeated Word Break queries using the same dictionary.

### **Approach B: Maximum word length optimization**

If the longest dictionary word has 20 characters, there is no need to examine substrings longer than 20 characters.

```javascript
function wordBreak(s, wordDict) {
    const wordSet = new Set(wordDict);

    let maxLength = 0;

    for (const word of wordDict) {
        maxLength = Math.max(maxLength, word.length);
    }

    const dp = new Array(s.length + 1).fill(false);

    dp[0] = true;

    for (let i = 1; i <= s.length; i++) {
        const minStart = Math.max(0, i - maxLength);

        for (let j = minStart; j < i; j++) {
            if (
                dp[j] &&
                wordSet.has(s.slice(j, i))
            ) {
                dp[i] = true;
                break;
            }
        }
    }

    return dp[s.length];
}
```

This avoids scanning excessively long candidate words.

### **Approach C: Aho-Corasick algorithm**

For advanced interviews, another option is the Aho-Corasick string-matching algorithm.

It builds a multi-pattern matching automaton from the dictionary and can find occurrences of many dictionary words in a text in one scan.

After identifying word occurrences, use DP to determine whether those occurrences form a valid segmentation from index 0 to the end.

For a fixed dictionary, this can be useful when processing many strings.

### **Comparison**

| Technique            | Best use                                 |
| -------------------- | ---------------------------------------- |
| Set + DP             | Moderate dictionary size                 |
| Trie + DP            | Many shared prefixes                     |
| Max word length + DP | Short dictionary words                   |
| Aho-Corasick + DP    | Many patterns and repeated text searches |

**Important production considerations:**

- Store a shared Trie rather than rebuilding it for every request.
- Avoid downloading the entire dictionary to the browser if it is extremely large.
- Consider server-side matching.
- Measure memory consumption as well as execution time.
- Cache results for repeated input strings when appropriate.

## **9. How would you implement Word Break without using&#x20;**`substring()`**?**

We can use a Trie and traverse characters directly.

This avoids creating candidate substring strings during dictionary matching.

### **Implementation**

```javascript
function wordBreakWithoutSubstring(s, wordDict) {
    const root = {
        children: new Map(),
        isEnd: false
    };

    // Build Trie
    for (const word of wordDict) {
        let node = root;

        for (const char of word) {
            if (!node.children.has(char)) {
                node.children.set(char, {
                    children: new Map(),
                    isEnd: false
                });
            }

            node = node.children.get(char);
        }

        node.isEnd = true;
    }

    // DP
    const dp = new Array(s.length + 1).fill(false);

    dp[0] = true;

    for (let i = 0; i < s.length; i++) {
        if (!dp[i]) continue;

        let node = root;

        for (let j = i; j < s.length; j++) {
            const char = s[j];

            if (!node.children.has(char)) {
                break;
            }

            node = node.children.get(char);

            if (node.isEnd) {
                dp[j + 1] = true;
            }
        }
    }

    return dp[s.length];
}
```

Usage:

```javascript
console.log(
    wordBreakWithoutSubstring(
        "applepenapple",
        ["apple", "pen"]
    )
); // true
```

### **Why is this useful?**

The normal approach repeatedly creates candidate strings:

```javascript
const word = s.slice(start, end);
```

The Trie approach checks characters directly:

```javascript
node = node.children.get(char);
```

This reduces temporary string allocation during matching.

**Complexity:**

- Trie construction: O(D).
- Matching: O(n × L).
- Auxiliary space: O(D + n).

Here, `D` is total dictionary characters and `L` is maximum word length.

Note that this implementation uses UTF-16 indexing, just like ordinary `s[i]`. For Unicode code-point correctness, convert the input into `Array.from(s)` and use those code points for traversal.

## **10. How would you handle dynamic dictionary updates?**

Imagine an application where users can add or remove valid words while the application is running.

For example:

```javascript
const dictionary = new Set([
    "apple",
    "pen"
]);
```

Initially:

```javascript
wordBreak("applepen", dictionary); // true
wordBreak("applecat", dictionary); // false
```

Now add a new word:

```javascript
dictionary.add("cat");
```

The dictionary has changed, so a new query should use the updated words.

### **Approach A: Use Set for dynamic updates**

```javascript
class WordBreakDictionary {
    constructor(words = []) {
        this.words = new Set(words);
    }

    addWord(word) {
        this.words.add(word);
    }

    removeWord(word) {
        this.words.delete(word);
    }

    canBreak(s) {
        const maxLength = Math.max(
            0,
            ...Array.from(this.words, word => word.length)
        );

        const dp = new Array(s.length + 1).fill(false);

        dp[0] = true;

        for (let i = 1; i <= s.length; i++) {
            for (
                let j = Math.max(0, i - maxLength);
                j < i;
                j++
            ) {
                if (
                    dp[j] &&
                    this.words.has(s.slice(j, i))
                ) {
                    dp[i] = true;
                    break;
                }
            }
        }

        return dp[s.length];
    }
}
```

Usage:

```javascript
const dictionary = new WordBreakDictionary([
    "apple",
    "pen"
]);

console.log(dictionary.canBreak("applepen"));
// true

dictionary.addWord("cat");

console.log(dictionary.canBreak("applecat"));
// true

dictionary.removeWord("cat");

console.log(dictionary.canBreak("applecat"));
// false
```

### **Approach B: Dynamic Trie**

For a large dictionary, a Trie supports insertion without rebuilding the entire structure.

Insertion:

```javascript
function insertWord(root, word) {
    let node = root;

    for (const char of word) {
        if (!node.children.has(char)) {
            node.children.set(char, {
                children: new Map(),
                isEnd: false
            });
        }

        node = node.children.get(char);
    }

    node.isEnd = true;
}
```

Removal can mark the terminal node as `false`.

```javascript
function removeWord(root, word) {
    let node = root;

    for (const char of word) {
        if (!node.children.has(char)) {
            return;
        }

        node = node.children.get(char);
    }

    node.isEnd = false;
}
```

This is a logical removal. Unused Trie nodes can optionally be pruned to reclaim memory.

### **Important issue: Memoization invalidation**

Suppose we have:

```javascript
memo[0] = false;
```

Then we add a new dictionary word that makes the string segmentable.

The old memo result is now stale.

A practical solution is to maintain a dictionary version:

```javascript
this.version++;
```

Cache entries should include the version, or be cleared when the dictionary changes.

For example:

```javascript
this.cache.clear();
```

For Word Break II, cached segmentation results must also be invalidated after dictionary updates.

## **Final senior interview comparison**

| Question | Main concept                              |
| -------- | ----------------------------------------- |
| 1        | Return one valid segmentation             |
| 2        | Return all segmentations                  |
| 3        | Trie + DP                                 |
| 4        | Word Break I vs II                        |
| 5        | Case normalization                        |
| 6        | Unicode and UTF-16                        |
| 7        | Recursion stack limitations               |
| 8        | Large dictionary optimization             |
| 9        | Avoid substring allocation                |
| 10       | Dynamic dictionary and cache invalidation |

### **What I recommend mastering**

For a senior React/JavaScript developer interview, focus especially on:

1. **Top-down vs bottom-up DP:** Know when recursion becomes unsafe.
2. **Word Break II:** Understand why all possible outputs can be exponential.
3. **Trie:** Know how prefix matching reduces unnecessary candidate checks.
4. **Unicode:** Understand why JavaScript string length is not always the number of characters.
5. **Cache invalidation:** Understand why changing the dictionary makes previous DP results potentially incorrect.

These five topics demonstrate algorithmic knowledge as well as practical JavaScript engineering judgment.
