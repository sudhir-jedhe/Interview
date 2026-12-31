# Uncompress String ("3(ab2(c))" $\rightarrow$ "abccabccabcc")

**173. Uncompress String (`"3(ab2(c))"` $\rightarrow$ `"abccabccabcc"`)**

```javascript
function uncompress(str) {
  const stack = [];
  let num = 0,
    s = "";
  for (const c of str) {
    if (/\d/.test(c)) num = num * 10 + +c;
    else if (c === "(") {
      stack.push(s, num);
      s = "";
      num = 0;
    } else if (c === ")") {
      const count = stack.pop(),
        prev = stack.pop();
      s = prev + s.repeat(count);
    } else s += c;
  }
  return s;
}
```

