# Longest Substring with Unique Characters

**87. Longest Substring with Unique Characters**

```javascript
function lengthOfLongestSubstring(s) {
  let map = new Map(),
    max = 0,
    l = 0;
  for (let r = 0; r < s.length; r++) {
    if (map.has(s[r]) && map.get(s[r]) >= l) l = map.get(s[r]) + 1;
    map.set(s[r], r);
    max = Math.max(max, r - l + 1);
  }
  return max;
}
```

