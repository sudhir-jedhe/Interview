***sortFeatures.md***

### Here's a breakdown and explanation of your code snippets, and I will also present a slightly refined version for better performance and clarity

### 1. **`sortFeatures` Function**

This function sorts features based on how often they appear in a list of responses.

#### Code Explanation

1. **Input**:
   - `features`: An array of feature strings (e.g., "battery", "screen", etc.).
   - `responses`: An array of response strings that describe the features (e.g., product reviews or feedback).

2. **Logic**:
   - We start by initializing an array `counts` to store the occurrence of each feature in the responses.
   - For each response:
     - We split it into words and use a `Set` to avoid counting the same feature multiple times in the same response.
     - For each word in the response, we check if it contains any of the features (using `word.includes(features[i])`).
     - If a feature is found in the word, we increment its count.
   - Finally, we create a sorted version of the `features` array, sorting it based on the count of occurrences (from highest to lowest).

#### Example Usage

```javascript
function sortFeatures(features, responses) {
    const counts = new Array(features.length).fill(0);

    for (let response of responses) {
        const words = response.toLowerCase().split(' ');
        const seen = new Set();
        
        for (let word of words) {
            for (let i = 0; i < features.length; i++) {
                if (!seen.has(i) && word.includes(features[i])) {
                    counts[i]++;
                    seen.add(i);
                }
            }
        }
    }

    const sortedFeatures = features.slice(); // Create a copy of features array
    sortedFeatures.sort((a, b) => counts[features.indexOf(b)] - counts[features.indexOf(a)]);
    
    return sortedFeatures;
}

// Example usage:
const features = ["battery", "screen", "camera", "resolution", "software"];
const responses = [
    "Best in class battery life and performance",
    "Excellent screen and resolution",
    "Camera could be better, software needs improvement",
    "Battery life is decent, screen is great",
    "Great camera quality, software is smooth"
];

console.log(sortFeatures(features, responses));
// Output: ["battery", "screen", "software", "camera", "resolution"]
```

#### Improvements

- **Performance**: The `indexOf` calls inside the `sort` function can lead to inefficient sorting for large arrays since `indexOf` performs a linear search each time it's called. We can optimize by mapping the features to their counts ahead of time.
  
#### Optimized Version

```javascript
function sortFeatures(features, responses) {
    const counts = new Array(features.length).fill(0);
    const featureMap = new Map(features.map((feature, i) => [feature, i]));  // Map for fast lookup

    for (let response of responses) {
        const words = new Set(response.toLowerCase().split(' '));  // Set to avoid counting duplicates

        for (let word of words) {
            for (let feature of features) {
                if (word.includes(feature)) {
                    counts[featureMap.get(feature)]++;
                }
            }
        }
    }

    return features
        .slice()
        .sort((a, b) => counts[featureMap.get(b)] - counts[featureMap.get(a)]);
}
```

### 2. **`sortFeaturesByPopularity` Function**

This function sorts the features based on their popularity, i.e., how many responses mention them.

#### Code Explanation

1. **Input**:
   - `features`: An array of feature strings.
   - `responses`: An array of response strings.

2. **Logic**:
   - We create an object `featureCounts` to store how many times each feature appears in the responses.
   - Each response is split into individual words, and we use a `Set` to avoid counting the same feature multiple times within a single response.
   - For each unique word in the response, we check if it’s a valid feature and increment its count.
   - After counting, we sort the features based on the count (in descending order). If two features have the same count, they are sorted by their original index (in ascending order).

#### Example Usage

```javascript
function sortFeaturesByPopularity(features, responses) {
    const featureCounts = {};

    // Count occurrences of each feature in all responses
    for (const response of responses) {
        const words = response.split(' ');  // Split response into individual words
        const uniqueWords = new Set(words); // Remove duplicates using Set

        for (const word of uniqueWords) {
            if (features.includes(word)) {  // Check if the word is a valid feature
                featureCounts[word] = (featureCounts[word] || 0) + 1; // Increment count or initialize to 1
            }
        }
    }

    // Sort features based on count (descending) and original index (ascending)
    return features.sort((feature1, feature2) => {
        const count1 = featureCounts[feature1] || 0;
        const count2 = featureCounts[feature2] || 0;

        // Sort by descending count first
        if (count1 !== count2) {
            return count2 - count1;
        }

        // If counts are equal, sort by original index (ascending)
        return features.indexOf(feature1) - features.indexOf(feature2);
    });
}

// Examples
const features = ["cooler", "lock", "touch"];
const responses = [
  "i like cooler cooler",
  "lock touch cool",
  "locker like touch"
];

console.log(sortFeaturesByPopularity(features, responses));
// Output: ["touch", "cooler", "lock"]
```

#### **Optimized Version**

- Use a `Map` instead of a plain object for faster lookups in `featureCounts`.
- Avoid searching `features.indexOf(feature)` repeatedly by using the original order when sorting.

```javascript
function sortFeaturesByPopularity(features, responses) {
    const featureCounts = new Map();

    // Count occurrences of each feature in all responses
    for (const response of responses) {
        const words = new Set(response.split(' '));  // Use Set to remove duplicates

        for (const word of words) {
            if (features.includes(word)) {
                featureCounts.set(word, (featureCounts.get(word) || 0) + 1);
            }
        }
    }

    // Sort features based on count (descending) and original index (ascending)
    return features.slice().sort((feature1, feature2) => {
        const count1 = featureCounts.get(feature1) || 0;
        const count2 = featureCounts.get(feature2) || 0;

        if (count1 !== count2) {
            return count2 - count1;  // Sort by count descending
        }

        return features.indexOf(feature1) - features.indexOf(feature2); // Sort by original index ascending
    });
}
```

### Summary

- **`sortFeatures`**: Sorts based on feature occurrences in response text, handling duplicates in each response by using a `Set`.
- **`sortFeaturesByPopularity`**: Counts how often each feature appears across all responses and sorts based on those counts, using a `Map` for better performance.

Both functions ensure efficient sorting of features based on how popular or mentioned they are in responses.

# `sortFeatures.md`**&#x20;– Code Review, Optimized Solutions, and Interview Notes**

Your notes cover two related problems, but there are important differences between them:

- `sortFeatures` attempts substring matching: a feature can match part of a word.
- `sortFeaturesByPopularity` uses exact word matching: a word must equal a feature.

Both approaches have correctness and performance issues. The biggest issue is that the first implementation can count a feature more than once in one response, while the second implementation mutates the original `features` array.

## **1. Problems in the current implementations**

| Issue                   | Why it matters                                                                            |
| ----------------------- | ----------------------------------------------------------------------------------------- |
| `split(' ')`            | Multiple spaces can create empty tokens; punctuation remains attached to words.           |
| Case handling           | The first function lowercases responses but not features.                                 |
| Substring matching      | `word.includes(feature)` can match unintended words.                                      |
| Duplicate counting      | The first function's `seen` logic is applied per word, not consistently per response.     |
| `features.includes()`   | Linear lookup inside loops can be expensive.                                              |
| `indexOf()` inside sort | Repeated linear searches add unnecessary work.                                            |
| `features.sort()`       | Mutates the caller's original array.                                                      |
| Tie handling            | Modern JavaScript sort is stable, so original order can be preserved without `indexOf()`. |

**Important:** Your first optimized version removes the `seen` check but uses a `Set` of words. This prevents repeated identical words, but it does not prevent one feature from matching multiple different words in the same response.

For example, `"battery batteries"` can count `"battery"` twice.

## **2. Recommended solution – Exact feature matching**

Use this when a feature should count only when it appears as a complete word.

```javascript

function sortFeaturesByPopularity(features, responses) {
  const featureSet = new Set(
    features.map(feature => feature.toLowerCase())
  );

  const counts = new Map(
    features.map(feature => [feature, 0])
  );

  for (const response of responses) {
    const words = response.toLowerCase().match(/[a-z0-9]+/g) || [];
    const seen = new Set();

    for (const word of words) {
      if (featureSet.has(word) && !seen.has(word)) {
        counts.set(
          features.find(feature => feature.toLowerCase() === word),
          counts.get(features.find(feature => feature.toLowerCase() === word)) + 1
        );
        seen.add(word);
      }
    }
  }

  // Map each feature to its count once, then use stable sorting.
  return features
    .map((feature, index) => ({
      feature,
      index,
      count: counts.get(feature)
    }))
    .sort((a, b) => b.count - a.count || a.index - b.index)
    .map(item => item.feature);
}

```

The code above illustrates the logic, but its repeated `find()` calls can still be improved. Here is the cleaner implementation I recommend for production.

## **3. Best optimized implementation**

Recommended

```javascript

function sortFeaturesByPopularity(features, responses) {
  const normalizedFeatures = features.map(feature =>
    feature.toLowerCase()
  );

  const featureIndex = new Map(
    normalizedFeatures.map((feature, index) => [feature, index])
  );

  const counts = new Array(features.length).fill(0);

  for (const response of responses) {
    const words = response.toLowerCase().match(/[a-z0-9]+/g) || [];
    const seen = new Set();

    for (const word of words) {
      const index = featureIndex.get(word);

      if (index !== undefined && !seen.has(index)) {
        counts[index]++;
        seen.add(index);
      }
    }
  }

  return features
    .map((feature, index) => ({ feature, index, count: counts[index] }))
    .sort((a, b) => b.count - a.count || a.index - b.index)
    .map(item => item.feature);
}

const features = ["cooler", "lock", "touch"];

const responses = [
  "i like cooler cooler",
  "lock touch cool",
  "locker like touch"
];

console.log(sortFeaturesByPopularity(features, responses));
// ["touch", "cooler", "lock"]

```

**Why this version is better:**

1. `Map` provides efficient feature-to-index lookup.
2. `Set` ensures each feature counts at most once per response.
3. Punctuation is removed during tokenization.
4. Original feature order is retained when counts tie.
5. The original `features` array is not mutated.
6. Counts are stored in an array, avoiding repeated object or map lookups during sorting.

The implementation uses exact word matching. Therefore, `"locker"` does not count as `"lock"`.

## **4. Alternative – Preserve substring matching**

If the requirement is specifically to match a feature inside a word, use this approach instead.

For example, the feature `"lock"` should match `"locker"`.

```javascript

function sortFeatures(features, responses) {
  const normalizedFeatures = features.map(feature =>
    feature.toLowerCase()
  );

  const counts = new Array(features.length).fill(0);

  for (const response of responses) {
    const words = response.toLowerCase().split(/\s+/);

    for (let i = 0; i < normalizedFeatures.length; i++) {
      const feature = normalizedFeatures[i];

      // Count each feature at most once per response.
      if (words.some(word => word.includes(feature))) {
        counts[i]++;
      }
    }
  }

  return features
    .map((feature, index) => ({
      feature,
      index,
      count: counts[index]
    }))
    .sort((a, b) => b.count - a.count || a.index - b.index)
    .map(item => item.feature);
}

```

This retains the substring behavior of your original `sortFeatures` function while fixing duplicate counting and avoiding mutation.

### **Exact matching vs substring matching**

| Response text | Feature  | Exact matching | Substring matching |
| ------------- | -------- | -------------- | ------------------ |
| `locker`      | `lock`   | No             | Yes                |
| `lock`        | `lock`   | Yes            | Yes                |
| `touchscreen` | `screen` | No             | Yes                |
| `screen`      | `screen` | Yes            | Yes                |

Choose the matching rule based on the problem statement. In a product-review feature-ranking problem, exact matching is usually safer unless partial-word matching is explicitly required.

## **5. Dry run**

Input:

```javascript
const features = ["cooler", "lock", "touch"];

const responses = [
  "i like cooler cooler",
  "lock touch cool",
  "locker like touch"
];
```

Using exact matching:

| Response               | Matched features | Count changes       |
| ---------------------- | ---------------- | ------------------- |
| `i like cooler cooler` | cooler           | cooler = 1          |
| `lock touch cool`      | lock, touch      | lock = 1, touch = 1 |
| `locker like touch`    | touch            | touch = 2           |

Final counts:

**touch**

2

**cooler**

1

**lock**

1

Result:

```javascript
["touch", "cooler", "lock"]
```

`cooler` comes before `lock` because they have equal counts and `cooler` appeared first in the original feature list.

## **6. Time and space complexity**

Let:

- \\(R\\) = number of responses
- \\(W\\) = average number of words per response
- \\(F\\) = number of features
- \\(T\\) = total number of characters across all responses

| Approach                            | Time complexity                                                                                                 | Additional space |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------- | ---------------- |
| Nested feature/word matching        | \\(O(R \times W \times F)\\), excluding string comparison cost                                                  | \\(O(F+W)\\)     |
| Exact matching with `Map` and `Set` | Expected \\(O(T+F+R \times F\log F)\\) for the implementation with sorting                                      | \\(O(F+W)\\)     |
| Substring matching                  | Depends on text and feature lengths; approximately \\(O(R \times F \times T_r)\\) for response length \\(T_r\\) | \\(O(F+W)\\)     |

The exact-matching approach is generally more efficient because each word can be looked up directly in a `Map`, rather than checking every feature.

**Senior-level optimization:** If the feature list and responses are large, consider a trie or multi-pattern matching algorithm such as Aho–Corasick for substring searches. This can avoid scanning every feature independently for every response.

## **7. Real-world scenarios**

1. **Product reviews:** Rank battery, camera, display, and software features based on customer feedback.
2. **Customer support:** Identify the most frequently mentioned issues in support tickets.
3. **E-commerce analytics:** Rank product attributes based on review mentions.
4. **Survey analysis:** Find popular topics across thousands of survey responses.
5. **Application feedback:** Identify common requests and complaints from user feedback.

## **8. Important edge cases**

| Input condition                  | Expected behavior                                                                     |
| -------------------------------- | ------------------------------------------------------------------------------------- |
| Empty `features`                 | Return `[]`.                                                                          |
| Empty `responses`                | Return original feature order.                                                        |
| Feature never mentioned          | Its count remains `0`.                                                                |
| Repeated feature in one response | Count once.                                                                           |
| Different letter casing          | Match case-insensitively.                                                             |
| Punctuation                      | Exact-token implementation removes punctuation.                                       |
| Duplicate feature names          | Define whether duplicates are allowed; ideally reject duplicates after normalization. |
| Multi-word feature               | Requires a different tokenizer/matching strategy.                                     |

One additional production improvement: validate that `features` and `responses` are arrays of strings. Also, the recommended `Map` implementation assumes feature names are unique after converting to lowercase. Otherwise, two features such as `"Camera"` and `"camera"` collide.

## **9. Senior React / JavaScript interview questions**

**Interview practice**

0/12 revealed

1.Why use a Set for each response?

2.What is the difference between exact and substring matching?

3.Why is features.includes() inefficient inside nested loops?

4.Why should we use features.slice() or map() before sorting?

5.How do you preserve original order when counts are equal?

6.Why is index 0 a valid Map result?

7.What is the complexity of sorting F features?

8.How would you support multi-word features such as 'battery life'?

9.How would you process millions of responses?

10.How would you make the function Unicode-aware?

11.How would you test this function?

12.How would you avoid recounting responses when new feedback arrives?

Reveal all answers

## **10. Interview-ready explanation**

You can explain the solution like this:

> I would first normalize the feature names and response text to handle case-insensitive matching. Then I would maintain a frequency array or Map to store feature counts.
>
> For each response, I would tokenize the text and use a Set to ensure that each feature is counted only once per response. I would then sort a copy of the original feature list by descending frequency, using the original index to preserve the order when counts are equal.
>
> This avoids modifying the input and provides efficient feature lookup. If substring matching is required, I would use a different matching strategy rather than exact token lookup.

**Key interview takeaway:** Before optimizing this problem, clarify whether a feature should match an entire word or a substring. That decision changes the algorithm and its correctness.
