# Detect Circular Reference in an Object

### 100. Detect Circular Reference in an Object

Traverses nested properties and verifies if any subtree refers back to an active ancestor on the path.

```javascript
function hasCircularReference(obj, seen = new Set()) {
  if (obj === null || typeof obj !== 'object') {
    return false;
  }

  if (seen.has(obj)) {
    return true;
  }

  seen.add(obj);

  for (const key of Object.keys(obj)) {
    if (hasCircularReference(obj[key], seen)) {
      return true;
    }
  }

  seen.delete(obj);
  return false;
}

```

