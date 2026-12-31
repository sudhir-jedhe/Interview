# Validate String of Parentheses

**102. Validate String of Parentheses**

```javascript
function validate(s) {
  const stack = [],
    map = { ")": "(", "}": "{", "]": "[" };
  for (const c of s) {
    if ("({[".includes(c)) stack.push(c);
    else if (stack.pop() !== map[c]) return false;
  }
  return !stack.length;
}
```

