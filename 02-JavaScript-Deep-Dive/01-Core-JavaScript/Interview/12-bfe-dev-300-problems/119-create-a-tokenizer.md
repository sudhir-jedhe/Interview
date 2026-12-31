# Create a Tokenizer

### 119. Create a Tokenizer

Breaks an arithmetic expression string into individual numeric, operator, and parenthesis tokens.

```javascript
function* tokenize(str) {
  let i = 0;

  while (i < str.length) {
    const char = str[i];

    if (/\s/.test(char)) {
      i++;
      continue;
    }

    if (/[+\-*/()]/.test(char)) {
      yield char;
      i++;
      continue;
    }

    if (/\d/.test(char)) {
      let num = '';
      while (i < str.length && /\d/.test(str[i])) {
        num += str[i++];
      }
      yield num;
      continue;
    }

    throw new Error(`Unexpected character: ${char}`);
  }
}

```

---

