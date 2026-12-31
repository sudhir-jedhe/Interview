# Compress a String ("aabcccccaaa" $\rightarrow$ "a2b1c5a3")

**97. Compress a String (`"aabcccccaaa"` $\rightarrow$ `"a2b1c5a3"`)**

```javascript
function compress(str) {
  let res = "",
    count = 1;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i + 1]) count++;
    else {
      res += str[i] + (count > 1 ? count : "");
      count = 1;
    }
  }
  return res;
}
```

