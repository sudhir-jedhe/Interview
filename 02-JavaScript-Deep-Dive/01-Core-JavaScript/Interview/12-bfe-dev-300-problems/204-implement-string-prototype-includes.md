# Implement String.prototype.includes()

### 204. Implement `String.prototype.includes()`

Determines whether one string may be found within another string, returning `true` or `false`.

```javascript
String.prototype.myIncludes = function (searchString, position = 0) {
  if (searchString instanceof RegExp) {
    throw new TypeError('First argument to String.prototype.includes cannot be a RegExp');
  }

  const str = String(this);
  const search = String(searchString);
  const pos = Math.max(0, Math.min(Number(position) || 0, str.length));

  return str.indexOf(search, pos) !== -1;
};

```

---

