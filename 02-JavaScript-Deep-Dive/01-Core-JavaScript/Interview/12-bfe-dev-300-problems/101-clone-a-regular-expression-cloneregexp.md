# Clone a Regular Expression (cloneRegExp)

### 101. Clone a Regular Expression (`cloneRegExp`)

Copies the source pattern and all relevant flags (`g`, `i`, `m`, `s`, `u`, `y`) into a new `RegExp` instance while preserving `lastIndex`.

```javascript
function cloneRegExp(regexp) {
  const flags = regexp.flags !== undefined
    ? regexp.flags
    : [
        regexp.global ? 'g' : '',
        regexp.ignoreCase ? 'i' : '',
        regexp.multiline ? 'm' : '',
        regexp.dotAll ? 's' : '',
        regexp.unicode ? 'u' : '',
        regexp.sticky ? 'y' : ''
      ].join('');

  const clone = new RegExp(regexp.source, flags);
  clone.lastIndex = regexp.lastIndex;
  return clone;
}

```

---

