# Implement String.prototype.replaceAll()

### 217. Implement `String.prototype.replaceAll()`

Replaces all occurrences of a search string or RegExp with a replacement string or replacer function.

```javascript
String.prototype.myReplaceAll = function (searchValue, replaceValue) {
  const str = String(this);

  if (searchValue instanceof RegExp) {
    if (!searchValue.global) {
      throw new TypeError('String.prototype.replaceAll called with a non-global RegExp');
    }
    return str.replace(searchValue, replaceValue);
  }

  const search = String(searchValue);
  if (search === '') {
    // Standard spec behavior: insert replaceValue between every character and at boundaries
    const rep = typeof replaceValue === 'function' ? replaceValue('', 0, str) : String(replaceValue);
    return rep + str.split('').join(rep) + rep;
  }

  return str.split(search).join(
    typeof replaceValue === 'function' ? replaceValue(search) : String(replaceValue)
  );
};

```

---

