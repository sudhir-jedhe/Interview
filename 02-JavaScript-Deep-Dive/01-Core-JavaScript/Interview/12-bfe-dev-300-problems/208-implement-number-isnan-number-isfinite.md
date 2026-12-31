# Implement Number.isNaN() & Number.isFinite()

### 208. Implement `Number.isNaN()` & `Number.isFinite()`

```javascript
function myNumberIsNaN(value) {
  // Unlike global isNaN(), Number.isNaN does not coerce non-numeric inputs
  return typeof value === 'number' && value !== value;
}

function myNumberIsFinite(value) {
  // Checks strictly for finite number primitives without implicit type coercion
  return typeof value === 'number' && isFinite(value);
}

```

---

