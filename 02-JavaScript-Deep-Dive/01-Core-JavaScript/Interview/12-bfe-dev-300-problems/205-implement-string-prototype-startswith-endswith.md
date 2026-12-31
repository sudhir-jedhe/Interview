# Implement String.prototype.startsWith() & endsWith()

### 205. Implement `String.prototype.startsWith()` & `endsWith()`

```javascript
String.prototype.myStartsWith = function (searchString, position = 0) {
  if (searchString instanceof RegExp) {
    throw new TypeError('First argument cannot be a RegExp');
  }

  const str = String(this);
  const search = String(searchString);
  const pos = Math.max(0, Math.min(Number(position) || 0, str.length));

  return str.slice(pos, pos + search.length) === search;
};

String.prototype.myEndsWith = function (searchString, endPosition = this.length) {
  if (searchString instanceof RegExp) {
    throw new TypeError('First argument cannot be a RegExp');
  }

  const str = String(this);
  const search = String(searchString);
  const endPos = Math.max(0, Math.min(Number(endPosition) || 0, str.length));

  return str.slice(endPos - search.length, endPos) === search;
};

```

---

