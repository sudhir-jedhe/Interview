# Method 1: Using Object.keys() and reduce() (Functional & Clean)

### Method 1: Using `Object.keys()` and `reduce()` (Functional & Clean)

This approach iterates through the original object's keys and builds a new object, adding only the keys that are **not** present in your exclusion array.

```javascript
function omit(obj, keysToOmit) {
  // Convert array to a Set for O(1) lookup performance
  const omitSet = new Set(keysToOmit);

  return Object.keys(obj).reduce((acc, key) => {
    if (!omitSet.has(key)) {
      acc[key] = obj[key];
    }
    return acc;
  }, {});
}

// Example usage:
const user = {
  id: 101,
  firstName: "Jane",
  lastName: "Doe",
  passwordHash: "secret123",
  ssn: "000-00-0000"
};

const publicUser = omit(user, ["passwordHash", "ssn"]);

console.log(publicUser);
// Output: { id: 101, firstName: "Jane", lastName: "Doe" }

console.log(user);
// Original object remains unchanged!

```

---

