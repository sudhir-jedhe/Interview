# Solution 1: Vanilla Recursive Deep Merge Function (Pure JS)

#### Solution 1: Vanilla Recursive Deep Merge Function (Pure JS)

To combine deeply nested objects without external libraries, use a recursive merge function that handles plain objects, arrays, and primitives:

```javascript
/**
 * Recursively merges target and source objects.
 */
function deepMerge(target, source) {
  // Return source if target/source are not objects
  if (!isObject(target) || !isObject(source)) {
    return source;
  }

  const output = { ...target };

  Object.keys(source).forEach((key) => {
    if (isObject(source[key]) && key in target && isObject(target[key])) {
      // Recurse if both target and source contain nested objects at key
      output[key] = deepMerge(target[key], source[key]);
    } else {
      // Overwrite or add new primitive / array / object
      output[key] = source[key];
    }
  });

  return output;
}

function isObject(item) {
  return item && typeof item === "object" && !Array.isArray(item);
}

// --- Verification ---
const defaultConfig = {
  theme: { mode: "light", font: "Helvetica" },
  features: { analytics: true, logging: false }
};

const userConfig = {
  theme: { mode: "dark" },
  features: { logging: true }
};

const merged = deepMerge(defaultConfig, userConfig);
console.log(merged);
/*
Output:
{
  theme: { mode: 'dark', font: 'Helvetica' },  ✅ Merged!
  features: { analytics: true, logging: true } ✅ Merged!
}
*/

```

---

