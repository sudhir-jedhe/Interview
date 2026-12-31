To filter an array of records (objects) by excluding any record that matches one or more blacklisted property–value pairs, you test each record against the blacklist criteria using `Array.prototype.filter()`.

---

### 1. The Standard JavaScript Implementation

This implementation handles arbitrary blacklist shapes, multiple values per key (via arrays or `Set`s), and supports nested property paths.

```javascript
/**
 * Filters out records matching any blacklisted key-value pair.
 * 
 * @param {Array<Object>} records - The array of objects to filter.
 * @param {Object} blacklist - Key-value mapping of disallowed attributes.
 *                             Values can be primitives, arrays, or Sets.
 * @returns {Array<Object>} Filtered records.
 */
function filterByBlacklist(records, blacklist) {
  // Pre-normalize blacklist entries into Sets for O(1) lookup
  const normalizedRules = Object.entries(blacklist).map(([key, value]) => {
    let checkFn;

    if (value instanceof Set) {
      checkFn = (val) => value.has(val);
    } else if (Array.isArray(value)) {
      const set = new Set(value);
      checkFn = (val) => set.has(val);
    } else if (typeof value === 'function') {
      // Allows dynamic predicate matching (e.g., regex, range checks)
      checkFn = value;
    } else {
      // Exact primitive match
      checkFn = (val) => val === value;
    }

    return { key, checkFn };
  });

  return records.filter((record) => {
    // If ANY rule matches, reject (exclude) the record
    const isBlacklisted = normalizedRules.some(({ key, checkFn }) => {
      const recordValue = getNestedValue(record, key);
      return recordValue !== undefined && checkFn(recordValue);
    });

    return !isBlacklisted;
  });
}

/**
 * Resolves dot-notated paths like "user.role" or top-level keys like "status".
 */
function getNestedValue(obj, path) {
  if (!obj) return undefined;
  if (!path.includes('.')) return obj[path];
  return path.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);
}

```

---

### 2. Example Usage

```javascript
const users = [
  { id: 1, name: 'Alice', role: 'admin', status: 'active', country: 'US' },
  { id: 2, name: 'Bob', role: 'guest', status: 'suspended', country: 'CA' },
  { id: 3, name: 'Charlie', role: 'moderator', status: 'pending', country: 'DE' },
  { id: 4, name: 'Dave', role: 'user', status: 'banned', country: 'US' },
  { id: 5, name: 'Eve', role: 'user', status: 'active', country: 'RU' },
];

// Define blacklisted rules
const blacklist = {
  // Single primitive match
  role: 'guest',

  // Multiple matched values (via Array or Set)
  status: ['suspended', 'banned'],

  // Dynamic rule via function
  country: (c) => c === 'RU',
};

const cleanUsers = filterByBlacklist(users, blacklist);

console.log(cleanUsers);
/*
Output:
[
  { id: 1, name: 'Alice', role: 'admin', status: 'active', country: 'US' },
  { id: 3, name: 'Charlie', role: 'moderator', status: 'pending', country: 'DE' }
]
*/

```

---

### 3. Nested Objects & Deep Paths

The utility supports deep path checks without runtime errors when intermediary keys are missing:

```javascript
const transactions = [
  { id: 'tx_1', meta: { riskScore: 85, flag: 'bot' }, amount: 200 },
  { id: 'tx_2', meta: { riskScore: 10, flag: 'normal' }, amount: 450 },
  { id: 'tx_3', meta: null, amount: 15 },
];

const safeTransactions = filterByBlacklist(transactions, {
  'meta.flag': ['bot', 'suspicious'],
  'meta.riskScore': (score) => score > 80,
});

console.log(safeTransactions);
/*
Output:
[
  { id: 'tx_2', meta: { riskScore: 10, flag: 'normal' }, amount: 450 },
  { id: 'tx_3', meta: null, amount: 15 }
]
*/

```

---

### 4. Performance Optimization for Large Datasets ($10^5+$ records)

If processing very large arrays:

* **Avoid string splitting on hot paths:** Normalize dot-separated path strings into pre-split arrays once before iterating through records.
* **Use `Set.has()`:** Ensures $O(1)$ lookup rather than calling `Array.prototype.includes()` ($O(M)$) inside the nested loop.

```javascript
function compileBlacklistFilter(blacklist) {
  const compiled = Object.entries(blacklist).map(([path, target]) => {
    const keys = path.split('.');
    const lookup =
      target instanceof Set
        ? target
        : new Set(Array.isArray(target) ? target : [target]);

    return (record) => {
      let curr = record;
      for (let i = 0; i < keys.length; i++) {
        if (curr == null) return false;
        curr = curr[keys[i]];
      }
      return lookup.has(curr);
    };
  });

  return (record) => {
    for (let i = 0; i < compiled.length; i++) {
      if (compiled[i](record)) return false; // Immediate reject
    }
    return true;
  };
}

// Usage:
const isClean = compileBlacklistFilter({ status: ['banned', 'suspended'], role: 'bot' });
const filtered = largeDataset.filter(isClean);

```

Your implementation uses a good approach: **precompile blacklist rules, use&#x20;**`Set`**&#x20;for multiple values, and use&#x20;**`filter()`**&#x20;with early rejection.**

However, there are several correctness issues worth fixing before using this in production or presenting it in a senior JavaScript interview.

# **1. Issues in the current implementation**

| Issue                       | Explanation                                                                                                       |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `recordValue !== undefined` | A blacklist cannot match an explicitly `undefined` property.                                                      |
| `getNestedValue()`          | Uses truthiness checks, which can incorrectly stop traversal when an intermediate value is `0`, `false`, or `""`. |
| `===` vs `Set.has()`        | `Set.has()` uses SameValueZero; `===` does not match `NaN`.                                                       |
| Function predicates         | The optimized implementation does not support predicate functions, unlike the standard implementation.            |
| Nested paths                | Dot notation cannot distinguish a literal key such as `"user.name"` from a nested path.                           |
| Object keys                 | `Object.entries()` ignores symbol keys and non-enumerable properties.                                             |

Let's correct the important issues.

# **2. Recommended implementation**

This version supports:

* Primitive blacklist values.
* Arrays and Sets of blacklist values.
* Predicate functions.
* Nested property paths.
* Explicit `undefined` values.
* Safe traversal through missing or null intermediate properties.

```javascript
function getNestedValue(obj, path) {
  const keys = Array.isArray(path) ? path : path.split(".");

  let current = obj;

  for (const key of keys) {
    if (current == null) {
      return { found: false, value: undefined };
    }

    if (!Object.prototype.hasOwnProperty.call(current, key)) {
      return { found: false, value: undefined };
    }

    current = current[key];
  }

  return { found: true, value: current };
}

function filterByBlacklist(records, blacklist) {
  const rules = Object.entries(blacklist).map(([path, target]) => {
    const keys = path.split(".");

    if (typeof target === "function") {
      return {
        keys,
        matches: target
      };
    }

    const values = target instanceof Set
      ? target
      : Array.isArray(target)
        ? new Set(target)
        : new Set([target]);

    return {
      keys,
      matches: value => values.has(value)
    };
  });

  return records.filter(record => {
    return !rules.some(({ keys, matches }) => {
      const result = getNestedValue(record, keys);

      return result.found && matches(result.value);
    });
  });
}
```

### **Example**

```javascript
const users = [
  { id: 1, role: "admin", status: "active" },
  { id: 2, role: "guest", status: "active" },
  { id: 3, role: "user", status: "banned" },
  { id: 4, role: "user", status: "active" },
  { id: 5, role: "user", status: undefined }
];

const blacklist = {
  role: "guest",
  status: ["banned", undefined]
};

console.log(filterByBlacklist(users, blacklist));
```

Output:

```javascript
[
  { id: 1, role: "admin", status: "active" },
  { id: 4, role: "user", status: "active" }
]
```

Notice that record 5 is excluded because it has an explicitly present `status` property whose value is `undefined`.

# **3. Important correction: nested property traversal**

Your original implementation:

```javascript
return path.split(".").reduce(
  (acc, part) => (acc ? acc[part] : undefined),
  obj
);
```

Problem: it uses a truthiness check.

Consider:

```javascript
const record = {
  user: {
    active: false
  }
};
```

A path such as `user.active.value` should stop because `false` is not an object. However, paths through valid intermediate values such as `0` or `""` should not be rejected merely because they are falsy.

Use a nullish check:

```javascript
function getValue(obj, path) {
  return path.split(".").reduce(
    (current, key) =>
      current == null ? undefined : current[key],
    obj
  );
}
```

For production filtering, the earlier `getNestedValue()` version is better because it also distinguishes a missing property from an existing property containing `undefined`.

# **4. Performance analysis**

Let:

* \\(N\\) = number of records.
* \\(K\\) = number of blacklist rules.
* \\(D\\) = maximum nested path depth.
* \\(M\\) = number of values in a blacklist array.

| Approach                              | Approximate time complexity           |
| ------------------------------------- | ------------------------------------- |
| Basic filtering with `includes()`     | \\(O(N \times K \times D \times M)\\) |
| Precompiled Sets                      | \\(O(N \times K \times D)\\) average  |
| Precompiled Sets with early rejection | Best-case work can be much lower      |

The optimized implementation avoids repeatedly creating Sets and splitting paths.

One qualification: `Set.has()` is generally expected to provide efficient lookup, but ECMAScript does not guarantee strict O(1) lookup complexity.

Also, if your blacklist contains predicate functions, their execution cost must be included in the performance analysis.

# **5. Alternative: compile the filter once**

For repeated filtering against the same blacklist, this is a cleaner reusable design:

```javascript
const isClean = compileBlacklistFilter({
  status: ["banned", "suspended"],
  role: "bot"
});

const firstResult = recordsA.filter(isClean);
const secondResult = recordsB.filter(isClean);
```

The compiler should normalize paths and values once, rather than doing that work for every dataset.

This is especially useful in:

* API response processing.
* Large transaction filtering.
* Admin dashboards.
* Permission and access-control filtering.

# **6. Real-world senior-level considerations**

**1. Should blacklist matching use strict equality or deep equality?**

The current implementation uses value identity/equality. For objects, `Set.has()` compares references, not object contents.

**2. Should nested paths support arrays?**

For example, `orders.0.status`. The current dot-path implementation supports this because array indexes can be accessed as property keys.

**3. Should inherited properties be considered?**

The recommended implementation uses `hasOwnProperty`, so inherited properties are ignored. This is often preferable when filtering API records.

**4. Should a missing property match an&#x20;**`undefined`**&#x20;blacklist value?**

This is a business-rule decision. The implementation above says no: only an explicitly existing property matches.

**5. Should the filter mutate the original array or records?**

No. `filter()` creates a new array, but the retained record objects are the same references. It does not deep-clone them.

# **7. Senior JavaScript interview questions**

**Interview practice**

14/14 revealed

1.Why use Set instead of Array.includes() for blacklist matching?

Set provides efficient membership checks on average and avoids repeatedly scanning a blacklist array.

2.What is the time complexity of filtering N records against K rules with maximum path depth D?

With precompiled Sets, approximately O(N × K × D) average, assuming constant-time property access and membership checks.

3.Why is recordValue !== undefined insufficient for checking property existence?

Because a property can exist and explicitly contain undefined. Use Object.hasOwn() or hasOwnProperty().

4.What is the difference between filter() and find()?

filter() returns all matching elements in a new array; find() returns the first matching element or undefined.

5.Does filter() mutate the original array?

No. It returns a new array, but the retained objects are shared references.

6.How does Set.has() compare object values?

By reference identity, not deep object equality.

7.How would you support blacklist rules for nested arrays?

Resolve paths such as orders.0.status or implement a path resolver that supports array traversal and wildcard segments.

8.Why should blacklist rules be precompiled?

It avoids repeated path splitting, Set construction, and rule normalization during each record comparison.

9.What is the difference between some() and every() in this implementation?

some() rejects a record when at least one blacklist rule matches. every() would require all rules to match.

10.How would you handle case-insensitive blacklist matching?

Normalize both the record value and blacklist values using the same normalization function, such as toLowerCase(), before comparison.

11.How would you support range-based blacklist rules?

Use predicate functions, such as score => score >= 80.

12.What happens if a nested property is null?

The path resolver stops safely and reports that the remaining path was not found.

13.Would you use Object.entries() if blacklist keys could be symbols?

No. Use Reflect.ownKeys() or Object.getOwnPropertySymbols() as appropriate.

14.How would you optimize filtering millions of records?

Precompile rules, avoid allocations inside the hot loop, use early rejection, profile real workloads, and consider processing data in chunks or at the data-source level.

Hide all answers

## **Final takeaway**

For a senior JavaScript interview, remember this pattern:

1. Normalize blacklist rules once.
2. Convert multiple values into Sets.
3. Precompile nested paths.
4. Use `filter()` to create the output array.
5. Use `some()` for the "exclude if any rule matches" condition.
6. Use early rejection to avoid unnecessary checks.

**One important design decision:** Always define whether missing properties, explicit `undefined`, inherited properties, and object-reference values should count as blacklist matches. Those details determine whether the filtering utility is actually correct.
