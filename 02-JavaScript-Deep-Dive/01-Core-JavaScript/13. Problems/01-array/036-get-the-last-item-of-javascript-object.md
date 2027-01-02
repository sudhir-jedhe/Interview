# **Get the Last Item of a JavaScript Object**

Your two approaches work for this example. They retrieve the last key and its corresponding value.

However, there are some important JavaScript object-ordering rules to understand.

## **1. Problem Statement**

Given a JavaScript object, retrieve its last key and corresponding value.

## **2. Input**

```javascript
const sampleObject = {
  "1_prop": "1_Val",
  "2_prop": "2_Val",
  "3_prop": "3_Val",
};
```

## **3. Output**

```plaintext
The last key = '3_prop'
The last value = '3_Val'
```

## **4. Approach 1: Object.keys() + Array Index**

Your first approach:

```javascript
function getLastItem(targetObject) {
  const propertyKeys = Object.keys(targetObject);
  const lastKey = propertyKeys[propertyKeys.length - 1];

  return {
    key: lastKey,
    value: targetObject[lastKey],
  };
}

console.log(getLastItem(sampleObject));

// { key: '3_prop', value: '3_Val' }
```

### **Explanation**

1. `Object.keys(targetObject)` returns an array of own enumerable string keys.
2. `propertyKeys.length - 1` identifies the last array index.
3. `targetObject[lastKey]` retrieves its value.

**Complexity:**

- Time: O(n)
- Space: O(n), because `Object.keys()` creates an array.

This is the most readable approach for this problem.

## **5. Approach 2: for...in loop**

Your second approach:

```javascript
function getLastItem(targetObject) {
  let lastKey;

  for (const currentKey in targetObject) {
    lastKey = currentKey;
  }

  if (lastKey === undefined) {
    return undefined;
  }

  return {
    key: lastKey,
    value: targetObject[lastKey],
  };
}

console.log(getLastItem(sampleObject));

// { key: '3_prop', value: '3_Val' }
```

### **Explanation**

- `for...in` iterates over enumerable string properties, including inherited enumerable properties.
- Every iteration updates `lastKey`.
- After the loop, `lastKey` contains the final iterated key.

**Important:** Your original code has a semicolon after the loop:

```javascript
for (lastElement in targetObject);
```

That is an empty loop body. The following statement is separate:

```javascript
lastElement;
```

It has no effect. The loop itself still assigns the final key.

For objects with inherited enumerable properties, `for...in` can produce a different result from `Object.keys()`.

## **6. Alternative: Object.entries()**

If you need both the last key and value, `Object.entries()` is convenient.

```javascript
function getLastItem(targetObject) {
  const objectEntries = Object.entries(targetObject);

  return objectEntries.at(-1);
}

console.log(getLastItem(sampleObject));

// ['3_prop', '3_Val']
```

If you want an object as the result:

```javascript
function getLastItem(targetObject) {
  const [lastKey, lastValue] = Object.entries(targetObject).at(-1) || [];

  if (lastKey === undefined) return undefined;

  return { key: lastKey, value: lastValue };
}
```

**Complexity:**

- Time: O(n)
- Space: O(n)

## **7. Important: JavaScript Object Property Ordering**

JavaScript does not always preserve the order in which properties were inserted.

Consider:

```javascript
const mixedKeysObject = {
  10: "Ten",
  2: "Two",
  1: "One",
  name: "React",
  age: 25,
};

console.log(Object.keys(mixedKeysObject));
```

Output:

```javascript
["1", "2", "10", "name", "age"];
```

Why?

JavaScript property ordering follows these rules:

1. Integer-index-like string keys appear first in ascending numeric order.
2. Other string keys appear in insertion order.
3. Symbol keys appear afterward in insertion order (when using `Reflect.ownKeys()`).

Therefore, the last property in `Object.keys()` is not necessarily the last property inserted.

For example:

```javascript
const dynamicObject = {};

dynamicObject["10"] = "Ten";
dynamicObject["2"] = "Two";
dynamicObject["name"] = "React";

console.log(Object.keys(dynamicObject));

// ["2", "10", "name"]
```

## **8. What if the object is empty?**

```javascript
const emptyObject = {};

console.log(Object.keys(emptyObject).at(-1));
// undefined
```

Always handle the empty-object case before accessing the corresponding value.

## **9. Object vs Map: Which should you use?**

If your requirement is to reliably retrieve the last inserted entry, `Map` is a better choice.

```javascript
const orderedEntriesMap = new Map();

orderedEntriesMap.set("1_prop", "1_Val");
orderedEntriesMap.set("2_prop", "2_Val");
orderedEntriesMap.set("3_prop", "3_Val");

function getLastEntry(entryMap) {
  let lastEntry;

  for (const currentEntry of entryMap) {
    lastEntry = currentEntry;
  }

  return lastEntry;
}

console.log(getLastEntry(orderedEntriesMap));

// ["3_prop", "3_Val"]
```

`Map` preserves insertion order for its entries.

Note that updating an existing key does not move it to the end of the Map.

## **10. Interview Follow-up Questions**

1. How would you get the first key and value of an object?
2. How would you get the last three properties of an object?
3. How would you get the last property without using `Object.keys()`?
4. What is the difference between `Object.keys()`, `Object.values()`, and `Object.entries()`?
5. How does JavaScript determine object property order?
6. How would you get the last inserted property when numeric keys exist?
7. How would you get the last property including non-enumerable properties?
8. How would you get the last property including Symbol keys?
9. How would you retrieve the last entry from a Map?
10. What happens when the last property is deleted?

**Interview takeaway:** Use `Object.keys()` when you need the last enumerable string key according to JavaScript's property-ordering rules. Use `Map` when insertion order is an important part of your data model.

# **JavaScript Object – 10 Interview Follow-up Questions**

We will use this object for the examples:

```javascript
const sampleObject = {
  "1_prop": "1_Val",
  "2_prop": "2_Val",
  "3_prop": "3_Val",
  "4_prop": "4_Val",
  "5_prop": "5_Val",
};
```

## **1. How would you get the first key and value of an object?**

Use `Object.entries()` with index `0`.

```javascript
function getFirstItem(targetObject) {
  const firstEntry = Object.entries(targetObject)[0];

  if (!firstEntry) return undefined;

  const [firstKey, firstValue] = firstEntry;

  return { key: firstKey, value: firstValue };
}

console.log(getFirstItem(sampleObject));

// { key: '1_prop', value: '1_Val' }
```

**Alternative using Object.keys():**

```javascript
function getFirstItem(targetObject) {
  const firstKey = Object.keys(targetObject)[0];

  if (firstKey === undefined) return undefined;

  return {
    key: firstKey,
    value: targetObject[firstKey],
  };
}
```

**Complexity:** O(n) time and O(n) auxiliary space because these methods create arrays.

## **2. How would you get the last three properties of an object?**

Use `Object.entries()` and `slice()`.

```javascript
function getLastThreeProperties(targetObject) {
  return Object.entries(targetObject).slice(-3);
}

console.log(getLastThreeProperties(sampleObject));
```

Output:

```javascript
[
  ["3_prop", "3_Val"],
  ["4_prop", "4_Val"],
  ["5_prop", "5_Val"],
];
```

If you want the result as an object:

```javascript
function getLastThreeProperties(targetObject) {
  return Object.fromEntries(Object.entries(targetObject).slice(-3));
}

console.log(getLastThreeProperties(sampleObject));
```

Output:

```javascript
{
  "3_prop": "3_Val",
  "4_prop": "4_Val",
  "5_prop": "5_Val"
}
```

**Edge cases:**

- Empty object → `[]` or `{}`.
- Fewer than three properties → returns all available properties.
- The result is a new object; nested values are still shared references.

**Complexity:** O(n) time and O(n) auxiliary space.

## **3. How would you get the last property without using&#x20;**`Object.keys()`**?**

Use `for...in`.

```javascript
function getLastItem(targetObject) {
  let lastKey;

  for (const currentKey in targetObject) {
    if (Object.hasOwn(targetObject, currentKey)) {
      lastKey = currentKey;
    }
  }

  if (lastKey === undefined) {
    return undefined;
  }

  return {
    key: lastKey,
    value: targetObject[lastKey],
  };
}

console.log(getLastItem(sampleObject));

// { key: '5_prop', value: '5_Val' }
```

`Object.hasOwn()` ensures inherited enumerable properties are ignored.

**Complexity:**

- Time: O(n).
- Auxiliary space: O(1).

**Important:** `for...in` does not include Symbol keys or non-enumerable properties.

## **4. What is the difference between Object.keys(), Object.values(), and Object.entries()?**

Consider:

```javascript
const userProfile = {
  name: "John",
  age: 25,
  city: "Pune",
};
```

**Object.keys()**

Returns property names.

```javascript
Object.keys(userProfile);
// ["name", "age", "city"]
```

**Object.values()**

Returns property values.

```javascript
Object.values(userProfile);
// ["John", 25, "Pune"]
```

**Object.entries()**

Returns key-value pairs.

```javascript
Object.entries(userProfile);
// [
//   ["name", "John"],
//   ["age", 25],
//   ["city", "Pune"]
// ]
```

| Method              | Returns         | Includes symbols? |
| ------------------- | --------------- | ----------------- |
| `Object.keys()`     | Keys            | No                |
| `Object.values()`   | Values          | No                |
| `Object.entries()`  | Key-value pairs | No                |
| `Reflect.ownKeys()` | All own keys    | Yes               |

All three Object methods return only **own, enumerable, string-keyed properties**.

**Complexity:** O(n) time and O(n) space.

## **5. How does JavaScript determine object property order?**

JavaScript follows three ordering rules for ordinary objects:

1. **Array-index keys:** sorted in ascending numeric order.
2. **Other string keys:** follow insertion order.
3. **Symbol keys:** follow insertion order.

Example:

```javascript
const mixedKeysObject = {};

mixedKeysObject.name = "John";
mixedKeysObject["10"] = "Ten";
mixedKeysObject["2"] = "Two";
mixedKeysObject.age = 25;
mixedKeysObject["01"] = "Leading zero";

console.log(Reflect.ownKeys(mixedKeysObject));
```

Output:

```javascript
["2", "10", "name", "age", "01"];
```

Why?

- `"2"` and `"10"` are array-index keys, so they appear numerically sorted.
- `"name"`, `"age"`, and `"01"` are ordinary string keys, so their insertion order is preserved.
- `"01"` is not an array-index key because it is not the canonical decimal representation of the number 1.

**Interview point:** Not every numeric-looking string is an array-index key. For example, `"-1"`, `"1.5"`, and `"01"` are ordinary string keys.

## **6. How would you get the last inserted property when numeric keys exist?**

This is an important trick question.

Consider:

```javascript
const mixedKeysObject = {};

mixedKeysObject["10"] = "Ten";
mixedKeysObject["2"] = "Two";
mixedKeysObject.name = "John";

console.log(Object.keys(mixedKeysObject));
// ["2", "10", "name"]
```

The last inserted property was `"name"` in this example.

But consider:

```javascript
const numericKeysObject = {};

numericKeysObject["10"] = "Ten";
numericKeysObject["2"] = "Two";
numericKeysObject["1"] = "One";

console.log(Object.keys(numericKeysObject));
// ["1", "2", "10"]
```

The last inserted property was `"1"`, but it appears first in the returned key array.

**Can we reliably recover insertion order from an ordinary object?**

No. Once properties have been inserted, the ordinary object's enumeration order follows JavaScript's property-ordering rules, not a complete chronological insertion history.

### **Recommended solution: Map**

```javascript
const insertionOrderMap = new Map();

insertionOrderMap.set("10", "Ten");
insertionOrderMap.set("2", "Two");
insertionOrderMap.set("1", "One");

let lastEntry;

for (const currentEntry of insertionOrderMap) {
  lastEntry = currentEntry;
}

console.log(lastEntry);
// ["1", "One"]
```

Map preserves insertion order, including for numeric-looking keys.

**Complexity:** O(n) time and O(1) auxiliary space.

## **7. How would you get the last property including non-enumerable properties?**

Use `Object.getOwnPropertyNames()`.

Unlike `Object.keys()`, it includes non-enumerable own string properties.

```javascript
const userWithHiddenProp = {
  name: "John",
  age: 25,
};

Object.defineProperty(userWithHiddenProp, "secret", {
  value: "hidden",
  enumerable: false,
  configurable: true,
});

function getLastProperty(targetObject) {
  const propertyKeys = Object.getOwnPropertyNames(targetObject);
  const lastKey = propertyKeys.at(-1);

  if (lastKey === undefined) {
    return undefined;
  }

  return {
    key: lastKey,
    value: targetObject[lastKey],
  };
}

console.log(getLastProperty(userWithHiddenProp));

// { key: "secret", value: "hidden" }
```

**Important distinction:**

| Method                           | Non-enumerable strings  | Symbols |
| -------------------------------- | ----------------------- | ------- |
| `Object.keys()`                  | No                      | No      |
| `Object.getOwnPropertyNames()`   | Yes                     | No      |
| `Object.getOwnPropertySymbols()` | Yes, if symbol property | Yes     |
| `Reflect.ownKeys()`              | Yes                     | Yes     |

**Complexity:** O(n) time and O(n) auxiliary space.

## **8. How would you get the last property including Symbol keys?**

Use `Reflect.ownKeys()`.

It returns all own property keys, including:

- Enumerable string keys.
- Non-enumerable string keys.
- Symbol keys.

```javascript
const userIdSymbol = Symbol("id");

const userWithSymbol = {
  name: "John",
  age: 25,
};

userWithSymbol[userIdSymbol] = 101;

function getLastProperty(targetObject) {
  const allKeys = Reflect.ownKeys(targetObject);
  const lastKey = allKeys.at(-1);

  if (lastKey === undefined) {
    return undefined;
  }

  return {
    key: lastKey,
    value: targetObject[lastKey],
  };
}

console.log(getLastProperty(userWithSymbol));

// { key: Symbol(id), value: 101 }
```

**Complexity:**

- Time: O(n).
- Space: O(n).

Remember: `Reflect.ownKeys()` includes Symbol keys, but it still follows the standard property ordering rules.

## **9. How would you retrieve the last entry from a Map?**

Use a `for...of` loop.

```javascript
const userDetailsMap = new Map([
  ["name", "John"],
  ["age", 25],
  ["city", "Pune"],
]);

function getLastMapEntry(entryMap) {
  let lastEntry;

  for (const currentEntry of entryMap) {
    lastEntry = currentEntry;
  }

  return lastEntry;
}

console.log(getLastMapEntry(userDetailsMap));

// ["city", "Pune"]
```

### **Alternative: Array.from() + at()**

```javascript
function getLastMapEntry(entryMap) {
  return Array.from(entryMap.entries()).at(-1);
}
```

**Comparison:**

| Approach              | Time | Auxiliary space |
| --------------------- | ---- | --------------- |
| `for...of`            | O(n) | O(1)            |
| `Array.from().at(-1)` | O(n) | O(n)            |

**Important Map behavior:**

Updating an existing key does not move it to the end.

```javascript
const insertionOrderMap = new Map();

insertionOrderMap.set("a", 1);
insertionOrderMap.set("b", 2);
insertionOrderMap.set("c", 3);

insertionOrderMap.set("a", 100);

console.log([...insertionOrderMap.keys()]);
// ["a", "b", "c"]
```

But deleting and reinserting a key moves it to the end:

```javascript
insertionOrderMap.delete("a");
insertionOrderMap.set("a", 100);

console.log([...insertionOrderMap.keys()]);
// ["b", "c", "a"]
```

## **10. What happens when the last property is deleted?**

JavaScript does not maintain a permanent concept of a last property.

When you delete the current last property, the remaining properties are enumerated according to the normal ordering rules.

```javascript
const sampleObject = {
  first: 1,
  second: 2,
  third: 3,
};

delete sampleObject.third;

console.log(Object.keys(sampleObject));
// ["first", "second"]

console.log(Object.keys(sampleObject).at(-1));
// "second"
```

### **What if you delete a property in the middle?**

```javascript
const sampleObject = {
  first: 1,
  second: 2,
  third: 3,
};

delete sampleObject.second;

console.log(Object.keys(sampleObject));
// ["first", "third"]
```

Deleting a property:

- Does not shift other properties.
- Does not change the order of remaining string properties.
- Does not affect inherited properties.
- Does not delete non-configurable properties successfully.

### **Non-configurable property example**

```javascript
const protectedObject = {};

Object.defineProperty(protectedObject, "name", {
  value: "John",
  configurable: false,
});

console.log(delete protectedObject.name);
```

In non-strict mode, deletion returns `false`. In strict mode, attempting to delete it throws a `TypeError`.

## **Final interview revision**

| Question                          | Best method                             |
| --------------------------------- | --------------------------------------- |
| First key/value                   | `Object.entries(targetObject)[0]`       |
| Last three properties             | `Object.entries(targetObject).slice(-3)`|
| Last property without Object.keys | `for...in`                              |
| Keys, values, entries             | `Object.keys/values/entries`            |
| Property ordering                 | Integer-index keys, strings, symbols    |
| Last inserted numeric key         | `Map`                                   |
| Include non-enumerable strings    | `Object.getOwnPropertyNames()`          |
| Include Symbols                   | `Reflect.ownKeys()`                     |
| Last Map entry                    | `for...of`                              |
| Delete last property              | `delete targetObject[propertyKey]`      |

**Senior JavaScript interview takeaway:** Understand the difference between property enumeration order and actual insertion history. Ordinary objects have defined enumeration ordering, while `Map` is the better choice when insertion order is part of the requirement.
