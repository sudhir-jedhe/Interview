# Reverse Words in Place

### 10. Reverse Words in Place

Reverses the characters of each individual word while keeping word positions identical (e.g., `"hello world"` $\rightarrow$ `"olleh dlrow"`).

```javascript
function reverseWordsInPlace(sentence) {
  return sentence
    .split(' ')
    .map(word => [...word].reverse().join(''))
    .join(' ');
}

```

---

