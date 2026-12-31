# **💻 JavaScript Coding Challenges**

## **1. Capitalize the First Letter of Every Word**

**Input:**

```javascript
const str = "india is my country.";
```

**Solution 1: Using **`split()`**, **`map()`** and **`join()`

```javascript
function capitalizeWords(str) {
  return str
    .split(" ")
    .map((word) => {
      if (!word) return word;

      return word[0].toUpperCase() + word.slice(1);
    })
    .join(" ");
}

console.log(capitalizeWords("india is my country."));
```

Output:

```plaintext
India Is My Country.
```

**Solution 2: Using Regular Expression**

```javascript
function capitalizeWords(str) {
  return str.replace(/\b[a-z]/gi, (char) => char.toUpperCase());
}

console.log(capitalizeWords("india is my country."));
```

Output:

```plaintext
India Is My Country.
```

**Interview follow-up:** How would you handle multiple spaces?

The first solution preserves repeated spaces because splitting and joining with a single space can change them. A whitespace-aware regex solution is:

```javascript
function capitalizeWords(str) {
  return str.replace(/\b[a-z]/gi, (char) => char.toUpperCase());
}
```

## **2. Print Numbers with a Delay**

Print numbers from 1 to 10 with a one-second delay.

