# Problem statement

This is a common JavaScript interview question: **Invert an Object (Swap Keys and Values)**.

The important requirement is handling duplicate values because JavaScript object keys must be unique.

## **1. Problem statement**

Given an object, swap its keys and values.

**Input:**

```javascript
const obj = {
  a: "apple",
  b: "banana",
  c: "orange",
  d: "apple"
};
```

<details><summary>Show Expected Output</summary>


```javascript
{
  apple: ["a", "d"],
  banana: ["b"],
  orange: ["c"]
}
```

Since `"apple"` occurs twice, we store both original keys in an array.


</details>

## **2. Solution using **`reduce()`** (recommended)**

```javascript
function invertObject(obj) {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    if (acc[value]) {
      acc[value].push(key);
    } else {
      acc[value] = [key];
    }

    return acc;
  }, {});
}

const obj = {
  a: "apple",
  b: "banana",
  c: "orange",
  d: "apple"
};

console.log(invertObject(obj));
```

<details><summary>Show Output</summary>


```javascript
{
  apple: ["a", "d"],
  banana: ["b"],
  orange: ["c"]
}
```


</details>

## **3. Explanation step by step**

First, `Object.entries()` converts the object into an array of key-value pairs.

```javascript
[
  ["a", "apple"],
  ["b", "banana"],
  ["c", "orange"],
  ["d", "apple"]
]
```

Then `reduce()` processes each pair.

| Iteration | Key | Value  | Accumulator                                          |
| --------- | --- | ------ | ---------------------------------------------------- |
| 1         | a   | apple  | `{ apple: ["a"] }`                                   |
| 2         | b   | banana | `{ apple: ["a"], banana: ["b"] }`                    |
| 3         | c   | orange | `{ apple: ["a"], banana: ["b"], orange: ["c"] }`     |
| 4         | d   | apple  | `{ apple: ["a","d"], banana: ["b"], orange: ["c"] }` |

## **4. Alternative solution using **`for...of`

```javascript
function invertObject(obj) {
  const result = {};

  for (const [key, value] of Object.entries(obj)) {
    if (!result[value]) {
      result[value] = [];
    }

    result[value].push(key);
  }

  return result;
}
```

## **5. What if the interviewer asks follow-up questions?**

| Interview question              | Answer                                                    |
| ------------------------------- | --------------------------------------------------------- |
| Why use `Object.entries()`?     | To get key-value pairs as an iterable array.              |
| Why use `reduce()`?             | To transform an array into a single accumulated object.   |
| What if duplicate values exist? | Store original keys in an array.                          |
| What is the time complexity?    | O(n), assuming average O(1) object property access.       |
| What is the space complexity?   | O(n) for the resulting object.                            |
| What if values are numbers?     | Convert them to strings before using them as object keys. |

## **6. Test your understanding**

**JavaScript interview quiz**

**1. What will happen if two keys have the same value?**

One original key is lost

Both keys are stored in an array

JavaScript throws an error

**2. What does Object.entries(obj) return?**

Only keys

Only values

An array of key-value pairs

**3. What is the time complexity?**

O(1)

O(n)

O(n²)

Submit answersReset

**Senior interview tip:** Mention that duplicate values require grouping original keys into arrays. Simply assigning `result[value] = key` would overwrite earlier keys and lose data.
