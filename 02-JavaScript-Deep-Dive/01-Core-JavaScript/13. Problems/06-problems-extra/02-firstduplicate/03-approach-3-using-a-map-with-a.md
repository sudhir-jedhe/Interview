# Approach 3: Using a Map with a for loop

### Approach 3: Using a `Map` with a `for` loop

```javascript
function firstDuplicate(str) {
  const map = new Map();

  for (let i = 0; i < str.length; i++) {
    const num = str[i];

    if (map.get(num)) return num;

    map.set(num, true);
  }

  return null;
}
```

### Explanation

- **Time Complexity**: O(n)
- **Space Complexity**: O(n)
- This is another variation that uses a `Map`. The function loops through the string and checks if a character already exists in the map using `map.get(num)`. If it does, it immediately returns that character.

