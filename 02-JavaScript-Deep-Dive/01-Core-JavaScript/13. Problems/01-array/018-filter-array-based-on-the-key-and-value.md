# **Filter Array Based on Key and Value**

Your implementation removes objects from an array when they contain a particular key with a matching value.

Let's understand how it works and improve it for interview scenarios.

## **1. Problem Statement**

Given an array containing primitive values, `null`, and objects, remove objects that have a specified property with a specified value.

**Input:**

```javascript
const arr = [
  123,
  "Prashant Yadav",
  "India",
  null,
  { abc: "xyz" },
  { pqr: "stu" },
];

filterObjects("pqr", "stu");
```

**Output:**

```javascript
[123, "Prashant Yadav", "India", null, { abc: "xyz" }];
```

## **2. Explanation of your code**

```javascript
let filterObjects = (key, value) => {
  return arr.filter((e) => {
    if (e && e.hasOwnProperty(key) && e[key] === value) {
      return false;
    }

    return true;
  });
};
```

Let's understand the condition:

```javascript
e && e.hasOwnProperty(key) && e[key] === value;
```

| Condition               | Purpose                                                                      |
| ----------------------- | ---------------------------------------------------------------------------- |
| `e`                     | Excludes null, undefined, 0, false, and empty strings from property checking |
| `e.hasOwnProperty(key)` | Checks whether the object directly owns the property                         |
| `e[key] === value`      | Checks whether the property value matches                                    |

If all conditions are true, the callback returns `false`, so `filter()` excludes that element.

Otherwise, it returns `true`, so the element remains.

**Execution:**

| Element            | Matches `pqr: "stu"`? | Result |
| ------------------ | --------------------- | ------ |
| `123`              | No                    | Keep   |
| `"Prashant Yadav"` | No                    | Keep   |
| `"India"`          | No                    | Keep   |
| `null`             | No                    | Keep   |
| `{ abc: "xyz" }`   | No                    | Keep   |
| `{ pqr: "stu" }`   | Yes                   | Remove |

## **3. Improved implementation**

One issue with your implementation is using:

```javascript
e.hasOwnProperty(key);
```

An object can override `hasOwnProperty`, so a safer approach is `Object.hasOwn()`.

```javascript
function filterObjects(arr, key, value) {
  return arr.filter((item) => {
    return !(
      item !== null &&
      typeof item === "object" &&
      Object.hasOwn(item, key) &&
      item[key] === value
    );
  });
}

const arr = [
  123,
  "Prashant Yadav",
  "India",
  null,
  { abc: "xyz" },
  { pqr: "stu" },
];

console.log(filterObjects(arr, "pqr", "stu"));
```

This version:

- Accepts the array as an argument instead of relying on a global variable.
- Safely handles `null`.
- Checks that the element is an object.
- Uses `Object.hasOwn()`.
- Does not mutate the original array.

Note: This implementation also considers arrays and other non-null objects. If you want only plain objects, add a plain-object check.

## **4. Alternative approaches**

### **Approach 1: Using&#x20;**`filter()`**&#x20;and&#x20;**`some()`

Useful when filtering based on multiple key-value conditions.

```javascript
function filterObjects(arr, conditions) {
  return arr.filter((item) => {
    if (item === null || typeof item !== "object") {
      return true;
    }

    return !Object.entries(conditions).every(
      ([key, value]) => Object.hasOwn(item, key) && item[key] === value,
    );
  });
}

const arr = [
  { name: "John", age: 25 },
  { name: "David", age: 30 },
  { name: "John", age: 30 },
  "Hello",
  null,
];

console.log(filterObjects(arr, { name: "John", age: 25 }));
```

Output:

```javascript
[{ name: "David", age: 30 }, { name: "John", age: 30 }, "Hello", null];
```

This removes objects matching **all** supplied conditions.

### **Approach 2: Keep only matching objects**

Sometimes the requirement is the opposite: return only objects matching the key and value.

```javascript
function findObjects(arr, key, value) {
  return arr.filter(
    (item) =>
      item !== null &&
      typeof item === "object" &&
      Object.hasOwn(item, key) &&
      item[key] === value,
  );
}
```

## **5. Complexity Analysis**

Let `n` be the number of elements in the array.

| Operation            | Complexity      |
| -------------------- | --------------- |
| `filter()` traversal | O(n)            |
| Property lookup      | O(1) average    |
| Overall time         | O(n)            |
| Output space         | O(n) worst case |

`filter()` creates a new array, so the original array remains unchanged.

## **6. Senior JavaScript Interview Follow-up Questions**

Try these scenarios:

**Interview practice**

Select a question to reveal it for practice.

1\. How would you filter objects using multiple key-value pairs?

Try implementing this scenario, considering edge cases and time complexity.

2\. How would you filter nested properties such as address.city?

Try implementing this scenario, considering edge cases and time complexity.

3\. What happens if the property value is undefined?

Try implementing this scenario, considering edge cases and time complexity.

4\. How would you support case-insensitive string comparison?

Try implementing this scenario, considering edge cases and time complexity.

5\. How would you filter objects using a custom comparator?

Try implementing this scenario, considering edge cases and time complexity.

6\. How would you remove objects matching any condition instead of all conditions?

Try implementing this scenario, considering edge cases and time complexity.

7\. How would you handle inherited properties?

Try implementing this scenario, considering edge cases and time complexity.

8\. How would you filter without using Array.filter()?

Try implementing this scenario, considering edge cases and time complexity.

9\. How would you support deep equality for nested object values?

Try implementing this scenario, considering edge cases and time complexity.

10\. How would you make this function work with large arrays efficiently?

Try implementing this scenario, considering edge cases and time complexity.

**Key interview takeaway:** Understand the difference between `Object.hasOwn()`, the `in` operator, and `typeof`. These determine whether you are checking an object's own property, an inherited property, or the type of the value.&#x20;

# **Solutions: 10 Advanced JavaScript Filtering Interview Questions**

Let's solve all 10 with code, explanations, edge cases, and complexity.

## **1. Filter objects using multiple key-value pairs**

**Problem:** Remove objects that match all the specified key-value conditions.

**Input:**

```javascript
const users = [
  { name: "John", age: 25, city: "Pune" },
  { name: "David", age: 30, city: "Mumbai" },
  { name: "John", age: 30, city: "Pune" },
];

const conditions = { name: "John", age: 25 };
```

**Output:**

```javascript
[
  { name: "David", age: 30, city: "Mumbai" },
  { name: "John", age: 30, city: "Pune" },
];
```

**Solution:**

```javascript
function filterObjects(arr, conditions) {
  return arr.filter((item) => {
    if (item === null || typeof item !== "object") {
      return true;
    }

    const matches = Object.entries(conditions).every(
      ([key, value]) => Object.hasOwn(item, key) && item[key] === value,
    );

    return !matches;
  });
}
```

**Explanation:**

- `Object.entries()` converts conditions into key-value pairs.
- `every()` checks whether all conditions match.
- `!matches` removes matching objects.
- Primitive values and null are preserved.

**Complexity:**

- Time: O(n × m), where `n` is the array length and `m` is the number of conditions.
- Space: O(n) for the returned array, excluding temporary condition entries.

**Alternative:** Use `some()` instead of `every()` when the requirement is to remove objects matching at least one condition.

## **2. Filter nested properties such as&#x20;**`address.city`

**Problem:** Remove objects whose nested property matches a given value.

**Input:**

```javascript
const users = [
  { name: "John", address: { city: "Pune" } },
  { name: "David", address: { city: "Mumbai" } },
  { name: "Peter", address: null },
  { name: "Sam" },
];
```

**Output for&#x20;**`address.city = "Pune"`**:**

```javascript
[
  { name: "David", address: { city: "Mumbai" } },
  { name: "Peter", address: null },
  { name: "Sam" },
];
```

**Solution:**

```javascript
function getNestedValue(obj, path) {
  return path.split(".").reduce((current, key) => {
    if (current == null) return undefined;
    return current[key];
  }, obj);
}

function filterNested(arr, path, value) {
  return arr.filter((item) => {
    if (item === null || typeof item !== "object") {
      return true;
    }

    return getNestedValue(item, path) !== value;
  });
}
```

**Usage:**

```javascript
console.log(filterNested(users, "address.city", "Pune"));
```

**Explanation:**

For `address.city`, the path is split:

```javascript
["address", "city"];
```

Then `reduce()` accesses one property at a time.

Optional chaining is another approach for a fixed path:

```javascript
item?.address?.city;
```

**Complexity:**

- Time: O(n × d), where `d` is the path depth.
- Space: O(n + d), including output and path segments.

**Edge cases:**

- Missing nested properties.
- Null intermediate values.
- Arrays inside nested paths.
- Property values explicitly set to `undefined`.

## **3. What happens if the property value is undefined?**

This is an important JavaScript interview question.

Consider:

```javascript
const users = [
  { name: "John", age: undefined },
  { name: "David" },
  { name: "Peter", age: 25 },
];
```

Both of these return `true`:

```javascript
users[0].age === undefined; // true
users[1].age === undefined; // true
```

But there is an important difference:

- John has an own `age` property.
- David does not have an `age` property.

**Solution:**

```javascript
function filterByValue(arr, key, value) {
  return arr.filter((item) => {
    if (item === null || typeof item !== "object") {
      return true;
    }

    return !(Object.hasOwn(item, key) && item[key] === value);
  });
}
```

**Usage:**

```javascript
console.log(filterByValue(users, "age", undefined));
```

Output:

```javascript
[{ name: "David" }, { name: "Peter", age: 25 }];
```

Only John is removed.

### **Compare these checks**

| Expression                  | Meaning                                    |
| --------------------------- | ------------------------------------------ |
| `obj.key === undefined`     | Value is undefined or property is missing  |
| `Object.hasOwn(obj, "key")` | Object directly owns the property          |
| `"key" in obj`              | Property exists on object or its prototype |
| `obj.key == null`           | Value is null or undefined                 |

**Interview takeaway:** Never confuse a missing property with a property explicitly containing `undefined`.

## **4. Support case-insensitive string comparison**

**Problem:** Remove objects whose property matches a string regardless of capitalization.

**Input:**

```javascript
const users = [
  { name: "John" },
  { name: "JOHN" },
  { name: "john" },
  { name: "David" },
];
```

**Solution:**

```javascript
function filterCaseInsensitive(arr, key, value) {
  const target = String(value).toLowerCase();

  return arr.filter((item) => {
    if (item === null || typeof item !== "object") {
      return true;
    }

    const current = item[key];

    return !(
      Object.hasOwn(item, key) &&
      typeof current === "string" &&
      current.toLowerCase() === target
    );
  });
}

console.log(filterCaseInsensitive(users, "name", "john"));
```

Output:

```javascript
[{ name: "David" }];
```

**Alternative:**

For locale-sensitive comparisons, use:

```javascript
current.localeCompare(target, "en", {
  sensitivity: "accent",
}) === 0;
```

This ignores case while still distinguishing accents.

**Complexity:**

- Time: O(n × s), where `s` is the average string length.
- Space: O(n) for the result.

## **5. Filter objects using a custom comparator**

**Problem:** Remove objects based on a custom comparison function instead of strict equality.

For example, compare objects by their IDs.

**Input:**

```javascript
const users = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
  { id: 3, name: "Peter" },
];

const target = { id: 2, name: "Someone else" };
```

**Solution:**

```javascript
function filterWithComparator(arr, key, target, comparator) {
  return arr.filter((item) => {
    if (item === null || typeof item !== "object") {
      return true;
    }

    return !(Object.hasOwn(item, key) && comparator(item[key], target));
  });
}

const result = filterWithComparator(users, "id", 2, (a, b) => a === b);

console.log(result);
```

Output:

```javascript
[
  { id: 1, name: "John" },
  { id: 3, name: "Peter" },
];
```

### **Custom comparator examples**

**Case-insensitive comparison:**

```javascript
(a, b) =>
  typeof a === "string" &&
  typeof b === "string" &&
  a.toLowerCase() === b.toLowerCase();
```

**Numeric comparison with tolerance:**

```javascript
(a, b) => Math.abs(a - b) < 0.001;
```

**Compare objects by ID:**

```javascript
(a, b) => a?.id === b?.id;
```

**Complexity:** O(n × c), where `c` is the comparator cost.

## **6. Remove objects matching any condition instead of all conditions**

**Problem:** Remove objects if at least one specified condition matches.

**Input:**

```javascript
const users = [
  { name: "John", age: 25 },
  { name: "David", age: 30 },
  { name: "Peter", age: 25 },
  { name: "Sam", age: 40 },
];

const conditions = {
  name: "John",
  age: 25,
};
```

**Output:**

```javascript
[
  { name: "David", age: 30 },
  { name: "Sam", age: 40 },
];
```

**Solution:**

```javascript
function filterAnyCondition(arr, conditions) {
  return arr.filter((item) => {
    if (item === null || typeof item !== "object") {
      return true;
    }

    const matches = Object.entries(conditions).some(
      ([key, value]) => Object.hasOwn(item, key) && item[key] === value,
    );

    return !matches;
  });
}
```

### **Difference between every and some**

| Method    | Meaning                           |
| --------- | --------------------------------- |
| `every()` | All conditions must match         |
| `some()`  | At least one condition must match |

Example:

```javascript
const conditions = {
  name: "John",
  age: 25,
};
```

- `every()` removes only `{ name: "John", age: 25 }`.
- `some()` removes John with age 25 and Peter with age 25.

**Complexity:** O(n × m).

## **7. Handle inherited properties**

**Problem:** Decide whether filtering should consider inherited properties or only own properties.

```javascript
const prototype = {
  role: "admin",
};

const user = Object.create(prototype);

user.name = "John";
```

Now:

```javascript
Object.hasOwn(user, "role"); // false

"role" in user; // true

user.role; // "admin"
```

### **Option 1: Only own properties**

```javascript
function filterOwnProperty(arr, key, value) {
  return arr.filter((item) => {
    if (item === null || typeof item !== "object") {
      return true;
    }

    return !(Object.hasOwn(item, key) && item[key] === value);
  });
}
```

### **Option 2: Include inherited properties**

```javascript
function filterIncludingInherited(arr, key, value) {
  return arr.filter((item) => {
    if (item === null || typeof item !== "object") {
      return true;
    }

    return !(key in item && item[key] === value);
  });
}
```

**Difference:**

| Method             | Own property | Inherited property |
| ------------------ | ------------ | ------------------ |
| `Object.hasOwn()`  | Yes          | No                 |
| `in`               | Yes          | Yes                |
| `hasOwnProperty()` | Yes          | No                 |

**Interview takeaway:** Choose the property-checking method based on the requirements. For filtering ordinary data objects, own-property checking is generally safer.

## **8. Filter without using Array.filter()**

**Problem:** Implement the same filtering logic using a normal loop.

**Solution:**

```javascript
function filterObjects(arr, key, value) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    const item = arr[i];

    if (
      item !== null &&
      typeof item === "object" &&
      Object.hasOwn(item, key) &&
      item[key] === value
    ) {
      continue;
    }

    result.push(item);
  }

  return result;
}
```

**Explanation:**

1. Create an empty result array.
2. Iterate over the input array.
3. Check whether the current item matches.
4. Skip matching objects.
5. Add all other items to the result.

**Complexity:**

- Time: O(n).
- Space: O(n) for the output.

### **Bonus: Using reduce()**

```javascript
function filterObjects(arr, key, value) {
  return arr.reduce((result, item) => {
    const matches =
      item !== null &&
      typeof item === "object" &&
      Object.hasOwn(item, key) &&
      item[key] === value;

    if (!matches) {
      result.push(item);
    }

    return result;
  }, []);
}
```

Both implementations produce a new array.

## **9. Support deep equality for nested object values**

**Problem:** Remove objects whose nested property has the same structure and values as a target object.

**Input:**

```javascript
const users = [
  {
    id: 1,
    address: { city: "Pune", pin: 411001 },
  },
  {
    id: 2,
    address: { city: "Mumbai", pin: 400001 },
  },
];

const target = {
  city: "Pune",
  pin: 411001,
};
```

**Solution:**

For plain JSON-like objects, we can use recursive equality:

```javascript
function deepEqual(a, b) {
  if (Object.is(a, b)) return true;

  if (
    a === null ||
    b === null ||
    typeof a !== "object" ||
    typeof b !== "object"
  ) {
    return false;
  }

  if (Array.isArray(a) !== Array.isArray(b)) {
    return false;
  }

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);

  if (keysA.length !== keysB.length) {
    return false;
  }

  for (const key of keysA) {
    if (!Object.hasOwn(b, key) || !deepEqual(a[key], b[key])) {
      return false;
    }
  }

  return true;
}

function filterNestedObjects(arr, path, target) {
  return arr.filter((item) => {
    if (item === null || typeof item !== "object") {
      return true;
    }

    const value = path
      .split(".")
      .reduce(
        (current, key) => (current == null ? undefined : current[key]),
        item,
      );

    return !deepEqual(value, target);
  });
}
```

**Usage:**

```javascript
console.log(
  filterNestedObjects(users, "address", { city: "Pune", pin: 411001 }),
);
```

Output:

```javascript
[
  {
    id: 2,
    address: { city: "Mumbai", pin: 400001 },
  },
];
```

**Important limitations:**

This simple implementation is suitable for ordinary acyclic arrays and plain objects. It does not fully support:

- Circular references.
- Date and RegExp.
- Map and Set.
- Typed arrays.
- Property descriptors and non-enumerable properties.

For production-grade deep equality, use a well-tested utility or implement type-specific and cycle-aware comparison.

**Complexity:** O(n × s), where `s` is the average nested structure size. Recursive stack space depends on nesting depth.

## **10. Make filtering work efficiently with large arrays**

**Problem:** You have a large array of objects and need to remove all objects matching a key-value condition.

For example:

```javascript
const users = [
  { id: 1, status: "active" },
  { id: 2, status: "inactive" },
  { id: 3, status: "active" },
];
```

### **Approach 1: Single-pass filtering**

```javascript
function filterObjects(arr, key, value) {
  const result = [];

  for (const item of arr) {
    if (
      item !== null &&
      typeof item === "object" &&
      Object.hasOwn(item, key) &&
      item[key] === value
    ) {
      continue;
    }

    result.push(item);
  }

  return result;
}
```

This is already optimal in asymptotic time for an arbitrary unsorted input.

### **Approach 2: Use Set for multiple values**

Suppose you need to remove objects whose status belongs to a list:

```javascript
const excludedStatuses = new Set(["inactive", "blocked", "pending"]);

const result = users.filter((user) => !excludedStatuses.has(user.status));
```

Expected complexity:

- Build Set: O(m).
- Filter array: O(n).
- Total: O(n + m).
- Additional space: O(m + n), including output.

### **Approach 3: Process large data in chunks**

If the input is too large to process all at once, process it in batches.

```javascript
async function* filterInChunks(arr, key, value, chunkSize = 10000) {
  for (let start = 0; start < arr.length; start += chunkSize) {
    const end = Math.min(start + chunkSize, arr.length);

    const chunk = [];

    for (let i = start; i < end; i++) {
      const item = arr[i];

      const matches =
        item !== null &&
        typeof item === "object" &&
        Object.hasOwn(item, key) &&
        item[key] === value;

      if (!matches) {
        chunk.push(item);
      }
    }

    yield chunk;
  }
}
```

Usage:

```javascript
for await (const chunk of filterInChunks(users, "status", "inactive")) {
  console.log(chunk);
}
```

This produces results incrementally rather than creating one large result array.

**Complexity:**

- Time: O(n).
- Additional working space: O(chunkSize), excluding the input.
- Output can be consumed incrementally.

## **Final comparison**

| Question             | Main technique            | Time complexity |
| -------------------- | ------------------------- | --------------- |
| Multiple conditions  | `every()`                 | O(n × m)        |
| Nested properties    | `reduce()`                | O(n × d)        |
| Undefined values     | `Object.hasOwn()`         | O(n)            |
| Case-insensitive     | `toLowerCase()`           | O(n × s)        |
| Custom comparator    | Callback                  | O(n × c)        |
| Any condition        | `some()`                  | O(n × m)        |
| Inherited properties | `in` vs `Object.hasOwn()` | O(n)            |
| Without filter       | `for` loop                | O(n)            |
| Deep equality        | Recursion                 | O(n × s)        |
| Large arrays         | Single pass / chunking    | O(n)            |

## **Important interview takeaways**

1. Prefer `Object.hasOwn()` over directly calling `hasOwnProperty()`.
2. Understand the difference between `every()` and `some()`.
3. Handle `null` before accessing object properties.
4. Distinguish missing properties from explicit `undefined`.
5. Use `Set` when checking membership against many values.
6. Use generators or chunking when incremental processing matters.
7. Remember that `filter()` creates a shallow new array; it does not clone nested objects.

**Recommended practice:** Implement questions 1, 2, 5, 8, and 9 without looking at the solutions. These cover the most useful combinations of array methods, object handling, callbacks, and recursion.&#x20;
