# Validate Parentheses (validate)

### 102. Validate Parentheses (`validate`)

Checks if a string of brackets `()`, `{}`, `[]` is balanced and properly closed in the correct order.

```javascript
function validate(str) {
  const stack = [];
  const map = {
    ')': '(',
    '}': '{',
    ']': '['
  };

  for (const char of str) {
    if (char === '(' || char === '{' || char === '[') {
      stack.push(char);
    } else if (char === ')' || char === '}' || char === ']') {
      if (stack.pop() !== map[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

```

---

