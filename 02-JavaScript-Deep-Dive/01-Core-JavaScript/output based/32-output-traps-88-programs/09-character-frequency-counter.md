# Character Frequency Counter (4.10.20 AM.png)

### 9. Character Frequency Counter (`4.10.20 AM.png`)

```javascript
const str = "hare krishna hare krishna krishna krishna hare hare";
const obj = {};

for (let x of str) {
  if (obj[x]) {
    obj[x] += 1;
  } else {
    obj[x] = 1;
  }
}

```

* **Explanation:** `for...of` on a string iterates over **every character** (including letters and spaces `' '`), producing a frequency map of each character.
* **Resulting `obj`:**

```javascript
{
  'h': 8,
  'a': 10,
  'r': 8,
  'e': 4,
  ' ': 7,
  'k': 4,
  'i': 4,
  's': 4,
  'n': 4
}

```

Here are the step-by-step explanations and answers for this batch of JavaScript questions:

---

