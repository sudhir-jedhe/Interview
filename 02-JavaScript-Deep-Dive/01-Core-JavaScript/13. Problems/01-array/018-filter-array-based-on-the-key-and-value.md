# **Filter Array Based on Key and Value**

Your implementation removes objects from an array when they contain a particular key with a matching value.

Let's understand how it works and improve it for interview scenarios.

## **1. Problem Statement**

Given an array containing primitive values, `null`, and objects, remove objects that have a specified property with a specified value.

**Input:**

```javascript
const mixedItems = [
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
  return mixedItems.filter((element) => {
    if (element && element.hasOwnProperty(key) && element[key] === value) {
      return false;
    }

    return true;
  });
};
```

Let's understand the condition:

```javascript
element && element.hasOwnProperty(key) && element[key] === value;
```

| Condition                     | Purpose                                                                      |
| ----------------------------- | ---------------------------------------------------------------------------- |
| `element`                     | Excludes null, undefined, 0, false, and empty strings from property checking |
| `element.hasOwnProperty(key)` | Checks whether the object directly owns the property                         |
| `element[key] === value`      | Checks whether the property value matches                                    |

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
element.hasOwnProperty(key);
```

An object can override `hasOwnProperty`, so a safer approach is `Object.hasOwn()`.

```javascript
function filterObjects(items, key, value) {
  return items.filter((currentItem) => {
    return !(
      currentItem !== null &&
      typeof currentItem === "object" &&
      Object.hasOwn(currentItem, key) &&
      currentItem[key] === value
    );
  });
}

const mixedItems = [
  123,
  "Prashant Yadav",
  "India",
  null,
  { abc: "xyz" },
  { pqr: "stu" },
];

console.log(filterObjects(mixedItems, "pqr", "stu"));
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
function filterObjects(items, conditions) {
  return items.filter((currentItem) => {
    if (currentItem === null || typeof currentItem !== "object") {
      return true;
    }

    return !Object.entries(conditions).every(
      ([conditionKey, expectedValue]) =>
        Object.hasOwn(currentItem, conditionKey) &&
        currentItem[conditionKey] === expectedValue,
    );
  });
}

const mixedItems = [
  { name: "John", age: 25 },
  { name: "David", age: 30 },
  { name: "John", age: 30 },
  "Hello",
  null,
];

console.log(filterObjects(mixedItems, { name: "John", age: 25 }));
```

Output:

```javascript
[{ name: "David", age: 30 }, { name: "John", age: 30 }, "Hello", null];
```

This removes objects matching **all** supplied conditions.

### **Approach 2: Keep only matching objects**

Sometimes the requirement is the opposite: return only objects matching the key and value.

```javascript
function findObjects(items, key, value) {
  return items.filter(
    (currentItem) =>
      currentItem !== null &&
      typeof currentItem === "object" &&
      Object.hasOwn(currentItem, key) &&
      currentItem[key] === value,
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
function filterObjects(items, conditions) {
  return items.filter((currentItem) => {
    if (currentItem === null || typeof currentItem !== "object") {
      return true;
    }

    const matchesAllConditions = Object.entries(conditions).every(
      ([conditionKey, expectedValue]) =>
        Object.hasOwn(currentItem, conditionKey) &&
        currentItem[conditionKey] === expectedValue,
    );

    return !matchesAllConditions;
  });
}
```

**Explanation:**

- `Object.entries()` converts conditions into key-value pairs.
- `every()` checks whether all conditions match.
- `!matchesAllConditions` removes matching objects.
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
function getNestedValue(sourceObject, propertyPath) {
  return propertyPath.split(".").reduce((currentLevel, propertyKey) => {
    if (currentLevel == null) return undefined;
    return currentLevel[propertyKey];
  }, sourceObject);
}

function filterNested(items, propertyPath, targetValue) {
  return items.filter((currentItem) => {
    if (currentItem === null || typeof currentItem !== "object") {
      return true;
    }

    return getNestedValue(currentItem, propertyPath) !== targetValue;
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
currentItem?.address?.city;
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
function filterByValue(items, key, targetValue) {
  return items.filter((currentItem) => {
    if (currentItem === null || typeof currentItem !== "object") {
      return true;
    }

    return !(
      Object.hasOwn(currentItem, key) && currentItem[key] === targetValue
    );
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

| Expression                           | Meaning                                    |
| ------------------------------------ | ------------------------------------------ |
| `sampleObject.key === undefined`     | Value is undefined or property is missing  |
| `Object.hasOwn(sampleObject, "key")` | Object directly owns the property          |
| `"key" in sampleObject`              | Property exists on object or its prototype |
| `sampleObject.key == null`           | Value is null or undefined                 |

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
function filterCaseInsensitive(items, key, targetText) {
  const normalizedTarget = String(targetText).toLowerCase();

  return items.filter((currentItem) => {
    if (currentItem === null || typeof currentItem !== "object") {
      return true;
    }

    const propertyValue = currentItem[key];

    return !(
      Object.hasOwn(currentItem, key) &&
      typeof propertyValue === "string" &&
      propertyValue.toLowerCase() === normalizedTarget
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
propertyValue.localeCompare(normalizedTarget, "en", {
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

const targetUser = { id: 2, name: "Someone else" };
```

**Solution:**

```javascript
function filterWithComparator(items, key, targetValue, comparator) {
  return items.filter((currentItem) => {
    if (currentItem === null || typeof currentItem !== "object") {
      return true;
    }

    return !(
      Object.hasOwn(currentItem, key) &&
      comparator(currentItem[key], targetValue)
    );
  });
}

const filteredUsers = filterWithComparator(
  users,
  "id",
  2,
  (firstValue, secondValue) => firstValue === secondValue,
);

console.log(filteredUsers);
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
(firstValue, secondValue) =>
  typeof firstValue === "string" &&
  typeof secondValue === "string" &&
  firstValue.toLowerCase() === secondValue.toLowerCase();
```

**Numeric comparison with tolerance:**

```javascript
(firstNumber, secondNumber) => Math.abs(firstNumber - secondNumber) < 0.001;
```

**Compare objects by ID:**

```javascript
(firstObject, secondObject) => firstObject?.id === secondObject?.id;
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
function filterAnyCondition(items, conditions) {
  return items.filter((currentItem) => {
    if (currentItem === null || typeof currentItem !== "object") {
      return true;
    }

    const matchesAnyCondition = Object.entries(conditions).some(
      ([conditionKey, expectedValue]) =>
        Object.hasOwn(currentItem, conditionKey) &&
        currentItem[conditionKey] === expectedValue,
    );

    return !matchesAnyCondition;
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
function filterOwnProperty(items, key, targetValue) {
  return items.filter((currentItem) => {
    if (currentItem === null || typeof currentItem !== "object") {
      return true;
    }

    return !(
      Object.hasOwn(currentItem, key) && currentItem[key] === targetValue
    );
  });
}
```

### **Option 2: Include inherited properties**

```javascript
function filterIncludingInherited(items, key, targetValue) {
  return items.filter((currentItem) => {
    if (currentItem === null || typeof currentItem !== "object") {
      return true;
    }

    return !(key in currentItem && currentItem[key] === targetValue);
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
function filterObjects(items, key, targetValue) {
  const filteredItems = [];

  for (let index = 0; index < items.length; index++) {
    const currentItem = items[index];

    if (
      currentItem !== null &&
      typeof currentItem === "object" &&
      Object.hasOwn(currentItem, key) &&
      currentItem[key] === targetValue
    ) {
      continue;
    }

    filteredItems.push(currentItem);
  }

  return filteredItems;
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
function filterObjects(items, key, targetValue) {
  return items.reduce((filteredItems, currentItem) => {
    const isMatchingObject =
      currentItem !== null &&
      typeof currentItem === "object" &&
      Object.hasOwn(currentItem, key) &&
      currentItem[key] === targetValue;

    if (!isMatchingObject) {
      filteredItems.push(currentItem);
    }

    return filteredItems;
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

const targetAddress = {
  city: "Pune",
  pin: 411001,
};
```

**Solution:**

For plain JSON-like objects, we can use recursive equality:

```javascript
function deepEqual(firstValue, secondValue) {
  if (Object.is(firstValue, secondValue)) return true;

  if (
    firstValue === null ||
    secondValue === null ||
    typeof firstValue !== "object" ||
    typeof secondValue !== "object"
  ) {
    return false;
  }

  if (Array.isArray(firstValue) !== Array.isArray(secondValue)) {
    return false;
  }

  const firstKeys = Object.keys(firstValue);
  const secondKeys = Object.keys(secondValue);

  if (firstKeys.length !== secondKeys.length) {
    return false;
  }

  for (const propertyKey of firstKeys) {
    if (
      !Object.hasOwn(secondValue, propertyKey) ||
      !deepEqual(firstValue[propertyKey], secondValue[propertyKey])
    ) {
      return false;
    }
  }

  return true;
}

function filterNestedObjects(items, propertyPath, targetValue) {
  return items.filter((currentItem) => {
    if (currentItem === null || typeof currentItem !== "object") {
      return true;
    }

    const nestedValue = propertyPath
      .split(".")
      .reduce(
        (currentLevel, propertyKey) =>
          currentLevel == null ? undefined : currentLevel[propertyKey],
        currentItem,
      );

    return !deepEqual(nestedValue, targetValue);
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
function filterObjects(items, key, targetValue) {
  const filteredItems = [];

  for (const currentItem of items) {
    if (
      currentItem !== null &&
      typeof currentItem === "object" &&
      Object.hasOwn(currentItem, key) &&
      currentItem[key] === targetValue
    ) {
      continue;
    }

    filteredItems.push(currentItem);
  }

  return filteredItems;
}
```

This is already optimal in asymptotic time for an arbitrary unsorted input.

### **Approach 2: Use Set for multiple values**

Suppose you need to remove objects whose status belongs to a list:

```javascript
const excludedStatuses = new Set(["inactive", "blocked", "pending"]);

const allowedUsers = users.filter((user) => !excludedStatuses.has(user.status));
```

Expected complexity:

- Build Set: O(m).
- Filter array: O(n).
- Total: O(n + m).
- Additional space: O(m + n), including output.

### **Approach 3: Process large data in chunks**

If the input is too large to process all at once, process it in batches.

```javascript
async function* filterInChunks(items, key, targetValue, chunkSize = 10000) {
  for (let startIndex = 0; startIndex < items.length; startIndex += chunkSize) {
    const endIndex = Math.min(startIndex + chunkSize, items.length);

    const filteredChunk = [];

    for (let index = startIndex; index < endIndex; index++) {
      const currentItem = items[index];

      const isMatchingObject =
        currentItem !== null &&
        typeof currentItem === "object" &&
        Object.hasOwn(currentItem, key) &&
        currentItem[key] === targetValue;

      if (!isMatchingObject) {
        filteredChunk.push(currentItem);
      }
    }

    yield filteredChunk;
  }
}
```

Usage:

```javascript
for await (const filteredChunk of filterInChunks(users, "status", "inactive")) {
  console.log(filteredChunk);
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
