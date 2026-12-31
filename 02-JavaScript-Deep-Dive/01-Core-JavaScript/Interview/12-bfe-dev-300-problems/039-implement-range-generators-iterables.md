# Implement range() (Generators / Iterables)

### 39. Implement `range()` (Generators / Iterables)

```javascript
function* range(from, to) {
  for (let i = from; i <= to; i++) {
    yield i;
  }
}

```

---

