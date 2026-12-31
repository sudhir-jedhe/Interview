# Reverse Words in a Sentence

### 9. Reverse Words in a Sentence

Reverses the order of words while preserving individual word spelling (e.g., `"hello world"` $\rightarrow$ `"world hello"`).

```javascript
function reverseWords(sentence) {
  return sentence.trim().split(/\s+/).reverse().join(' ');
}

```

---

