# Remove Duplicate Characters in String

**112. Remove Duplicate Characters in String**

```javascript
function removeDuplicates(str) {
  return Array.from(new Set(str)).join("");
}
```

