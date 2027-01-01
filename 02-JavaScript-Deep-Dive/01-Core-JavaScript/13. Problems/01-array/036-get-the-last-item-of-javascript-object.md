# **Get the Last Item of a JavaScript Object**

Your two approaches work for this example. They retrieve the last key and its corresponding value.

However, there are some important JavaScript object-ordering rules to understand.

## **1. Problem Statement**

Given a JavaScript object, retrieve its last key and corresponding value.

## **2. Input**

```javascript
const obj = {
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
function getLastItem(obj) {
  const keys = Object.keys(obj);
  const lastKey = keys[keys.length - 1];

  return {
    key: lastKey,
    value: obj[lastKey],
  };
}

console.log(getLastItem(obj));

// { key: '3_prop', value: '3_Val' }
```

### **Explanation**

1. `Object.keys(obj)` returns an array of own enumerable string keys.
2. `keys.length - 1` identifies the last array index.
3. `obj[lastKey]` retrieves its value.

**Complexity:**

- Time: O(n)
- Space: O(n), because `Object.keys()` creates an array.

This is the most readable approach for this problem.

## **5. Approach 2: for...in loop**

Your second approach:

```javascript
function getLastItem(obj) {
  let lastKey;

  for (const key in obj) {
    lastKey = key;
  }

  if (lastKey === undefined) {
    return undefined;
  }

  return {
    key: lastKey,
    value: obj[lastKey],
  };
}

console.log(getLastItem(obj));

// { key: '3_prop', value: '3_Val' }
```

### **Explanation**

- `for...in` iterates over enumerable string properties, including inherited enumerable properties.
- Every iteration updates `lastKey`.
- After the loop, `lastKey` contains the final iterated key.

**Important:** Your original code has a semicolon after the loop:

```javascript
for (lastElement in Obj);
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
function getLastItem(obj) {
  const entries = Object.entries(obj);

  return entries.at(-1);
}

console.log(getLastItem(obj));

// ['3_prop', '3_Val']
```

If you want an object as the result:

```javascript
function getLastItem(obj) {
  const [key, value] = Object.entries(obj).at(-1) || [];

  if (key === undefined) return undefined;

  return { key, value };
}
```

**Complexity:**

- Time: O(n)
- Space: O(n)

## **7. Important: JavaScript Object Property Ordering**

JavaScript does not always preserve the order in which properties were inserted.

Consider:

```javascript
const obj = {
  10: "Ten",
  2: "Two",
  1: "One",
  name: "React",
  age: 25,
};

console.log(Object.keys(obj));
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
const obj = {};

obj["10"] = "Ten";
obj["2"] = "Two";
obj["name"] = "React";

console.log(Object.keys(obj));

// ["2", "10", "name"]
```

## **8. What if the object is empty?**

```javascript
const obj = {};

console.log(Object.keys(obj).at(-1));
// undefined
```

Always handle the empty-object case before accessing the corresponding value.

## **9. Object vs Map: Which should you use?**

If your requirement is to reliably retrieve the last inserted entry, `Map` is a better choice.

```javascript
const map = new Map();

map.set("1_prop", "1_Val");
map.set("2_prop", "2_Val");
map.set("3_prop", "3_Val");

function getLastEntry(map) {
  let lastEntry;

  for (const entry of map) {
    lastEntry = entry;
  }

  return lastEntry;
}

console.log(getLastEntry(map));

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
const obj = {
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
function getFirstItem(obj) {
  const firstEntry = Object.entries(obj)[0];

  if (!firstEntry) return undefined;

  const [key, value] = firstEntry;

  return { key, value };
}

console.log(getFirstItem(obj));

// { key: '1_prop', value: '1_Val' }
```

**Alternative using Object.keys():**

```javascript
function getFirstItem(obj) {
  const firstKey = Object.keys(obj)[0];

  if (firstKey === undefined) return undefined;

  return {
    key: firstKey,
    value: obj[firstKey],
  };
}
```

**Complexity:** O(n) time and O(n) auxiliary space because these methods create arrays.

## **2. How would you get the last three properties of an object?**

Use `Object.entries()` and `slice()`.

```javascript
function getLastThree(obj) {
  return Object.entries(obj).slice(-3);
}

console.log(getLastThree(obj));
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
function getLastThree(obj) {
  return Object.fromEntries(Object.entries(obj).slice(-3));
}

console.log(getLastThree(obj));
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
function getLastItem(obj) {
  let lastKey;

  for (const key in obj) {
    if (Object.hasOwn(obj, key)) {
      lastKey = key;
    }
  }

  if (lastKey === undefined) {
    return undefined;
  }

  return {
    key: lastKey,
    value: obj[lastKey],
  };
}

console.log(getLastItem(obj));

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
const user = {
  name: "John",
  age: 25,
  city: "Pune",
};
```

**Object.keys()**

Returns property names.

```javascript
Object.keys(user);
// ["name", "age", "city"]
```

**Object.values()**

Returns property values.

```javascript
Object.values(user);
// ["John", 25, "Pune"]
```

**Object.entries()**

Returns key-value pairs.

```javascript
Object.entries(user);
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
const obj = {};

obj.name = "John";
obj["10"] = "Ten";
obj["2"] = "Two";
obj.age = 25;
obj["01"] = "Leading zero";

console.log(Reflect.ownKeys(obj));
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
const obj = {};

obj["10"] = "Ten";
obj["2"] = "Two";
obj.name = "John";

console.log(Object.keys(obj));
// ["2", "10", "name"]
```

The last inserted property was `"name"` in this example.

But consider:

```javascript
const obj = {};

obj["10"] = "Ten";
obj["2"] = "Two";
obj["1"] = "One";

console.log(Object.keys(obj));
// ["1", "2", "10"]
```

The last inserted property was `"1"`, but it appears first in the returned key array.

**Can we reliably recover insertion order from an ordinary object?**

No. Once properties have been inserted, the ordinary object's enumeration order follows JavaScript's property-ordering rules, not a complete chronological insertion history.

### **Recommended solution: Map**

```javascript
const map = new Map();

map.set("10", "Ten");
map.set("2", "Two");
map.set("1", "One");

let lastEntry;

for (const entry of map) {
  lastEntry = entry;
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
const obj = {
  name: "John",
  age: 25,
};

Object.defineProperty(obj, "secret", {
  value: "hidden",
  enumerable: false,
  configurable: true,
});

function getLastProperty(obj) {
  const keys = Object.getOwnPropertyNames(obj);
  const lastKey = keys.at(-1);

  if (lastKey === undefined) {
    return undefined;
  }

  return {
    key: lastKey,
    value: obj[lastKey],
  };
}

console.log(getLastProperty(obj));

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
const id = Symbol("id");

const obj = {
  name: "John",
  age: 25,
};

obj[id] = 101;

function getLastProperty(obj) {
  const keys = Reflect.ownKeys(obj);
  const lastKey = keys.at(-1);

  if (lastKey === undefined) {
    return undefined;
  }

  return {
    key: lastKey,
    value: obj[lastKey],
  };
}

console.log(getLastProperty(obj));

// { key: Symbol(id), value: 101 }
```

**Complexity:**

- Time: O(n).
- Space: O(n).

Remember: `Reflect.ownKeys()` includes Symbol keys, but it still follows the standard property ordering rules.

## **9. How would you retrieve the last entry from a Map?**

Use a `for...of` loop.

```javascript
const map = new Map([
  ["name", "John"],
  ["age", 25],
  ["city", "Pune"],
]);

function getLastMapEntry(map) {
  let lastEntry;

  for (const entry of map) {
    lastEntry = entry;
  }

  return lastEntry;
}

console.log(getLastMapEntry(map));

// ["city", "Pune"]
```

### **Alternative: Array.from() + at()**

```javascript
function getLastMapEntry(map) {
  return Array.from(map.entries()).at(-1);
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
const map = new Map();

map.set("a", 1);
map.set("b", 2);
map.set("c", 3);

map.set("a", 100);

console.log([...map.keys()]);
// ["a", "b", "c"]
```

But deleting and reinserting a key moves it to the end:

```javascript
map.delete("a");
map.set("a", 100);

console.log([...map.keys()]);
// ["b", "c", "a"]
```

## **10. What happens when the last property is deleted?**

JavaScript does not maintain a permanent concept of a last property.

When you delete the current last property, the remaining properties are enumerated according to the normal ordering rules.

```javascript
const obj = {
  first: 1,
  second: 2,
  third: 3,
};

delete obj.third;

console.log(Object.keys(obj));
// ["first", "second"]

console.log(Object.keys(obj).at(-1));
// "second"
```

### **What if you delete a property in the middle?**

```javascript
const obj = {
  first: 1,
  second: 2,
  third: 3,
};

delete obj.second;

console.log(Object.keys(obj));
// ["first", "third"]
```

Deleting a property:

- Does not shift other properties.
- Does not change the order of remaining string properties.
- Does not affect inherited properties.
- Does not delete non-configurable properties successfully.

### **Non-configurable property example**

```javascript
const obj = {};

Object.defineProperty(obj, "name", {
  value: "John",
  configurable: false,
});

console.log(delete obj.name);
```

In non-strict mode, deletion returns `false`. In strict mode, attempting to delete it throws a `TypeError`.

## **Final interview revision**

| Question                          | Best method                          |
| --------------------------------- | ------------------------------------ |
| First key/value                   | `Object.entries(obj)[0]`             |
| Last three properties             | `Object.entries(obj).slice(-3)`      |
| Last property without Object.keys | `for...in`                           |
| Keys, values, entries             | `Object.keys/values/entries`         |
| Property ordering                 | Integer-index keys, strings, symbols |
| Last inserted numeric key         | `Map`                                |
| Include non-enumerable strings    | `Object.getOwnPropertyNames()`       |
| Include Symbols                   | `Reflect.ownKeys()`                  |
| Last Map entry                    | `for...of`                           |
| Delete last property              | `delete obj[key]`                    |

**Senior JavaScript interview takeaway:** Understand the difference between property enumeration order and actual insertion history. Ordinary objects have defined enumeration ordering, while `Map` is the better choice when insertion order is part of the requirement.
