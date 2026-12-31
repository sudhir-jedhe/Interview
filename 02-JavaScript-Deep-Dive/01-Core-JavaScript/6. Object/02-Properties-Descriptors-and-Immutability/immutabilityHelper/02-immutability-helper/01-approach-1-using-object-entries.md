# Approach 1: Using Object.entries

### Approach 1: Using Object.entries

The first approach you provided is based on using `Object.entries(command)` to iterate through the command object and apply operations like `$push`, `$set`, `$merge`, and `$apply`. The problem here is that you are returning immediately after applying the first operation (e.g., `$push`), which would break the recursion for nested properties.

Here's a corrected version of this approach:

```javascript
/**
 * @param {any} data
 * @param {Object} command
 */
function update(data, command) {
  for (const [key, value] of Object.entries(command)) {
    switch (key) {
      case "$push":
        return [...data, ...value]; // Add items to array
      case "$set":
        return value; // Replace the target with the new value
      case "$merge":
        if (!(data instanceof Object)) {
          throw new Error("Bad merge: Data is not an object");
        }
        return { ...data, ...value }; // Merge objects
      case "$apply":
        return value(data); // Apply a function
      default:
        if (data instanceof Array) {
          const res = [...data];
          res[key] = update(data[key], value); // Recursive update on array element
          return res;
        } else {
          return {
            ...data,
            [key]: update(data[key], value), // Recursive update on object property
          };
        }
    }
  }
}
```

