# Remove Duplicate Characters in a String

### 112. Remove Duplicate Characters in a String

Removes repeated characters, keeping only their first occurrence while preserving the original order.

```javascript
function smallestUniqueSubstr(str) {
  return Array.from(new Set(str)).join('');
}

```

---

