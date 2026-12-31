# Implement Array.prototype.push()

### 198. Implement `Array.prototype.push()`

Appends the given elements to the end of an array and returns the new length.

```javascript
Array.prototype.myPush = function (...items) {
  let len = this.length >>> 0;

  for (let i = 0; i < items.length; i++) {
    this[len] = items[i];
    len++;
  }

  this.length = len;
  return len;
};

```

---

