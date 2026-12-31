# Tokenizer

**119. Tokenizer**

```javascript
function* tokenize(str) {
  let i = 0;
  while (i < str.length) {
    if (/\s/.test(str[i])) {
      i++;
      continue;
    }
    if ("+-*/()".includes(str[i])) {
      yield str[i++];
      continue;
    }
    if (/\d/.test(str[i])) {
      let num = "";
      while (i < str.length && /\d/.test(str[i])) num += str[i++];
      yield num;
      continue;
    }
    throw new Error();
  }
}
```

