# **Run Length Encoding (Character Counts)**

Easy

String + Hash Map

Your implementation counts the **total frequency of each character**, preserving the order in which each character first appears.

However, there is an important distinction: **this is not the standard Run Length Encoding (RLE) algorithm.** Standard RLE counts consecutive repeated characters, whereas your implementation counts characters globally.

Let's understand both approaches.

## **1. Problem Statement**

Given a string containing lowercase English letters, count the occurrences of each distinct character and return the count followed by the character.

Characters must appear in the order of their first occurrence.

## **2. Input**

```javascript
str = "azvdaaarrtaaa";
```

## **3. Output**

```javascript
"7a1z1v1d2r1t";
```

## **4. Explanation**

Character frequencies:

| Character | Frequency | First occurrence |
| --------- | --------- | ---------------- |
| a         | 7         | 1                |
| z         | 1         | 2                |
| v         | 1         | 3                |
| d         | 1         | 4                |
| r         | 2         | 8                |
| t         | 1         | 9                |

Therefore:

```plaintext
7a + 1z + 1v + 1d + 2r + 1t
```

Result:

```plaintext
7a1z1v1d2r1t
```

## **5. Review of Your Implementation**

Your code:

```javascript
const runLengthEncoding = (str) => {
  let map = {};
  let newStr = "";

  for (let i = 0; i < str.length; i++) {
    map[str[i]] = map[str[i]] ? map[str[i]] + 1 : 1;
  }

  for (let key in map) {
    newStr += map[key] + key;
  }

  return newStr;
};
```

### **What is good?**

1. You traverse the input only once to calculate frequencies.
2. You use a hash map to store character counts.
3. You preserve the first insertion order for ordinary lowercase alphabetic keys.
4. Your overall expected time complexity is O(n).

### **Important JavaScript issue**

JavaScript objects enumerate integer-like keys differently from ordinary string keys.

For example:

```javascript
const map = {};

map["b"] = 1;
map["2"] = 1;
map["a"] = 1;

console.log(Object.keys(map));
// ["2", "b", "a"]
```

If the input is strictly lowercase English letters, this does not affect your current solution. But using `Map` gives clearer insertion-order semantics for general strings.

## **6. Optimized Implementation – Using Map**

Recommended for your problem

```javascript
function runLengthEncoding(str) {
  const frequency = new Map();

  for (const char of str) {
    frequency.set(char, (frequency.get(char) || 0) + 1);
  }

  let result = "";

  for (const [char, count] of frequency) {
    result += `${count}${char}`;
  }

  return result;
}

console.log(runLengthEncoding("azvdaaarrtaaa"));
// 7a1z1v1d2r1t
```

### **Complexity**

Let `n` be the string length and `k` be the number of distinct characters.

- Time: O(n + k), expected.
- Space: O(k) for the Map, plus O(n) for the output in the worst case.

Since `k` cannot exceed 26 for lowercase English letters, the frequency storage is effectively constant-sized under that constraint.

## **7. Alternative Approach 1: Using an Array**

Since the input contains only lowercase English letters, we can use a fixed-size array of 26 elements instead of a Map.

### **JavaScript Implementation**

```javascript
function runLengthEncodingArray(str) {
  const frequency = new Array(26).fill(0);
  const firstSeen = [];

  for (const char of str) {
    const index = char.charCodeAt(0) - 97;

    if (frequency[index] === 0) {
      firstSeen.push(index);
    }

    frequency[index]++;
  }

  let result = "";

  for (const index of firstSeen) {
    result += `${frequency[index]}${String.fromCharCode(index + 97)}`;
  }

  return result;
}

console.log(runLengthEncodingArray("azvdaaarrtaaa"));
// 7a1z1v1d2r1t
```

### **Explanation**

- `charCodeAt(0) - 97` converts lowercase letters into indices from 0 to 25.
- `frequency[index]` stores the count.
- `firstSeen` preserves the order of first appearance.

**Complexity:**

- Time: O(n + k).
- Space: O(26 + k), effectively O(1) auxiliary space for the fixed alphabet, excluding output.

## **8. Alternative Approach 2: Standard Run Length Encoding**

This is a different problem and is particularly important for interviews.

### **Problem Statement**

Given a string, count only consecutive occurrences of the same character and encode each consecutive group.

### **Input**

```javascript
str = "aabbcccddddeeeee";
```

### **Output**

```javascript
"2a2b3c4d5e";
```

### **Explanation**

Unlike global frequency counting:

```plaintext
"azvdaaarrtaaa"
```

Standard RLE produces:

```plaintext
1a1z1v1d3a2r1t3a
```

Each consecutive group is counted separately.

### **JavaScript Implementation**

```javascript
function standardRunLengthEncoding(str) {
  if (str.length === 0) return "";

  const result = [];
  let count = 1;

  for (let i = 1; i <= str.length; i++) {
    if (str[i] === str[i - 1]) {
      count++;
    } else {
      result.push(`${count}${str[i - 1]}`);
      count = 1;
    }
  }

  return result.join("");
}

console.log(standardRunLengthEncoding("aabbcccddddeeeee"));
// 2a2b3c4d5e

console.log(standardRunLengthEncoding("azvdaaarrtaaa"));
// 1a1z1v1d3a2r1t3a
```

### **Complexity**

- Time: O(n).
- Space: O(n) for the encoded output.

## **9. Dry Run – Standard RLE**

Input:

```javascript
str = "aaabbc";
```

| Index | Character | Count | Action      |
| ----- | --------- | ----- | ----------- |
| 0     | a         | 1     | Start group |
| 1     | a         | 2     | Increment   |
| 2     | a         | 3     | Increment   |
| 3     | b         | 1     | Save `3a`   |
| 4     | b         | 2     | Increment   |
| 5     | c         | 1     | Save `2b`   |
| End   | —         | —     | Save `1c`   |

Output:

```javascript
"3a2b1c";
```

## **10. Alternative Approaches Comparison**

| Approach                   | Use case           | Time          | Auxiliary space       |
| -------------------------- | ------------------ | ------------- | --------------------- |
| Object                     | Global frequency   | O(n) expected | O(k)                  |
| Map                        | Global frequency   | O(n) expected | O(k)                  |
| Fixed array                | Lowercase alphabet | O(n)          | O(1)                  |
| Two-pointer/group counting | Consecutive RLE    | O(n)          | O(1) excluding output |

## **11. Senior Interview Follow-up Questions**

1\. What if the string is empty?2. What if characters include uppercase letters and numbers?3. What if the input contains Unicode characters?JavaScript string indexing works with UTF-16 code units. Use for...of or Array.from to iterate code points. For grapheme clusters such as combined emoji, use Intl.Segmenter.4. How would you decode a run-length encoded string?5. Can encoding increase the string size?6. How would you process a very large string without storing the entire input?7. Can you perform standard RLE in place?

## **Final Interview Takeaways**

Remember these two distinct patterns:

- **Your original problem:** Global character frequency using Map or a frequency array.
- **Standard Run Length Encoding:** Consecutive character counting using a single traversal and a counter.

Both run in O(n) time, but they solve different problems.

**Important interview clarification:** If an interviewer says Run Length Encoding, ask whether they want consecutive groups or total frequency per character. That small distinction changes the entire algorithm.

# **Run Length Encoding – 7 Interview Follow-up Questions**

First, remember that there are two different problems:

- **Global character frequency:** Count how many times each character occurs in the entire string.
- **Standard Run Length Encoding (RLE):** Count consecutive occurrences of the same character.

For example:

```javascript
const str = "aaabbcaaa";
```

| Approach         | Output     |
| ---------------- | ---------- |
| Global frequency | `6a2b`     |
| Standard RLE     | `3a2b1c3a` |

The following answers focus primarily on **standard RLE**, unless mentioned otherwise.

## **1. What if the string is empty?**

**Problem:** Handle an empty string without accessing an invalid character.

**Input:**

```javascript
"";
```

**Output:**

```javascript
"";
```

**Solution:**

```javascript
function runLengthEncoding(str) {
  if (str.length === 0) return "";

  let result = "";
  let count = 1;

  for (let i = 1; i <= str.length; i++) {
    if (str[i] === str[i - 1]) {
      count++;
    } else {
      result += `${count}${str[i - 1]}`;
      count = 1;
    }
  }

  return result;
}
```

**Complexity:**

- Time: O(n)
- Space: O(n) for the output.

The empty-string check prevents unnecessary processing.

## **2. What if characters include uppercase letters and numbers?**

**Problem:** Support uppercase letters, lowercase letters, digits, and special characters.

**Input:**

```javascript
"AA111bb!!";
```

**Output:**

```javascript
"2A313b2!";
```

**Solution:**

The basic algorithm already supports these characters because it compares characters directly.

```javascript
function runLengthEncoding(str) {
  if (!str) return "";

  const result = [];
  let count = 1;

  for (let i = 1; i <= str.length; i++) {
    if (str[i] === str[i - 1]) {
      count++;
    } else {
      result.push(`${count}${str[i - 1]}`);
      count = 1;
    }
  }

  return result.join("");
}
```

**Important interview point:**

If digits can appear in the original input, the encoded format may become ambiguous.

For example:

```plaintext
Original: 111
Encoded:  31
```

A decoder needs to know whether `31` means three occurrences of `1` or another combination.

A production encoding format should use escaping, delimiters, or length-prefixed records.

## **3. What if the input contains Unicode characters?**

JavaScript strings use UTF-16 encoding.

That means `str[i]` accesses a UTF-16 code unit, not necessarily a complete Unicode character.

For example:

```javascript
const str = "😀😀😀";

console.log(str.length); // 6
```

Although there are three emoji, JavaScript reports six UTF-16 code units.

### **Approach 1: Use&#x20;**`for...of`

`for...of` iterates Unicode code points.

```javascript
function runLengthEncoding(str) {
  const chars = [...str];

  if (chars.length === 0) return "";

  const result = [];
  let count = 1;

  for (let i = 1; i <= chars.length; i++) {
    if (chars[i] === chars[i - 1]) {
      count++;
    } else {
      result.push(`${count}${chars[i - 1]}`);
      count = 1;
    }
  }

  return result.join("");
}
```

**Input:**

```javascript
"😀😀😀😁😁";
```

**Output:**

```plaintext
3😀2😁
```

### **Approach 2: Use&#x20;**`Intl.Segmenter`

Some visible characters contain multiple Unicode code points.

For example, a combined emoji can contain multiple code points joined together.

`Intl.Segmenter` can split text into grapheme clusters, which are closer to user-perceived characters.

```javascript
function runLengthEncodingUnicode(str) {
  const segmenter = new Intl.Segmenter("en", {
    granularity: "grapheme",
  });

  const chars = [...segmenter.segment(str)].map((item) => item.segment);

  if (chars.length === 0) return "";

  const result = [];
  let count = 1;

  for (let i = 1; i <= chars.length; i++) {
    if (chars[i] === chars[i - 1]) {
      count++;
    } else {
      result.push(`${count}${chars[i - 1]}`);
      count = 1;
    }
  }

  return result.join("");
}
```

**Comparison:**

| Technique        | Iteration unit     |
| ---------------- | ------------------ |
| `str[i]`         | UTF-16 code unit   |
| `for...of`       | Unicode code point |
| `Array.from()`   | Unicode code point |
| `Intl.Segmenter` | Grapheme cluster   |

**Senior interview point:** Choose the iteration unit according to whether the requirement concerns code units, code points, or visible characters.

## **4. How would you decode a run-length encoded string?**

**Problem Statement:**

Convert an encoded string back into its original form.

**Input:**

```plaintext
3a2b4c
```

**Output:**

```plaintext
aaabbcccc
```

**Explanation:**

- `3a` means repeat `a` three times.
- `2b` means repeat `b` twice.
- `4c` means repeat `c` four times.

### **JavaScript implementation**

Assume the format uses a positive integer followed by exactly one non-digit character, and original characters cannot be digits.

```javascript
function decodeRLE(str) {
  const result = [];
  let count = "";

  for (const char of str) {
    if (/\d/.test(char)) {
      count += char;
    } else {
      if (!count) {
        throw new Error("Invalid encoded input");
      }

      const repetitions = Number(count);

      if (!Number.isSafeInteger(repetitions) || repetitions <= 0) {
        throw new Error("Invalid repetition count");
      }

      result.push(char.repeat(repetitions));
      count = "";
    }
  }

  if (count !== "") {
    throw new Error("Incomplete encoded input");
  }

  return result.join("");
}

console.log(decodeRLE("3a2b4c"));
// aaabbcccc
```

**Complexity:**

- Time: O(n + m), where n is encoded length and m is decoded output length.
- Space: O(m) for the decoded output.

**Important:** This decoder assumes a restricted format. A robust encoder/decoder should use an unambiguous representation, such as length-prefixed records or escaping.

## **5. Can encoding increase the string size?**

Yes

RLE is not always compression.

Consider:

**Input:**

```plaintext
abcdef
```

**Encoded:**

```plaintext
1a1b1c1d1e1f
```

| String   | Length |
| -------- | ------ |
| Original | 6      |
| Encoded  | 12     |

The encoded string is larger.

But consider:

```plaintext
aaaaaaaaaa
```

Encoded:

```plaintext
10a
```

| String   | Length |
| -------- | ------ |
| Original | 10     |
| Encoded  | 3      |

### **How can we handle this?**

One strategy is to use RLE only when it reduces the output size.

```javascript
function compressIfSmaller(str) {
  const encoded = runLengthEncoding(str);

  return encoded.length < str.length ? encoded : str;
}
```

This simple strategy requires a way to distinguish compressed data from original data when decoding. A real format should include a header or mode marker.

**Interview takeaway:** RLE works best when repeated consecutive characters are common. It performs poorly on random or frequently changing data.

## **6. How would you process a very large string without storing the entire input?**

**Problem:** Imagine processing a file containing several gigabytes of text.

Loading the complete file into memory is expensive.

**Solution:** Use streaming or chunk-based processing.

The important detail is that a repeated sequence can cross chunk boundaries.

For example:

```plaintext
Chunk 1: aaa
Chunk 2: aab
```

Expected result:

```plaintext
5a1b
```

If each chunk is encoded independently, the result would incorrectly be:

```plaintext
3a2a1b
```

### **Streaming implementation**

Maintain the current character and count between chunks.

```javascript
async function encodeStream(readable, write) {
  let currentChar = null;
  let count = 0;

  function flush() {
    if (currentChar !== null) {
      write(`${count}${currentChar}`);
    }
  }

  for await (const chunk of readable) {
    for (const char of chunk) {
      if (char === currentChar) {
        count++;
      } else {
        flush();
        currentChar = char;
        count = 1;
      }
    }
  }

  flush();
}
```

Example with Node.js:

```javascript
import fs from "node:fs";

const readable = fs.createReadStream("input.txt", {
  encoding: "utf8",
});

const writable = fs.createWriteStream("output.txt");

await encodeStream(readable, (data) => {
  writable.write(data);
});

writable.end();
```

For production code, also handle writable backpressure, stream errors, and completion before closing the output.

**Complexity:**

- Time: O(n)
- Auxiliary space: O(1) for the current run, excluding chunk buffers and output buffering.

**Senior interview considerations:**

- A repeated run may span multiple chunks.
- Handle Unicode characters split across UTF-8 chunk boundaries. Node's `StringDecoder` or a correctly configured text decoder can preserve incomplete multibyte sequences.
- Handle backpressure to avoid excessive buffering.
- Handle stream errors and cancellation.

## **7. Can you perform standard RLE in place?**

**Yes, if the input is a mutable character array.**

JavaScript strings are immutable, so we cannot directly modify a string in place.

Instead, use a character array.

**Input:**

```javascript
["a", "a", "a", "b", "b", "c"];
```

**Output:**

```javascript
["3", "a", "2", "b", "1", "c"];
```

### **In-place implementation**

```javascript
function compressInPlace(chars) {
  let read = 0;
  let write = 0;

  while (read < chars.length) {
    const char = chars[read];
    let count = 0;

    while (read < chars.length && chars[read] === char) {
      read++;
      count++;
    }

    chars[write++] = char;

    if (count > 1) {
      for (const digit of String(count)) {
        chars[write++] = digit;
      }
    }
  }

  return write;
}

const chars = ["a", "a", "a", "b", "b", "c"];

const length = compressInPlace(chars);

console.log(chars.slice(0, length));
// ["a", "3", "b", "2", "c"]
```

This implementation follows the common in-place compression convention of writing the character first, followed by its count when greater than one.

**Complexity:**

- Time: O(n)
- Auxiliary space: O(1), excluding the input array.

Note that the returned length identifies the valid compressed portion of the array. The unused trailing elements should be ignored.

## **Interview revision: All 7 follow-ups**

| Question                | Key concept                            |
| ----------------------- | -------------------------------------- |
| Empty string            | Boundary condition                     |
| Uppercase and numbers   | Character-independent comparison       |
| Unicode                 | UTF-16, code points, grapheme clusters |
| Decoding                | Parsing and format design              |
| Encoding increases size | Compression trade-offs                 |
| Very large input        | Streaming and chunk boundaries         |
| In-place RLE            | Read/write pointers                    |

## **Senior-level interview questions**

Try these additional scenarios:

1. How would you design a reversible RLE format when the input contains digits?
2. How would you support Unicode grapheme clusters in a streaming encoder?
3. How would you implement RLE with a maximum count per group, such as 255?
4. How would you compress a file in parallel without breaking runs across chunk boundaries?
5. How would you benchmark RLE against gzip for different types of input?
6. How would you prevent decompression from allocating an unexpectedly large amount of memory?

These questions move beyond the basic algorithm into parsing, Unicode, streaming, memory management, and system design.

# **Run Length Encoding – 6 Advanced Senior Interview Scenarios**

These questions test more than the basic RLE algorithm. They cover serialization, Unicode, streaming, parallel processing, benchmarking, and memory safety.

## **1. How would you design a reversible RLE format when the input contains digits?**

**Problem statement**

Design an encoding format that can represent any input character, including digits, without ambiguity.

Consider:

```plaintext
Original: 111aaa222##
```

A simple format such as `3a3b` becomes ambiguous when digits are also valid input characters.

### **Approach 1: Use delimiters and escaping**

Define a format where every run is represented as:

```plaintext
<count>:<character>;
```

For example:

```plaintext
Original: 111aaa222##
Encoded:  3:1;3:a;3:2;2:#;
```

The count is separated from the character by `:`, and each record ends with `;`.

### **JavaScript implementation**

```javascript
function encodeRLE(str) {
  const chars = Array.from(str);

  if (chars.length === 0) return "";

  const result = [];
  let count = 1;

  for (let i = 1; i <= chars.length; i++) {
    if (chars[i] === chars[i - 1]) {
      count++;
    } else {
      result.push(`${count}:${chars[i - 1]};`);
      count = 1;
    }
  }

  return result.join("");
}
```

Decoder:

```javascript
function decodeRLE(encoded) {
  const result = [];
  let i = 0;

  while (i < encoded.length) {
    const separator = encoded.indexOf(":", i);

    if (separator === -1) {
      throw new Error("Invalid encoding");
    }

    const countText = encoded.slice(i, separator);

    if (!/^[1-9]\d*$/.test(countText)) {
      throw new Error("Invalid count");
    }

    const count = Number(countText);

    if (!Number.isSafeInteger(count)) {
      throw new Error("Count exceeds safe integer range");
    }

    const charStart = separator + 1;
    const end = encoded.indexOf(";", charStart);

    if (end === -1) {
      throw new Error("Missing record terminator");
    }

    const char = encoded.slice(charStart, end);

    if (Array.from(char).length !== 1) {
      throw new Error("Each record must contain one Unicode code point");
    }

    result.push(char.repeat(count));
    i = end + 1;
  }

  return result.join("");
}
```

Example:

```javascript
const original = "111aaa222##";

const encoded = encodeRLE(original);
const decoded = decodeRLE(encoded);

console.log(encoded);
// 3:1;3:a;3:2;2:#;

console.log(decoded === original);
// true
```

### **Approach 2: Length-prefixed binary format**

For production systems, a binary representation can be more efficient.

For example:

```plaintext
[count][character byte length][UTF-8 character bytes]
```

Each record contains:

- Run count.
- Character byte length.
- UTF-8 bytes representing the character.

This avoids delimiter escaping and can reduce storage overhead.

**Comparison**

| Approach               | Advantage               | Disadvantage            |
| ---------------------- | ----------------------- | ----------------------- |
| Delimited text         | Easy to debug           | Extra characters        |
| Escaped text           | Human-readable          | Requires escaping rules |
| Binary length-prefixed | Compact and unambiguous | More complex parser     |

**Senior interview takeaway:** Serialization must be unambiguous and reversible. Define the character encoding, count representation, record boundaries, and malformed-input behavior.

## **2. How would you support Unicode grapheme clusters in a streaming encoder?**

**Problem statement**

A Unicode character can contain multiple code points.

For example, a visible emoji may contain:

- Multiple Unicode code points.
- A zero-width joiner.
- Skin-tone modifiers.
- Variation selectors.

Using `for...of` handles code points, but not necessarily complete grapheme clusters.

### **Solution: Intl.Segmenter**

```javascript
const segmenter = new Intl.Segmenter("en", {
  granularity: "grapheme",
});

function getGraphemes(str) {
  return Array.from(segmenter.segment(str), (item) => item.segment);
}
```

Example:

```javascript
const text = "👨‍👩‍👧‍👦👨‍👩‍👧‍👦";

console.log(getGraphemes(text).length);
// 2
```

### **Streaming challenge**

Imagine a stream arrives in chunks:

```plaintext
Chunk 1: 👨‍👩
Chunk 2: ‍👧‍👦👨‍👩‍👧‍👦
```

The first chunk may end in the middle of a grapheme cluster.

If we segment each chunk independently, we may incorrectly split the visible character.

### **Correct architecture**

**Incoming UTF-8 chunks**

**UTF-8 decoder**

Preserves incomplete byte sequences

**Grapheme boundary processor**

Retains an incomplete trailing grapheme

**RLE state machine**

Maintains current grapheme and run count

**Encoded output**

The important requirement is that the grapheme boundary processor must retain enough trailing context to determine whether the next chunk continues the current grapheme.

A simple implementation can retain a trailing segment and re-segment it with the next chunk, but a production implementation needs a Unicode-aware incremental segmentation strategy. Arbitrarily retaining just one code point is not sufficient for all grapheme boundary rules.

**Complexity:**

- Time: O(n) for segmentation and encoding, excluding Unicode implementation overhead.
- Space: O(k), where k is the retained boundary context, plus the current run state and output buffering.

**Senior interview takeaway:** UTF-8 decoding and Unicode grapheme segmentation are separate problems. Correct streaming requires handling both boundaries.

## **3. How would you implement RLE with a maximum count per group, such as 255?**

**Problem statement**

A single run cannot contain more than 255 repetitions.

If the input contains 600 consecutive `a` characters, split it into multiple records.

**Input:**

```plaintext
600 × a
```

**Output:**

```plaintext
255a255a90a
```

### **JavaScript implementation**

```javascript
function runLengthEncodingMax(str, maxCount = 255) {
  if (!Number.isInteger(maxCount) || maxCount < 1) {
    throw new Error("Invalid maximum count");
  }

  const chars = Array.from(str);

  if (chars.length === 0) return "";

  const result = [];
  let currentChar = chars[0];
  let count = 1;

  for (let i = 1; i <= chars.length; i++) {
    if (chars[i] === currentChar && count < maxCount) {
      count++;
    } else {
      result.push(`${count}${currentChar}`);

      currentChar = chars[i];
      count = 1;
    }
  }

  return result.join("");
}
```

Example:

```javascript
console.log(runLengthEncodingMax("a".repeat(600)));

// 255a255a90a
```

### **How does it work?**

**600 consecutive characters**

## **255**

Group 1

## **255**

Group 2

## **90**

Group 3

255 + 255 + 90 = 600

**Complexity:**

- Time: O(n).
- Space: O(n) for the output, O(n) for the grapheme array in this implementation.

For a streaming version, the auxiliary state can be O(1), excluding chunk and output buffers.

**Interview follow-up:** What if the maximum count is 255 because the count is stored in one unsigned byte?

Then the binary format must enforce that limit, and the decoder must reject counts outside the valid range.

## **4. How would you compress a file in parallel without breaking runs across chunk boundaries?**

**Problem statement**

You want to divide a large file into chunks and process multiple chunks concurrently.

However, consecutive runs can cross chunk boundaries.

Example:

```plaintext
Chunk 1: aaa
Chunk 2: aab
Chunk 3: bb
```

Correct global result:

```plaintext
4a3b
```

Independent encoding would produce:

```plaintext
3a2a2b
```

That is not the correct globally merged RLE result.

### **Approach: Parallel encoding + boundary merging**

Each worker:

1. Encodes its own chunk.
2. Returns its first character and first run length.
3. Returns its last character and last run length.
4. Returns its encoded middle records.

The coordinator merges adjacent runs if the last character of one chunk equals the first character of the next.

**Parallel processing**

**Worker 1**\
`aaa`

3a

**Worker 2**\
`aab`

2a 1b

**Worker 3**\
`bb`

2b

**Boundary merge**

`3a + 2a` and `1b + 2b`

**Final result: 5a3b**

Correction to the example above: the original chunks contain five `a` characters and three `b` characters, so the correct result is `5a3b`, not `4a3b`.

### **Worker result structure**

```javascript
{
  firstChar: "a",
  firstCount: 3,
  lastChar: "a",
  lastCount: 3,
  middleRuns: []
}
```

### **Merge logic**

A simplified run-based merge:

```javascript
function mergeRuns(left, right) {
  const result = left.map((run) => ({ ...run }));

  for (const run of right) {
    const last = result[result.length - 1];

    if (last && last.char === run.char) {
      last.count += run.count;
    } else {
      result.push({ ...run });
    }
  }

  return result;
}
```

Example:

```javascript
const chunk1 = [{ char: "a", count: 3 }];

const chunk2 = [
  { char: "a", count: 2 },
  { char: "b", count: 1 },
];

const chunk3 = [{ char: "b", count: 2 }];

console.log(mergeRuns(mergeRuns(chunk1, chunk2), chunk3));

// [
//   { char: "a", count: 5 },
//   { char: "b", count: 3 }
// ]
```

### **Important production considerations**

- Use worker threads or Web Workers for CPU-intensive processing.
- Preserve the original chunk ordering before merging.
- Split data on safe character boundaries, not arbitrary UTF-8 byte positions.
- For grapheme-aware RLE, also preserve grapheme boundaries.
- Merge first and last runs correctly, including chunks containing only one run.
- Control worker count to avoid excessive memory usage.

**Complexity:**

- Total work: O(n).
- With p workers and balanced chunks, ideal processing time approaches O(n/p), plus scheduling and merging overhead.
- Merge time is O(r), where r is the total number of encoded runs.

**Senior interview takeaway:** Parallelization is safe when each worker returns enough boundary information for the coordinator to combine adjacent runs.

## **5. How would you benchmark RLE against gzip for different types of input?**

**Problem statement**

Determine when RLE is better than gzip and when gzip is better.

We should compare several input patterns rather than using one file.

### **Test datasets**

| Dataset          | Example                | Expected behavior          |
| ---------------- | ---------------------- | -------------------------- |
| Repeated         | `aaaaaaaaaaaa`         | RLE performs well          |
| Random           | Random characters      | RLE performs poorly        |
| Alternating      | `ababababab`           | RLE performs poorly        |
| Natural language | Paragraphs             | Gzip often performs better |
| Structured       | Repeated JSON fields   | Gzip often performs well   |
| Binary           | Repeated byte patterns | Depends on data            |

### **Node.js benchmark**

Use Node.js's built-in `zlib` module.

```javascript
import { gzipSync, gunzipSync } from "node:zlib";

import { performance } from "node:perf_hooks";

function encodeRLE(str) {
  if (!str) return "";

  const result = [];
  let count = 1;

  for (let i = 1; i <= str.length; i++) {
    if (str[i] === str[i - 1]) {
      count++;
    } else {
      result.push(`${count}:${str[i - 1]};`);
      count = 1;
    }
  }

  return result.join("");
}

function benchmark(name, input) {
  const startRLE = performance.now();
  const rle = encodeRLE(input);
  const rleTime = performance.now() - startRLE;

  const inputBuffer = Buffer.from(input, "utf8");

  const startGzip = performance.now();
  const gzip = gzipSync(inputBuffer);
  const gzipTime = performance.now() - startGzip;

  console.log({
    name,
    originalBytes: inputBuffer.length,
    rleBytes: Buffer.byteLength(rle, "utf8"),
    gzipBytes: gzip.length,
    rleTimeMs: rleTime,
    gzipTimeMs: gzipTime,
  });

  // Verify gzip round trip.
  if (!gunzipSync(gzip).equals(inputBuffer)) {
    throw new Error("Gzip round-trip failed");
  }
}

benchmark("Repeated", "a".repeat(100000));
benchmark("Alternating", "ab".repeat(50000));
benchmark(
  "Random-like",
  Array.from({ length: 100000 }, (_, i) =>
    String.fromCharCode(65 + ((i * 37 + 13) % 26)),
  ).join(""),
);
benchmark(
  "Natural language",
  "The quick brown fox jumps over the lazy dog. ".repeat(2000),
);
```

### **What should we measure?**

1. Compression ratio.
2. Compression time.
3. Decompression time.
4. Peak memory usage.
5. CPU utilization.
6. Output size in bytes.
7. Behavior on small and large files.

Compression ratio:

\\[ \text{Compression Ratio} = \frac{\text{Compressed Size}}{\text{Original Size}} \\]

A lower ratio means better compression.

### **Important benchmarking rules**

- Use identical input data for both algorithms.
- Measure bytes, not JavaScript string length.
- Include encoding overhead in the RLE output.
- Run multiple iterations and compare median or percentile timings.
- Separate warm-up from measurement.
- Avoid measuring console output inside the timed section.
- Compare equivalent compression settings.
- Verify that decompressed output exactly matches the original.

**Expected conclusion:**

RLE is useful when long consecutive repetitions occur. Gzip generally handles a much broader range of redundancy because it combines multiple compression techniques.

## **6. How would you prevent decompression from allocating an unexpectedly large amount of memory?**

**Problem statement**

Suppose an encoded input contains:

```plaintext
999999999999999999:a;
```

A naive decoder might attempt to allocate an enormous output.

This is a decompression resource-exhaustion risk.

### **Solution: Add resource limits**

Enforce:

- Maximum repetition count.
- Maximum decoded output size.
- Maximum encoded input size.
- Maximum number of records.
- Valid character encoding.
- Valid record syntax.

### **Safe decoder**

This version uses the `count:character;` format from question 1.

```javascript
function safeDecodeRLE(
  encoded,
  {
    maxOutputLength = 1_000_000,
    maxRunLength = 255,
    maxRecords = 100_000,
  } = {},
) {
  if (encoded.length > 10_000_000) {
    throw new Error("Encoded input is too large");
  }

  const result = [];
  let outputLength = 0;
  let recordCount = 0;
  let i = 0;

  while (i < encoded.length) {
    if (++recordCount > maxRecords) {
      throw new Error("Too many records");
    }

    const separator = encoded.indexOf(":", i);

    if (separator === -1) {
      throw new Error("Invalid encoding");
    }

    const countText = encoded.slice(i, separator);

    if (!/^[1-9]\d*$/.test(countText)) {
      throw new Error("Invalid count");
    }

    // Check digit length before converting to Number.
    if (countText.length > 3) {
      throw new Error("Run length exceeds limit");
    }

    const count = Number(countText);

    if (!Number.isSafeInteger(count) || count > maxRunLength) {
      throw new Error("Invalid run length");
    }

    const charStart = separator + 1;
    const end = encoded.indexOf(";", charStart);

    if (end === -1) {
      throw new Error("Missing terminator");
    }

    const char = encoded.slice(charStart, end);

    if (Array.from(char).length !== 1) {
      throw new Error("Invalid character record");
    }

    // Check before allocating.
    if (count > maxOutputLength - outputLength) {
      throw new Error("Decoded output exceeds limit");
    }

    result.push(char.repeat(count));
    outputLength += count;

    i = end + 1;
  }

  return result.join("");
}
```

### **Why check before allocation?**

Consider:

```javascript
const count = 999999999;
```

This is dangerous:

```javascript
const output = "a".repeat(count);
```

Instead, validate first:

```javascript
if (count > maxAllowed) {
  throw new Error("Output too large");
}
```

### **Production-grade decompression architecture**

**Encoded input**

**Parser and format validation**

**Resource limit checks**

Count, records, output bytes, total output size

**Incremental decompression**

**Bounded output stream**

**Additional production considerations:**

- Track decoded bytes, not just JavaScript character count.
- Apply output limits before every allocation or write.
- Stream decompressed output instead of building one enormous string.
- Enforce processing time and cancellation limits.
- Validate integer overflow and malformed records.
- For untrusted data, never trust a declared uncompressed size without enforcing actual limits.

**Complexity:**

- Time: O(n + m), where n is encoded input size and m is decoded output size.
- Auxiliary space: O(1) for a streaming decoder, excluding bounded buffers.

## **Final interview comparison**

| Scenario             | Main concept          | Senior-level skill      |
| -------------------- | --------------------- | ----------------------- |
| Reversible format    | Delimiters / escaping | Serialization design    |
| Unicode streaming    | Grapheme boundaries   | Text processing         |
| Maximum run count    | Run splitting         | Binary constraints      |
| Parallel compression | Boundary merging      | Concurrency             |
| RLE vs gzip          | Benchmarking          | Performance engineering |
| Safe decompression   | Resource limits       | Security engineering    |

## **Key senior interview takeaway**

The basic RLE algorithm is O(n), but production implementation requires solving six additional engineering problems:

1. **Correctness:** Can the output always be decoded?
2. **Unicode:** Are we processing the correct definition of a character?
3. **Boundaries:** Can runs cross chunks or worker boundaries?
4. **Performance:** Is compression actually beneficial?
5. **Memory:** Can the algorithm process large files incrementally?
6. **Security:** Can malformed or malicious input exhaust resources?

These are the kinds of trade-offs that distinguish a basic algorithm implementation from a production-ready solution.

# **Run Length Encoding – Production-Ready Design Principles**

These six principles are important when converting a basic algorithm into a reliable production implementation.

Let's understand each one using a real-world scenario, implementation considerations, and JavaScript examples.

## **1. Correctness: Can the output always be decoded?**

**Problem:** An encoder must produce an output that can be decoded without losing or changing the original input.

Consider:

```plaintext
Original: 111aaa222
```

A naive encoder might produce:

```plaintext
313a322
```

The decoder cannot reliably determine which digits represent counts and which represent original characters.

### **Solution: Design an unambiguous format**

Use a length-prefixed representation:

```plaintext
<count>:<character>;
```

Example:

```plaintext
Original: 111aaa222
Encoded:  3:1;3:a;3:2;
Decoded:  111aaa222
```

### **Correctness property**

For every valid input:

\\[ decode(encode(input)) = input \\]

JavaScript example:

```javascript
function encodeRLE(str) {
  const chars = Array.from(str);

  if (!chars.length) return "";

  const result = [];
  let count = 1;

  for (let i = 1; i <= chars.length; i++) {
    if (chars[i] === chars[i - 1]) {
      count++;
    } else {
      result.push(`${count}:${chars[i - 1]};`);
      count = 1;
    }
  }

  return result.join("");
}
```

**Important test cases:**

```javascript
const testCases = ["", "a", "aaaaaa", "aaabb", "111222", "a1a1", "😀😀😀"];

for (const input of testCases) {
  const encoded = encodeRLE(input);
  const decoded = decodeRLE(encoded);

  console.assert(decoded === input);
}
```

**Interview takeaway:** A compression algorithm is not correct merely because it produces a smaller string. It must preserve the original information.

## **2. Unicode: Are we processing the correct definition of a character?**

JavaScript strings use UTF-16.

There are three different concepts:

| Concept            | Meaning                  |
| ------------------ | ------------------------ |
| UTF-16 code unit   | Individual 16-bit unit   |
| Unicode code point | Unicode value            |
| Grapheme cluster   | User-perceived character |

Consider:

```javascript
const text = "😀😀😀";

console.log(text.length); // 6
console.log([...text].length); // 3
```

The emoji occupies two UTF-16 code units but represents one Unicode code point.

Now consider a family emoji:

```javascript
const family = "👨‍👩‍👧‍👦";

console.log([...family].length); // Multiple code points
```

Visually, it represents one grapheme cluster.

### **Solution: Use Intl.Segmenter**

```javascript
function getCharacters(str) {
  const segmenter = new Intl.Segmenter("en", {
    granularity: "grapheme",
  });

  return Array.from(segmenter.segment(str), (item) => item.segment);
}
```

Example:

```javascript
const input = "👨‍👩‍👧‍👦👨‍👩‍👧‍👦";

console.log(getCharacters(input).length);
// 2
```

**Interview takeaway:**

Choose the appropriate character representation:

- ASCII-only processing: ordinary indexing can work.
- Unicode code points: `for...of`.
- User-perceived characters: `Intl.Segmenter`.

For streaming applications, also preserve incomplete grapheme sequences across chunks.

## **3. Boundaries: Can runs cross chunks or worker boundaries?**

**Problem:** Large files are divided into chunks for parallel processing.

A repeated sequence may cross a chunk boundary.

Example:

**Original data**

**a**

**a**

**a**

**a**

**a**

**b**

**b**

**b**

Chunk 1: 3a

Chunk 2: 2a3b

**Incorrect independent output**

`3a2a3b`

**Correct merged output**

# **5a3b**

### **Solution: Merge boundary runs**

Each worker returns:

```javascript
{
  firstChar: "a",
  firstCount: 2,
  lastChar: "b",
  lastCount: 3,
  middleRuns: []
}
```

The coordinator checks:

```javascript
if (left.lastChar === right.firstChar) {
  // Merge the two boundary counts.
}
```

### **Important edge cases**

1. A chunk contains only one run.
2. Every chunk contains the same character.
3. First and last runs are identical in a single-run chunk.
4. A chunk boundary splits a UTF-8 character.
5. A boundary splits a grapheme cluster.

**Interview takeaway:** Parallel workers can independently process chunks, but the final output must preserve the continuity of runs across chunk boundaries.

## **4. Performance: Is compression actually beneficial?**

**Problem:** RLE does not always reduce data size.

Compare:

| Original               | RLE           | Result             |
| ---------------------- | ------------- | ------------------ |
| `aaaaaaaaaa`           | `10:a;`       | Smaller            |
| `abcdefghij`           | `1:a;1:b;...` | Larger             |
| `abababab`             | `1:a;1:b;...` | Larger             |
| Repeated JSON patterns | Depends       | Benchmark required |

### **Solution: Measure compression ratio**

\\[ Compression\ Ratio = \frac{Compressed\ Size}{Original\ Size} \\]

For example:

**Dataset A: Repeated characters**

Original

**1000 bytes**

Compressed

**5 bytes**

Excellent compression

**Dataset B: Random characters**

Compressed output may be larger than original because of record overhead.

Poor compression

### **What should we measure?**

- Compression ratio.
- Compression time.
- Decompression time.
- CPU utilization.
- Peak memory.
- Throughput (MB/s).

**Senior interview takeaway:** Choose the compression algorithm based on the characteristics of the input, not just its theoretical time complexity.

## **5. Memory: Can the algorithm process large files incrementally?**

**Problem:** Imagine processing a 10 GB file.

This approach is problematic:

```javascript
const data = fs.readFileSync("large-file.txt", "utf8");
```

It loads the entire file into memory.

### **Solution: Streaming**

Read small chunks and maintain only the current run.

**Large input file**

# **10 GB**

**Chunk 1**

Stream

**Chunk 2**

Stream

**Chunk 3**

Stream

**RLE state**

Current character + repetition count

**Output file**

### **Node.js implementation**

```javascript
import fs from "node:fs";

const input = fs.createReadStream("large-file.txt", {
  encoding: "utf8",
});

const output = fs.createWriteStream("compressed.txt");

let currentChar = null;
let count = 0;

function flush() {
  if (currentChar !== null) {
    output.write(`${count}:${currentChar};`);
  }
}

for await (const chunk of input) {
  for (const char of chunk) {
    if (char === currentChar) {
      count++;
    } else {
      flush();
      currentChar = char;
      count = 1;
    }
  }
}

flush();
output.end();
```

This illustrates the stateful streaming approach. For production, add writable backpressure handling, error propagation, cancellation, and safe Unicode boundary handling.

**Complexity:**

- Time: O(n).
- Auxiliary state: O(1), excluding stream buffers and output buffering.

**Interview takeaway:** Streaming avoids loading the entire input into memory, but you must preserve algorithm state between chunks.

## **6. Security: Can malformed or malicious input exhaust resources?**

**Problem:** Consider this encoded input:

```plaintext
999999999999999999999999999999:a;
```

A naive decoder might attempt to create an enormous string.

This can cause:

- Excessive memory allocation.
- CPU exhaustion.
- Application crashes.
- Denial of service.

### **Solution: Enforce resource limits**

Define limits before decoding:

```javascript
const limits = {
  maxEncodedLength: 10_000_000,
  maxRunLength: 255,
  maxOutputLength: 50_000_000,
  maxRecords: 100_000,
};
```

Validate before allocating:

```javascript
function validateRun(count, outputLength, limits) {
  if (!Number.isSafeInteger(count) || count <= 0) {
    throw new Error("Invalid count");
  }

  if (count > limits.maxRunLength) {
    throw new Error("Run exceeds limit");
  }

  if (count > limits.maxOutputLength - outputLength) {
    throw new Error("Output exceeds limit");
  }
}
```

### **Security checklist**

| Risk                    | Protection                         |
| ----------------------- | ---------------------------------- |
| Huge repetition count   | Maximum run length                 |
| Huge decoded output     | Maximum output size                |
| Excessive records       | Record count limit                 |
| Malformed encoding      | Strict parser                      |
| Integer overflow        | Safe integer validation            |
| Memory exhaustion       | Streaming output                   |
| CPU exhaustion          | Processing limits and cancellation |
| Untrusted declared size | Verify actual decoded output       |

**Important:** For Unicode, enforce output limits in bytes as well as character counts when the application has a byte-based memory or storage budget.

**Interview takeaway:** Never trust compressed input. Validate every record and enforce resource limits before allocating memory.

## **Final revision: Production RLE architecture**

These six concerns fit into one production pipeline:

**Input**

File, string, or network stream

**Unicode-aware processing**

Correct character boundaries

**RLE encoder**

Run detection and maximum count

**Boundary merger**

Correct parallel and chunk processing

**Validated serialized output**

Reversible format and resource limits

### **Six questions to ask yourself in a senior interview**

1. Can I prove that decoding restores the exact original input?
2. Have I selected the right Unicode character representation?
3. Have I handled chunk and parallel-worker boundaries?
4. Have I measured whether compression actually improves the result?
5. Can I process large input without unbounded memory?
6. Can malicious input exhaust CPU or memory?

**The main lesson:** An O(n) algorithm is only the starting point. Production readiness comes from correctness, predictable resource usage, Unicode handling, and measurable performance.

# **Run Length Encoding – How to Answer the 6 Senior Interview Questions**

These six questions can be answered using a combination of **invariants, testing, architecture decisions, performance measurements, and security controls**.

Let's turn each question into an interview-ready explanation.

## **1. Can I prove that decoding restores the exact original input?**

**Concept: Round-trip correctness**

The most important correctness property is:

\\[ Decode(Encode(input)) = input \\]

This means encoding must never lose information.

### **How do we prove it?**

Establish three properties:

1. Every valid input character can be represented.
2. Every encoded record can be parsed unambiguously.
3. Decoding reconstructs the original sequence in exactly the same order.

Example:

```plaintext
Input:   aaabb111cc
Encoded: 3:a;2:b;3:1;2:c;
Decoded: aaabb111cc
```

### **JavaScript verification**

```javascript
function testRoundTrip(input) {
  const encoded = encodeRLE(input);
  const decoded = decodeRLE(encoded);

  return decoded === input;
}

const inputs = ["", "a", "aaaa", "aaabb", "111222", "a1a1", "😀😀😀"];

for (const input of inputs) {
  console.assert(testRoundTrip(input));
}
```

### **Advanced testing: Property-based testing**

Instead of testing only manually selected strings, generate thousands of random inputs.

```javascript
function randomString(length) {
  const chars = ["a", "b", "1", "#", "😀"];

  return Array.from(
    { length },
    () => chars[Math.floor(Math.random() * chars.length)],
  ).join("");
}

for (let i = 0; i < 10000; i++) {
  const input = randomString(Math.floor(Math.random() * 100));

  console.assert(testRoundTrip(input));
}
```

**Interview answer:**

"I establish a round-trip invariant and verify it with unit tests, edge cases, and property-based testing. I also validate malformed encoded inputs separately because not every arbitrary string is a valid encoded stream."

## **2. Have I selected the right Unicode character representation?**

**Concept: UTF-16 vs Unicode code points vs grapheme clusters**

JavaScript strings use UTF-16.

Consider:

```javascript
const value = "😀😀😀";

console.log(value.length); // 6
console.log([...value].length); // 3
```

Different iteration methods represent different character units.

| Method           | What it processes  |
| ---------------- | ------------------ |
| `str[i]`         | UTF-16 code unit   |
| `for...of`       | Unicode code point |
| `Array.from()`   | Unicode code point |
| `Intl.Segmenter` | Grapheme cluster   |

### **Decision-making**

**What does the application consider one character?**

**ASCII characters**

Use ordinary string indexing.

**Unicode code points**

Use `for...of`.

**User-visible characters**

Use `Intl.Segmenter`.

### **Implementation**

```javascript
const segmenter = new Intl.Segmenter("en", {
  granularity: "grapheme",
});

function getGraphemes(str) {
  return Array.from(segmenter.segment(str), (item) => item.segment);
}
```

**Interview answer:**

"I first clarify what constitutes a character. If the requirement is Unicode code points, I use `for...of`. If it means user-perceived characters, I use `Intl.Segmenter`. For streaming, I also preserve incomplete Unicode sequences across chunk boundaries."

## **3. Have I handled chunk and parallel-worker boundaries?**

**Concept: Boundary merging**

Suppose we process this input:

```plaintext
aaaaaaaaabbb
```

We split it into:

```plaintext
Chunk 1: aaaa
Chunk 2: aaaaa
Chunk 3: bbb
```

Each worker independently produces:

```plaintext
4a
5a
3b
```

But the final correct result is:

```plaintext
9a3b
```

### **Solution: Merge adjacent runs**

Represent each encoded run as an object:

```javascript
[
  { char: "a", count: 4 },
  { char: "a", count: 5 },
  { char: "b", count: 3 },
];
```

Merge adjacent identical characters:

```javascript
function mergeRuns(runs) {
  const result = [];

  for (const run of runs) {
    const last = result[result.length - 1];

    if (last && last.char === run.char) {
      last.count += run.count;
    } else {
      result.push({ ...run });
    }
  }

  return result;
}
```

Example:

```javascript
console.log(
  mergeRuns([
    { char: "a", count: 4 },
    { char: "a", count: 5 },
    { char: "b", count: 3 },
  ]),
);
```

Output:

```javascript
[
  { char: "a", count: 9 },
  { char: "b", count: 3 },
];
```

### **Important edge cases**

- Chunk contains only one run.
- All chunks contain the same character.
- Boundary characters are different.
- A UTF-8 sequence crosses a byte boundary.
- A grapheme cluster crosses a chunk boundary.

**Interview answer:**

"I process chunks independently but preserve first and last run metadata. During merging, I combine adjacent runs when their characters match. I also ensure chunks are split on valid Unicode boundaries when required."

## **4. Have I measured whether compression actually improves the result?**

**Concept: Benchmarking and compression ratio**

An algorithm being O(n) does not mean it is a good compression algorithm.

Consider:

| Input        | Original size | Encoded size |
| ------------ | ------------- | ------------ |
| 1000 × `a`   | 1000          | 5            |
| `abcdefghij` | 10            | 40           |
| `abababab`   | 8             | 32           |

The second and third examples become larger.

### **What should we measure?**

\\[ Ratio = \frac{CompressedSize}{OriginalSize} \\]

- Ratio below 1: compression.
- Ratio equal to 1: no size change.
- Ratio above 1: expansion.

### **Benchmark checklist**

| Metric                   | Why it matters             |
| ------------------------ | -------------------------- |
| Compression ratio        | Storage efficiency         |
| Compression throughput   | Processing speed           |
| Decompression throughput | Reading performance        |
| CPU utilization          | Processing cost            |
| Peak memory              | Resource consumption       |
| Latency                  | Application responsiveness |

### **RLE vs gzip**

- RLE: effective for long consecutive repetitions.
- Gzip: better suited to many kinds of repeated patterns and structured text.
- Random data: both may have limited compression opportunities.

**Interview answer:**

"I benchmark representative datasets, measure actual byte sizes instead of JavaScript string lengths, and compare compression and decompression throughput. I choose RLE only when its compression benefits justify its overhead."

## **5. Can I process large input without unbounded memory?**

**Concept: Streaming and backpressure**

Imagine processing a 10 GB file.

Avoid loading everything into memory:

```javascript
const content = fs.readFileSync("large.txt", "utf8");
```

Instead, process chunks incrementally.

### **Architecture**

**Input file**

**Readable stream**

Bounded chunks

**RLE processing**

Current character and count

**Writable stream**

Backpressure-aware output

**Output file**

### **Important concepts**

**1. Streaming**

Process each chunk without storing the complete input.

**2. State preservation**

Maintain the current character and run count between chunks.

**3. Backpressure**

If the writable stream is slower than the readable stream, pause reading until writing can continue.

Node.js example:

```javascript
import fs from "node:fs";
import { once } from "node:events";

const input = fs.createReadStream("large.txt");
const output = fs.createWriteStream("compressed.txt");

async function writeWithBackpressure(data) {
  if (!output.write(data)) {
    await once(output, "drain");
  }
}
```

**Interview answer:**

"I use streaming, maintain constant-size algorithm state, and implement backpressure so the producer cannot overwhelm the consumer. I also handle cancellation and stream errors."

## **6. Can malicious input exhaust CPU or memory?**

**Concept: Defensive parsing and resource limits**

Consider:

```plaintext
999999999999999999999999999999:a;
```

A naive decoder might attempt an enormous allocation.

This is a decompression resource-exhaustion vulnerability.

### **Solution: Enforce limits**

```javascript
const CONFIG = {
  maxEncodedLength: 10_000_000,
  maxRunLength: 255,
  maxOutputLength: 50_000_000,
  maxRecords: 100_000,
};
```

Validate before allocating:

```javascript
function validateCount(count, currentLength) {
  if (!Number.isSafeInteger(count)) {
    throw new Error("Invalid count");
  }

  if (count <= 0 || count > CONFIG.maxRunLength) {
    throw new Error("Run length exceeds limit");
  }

  if (count > CONFIG.maxOutputLength - currentLength) {
    throw new Error("Output size exceeds limit");
  }

  return true;
}
```

### **Security checklist**

**Defensive decoding**

**Input validation**

Reject malformed records.

**Count validation**

Reject invalid or excessive repetition counts.

**Output limits**

Restrict total decoded bytes and characters.

**Record limits**

Restrict the number of records.

**Streaming**

Avoid large intermediate allocations.

**Cancellation**

Stop expensive processing when required.

**Error handling**

Fail safely without corrupting output.

**Interview answer:**

"I treat compressed input as untrusted. I validate the format, enforce maximum run lengths, record counts, and decoded output sizes before allocation. I use streaming and cancellation to prevent resource exhaustion."

## **Final senior interview summary**

| Question    | What interviewer expects                  |
| ----------- | ----------------------------------------- |
| Correctness | Round-trip invariant and property testing |
| Unicode     | Code points vs grapheme clusters          |
| Boundaries  | Chunk merging and worker coordination     |
| Performance | Benchmarking and compression ratio        |
| Memory      | Streaming and backpressure                |
| Security    | Validation and resource limits            |

### **Practice: Senior-level design scenario**

Imagine you are building a file compression service in Node.js.

Requirements:

- Supports files up to 10 GB.
- Supports Unicode text.
- Processes chunks using worker threads.
- Uses a maximum run count of 255.
- Supports reversible encoding and decoding.
- Prevents excessive memory consumption.
- Measures whether RLE is better than gzip.

**How would you design the complete system?**

Try explaining the architecture, data flow, worker coordination, error handling, and testing strategy. This combines all six concepts into one realistic senior-level system-design exercise.
