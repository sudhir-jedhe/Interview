# Implement String.prototype.matchAll()

### 221. Implement `String.prototype.matchAll()`

Returns an iterator yielding all matches, including capturing groups, when matching a string against a regular expression.

```javascript
String.prototype.myMatchAll = function (regexp) {
  const str = String(this);

  if (regexp instanceof RegExp && !regexp.flags.includes('g')) {
    throw new TypeError('String.prototype.matchAll called with a non-global RegExp');
  }

  // Clone regexp to preserve state and ensure global flag is present
  const matcher = regexp instanceof RegExp
    ? new RegExp(regexp.source, regexp.flags)
    : new RegExp(regexp, 'g');

  function* generator() {
    let match;
    while ((match = matcher.exec(str)) !== null) {
      yield match;
      // Advance lastIndex on zero-length matches to avoid infinite loops
      if (match[0] === '') {
        matcher.lastIndex++;
      }
    }
  }

  return generator();
};

```

---

