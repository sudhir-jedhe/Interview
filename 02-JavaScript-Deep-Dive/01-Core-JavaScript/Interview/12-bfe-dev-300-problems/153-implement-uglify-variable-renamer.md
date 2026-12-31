# Implement uglify() (Variable Renamer)

### 153. Implement `uglify()` (Variable Renamer)

Renames variable names systematically to shortest identifiers (`a`, `b`, ..., `z`, `aa`, `ab`, etc.).

```javascript
function uglify(code) {
  const varMap = new Map();
  let count = 0;

  function generateName(n) {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let name = '';
    let base = chars.length;

    do {
      name = chars[n % base] + name;
      n = Math.floor(n / base) - 1;
    } while (n >= 0);

    return name;
  }

  return code.replace(/\b([a-zA-Z_$][a-zA-Z0-9_$]*)\b/g, (match) => {
    // Retain JS keywords / primitives if needed, otherwise assign minified identifier
    if (!varMap.has(match)) {
      varMap.set(match, generateName(count++));
    }
    return varMap.get(match);
  });
}

```

---

