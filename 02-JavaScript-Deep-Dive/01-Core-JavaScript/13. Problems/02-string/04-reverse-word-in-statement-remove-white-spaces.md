# **Reverse Word in Statement & Remove White Spaces**

**File:** `reverse_word_in_statement_remove_white_spaces.md`

## **1. Problem Statement**

Given a string containing multiple words and extra whitespace, reverse the order of words and remove unnecessary whitespace.

**Important:** Reverse the word order, not the characters inside each word.

### **Examples**

| Input                          | Output                    |
| ------------------------------ | ------------------------- |
| `"Hello World"`                | `"World Hello"`           |
| `"  JavaScript   is awesome "` | `"awesome is JavaScript"` |
| `"React Developer"`            | `"Developer React"`       |
| `"Hello"`                      | `"Hello"`                 |
| `"   "`                        | `""`                      |

## **2. Brute Force Approach**

Use `trim()`, `split()`, `reverse()` and `join()`.

```javascript
const reverseWordOrder = (sentence) => {
  return sentence.trim().split(/\s+/).reverse().join(" ");
};

console.log(reverseWordOrder("  JavaScript   is awesome "));
// "awesome is JavaScript"
```

**Explanation:**

1. `trim()` removes leading and trailing whitespace.
2. `split(/\s+/)` splits using one or more whitespace characters.
3. `reverse()` reverses the word order.
4. `join(" ")` joins words using a single space.

**Complexity:**

- Time: O(N)
- Space: O(N)

## **3. Optimized Approach – Two Pointers**

We can avoid using `split()` and `reverse()` by traversing the string from right to left.

```javascript
const reverseWordOrder = (sentence) => {
  let reversedSentence = "";
  let wordEndIndex = sentence.length - 1;

  while (wordEndIndex >= 0) {
    // Skip whitespace
    while (wordEndIndex >= 0 && /\s/.test(sentence[wordEndIndex])) {
      wordEndIndex--;
    }

    if (wordEndIndex < 0) break;

    // Find the beginning of the word
    let wordStartIndex = wordEndIndex;

    while (wordStartIndex >= 0 && !/\s/.test(sentence[wordStartIndex])) {
      wordStartIndex--;
    }

    // Add word to reversedSentence
    if (reversedSentence.length > 0) {
      reversedSentence += " ";
    }

    reversedSentence += sentence.slice(wordStartIndex + 1, wordEndIndex + 1);

    wordEndIndex = wordStartIndex;
  }

  return reversedSentence;
};

console.log(reverseWordOrder("  JavaScript   is awesome "));
// "awesome is JavaScript"
```

**Complexity:**

- Time: O(N) traversal, excluding potential string-concatenation implementation costs.
- Space: O(N) for the output string.
- No additional word array.

## **4. Step-by-Step Dry Run**

Input:

```javascript
"  JavaScript   is awesome ";
```

Traversal from right to left:

| Step | Operation            | Result                |
| ---- | -------------------- | --------------------- |
| 1    | Skip trailing spaces |                       |
| 2    | Extract `awesome`    | awesome               |
| 3    | Skip spaces          | awesome               |
| 4    | Extract `is`         | awesome is            |
| 5    | Skip spaces          | awesome is            |
| 6    | Extract `JavaScript` | awesome is JavaScript |

Final output:

```javascript
"awesome is JavaScript";
```

## **5. Edge Cases**

| Input                | Expected output |
| -------------------- | --------------- |
| `""`                 | `""`            |
| `" "`                | `""`            |
| `"Hello"`            | `"Hello"`       |
| `"Hello World"`      | `"World Hello"` |
| `"  Hello  World  "` | `"World Hello"` |
| `"a b c"`            | `"c b a"`       |
| `"Hello\nWorld"`     | `"World Hello"` |
| `"Hello\tWorld"`     | `"World Hello"` |

## **6. Alternative Problem: Reverse Characters Inside Each Word**

Be careful: this is a different problem.

```javascript
const reverseEachWord = (sentence) => {
  return sentence
    .split(" ")
    .map((word) => word.split("").reverse().join(""))
    .join(" ");
};

console.log(reverseEachWord("Hello World"));
// "olleH dlroW"
```

## **7. Senior Interview Follow-up Questions**

1. Reverse words without using `reverse()`.
2. Reverse words without using `split()`.
3. Reverse words in-place using a character array.
4. Remove extra spaces without using `trim()`.
5. Preserve punctuation while reversing words.
6. Handle Unicode characters and emojis.
7. Reverse only words with an even number of characters.
8. Reverse word order while preserving the original whitespace positions.
9. Find the longest word after reversing the statement.
10. Implement the solution using a stack.

## **8. Complexity Comparison**

| Approach                 | Time   | Space          |
| ------------------------ | ------ | -------------- |
| Split + Reverse + Join   | O(N)   | O(N)           |
| Right-to-left traversal  | O(N)\* | O(N) output    |
| In-place character array | O(N)   | O(1) auxiliary |

_Assuming efficient output construction._

**Interview recommendation:** Start with `split + reverse + join` to demonstrate correctness. Then implement the two-pointer approach to demonstrate string traversal skills.
