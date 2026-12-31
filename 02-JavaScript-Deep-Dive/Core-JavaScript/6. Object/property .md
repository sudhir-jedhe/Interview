***property .md***

In the code you provided, you're using objects `a` and `b` as keys to the `obj` object, and then assigning new objects to those keys. However, when you use objects as keys in JavaScript, the object is automatically converted to a string using the `toString()` method of the object. This can cause some unexpected behavior.

### Breakdown of the code

```javascript
const obj = {};
const a = { name: "a" };
const b = { name: "b" };

// Assigning new objects to obj[a] and obj[b]
obj[a] = { ...a };
obj[b] = { ...b };

console.log(obj[a].name);
console.log(obj[b].name);
```

1. **Object keys as strings**:
   - When you use an object as a key in a JavaScript object (like `obj[a]`), JavaScript will implicitly convert the object (`a` or `b`) to a string using the `toString()` method of the object.
   - The default `toString()` method for objects returns `"[object Object]"` unless it is overridden. So both `a` and `b` will be converted to the string `"[object Object]"` when used as keys in `obj`.

2. **Assignment to `obj`**:
   - When you do `obj[a] = { ...a };`, you're actually assigning to `obj["[object Object]"]`, because `a.toString()` results in the string `"[object Object]"`.
   - The same happens with `obj[b] = { ...b };`, where `b` also gets converted to `"[object Object]"`.

3. **What happens in the console logs?**:
   - Since both `a` and `b` are converted to the same string `"[object Object]"` when used as keys, both assignments effectively overwrite the same key in `obj`, meaning that only the second assignment (`obj[b] = { ...b }`) will persist. The first one (`obj[a] = { ...a }`) will be overwritten.

### The actual output

```javascript
console.log(obj[a].name); // This will log: "b"
console.log(obj[b].name); // This will also log: "b"
```

Both log statements output `"b"` because `a` and `b` are treated as the same key (`"[object Object]"`) in the object `obj`, and the second assignment to that key overwrites the first.

### Solution

If you need to use objects as keys and retain their distinctiveness, you can use a `Map` instead of a plain object. A `Map` allows objects to be used as keys without converting them to strings.

```javascript
const obj = new Map();
const a = { name: "a" };
const b = { name: "b" };

obj.set(a, { ...a });
obj.set(b, { ...b });

console.log(obj.get(a).name); // Logs: "a"
console.log(obj.get(b).name); // Logs: "b"
```

Now, the output will correctly be:

```
"a"
"b"
```

This is because `Map` uses the objects themselves as keys, preserving their uniqueness.

# **JavaScript Object Properties — Objects as Keys**

Your explanation is correct. This is an important JavaScript interview concept: **plain objects cannot use object references as distinct property keys, but&#x20;**`Map`**&#x20;can.**

Let's understand the behavior, the underlying property-key conversion, and some senior-level interview scenarios.

## **1. Why does this happen?**

```javascript
const obj = {};

const a = { name: "a" };
const b = { name: "b" };

obj[a] = { ...a };
obj[b] = { ...b };

console.log(obj[a].name);
console.log(obj[b].name);
```

Output:

```plaintext
b
b
```

### **Explanation**

When you use an object as a property key in a normal JavaScript object, JavaScript converts it into a property key.

For ordinary objects, the default conversion is:

```javascript
String(a); // "[object Object]"
String(b); // "[object Object]"
```

Therefore, these assignments:

```javascript
obj[a] = { ...a };
obj[b] = { ...b };
```

Are effectively:

```javascript
obj["[object Object]"] = { name: "a" };
obj["[object Object]"] = { name: "b" };
```

The second assignment overwrites the first.

## **2. How to verify the property key**

```javascript
const a = { name: "a" };
const b = { name: "b" };

console.log(String(a));
console.log(String(b));

const obj = {};

obj[a] = 100;
obj[b] = 200;

console.log(obj);
console.log(Object.keys(obj));
```

Output:

```javascript
[object Object]
[object Object]

{
  "[object Object]": 200
}

["[object Object]"]
```

## **3. Correct solution using Map**

Use `Map` when you need objects as keys.

```javascript
const map = new Map();

const a = { name: "a" };
const b = { name: "b" };

map.set(a, { ...a });
map.set(b, { ...b });

console.log(map.get(a).name); // "a"
console.log(map.get(b).name); // "b"
```

Unlike plain objects, `Map` does not convert object keys into strings.

It preserves the actual object references.

## **4. Object vs Map comparison**

| Feature           | Object                         | Map                    |
| ----------------- | ------------------------------ | ---------------------- |
| String keys       | Yes                            | Yes                    |
| Object keys       | Converted to property keys     | Supported directly     |
| Number keys       | Converted to strings           | Preserves numbers      |
| Symbol keys       | Yes                            | Yes                    |
| Key uniqueness    | Based on property-key equality | Based on SameValueZero |
| Get value         | `obj[key]`                     | `map.get(key)`         |
| Set value         | `obj[key] = value`             | `map.set(key, value)`  |
| Get size          | No direct size property        | `map.size`             |
| Iteration         | Several enumeration methods    | Directly iterable      |
| Clear all entries | Manual deletion                | `map.clear()`          |

## **5. Important interview scenarios**

### **Scenario A: Number keys in an object**

```javascript
const obj = {};

obj[1] = "one";
obj["1"] = "string one";

console.log(obj[1]);
console.log(obj["1"]);
```

Output:

```plaintext
string one
string one
```

Why? Both property keys become the string `"1"`.

Compare with Map:

```javascript
const map = new Map();

map.set(1, "number one");
map.set("1", "string one");

console.log(map.get(1));   // number one
console.log(map.get("1")); // string one
```

Map preserves the distinction between number and string keys.

### **Scenario B: Different object references**

```javascript
const map = new Map();

const a = { id: 1 };
const b = { id: 1 };

map.set(a, "First");
map.set(b, "Second");

console.log(map.size); // 2
console.log(map.get(a)); // First
console.log(map.get(b)); // Second
console.log(a === b); // false
```

Although both objects have identical properties, they are different references.

### **Scenario C: Same object reference**

```javascript
const map = new Map();

const user = { name: "John" };

map.set(user, 100);
map.set(user, 200);

console.log(map.size); // 1
console.log(map.get(user)); // 200
```

The same object reference represents the same Map key, so the second assignment updates its value.

## **6. Important concept:&#x20;**`toString()`**&#x20;vs&#x20;**`valueOf()`

JavaScript uses the `ToPropertyKey` conversion process when determining property keys.

For ordinary objects, conversion generally produces a string.

```javascript
const a = {
  toString() {
    return "customKey";
  }
};

const obj = {};

obj[a] = 100;

console.log(obj.customKey); // 100
```

An object can also define `Symbol.toPrimitive` to customize primitive conversion:

```javascript
const key = {
  [Symbol.toPrimitive](hint) {
    return hint === "string" ? "userKey" : 100;
  }
};

const obj = {};

obj[key] = "Hello";

console.log(obj.userKey); // Hello
```

This is an advanced property-key conversion concept.

## **7. Special case:&#x20;**`__proto__`**&#x20;property**

Be careful when using arbitrary strings as object keys.

```javascript
const obj = {};

obj["__proto__"] = { name: "John" };

console.log(obj["__proto__"]);
```

For ordinary objects, `__proto__` has special legacy behavior involving the prototype rather than behaving like an ordinary data property.

For dictionary-like storage with arbitrary keys, consider:

```javascript
const dictionary = Object.create(null);

dictionary["__proto__"] = "normal value";

console.log(dictionary["__proto__"]); // normal value
```

Or use `Map`.

## **8. Senior JavaScript interview questions**

**1. Why do two different objects become the same key in a normal object?**

Hide answer

Object property keys must be strings or symbols. Ordinary objects are converted to strings, and their default string representation is usually '[object Object]'.

**2. Can Map use an object as a key?**

Hide answer

Yes. Map preserves object identity and does not convert object keys to strings.

**3. What happens when the same object reference is inserted twice into a Map?**

Hide answer

The second insertion updates the existing entry. Map size does not increase.

**4. What happens when two objects have identical properties but different references?**

Hide answer

They are different Map keys because object key equality is based on reference identity.

**5. Why does obj[1] access the same property as obj['1']?**

Hide answer

Normal object property access converts the numeric key 1 into the string '1'.

**6. What is the difference between Map and WeakMap?**

Hide answer

Map accepts any key type and is iterable. WeakMap accepts only objects and non-registered symbols as keys, is not iterable, and holds object keys weakly.

**7. When should you use Object.create(null)?**

Hide answer

When you need a dictionary without inherited properties, especially when storing arbitrary string keys.

## **9. Final interview takeaway**

Remember these three rules:

1. **Object:** Property keys are strings or symbols. Other values undergo property-key conversion.
2. **Map:** Supports object, number, string, and symbol keys without converting them.
3. **Object identity:** Two objects with identical properties are still different references.

For your interview, the most important distinction is:

```javascript
const a = {};
const b = {};

const obj = {};
obj[a] = 1;
obj[b] = 2;

console.log(Object.keys(obj).length); // 1

const map = new Map();
map.set(a, 1);
map.set(b, 2);

console.log(map.size); // 2
```

**Use&#x20;**`Object`**&#x20;for structured records and&#x20;**`Map`**&#x20;for key-value collections where keys may be arbitrary values or object references.**
