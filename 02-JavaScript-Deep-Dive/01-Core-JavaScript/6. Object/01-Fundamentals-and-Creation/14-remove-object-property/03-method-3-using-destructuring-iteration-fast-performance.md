# Method 3: Using Destructuring Iteration (Fast Performance)

### Method 3: Using Destructuring Iteration (Fast Performance)

For large objects or performance-critical loops, a standard `for...in` loop combined with `Object.hasOwn` (or `hasOwnProperty`) avoids array allocations and performs faster than `.reduce()` or `.filter()`.

```javascript
function omit(obj, keysToOmit) {
  const omitSet = new Set(keysToOmit);
  const result = {};

  for (const key in obj) {
    // Ensure we only check own properties and skip keys in the omit list
    if (Object.hasOwn(obj, key) && !omitSet.has(key)) {
      result[key] = obj[key];
    }
  }

  return result;
}

```

---

### Key Design Considerations

1. **`Set` Lookup Optimization:** Wrapping `keysToOmit` in `new Set(keysToOmit)` changes lookup time from $O(N)$ (`Array.prototype.includes`) to $O(1)$ (`Set.prototype.has`). This guarantees linear execution time $O(K)$, where $K$ is the number of keys on the object, regardless of how many keys you pass to omit.
2. **Shallow Copy Warning:** All of these functions produce a **shallow copy**. If your object contains nested objects or arrays, the references to those inner structures are shared between the original and new objects.
3. **Inherited Properties:** Using `Object.keys()` or `Object.hasOwn()` guarantees that inherited properties from the object's prototype are excluded from the output.

Show me how to implement a deep Omit function that can handle nested objects and paths like 'user.address.zip'.
Here is a complete, non-mutating implementation of a `deepOmit` function that supports dot-notation paths (e.g., `'user.address.zip'`), handles nested arrays, and leaves the original object untouched.

---

### Implementation

```javascript
function deepOmit(obj, pathsToOmit) {
  // Edge case guard: return primitives, null, or undefined as-is
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  // Handle Arrays recursively
  if (Array.isArray(obj)) {
    return obj.map((item) => deepOmit(item, pathsToOmit));
  }

  // 1. Group paths by top-level key and target sub-paths
  // Example: ['address.city', 'address.zip', 'name']
  // becomes:
  // {
  //   address: ['city', 'zip'],
  //   name: [] // empty array means omit the key entirely
  // }
  const pathMap = {};
  for (const path of pathsToOmit) {
    const dotIndex = path.indexOf('.');
    if (dotIndex === -1) {
      // Direct property omission at current level
      pathMap[path] = pathMap[path] || [];
    } else {
      // Nested path split into current level key and remaining path
      const currentKey = path.slice(0, dotIndex);
      const remainingPath = path.slice(dotIndex + 1);
      pathMap[currentKey] = pathMap[currentKey] || [];
      pathMap[currentKey].push(remainingPath);
    }
  }

  // 2. Reconstruct object without omitted keys
  const result = {};

  for (const key in obj) {
    if (!Object.hasOwn(obj, key)) continue;

    // Skip key completely if explicitly targeted at this level without remaining sub-paths
    if (Object.hasOwn(pathMap, key) && pathMap[key].length === 0) {
      continue;
    }

    // Recursively process nested path if sub-paths exist
    if (Object.hasOwn(pathMap, key) && pathMap[key].length > 0) {
      result[key] = deepOmit(obj[key], pathMap[key]);
    } else if (typeof obj[key] === 'object' && obj[key] !== null) {
      // Deep clone untouched nested objects to guarantee immutability
      result[key] = deepOmit(obj[key], []);
    } else {
      result[key] = obj[key];
    }
  }

  return result;
}

```

---

### Example Usage

```javascript
const userData = {
  id: 101,
  profile: {
    name: "Jane Doe",
    settings: {
      theme: "dark",
      notifications: true,
      apiKey: "secret-12345"
    }
  },
  contacts: [
    { type: "email", value: "jane@example.com", verified: true },
    { type: "phone", value: "555-0199", verified: false }
  ]
};

// Paths using dot-notation
const paths = [
  "profile.settings.apiKey", // Deep key
  "contacts.verified"         // Key inside an array of objects
];

const cleanedData = deepOmit(userData, paths);

console.log(cleanedData);
/*
Output:
{
  id: 101,
  profile: {
    name: "Jane Doe",
    settings: {
      theme: "dark",
      notifications: true
      // apiKey is removed
    }
  },
  contacts: [
    { type: "email", value: "jane@example.com" }, // verified is removed
    { type: "phone", value: "555-0199" }          // verified is removed
  ]
}
*/

// Original object remains intact
console.log(userData.profile.settings.apiKey); // "secret-12345"

```

---

### Key Mechanics

1. **Path Grouping ($O(N)$ Parsing):** Instead of traversing the entire object tree repeatedly for every path, `pathMap` parses top-level segments in one pass. It routes sub-paths (`city`, `zip`) to their parent key (`address`).
2. **Recursive Cloning:** Untouched nested objects and arrays are recursively recreated rather than referenced directly, ensuring **true immutability** (modifying `cleanedData.profile` will not mutate `userData.profile`).
3. **Array Mapping:** When a path targets a collection (e.g., `'contacts.verified'`), the function automatically maps through each item in the array to strip the key from every element.

Here is how to implement a deep `pick` function in JavaScript that extracts only specified dot-notation paths (including nested objects and array indices) while preserving the original object's structure.

### Deep Pick Implementation

```javascript
function deepPick(obj, paths) {
  if (!obj || typeof obj !== 'object') return {};

  const result = {};

  for (const path of paths) {
    const keys = path.split('.');
    let currentSource = obj;
    let currentTarget = result;
    let isValidPath = true;

    // Traverse the source object along the dot-notation path
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];

      // Check if path exists in source
      if (currentSource === null || currentSource === undefined || !(key in currentSource)) {
        isValidPath = false;
        break;
      }

      // If it's the last key in the path, assign the actual value
      if (i === keys.length - 1) {
        currentTarget[key] = currentSource[key];
      } else {
        // Prepare intermediate object/array structure if it doesn't exist yet
        const nextKey = keys[i + 1];
        const isNextKeyArrayIndex = !isNaN(Number(nextKey));

        if (!(key in currentTarget)) {
          currentTarget[key] = isNextKeyArrayIndex ? [] : {};
        }

        currentTarget = currentTarget[key];
        currentSource = currentSource[key];
      }
    }
  }

  return result;
}

```

---

### Example Usage

```javascript
const user = {
  id: 101,
  profile: {
    name: {
      first: 'John',
      last: 'Doe'
    },
    contacts: [
      { type: 'email', value: 'john@example.com' },
      { type: 'phone', value: '555-0199' }
    ]
  },
  settings: {
    theme: 'dark',
    notifications: true
  }
};

const picked = deepPick(user, [
  'id',
  'profile.name.first',
  'profile.contacts.0.value',
  'settings.theme'
]);

console.log(picked);
/*
Output:
{
  id: 101,
  profile: {
    name: {
      first: 'John'
    },
    contacts: [
      { value: 'john@example.com' }
    ]
  },
  settings: {
    theme: 'dark'
  }
}
*/

```

---

### How It Works

1. **Path Splitting (`path.split('.')`):** Converts string paths like `"profile.name.first"` into an array of individual keys: `["profile", "name", "first"]`.
2. **Path Verification:** Iterates through `obj` key by key using `key in currentSource`. If any segment of the path is missing or hits a `null`/`undefined` parent, it safely aborts that path without throwing an error.
3. **Structure Reconstruction:** As it walks down the path, it builds matching dynamic target nodes (`{}` for object keys or `[]` if the next segment is a numeric index) inside `result`.
4. **Value Assignment:** Once it reaches the last key in the path array, it assigns the value directly to the deeply constructed path inside `result`.
