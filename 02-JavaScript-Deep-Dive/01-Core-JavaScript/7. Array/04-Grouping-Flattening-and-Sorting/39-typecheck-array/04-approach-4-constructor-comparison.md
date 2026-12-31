# Approach 4: Constructor comparison

### **Approach 4: Constructor comparison**

```javascript
function isArray(value) {
    return value?.constructor === Array;
}
```

Limitations:

- Fails across realms.
- Can be affected by an overridden `constructor`.
- Does not handle all array-like or unusual objects correctly.

Avoid this approach for general type checking.

## **4. Important edge cases**

```javascript
console.log(Array.isArray([]));                 // true
console.log(Array.isArray([1, 2]));             // true
console.log(Array.isArray(new Array(3)));       // true
console.log(Array.isArray(null));               // false
console.log(Array.isArray({}));                 // false
console.log(Array.isArray("hello"));            // false
console.log(Array.isArray(undefined));          // false
console.log(Array.isArray(new Set()));          // false
console.log(Array.isArray(new Map()));          // false
console.log(Array.isArray(new Int32Array(3)));  // false
```

### **Important: Array subclasses**

```javascript
class CustomArray extends Array {}

const values = new CustomArray(1, 2, 3);

console.log(Array.isArray(values)); // true
console.log(values instanceof Array); // true
console.log(values instanceof CustomArray); // true
```

An array subclass instance is still an array.

### **Important: Array-like objects**

```javascript
const arrayLike = {
    0: "React",
    1: "JavaScript",
    length: 2
};

console.log(Array.isArray(arrayLike)); // false
```

Although this object looks like an array, it is not an actual array.

You can convert it:

```javascript
const result = Array.from(arrayLike);

console.log(result);
// ["React", "JavaScript"]
```

Other array-like values include:

- `arguments`
- `NodeList`
- `HTMLCollection`

Not all iterable objects are array-like, and not all array-like objects are iterable.

## **5. Real-world React scenario**

Imagine a React component receives data from an API.

The API might return an array, an object, `null`, or an unexpected response.

Unsafe implementation:

```javascript
function UserList({ users }) {
    return (
        <ul>
            {users.map(user => (
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
    );
}
```

If `users` is `null` or an object, the component crashes.

Safer implementation:

```javascript
function UserList({ users }) {
    if (!Array.isArray(users)) {
        return <p>Invalid user data.</p>;
    }

    if (users.length === 0) {
        return <p>No users found.</p>;
    }

    return (
        <ul>
            {users.map(user => (
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
    );
}
```

**Senior-level consideration:** Array type checking does not validate the array's contents. For production API responses, validate the item structure as well.

## **6. Common interview traps**

| Expression                                      | Output     | Explanation                            |
| ----------------------------------------------- | ---------- | -------------------------------------- |
| `typeof []`                                     | `"object"` | Arrays are objects                     |
| `Array.isArray([])`                             | `true`     | Actual array                           |
| `Array.isArray({})`                             | `false`    | Ordinary object                        |
| `Array.isArray(null)`                           | `false`    | Null is not an array                   |
| `[] instanceof Array`                           | `true`     | Same realm                             |
| `Array.isArray(new Int8Array(2))`               | `false`    | Typed array, not ordinary array        |
| `Array.isArray(arguments)`                      | `false`    | Array-like object                      |
| `Array.isArray(Object.create(Array.prototype))` | `false`    | Prototype alone does not make an array |

## **7. Interview questions**

**15 senior interview questions**

15/15 revealed

**1. Why does typeof [] return object?**

JavaScript arrays are specialized objects, so typeof does not distinguish them.

**2. Why is Array.isArray better than instanceof Array?**

It correctly identifies arrays across different JavaScript realms.

**3. What is a JavaScript realm?**

A realm is an execution environment with its own global objects and intrinsic constructors such as Array and Object.

**4. Why does instanceof fail for iframe arrays?**

The iframe has a different Array constructor and Array.prototype.

**5. Does Array.isArray work with array subclasses?**

Yes. Instances of classes extending Array are still arrays.

**6. Is arguments an array?**

No. It is an array-like object.

**7. Is NodeList an array?**

No. It is an array-like collection, although it may be iterable.

**8. Are typed arrays actual arrays?**

No. Int8Array, Uint8Array and other typed arrays are distinct object types.

**9. Can an ordinary object fool Array.isArray?**

No. Merely having Array.prototype in its prototype chain does not make it an actual array.

**10. Can Object.prototype.toString be spoofed?**

Yes. Symbol.toStringTag can influence its displayed type tag.

**11. What happens with null?**

Array.isArray(null) returns false without throwing an error.

**12. How do you convert an array-like object into an array?**

Use Array.from() or the spread operator when the value is iterable.

**13. Does instanceof check an object's constructor property?**

Not directly. It normally checks whether the constructor's prototype appears in the object's prototype chain, subject to custom Symbol.hasInstance behavior.

**14. How do you validate an API array response?**

First use Array.isArray(), then validate each item's required properties and types.

**15. Can a Proxy around an array pass Array.isArray?**

Yes, if it is a non-revoked Proxy whose target is an array. A revoked Proxy can throw.

Hide all answers

## **8. Recommended implementation**

For production JavaScript and React applications, use:

```javascript
function isArray(value) {
    return Array.isArray(value);
}
```

For validating an array of objects:

```javascript
function isUserArray(value) {
    return (
        Array.isArray(value) &&
        value.every(user =>
            user !== null &&
            typeof user === "object" &&
            typeof user.id === "number" &&
            typeof user.name === "string"
        )
    );
}
```

Note: `every()` returns `true` for an empty array. If at least one user is required, also check `value.length > 0`.

**Senior interview takeaway:** `Array.isArray()` checks whether a value is genuinely an array. `instanceof` checks a prototype relationship. These are different questions, and understanding that distinction is essential when working with iframes, browser windows, libraries, and cross-realm JavaScript applications.
