# Implement Number.isInteger() & Number.isSafeInteger()

### 214. Implement `Number.isInteger()` & `Number.isSafeInteger()`

```javascript
function myNumberIsInteger(value) {
  return typeof value === 'number' && 
         isFinite(value) && 
         Math.floor(value) === value;
}

function myNumberIsSafeInteger(value) {
  return myNumberIsInteger(value) && 
         Math.abs(value) <= Number.MAX_SAFE_INTEGER; // 2^53 - 1
}

```

---

