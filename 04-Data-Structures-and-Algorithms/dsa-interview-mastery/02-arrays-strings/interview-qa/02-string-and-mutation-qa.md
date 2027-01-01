# Interview Q&A — Strings and Mutability

**Q: Why are strings immutable in JavaScript, and what's the practical consequence for algorithm design?**
Strings are a primitive type in JS; every operation that appears to "modify" a string (concatenation, `slice`, `replace`, `toUpperCase`, etc.) actually creates and returns a brand-new string, leaving the original untouched. The practical consequence: any algorithm that "builds" a string incrementally should generally accumulate pieces in a mutable array and call `.join('')` once at the end, rather than repeatedly concatenating with `+=` in a loop, to avoid a theoretical O(n²) blowup on engines without rope-string optimization.

**Q: How would you check if two strings are anagrams of each other, and what's the complexity of your approach?**
Two viable approaches: sort both strings and compare for equality (O(n log n), dominated by the sort), or build a character-frequency map from one string and decrement counts while scanning the other, failing if any count goes negative or a character is unseen (O(n) time, O(k) space for k distinct characters). The frequency-map approach is strictly better asymptotically and is the preferred answer when optimality is asked for.

**Q: What's the difference between a shallow copy and a deep copy, and when does the distinction matter for arrays of strings vs arrays of arrays/objects?**
A shallow copy (`[...arr]`, `.slice()`) copies only the top-level container — if the elements themselves are primitives (like strings or numbers), a shallow copy is sufficient since primitives are copied by value. If elements are reference types (nested arrays/objects), a shallow copy still shares those nested references with the original, so mutating a nested element affects both the "copy" and the original — a deep copy (recursively copying every nested level, or using `structuredClone()`) is required to fully isolate them.

**Q: Given a mutable array method like `sort()` or `reverse()`, how do you use it without mutating the caller's original array?**
Copy first, then call the mutating method on the copy: `const sorted = [...arr].sort(...)`. As of ES2023, non-mutating counterparts exist for the most common mutating methods — `toSorted()`, `toReversed()`, `toSpliced()`, and `with()` — which return a new array without touching the original, avoiding the copy-then-mutate boilerplate.

# **Interview Q&A Review — Strings and Mutability**

Your answers are conceptually correct. I would make a few refinements to make them stronger for senior JavaScript interviews, particularly around string concatenation performance, Unicode, and deep copying.

## **1. Why are strings immutable in JavaScript?**

Correct

Your answer is correct.

JavaScript strings are primitive values and immutable. Operations such as `replace()`, `slice()`, `toUpperCase()`, and concatenation produce new string values.

```javascript
let str = "hello";

str[0] = "H";

console.log(str); // "hello"

str = str.toUpperCase();

console.log(str); // "HELLO"
```

### **Practical consequence**

For algorithms that construct strings character by character, a mutable array can be a useful alternative.

```javascript
function reverseString(str) {
  const chars = Array.from(str);

  let left = 0;
  let right = chars.length - 1;

  while (left < right) {
    [chars[left], chars[right]] = [chars[right], chars[left]];

    left++;
    right--;
  }

  return chars.join("");
}

console.log(reverseString("hello"));
// "olleh"
```

**Complexity:**

- Time: O(N).
- Auxiliary space: O(N).

### **Important senior-level correction**

Avoid saying repeated `+=` is always O(N²).

Modern JavaScript engines can optimize string concatenation using techniques such as rope strings (deferred concatenation).

However, an array followed by `join()` is a predictable approach for building strings from many pieces.

```javascript
const parts = [];

for (let i = 0; i < 1000; i++) {
  parts.push(String(i));
}

const result = parts.join(",");
```

### **Interview follow-up: Why is a string immutable?**

Useful reasons include:

- Predictable value semantics.
- Safe sharing of string values.
- Reliable string hashing and optimization.
- Reduced risk of accidental modification.
- Easier reasoning about values passed between functions.

## **2. How do you check whether two strings are anagrams?**

Correct

Both approaches are valid. Frequency counting is generally the preferred optimized approach.

### **Approach 1: Sorting**

```javascript
function areAnagrams(str1, str2) {
  if (str1.length !== str2.length) {
    return false;
  }

  const a = [...str1].sort();
  const b = [...str2].sort();

  return a.every((char, index) => char === b[index]);
}

console.log(areAnagrams("listen", "silent"));
// true
```

**Complexity:**

- Time: O(N log N).
- Auxiliary space: O(N), accounting for copies and sorting storage.

### **Approach 2: Character frequency — optimized**

```javascript
function areAnagrams(str1, str2) {
  if (str1.length !== str2.length) {
    return false;
  }

  const frequency = new Map();

  for (const char of str1) {
    frequency.set(char, (frequency.get(char) || 0) + 1);
  }

  for (const char of str2) {
    if (!frequency.has(char)) {
      return false;
    }

    const count = frequency.get(char);

    if (count === 1) {
      frequency.delete(char);
    } else {
      frequency.set(char, count - 1);
    }
  }

  return frequency.size === 0;
}

console.log(areAnagrams("listen", "silent"));
// true

console.log(areAnagrams("hello", "world"));
// false
```

**Complexity:**

- Time: O(N) expected.
- Auxiliary space: O(K), where K is the number of distinct characters.

### **Important interview edge cases**

| Input                  | Expected behavior           |
| ---------------------- | --------------------------- |
| `""`, `""`             | true                        |
| `"aab"`, `"aba"`       | true                        |
| `"aab"`, `"abb"`       | false                       |
| `"Listen"`, `"silent"` | false, case-sensitive       |
| `"a b"`, `"b a"`       | true, spaces are characters |

**Unicode consideration:**

`for...of` iterates Unicode code points, but not necessarily user-perceived grapheme clusters.

For example, some accented characters can be represented using different Unicode sequences. If the requirement treats canonically equivalent text as equal, normalize first:

```javascript
str1 = str1.normalize("NFC");
str2 = str2.normalize("NFC");
```

Also clarify whether case, whitespace, and punctuation should be ignored.

## **3. What's the difference between shallow copy and deep copy?**

Correct

Your explanation is correct. One important distinction: an array of strings needs only a shallow copy because strings are primitives.

### **Shallow copy**

```javascript
const original = [{ name: "A" }, { name: "B" }];

const copy = [...original];

copy[0].name = "Updated";

console.log(original[0].name);
// "Updated"
```

The outer arrays are different, but their objects are shared.

### **Deep copy using structuredClone**

```javascript
const original = {
  user: {
    name: "Sudhir",
  },
  skills: ["JavaScript", "React"],
};

const copy = structuredClone(original);

copy.user.name = "Updated";
copy.skills.push("Node.js");

console.log(original.user.name);
// "Sudhir"

console.log(original.skills);
// ["JavaScript", "React"]
```

### **Shallow vs deep comparison**

| Feature                  | Shallow copy      | Deep copy                |
| ------------------------ | ----------------- | ------------------------ |
| Copies outer container   | Yes               | Yes                      |
| Copies nested objects    | No                | Yes                      |
| Nested references shared | Yes               | No                       |
| Performance              | Generally cheaper | Generally more expensive |
| Example                  | `[...arr]`        | `structuredClone(obj)`   |

### **Important senior-level caveats**

`structuredClone()` supports many built-in data types, including:

- Arrays and plain objects.
- Maps and Sets.
- Dates.
- Typed arrays.
- Circular references.

But it does not clone every JavaScript value. For example, functions and DOM nodes are not structured-cloneable.

Also, `JSON.parse(JSON.stringify(value))` is not a general deep-copy solution. It loses or changes certain types and cannot handle circular references.

### **Interview follow-up: Is this a deep copy?**

```javascript
const copy = JSON.parse(JSON.stringify(original));
```

No. It is a JSON serialization round trip with limitations, not a general-purpose deep clone.

## **4. How do you use sort() or reverse() without mutating the original array?**

Correct

### **Approach 1: Spread + mutating method**

```javascript
const numbers = [5, 2, 8, 1];

const sorted = [...numbers].sort((a, b) => a - b);

console.log(sorted);
// [1, 2, 5, 8]

console.log(numbers);
// [5, 2, 8, 1]
```

### **Approach 2: ES2023 non-mutating methods**

```javascript
const numbers = [5, 2, 8, 1];

const sorted = numbers.toSorted((a, b) => a - b);

const reversed = numbers.toReversed();

const updated = numbers.with(1, 100);

const removed = numbers.toSpliced(1, 2);

console.log(numbers);
// [5, 2, 8, 1]
```

| Mutating method    | Non-mutating alternative |
| ------------------ | ------------------------ |
| `sort()`           | `toSorted()`             |
| `reverse()`        | `toReversed()`           |
| `splice()`         | `toSpliced()`            |
| Indexed assignment | `with()`                 |

### **Important caveat: Shallow copying**

These methods create new arrays, but do not deep-copy their elements.

```javascript
const original = [{ value: 10 }, { value: 20 }];

const reversed = original.toReversed();

reversed[0].value = 100;

console.log(original[1].value);
// 100
```

The nested objects remain shared.

## **Additional senior-level interview questions**

These are natural follow-ups to your four questions.

### **5. Why does&#x20;**`const`**&#x20;not make an array immutable?**

```javascript
const arr = [1, 2, 3];

arr.push(4); // Allowed

arr = [5, 6]; // TypeError
```

`const` prevents reassignment of the variable binding, not mutation of the referenced object.

### **6. What's the difference between Object.freeze() and immutability?**

```javascript
const user = Object.freeze({
  name: "Alex",
  address: {
    city: "Pune",
  },
});

user.name = "John"; // Does not change the frozen property

user.address.city = "Mumbai"; // Nested object is still mutable
```

`Object.freeze()` is shallow.

### **7. What's the difference between&#x20;**`slice()`**&#x20;and&#x20;**`toSpliced()`**?**

```javascript
const arr = [10, 20, 30, 40];

console.log(arr.slice(1, 3));
// [20, 30]

console.log(arr.toSpliced(1, 2));
// [10, 40]

console.log(arr);
// [10, 20, 30, 40]
```

`slice()` extracts a portion; `toSpliced()` returns a modified copy.

### **8. How would you reverse a string without using reverse()?**

Use two pointers over an array of characters, as demonstrated in question 1.

Remember that `Array.from()` handles Unicode code points, while `split("")` operates on UTF-16 code units.

## **Final assessment**

| Question                   | Assessment | Main improvement                    |
| -------------------------- | ---------- | ----------------------------------- |
| String immutability        | Correct    | Qualify concatenation complexity    |
| Anagrams                   | Correct    | Explain Unicode normalization       |
| Shallow vs deep copy       | Correct    | Explain structuredClone limitations |
| Non-mutating array methods | Correct    | Clarify shallow-copy behavior       |

**Key senior interview principle:** Understand whether an operation changes the original value, creates a new container, or shares nested references. This distinction is especially important in React state management, memoization, and performance optimization.
