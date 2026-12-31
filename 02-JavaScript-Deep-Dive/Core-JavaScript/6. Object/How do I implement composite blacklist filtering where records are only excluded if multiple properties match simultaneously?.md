To exclude a record only when **multiple properties match simultaneously** (a logical **AND** condition per blacklist rule), each blacklist rule must define a composite set of criteria. A record is dropped if it satisfies **all** criteria of at least **one** composite rule.

---

### 1. The Implementation

This implementation accepts a list of compound blacklist objects. It supports primitives, arrays of acceptable matching values (using `Set` for $O(1)$ lookups), and deep nested dot-paths.

```javascript
/**
 * Resolves dot-notated property paths (e.g., "meta.risk.level").
 */
function getPathValue(obj, pathSegments) {
  let curr = obj;
  for (let i = 0; i < pathSegments.length; i++) {
    if (curr == null) return undefined;
    curr = curr[pathSegments[i]];
  }
  return curr;
}

/**
 * Pre-compiles composite blacklist rules for high-performance filtering.
 * 
 * @param {Array<Object>} compositeRules - Array of rule objects.
 * Every key-value pair within a rule must match for the rule to trigger (AND).
 * If ANY rule triggers, the record is rejected (OR).
 */
function createCompositeBlacklistFilter(compositeRules) {
  // Pre-compile rules into optimized matchers
  const compiledRules = compositeRules.map((rule) => {
    const conditions = Object.entries(rule).map(([path, target]) => {
      const pathSegments = path.split('.');

      let matcher;
      if (typeof target === 'function') {
        matcher = target;
      } else if (target instanceof Set) {
        matcher = (val) => target.has(val);
      } else if (Array.isArray(target)) {
        const set = new Set(target);
        matcher = (val) => set.has(val);
      } else {
        matcher = (val) => val === target;
      }

      return { pathSegments, matcher };
    });

    // A composite rule matches ONLY if EVERY condition inside it matches (AND)
    return function matchesRule(record) {
      return conditions.every(({ pathSegments, matcher }) => {
        const value = getPathValue(record, pathSegments);
        return value !== undefined && matcher(value);
      });
    };
  });

  // Filter callback: keep records that do NOT match ANY composite rule
  return function isAllowed(record) {
    for (let i = 0; i < compiledRules.length; i++) {
      if (compiledRules[i](record)) {
        return false; // Matched a composite blacklist rule -> EXCLUDE
      }
    }
    return true; // Passed all composite rules -> KEEP
  };
}

/**
 * Main helper function to filter records.
 */
function filterByCompositeBlacklist(records, compositeRules) {
  const isAllowed = createCompositeBlacklistFilter(compositeRules);
  return records.filter(isAllowed);
}

```

---

### 2. Example Usage

Consider an access-control system where users are only blacklisted under specific simultaneous combinations:

* **Rule 1:** `role: 'contractor'` **AND** `status: 'pending'` (active contractors or pending full-time employees are fine).
* **Rule 2:** `country: 'US'` **AND** `riskLevel: 'high'` **AND** `verified: false`.

```javascript
const users = [
  // Excluded by Rule 1: contractor + pending
  { id: 1, name: 'Alice', role: 'contractor', status: 'pending', country: 'US', meta: { risk: 'low', verified: true } },

  // Kept: contractor, but status is active
  { id: 2, name: 'Bob', role: 'contractor', status: 'active', country: 'US', meta: { risk: 'low', verified: true } },

  // Kept: pending, but role is employee
  { id: 3, name: 'Charlie', role: 'employee', status: 'pending', country: 'CA', meta: { risk: 'low', verified: true } },

  // Excluded by Rule 2: US + high risk + not verified
  { id: 4, name: 'Dave', role: 'employee', status: 'active', country: 'US', meta: { risk: 'high', verified: false } },

  // Kept: US + high risk, but verified is true
  { id: 5, name: 'Eve', role: 'employee', status: 'active', country: 'US', meta: { risk: 'high', verified: true } },
];

const compositeBlacklist = [
  // Composite Rule 1 (Simultaneous AND)
  {
    role: 'contractor',
    status: 'pending',
  },

  // Composite Rule 2 (Simultaneous AND with nested paths & multiple matches)
  {
    country: ['US', 'CA'],
    'meta.risk': 'high',
    'meta.verified': false,
  },
];

const cleanUsers = filterByCompositeBlacklist(users, compositeBlacklist);

console.log(cleanUsers.map((u) => u.name));
// Output: [ 'Bob', 'Charlie', 'Eve' ]

```

---

### 3. How the Logic Evaluates

The boolean logic applied to each record evaluates according to **De Morgan's Laws**:

$$\text{Keep} = \neg (\text{Rule}_1 \lor \text{Rule}_2 \lor \dots \lor \text{Rule}_N)$$

$$\text{Where each rule is: } \text{Rule}_i = (\text{Condition}_{i1} \land \text{Condition}_{i2} \land \dots \land \text{Condition}_{ik})$$

* **Short-circuiting optimization:**
* Inside each rule, `Array.prototype.every()` stops evaluating as soon as one condition fails ($false$), immediately skipping the rest of that rule.
* Across rules, the outer `for` loop halts as soon as any complete rule matches ($true$), instantly discarding the blacklisted record without checking subsequent rules.

# **Filter Array of Objects Using Multiple Blacklist Conditions (AND / OR)**

Your implementation uses a useful pattern for real-world filtering: **AND conditions within each blacklist rule and OR conditions between rules.**

The overall logic is correct. However, there are a few edge cases worth fixing before using this in production, particularly around nested paths, missing properties, and special object keys.

## **1. Understand the filtering logic**

Suppose we have two blacklist rules:

* Rule 1: `role = contractor` AND `status = pending`.
* Rule 2: `country = US` AND `risk = high` AND `verified = false`.

A record is excluded if it matches either complete rule.

**Blacklist evaluation**

**Rule 1 (AND)**

`role === "contractor"` AND `status === "pending"`

**Rule 2 (AND)**

`country === "US"` AND `risk === "high"` AND `verified === false`

**OR between rules**

If Rule 1 OR Rule 2 matches → EXCLUDE.

If neither matches → KEEP.

Mathematically:

\\[ Keep = \neg(Rule_1 \lor Rule_2) \\]

Each rule is:

\\[ Rule_i = C_1 \land C_2 \land \cdots \land C_n \\]

## **2. Improved implementation**

Here is a revised implementation that supports:

* Multiple conditions per blacklist rule.
* Primitive values.
* Arrays of acceptable values.
* `Set` values.
* Custom matcher functions.
* Nested dot-separated property paths.
* Missing property detection.
* Safe own-property traversal.
* Precompiled matching conditions.

```javascript
function getPathValue(obj, pathSegments) {
  let current = obj;

  for (const key of pathSegments) {
    if (
      current === null ||
      current === undefined ||
      !Object.hasOwn(Object(current), key)
    ) {
      return {
        found: false,
        value: undefined
      };
    }

    current = current[key];
  }

  return {
    found: true,
    value: current
  };
}

function createCompositeBlacklistFilter(rules) {
  const compiledRules = rules.map(rule => {
    const conditions = Object.entries(rule).map(
      ([path, target]) => {
        const pathSegments = path.split(".");

        let matcher;

        if (typeof target === "function") {
          matcher = target;
        } else if (target instanceof Set) {
          matcher = value => target.has(value);
        } else if (Array.isArray(target)) {
          const allowedValues = new Set(target);
          matcher = value => allowedValues.has(value);
        } else {
          matcher = value => value === target;
        }

        return {
          pathSegments,
          matcher
        };
      }
    );

    return record =>
      conditions.every(({ pathSegments, matcher }) => {
        const result = getPathValue(record, pathSegments);

        return result.found && matcher(result.value);
      });
  });

  return record => {
    // Exclude if ANY complete blacklist rule matches.
    return !compiledRules.some(matchesRule =>
      matchesRule(record)
    );
  };
}

function filterByCompositeBlacklist(records, rules) {
  return records.filter(
    createCompositeBlacklistFilter(rules)
  );
}
```

### **Why is this version better?**

**1. Distinguishes missing properties from existing undefined values**

```javascript
const user = {
  name: "John",
  age: undefined
};

console.log(Object.hasOwn(user, "age")); // true
console.log(Object.hasOwn(user, "salary")); // false
```

The original implementation treats both cases as `undefined` and cannot distinguish them.

**2. Prevents inherited properties from satisfying a blacklist condition**

Using `Object.hasOwn()` means an inherited property won't accidentally match a rule.

**3. Uses&#x20;**`.some()`**&#x20;for outer OR logic**

```javascript
return !compiledRules.some(matchesRule => matchesRule(record));
```

* `.some()` returns true when at least one rule matches.
* `!` reverses the result.
* Therefore, matching records are excluded.

## **3. Example usage**

```javascript
const users = [
  {
    id: 1,
    name: "Alice",
    role: "contractor",
    status: "pending",
    country: "US",
    meta: {
      risk: "low",
      verified: true
    }
  },
  {
    id: 2,
    name: "Bob",
    role: "contractor",
    status: "active",
    country: "US",
    meta: {
      risk: "low",
      verified: true
    }
  },
  {
    id: 3,
    name: "Charlie",
    role: "employee",
    status: "pending",
    country: "CA",
    meta: {
      risk: "low",
      verified: true
    }
  },
  {
    id: 4,
    name: "Dave",
    role: "employee",
    status: "active",
    country: "US",
    meta: {
      risk: "high",
      verified: false
    }
  },
  {
    id: 5,
    name: "Eve",
    role: "employee",
    status: "active",
    country: "US",
    meta: {
      risk: "high",
      verified: true
    }
  }
];

const blacklist = [
  {
    role: "contractor",
    status: "pending"
  },
  {
    country: ["US", "CA"],
    "meta.risk": "high",
    "meta.verified": false
  }
];

const result = filterByCompositeBlacklist(
  users,
  blacklist
);

console.log(result.map(user => user.name));

// ["Bob", "Charlie", "Eve"]
```

## **4. Supporting custom matching conditions**

One advantage of your implementation is support for functions as matchers.

For example, suppose you want to exclude users whose age is above 60 AND whose status is inactive.

```javascript
const blacklist = [
  {
    age: value => value > 60,
    status: "inactive"
  }
];

const users = [
  { name: "John", age: 65, status: "inactive" },
  { name: "David", age: 65, status: "active" },
  { name: "Alex", age: 35, status: "inactive" }
];

const result = filterByCompositeBlacklist(
  users,
  blacklist
);

console.log(result);
```

Output:

```javascript
[
  { name: "David", age: 65, status: "active" },
  { name: "Alex", age: 35, status: "inactive" }
]
```

Only John matches both conditions and is excluded.

## **5. Important edge cases**

| Scenario                           | Expected behavior                     |
| ---------------------------------- | ------------------------------------- |
| Empty records array                | Returns `[]`                          |
| Empty blacklist                    | Keeps all records                     |
| Empty rule `{}`                    | Matches every record and excludes all |
| Missing property                   | Does not match                        |
| Existing property with `undefined` | Can match `undefined`                 |
| `null` value                       | Matches only `null`                   |
| Array matcher                      | Matches any listed value              |
| Set matcher                        | Matches any member                    |
| Custom function                    | Uses its returned boolean             |
| Nested path                        | Resolves nested property              |
| Inherited property                 | Does not match                        |

**Important:** An empty rule `{}` matches every record because `.every()` on an empty array returns `true`. This is mathematically consistent with AND over zero conditions, but you should reject empty rules if they are likely to be accidental.

## **6. Complexity analysis**

Let:

* `N` = number of records.
* `R` = number of blacklist rules.
* `C` = maximum conditions per rule.
* `D` = maximum nested path depth.

| Operation                   | Complexity                  |
| --------------------------- | --------------------------- |
| Compile blacklist rules     | O(R × C)                    |
| Evaluate one condition      | O(D)                        |
| Evaluate one rule           | O(C × D)                    |
| Filter all records          | O(N × R × C × D) worst case |
| Additional compiled storage | O(R × C × D)                |

Array and Set membership lookups are generally O(1) average, assuming normal hash-based implementation behavior.

The short-circuiting behavior of `.every()` and `.some()` can reduce actual work.

## **7. Senior JavaScript interview questions**

**Q1. Why use&#x20;**`.every()`**&#x20;inside each blacklist rule?**

Because every condition in a composite rule must match. `.every()` implements logical AND.

**Q2. Why use&#x20;**`.some()`**&#x20;between blacklist rules?**

Because any complete blacklist rule can exclude a record. `.some()` implements logical OR.

**Q3. Why compile rules before filtering records?**

It avoids repeatedly splitting paths and constructing Sets for every record.

**Q4. What is the difference between&#x20;**`===`**&#x20;and&#x20;**`Set.has()`**&#x20;here?**

Both use SameValueZero-like behavior for Set membership, with a small distinction: `NaN === NaN` is false, while `new Set([NaN]).has(NaN)` is true.

**Q5. Why use&#x20;**`Object.hasOwn()`**&#x20;during nested path traversal?**

It ensures that only properties belonging directly to each object are considered, rather than inherited prototype properties.

**Q6. What happens if a blacklist rule is empty?**

`.every()` returns true for an empty conditions array. Therefore, the rule matches every record, excluding all records.

## **8. Interactive interview challenge**

Consider this blacklist:

```javascript
const blacklist = [
  {
    role: "admin",
    status: "inactive"
  },
  {
    country: "US",
    verified: false
  }
];
```

Which records will be excluded?

**Select all excluded records:**

**Record A** — admin, active, US, verified: true

**Record B** — admin, inactive, IN, verified: true

**Record C** — user, active, US, verified: false

**Record D** — user, inactive, IN, verified: true

Check answer

Correct

\
**Correct answer: B and C**

* B matches Rule 1: admin AND inactive.
* C matches Rule 2: US AND not verified.
* A and D do not satisfy either complete rule.

**Final interview takeaway:** Use `.every()` for AND conditions inside a rule, `.some()` for OR conditions across rules, and negate the result to keep only records that don't match any blacklist rule.

One production consideration: this implementation assumes dot-separated paths represent literal property traversal. If your data can contain untrusted paths or keys such as `__proto__`, `constructor`, or `prototype`, validate and restrict those paths before using them.
