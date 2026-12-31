# Approach 2: Simplified areObjectsEqual for Shallow Comparison

### **Approach 2: Simplified `areObjectsEqual` for Shallow Comparison**

You also have a simplified function `areObjectsEqual` which compares objects **shallowly** (i.e., only their immediate properties, not nested ones).

```javascript
export const areObjectsEqual = (obj1, obj2) => {
  let obj1Keys = Object.keys(obj1);
  let obj2Keys = Object.keys(obj2);

  if (obj1Keys.length !== obj2Keys.length) {
    return false;
  }

  for (let key of obj1Keys) {
    if (obj1[key] !== obj2[key]) {
      return false;
    }
  }

  return true;
};
```

This approach is useful for **non-nested objects** but doesn't handle deep comparisons like arrays and nested objects. You can use this as a helper function if needed.

### **Additional Edge Cases**

- **NaN**: `NaN !== NaN`, so you might need a special check for `NaN` values.
- **Date objects**: `new Date(2021, 0, 1)` needs to be compared by value (i.e., `getTime()`).
- **RegExp**: Should be compared by their source and flags.

If you need to extend the function to handle these, you can add specific checks for these types.

### **Conclusion**

The implementation of `isEqual` ensures that the objects are deeply compared, supporting circular references and proper type handling. The function recursively checks all properties, handles arrays, objects, and ensures correct behavior for objects with circular references.
