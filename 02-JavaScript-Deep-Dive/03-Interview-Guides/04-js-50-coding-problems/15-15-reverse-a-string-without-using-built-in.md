# Reverse a string without using built-in methods

## **15. Reverse a string without using built-in methods**

```javascript
function reverseString(str) {
  let result = "";

  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }

  return result;
}

console.log(reverseString("React"));
// tcaeR
```

**Optimization using an array:**

```javascript
function reverseStringOptimized(str) {
  const result = [];

  for (let i = str.length - 1; i >= 0; i--) {
    result.push(str[i]);
  }

  return result.join("");
}
```

**Important Unicode edge case:** JavaScript string indexes operate on UTF-16 code units. This implementation can break emoji and some characters represented by surrogate pairs.

For Unicode code points:

```javascript
function reverseUnicode(str) {
  return Array.from(str).reverse().join("");
}
```

For full grapheme clusters, use `Intl.Segmenter`, since some visible characters consist of multiple code points.

