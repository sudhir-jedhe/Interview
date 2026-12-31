# Implement Map, Filter, Reduce, and ForEach Polyfills

### 3. **Implement Map, Filter, Reduce, and ForEach Polyfills**

#### Map Polyfill

```javascript
if (!Array.prototype.map) {
  Array.prototype.map = function(callback, thisArg) {
    const result = [];
    for (let i = 0; i < this.length; i++) {
      result.push(callback.call(thisArg, this[i], i, this));
    }
    return result;
  };
}
```

#### Filter Polyfill

```javascript
if (!Array.prototype.filter) {
  Array.prototype.filter = function(callback, thisArg) {
    const result = [];
    for (let i = 0; i < this.length; i++) {
      if (callback.call(thisArg, this[i], i, this)) {
        result.push(this[i]);
      }
    }
    return result;
  };
}
```

#### Reduce Polyfill

```javascript
if (!Array.prototype.reduce) {
  Array.prototype.reduce = function(callback, initialValue) {
    let accumulator = initialValue !== undefined ? initialValue : this[0];
    for (let i = (initialValue === undefined ? 1 : 0); i < this.length; i++) {
      accumulator = callback(accumulator, this[i], i, this);
    }
    return accumulator;
  };
}
```

#### ForEach Polyfill

```javascript
if (!Array.prototype.forEach) {
  Array.prototype.forEach = function(callback, thisArg) {
    for (let i = 0; i < this.length; i++) {
      callback.call(thisArg, this[i], i, this);
    }
  };
}
```

---

