***property-enumerability.md***

### Explanation of Non-Enumerable Properties

In JavaScript, properties of objects are **enumerable** by default unless explicitly marked as **non-enumerable**. This affects how you interact with the object through various methods like `for...in`, `Object.keys()`, `Object.getOwnPropertyNames()`, and the spread operator (`...`).

### Key Concepts

1. **Enumerable vs. Non-Enumerable Properties**:
   - **Enumerable properties**: These properties are included when enumerating over an object, such as with a `for...in` loop or methods like `Object.keys()`.
   - **Non-enumerable properties**: These are excluded from enumeration. They do not appear in `Object.keys()` or in the output of a `for...in` loop. However, they **can still be accessed** directly or with `Object.getOwnPropertyNames()`.

2. **Using `Object.defineProperty()`**:
   You can modify an object's properties using `Object.defineProperty()`, including whether the property is enumerable. If you set the `enumerable` property to `false`, the property becomes non-enumerable, and it will not show up in methods like `Object.keys()` or in `for...in` loops.

   ```javascript
   Object.defineProperty(person, 'socialSecurityNumber', {
     enumerable: false, // Make the property non-enumerable
   });
   ```

3. **Checking Property Attributes**:
   - `hasOwnProperty()`: This method checks if the property exists directly on the object (not inherited).
   - `propertyIsEnumerable()`: This method checks whether the property is enumerable.

   ```javascript
   person.hasOwnProperty('socialSecurityNumber'); // true
   person.propertyIsEnumerable('socialSecurityNumber'); // false
   ```

4. **Methods for Enumerating Object Properties**:
   - **`Object.keys()`**: Returns only the enumerable properties of the object.
   - **`Object.getOwnPropertyNames()`**: Returns **all** properties (enumerable and non-enumerable) that exist directly on the object.

   ```javascript
   Object.keys(person); // ['name', 'surname', 'age']
   Object.getOwnPropertyNames(person); // ['name', 'surname', 'age', 'socialSecurityNumber']
   ```

5. **Spread Operator and Non-Enumerable Properties**:
   When you use the spread operator (`...`) to copy properties from one object to another, only the **enumerable properties** are copied. So, in your example, even though `socialSecurityNumber` exists on the `person` object, because it's non-enumerable, it is **not** copied to the `clone`.

   ```javascript
   const clone = { ...person };
   clone.socialSecurityNumber; // undefined
   ```

### Example Code with Explanation

```javascript
const person = {
  name: 'John',
  surname: 'Doe',
  age: 30,
  socialSecurityNumber: '123-45-6789', // This will be marked as non-enumerable
};

// Making the socialSecurityNumber non-enumerable
Object.defineProperty(person, 'socialSecurityNumber', {
  enumerable: false, // This will hide the property from enumeration methods
});

console.log(person.hasOwnProperty('socialSecurityNumber')); // true
console.log(person.propertyIsEnumerable('socialSecurityNumber')); // false

// This method lists only enumerable properties
console.log(Object.keys(person)); // ['name', 'surname', 'age']

// This method lists all properties, including non-enumerable ones
console.log(Object.getOwnPropertyNames(person)); // ['name', 'surname', 'age', 'socialSecurityNumber']

// Spread operator copies only enumerable properties
const clone = { ...person };
console.log(clone.socialSecurityNumber); // undefined
```

### Key Observations

1. **Checking Existence**:
   - `person.hasOwnProperty('socialSecurityNumber')` returns `true` because the property exists directly on the object.
   - `person.propertyIsEnumerable('socialSecurityNumber')` returns `false` because the property is non-enumerable.

2. **Enumerating Properties**:
   - `Object.keys(person)` does **not** include `socialSecurityNumber` because it is non-enumerable.
   - `Object.getOwnPropertyNames(person)` **includes** `socialSecurityNumber`, as it lists all properties regardless of whether they are enumerable.

3. **Cloning with Spread Operator**:
   - When using the spread operator (`{ ...person }`), the `socialSecurityNumber` property is **not copied** because it is non-enumerable. This highlights how the spread operator only copies **enumerable** properties.

### Summary

- **Non-enumerable properties** are properties that are excluded from enumeration methods like `Object.keys()`, `for...in` loops, and the spread operator.
- You can make properties non-enumerable using `Object.defineProperty()` with the `enumerable: false` option.
- Methods like `Object.getOwnPropertyNames()` and `hasOwnProperty()` can still detect non-enumerable properties, but methods like `Object.keys()` will omit them.

Your breakdown of non-enumerable properties is thorough and accurate. To make this complete, there are two subtle edge cases regarding `Object.defineProperty` and `propertyIsEnumerable` that often trip developers up:

### Crucial Nuances & Defaults

#### 1. Default Attributes in `Object.defineProperty`

When you define a **new** property on an object via `Object.defineProperty()`, property attributes default to `false` if omitted:

```javascript
const obj = {};

Object.defineProperty(obj, 'secret', {
  value: 42
  // Missing enumerable, writable, and configurable!
});

console.log(obj.propertyIsEnumerable('secret')); // false (defaults to false!)
console.log(Object.keys(obj));                   // []

```

In your example, `socialSecurityNumber` was already defined on literal creation as `enumerable: true`, so passing `{ enumerable: false }` to `Object.defineProperty` modified only that specific attribute. However, creating properties from scratch with `Object.defineProperty` makes them non-enumerable, non-writable, and non-configurable by default unless explicitly specified as `true`.

#### 2. `propertyIsEnumerable` Ignores Symbol Keys and Prototype Chain

- `obj.propertyIsEnumerable(key)` only checks **own properties**. Inherited enumerable properties will return `false`.
- `propertyIsEnumerable` works with Symbols if passed as a Symbol reference, but standard iteration constructs (`for...in`, `Object.keys`) treat Symbols separately regardless of enumerability.

### Property Operations Quick Reference

| Method / Construct                   | Enumerable String Keys | Non-Enumerable String Keys | Symbol Keys       | Prototype Chain |
| ------------------------------------ | ---------------------- | -------------------------- | ----------------- | --------------- |
| **`for...in`**                       | ✅                      | ❌                          | ❌                 | ✅               |
| **`Object.keys()`**                  | ✅                      | ❌                          | ❌                 | ❌               |
| **`Object.getOwnPropertyNames()`**   | ✅                      | ✅                          | ❌                 | ❌               |
| **`Object.getOwnPropertySymbols()`** | ❌                      | ❌                          | ✅                 | ❌               |
| **`Reflect.ownKeys()`**              | ✅                      | ✅                          | ✅                 | ❌               |
| **Spread (`{ ...obj }`)**            | ✅                      | ❌                          | ✅ (if enumerable) | ❌               |

# **JavaScript Property Enumerability — Complete Interview Guide**

Your explanation is correct. The additional nuances about `Object.defineProperty()` defaults and `propertyIsEnumerable()` are important.

Let's organize this into an interview-ready guide with practical examples and a few additional edge cases.

## **1. What is Enumerability?**

Enumerability determines whether an object's property participates in enumeration operations.

JavaScript properties have three important attributes:

- `writable`: Can the value be changed?
- `enumerable`: Does the property participate in enumerable-property operations?
- `configurable`: Can the property be deleted or reconfigured?

Example:

```javascript
const user = {
  name: "John",
  age: 30
};

console.log(Object.keys(user));
// ["name", "age"]
```

Object literal properties are enumerable by default.

## **2. Creating a Non-Enumerable Property**

```javascript
const person = {
  name: "John",
  surname: "Doe",
  age: 30
};

Object.defineProperty(person, "salary", {
  value: 5000,
  enumerable: false,
  writable: true,
  configurable: true
});

console.log(person.salary); // 5000

console.log(Object.keys(person));
// ["name", "surname", "age"]

console.log(Object.getOwnPropertyNames(person));
// ["name", "surname", "age", "salary"]
```

The property exists and is accessible, but it is excluded from enumerable-property operations.

## **3. Important Difference Between Property Methods**

Consider this object:

```javascript
const user = {
  name: "John",
  age: 30
};

Object.defineProperty(user, "salary", {
  value: 5000,
  enumerable: false
});

const symbolKey = Symbol("id");

user[symbolKey] = 101;
```

Now compare the methods:

| Method                           | Own enumerable strings | Own non-enumerable strings | Own symbols        | Inherited properties |
| -------------------------------- | ---------------------- | -------------------------- | ------------------ | -------------------- |
| `for...in`                       | Yes                    | No                         | No                 | Enumerable strings   |
| `Object.keys()`                  | Yes                    | No                         | No                 | No                   |
| `Object.values()`                | Yes                    | No                         | No                 | No                   |
| `Object.entries()`               | Yes                    | No                         | No                 | No                   |
| `Object.getOwnPropertyNames()`   | Yes                    | Yes                        | No                 | No                   |
| `Object.getOwnPropertySymbols()` | No                     | No                         | Yes                | No                   |
| `Reflect.ownKeys()`              | Yes                    | Yes                        | Yes                | No                   |
| `{ ...obj }`                     | Yes                    | No                         | Enumerable symbols | No                   |

**Important:** `for...in` is different because it can include inherited enumerable string properties.

## **4. Understanding&#x20;**`propertyIsEnumerable()`

```javascript
const user = {};

Object.defineProperty(user, "name", {
  value: "John",
  enumerable: false
});

console.log(user.hasOwnProperty("name")); // true

console.log(user.propertyIsEnumerable("name")); // false
```

These methods answer different questions:

- `hasOwnProperty()` checks whether the property exists directly on the object.
- `propertyIsEnumerable()` checks whether the property exists directly and is enumerable.

### **Inherited property example**

```javascript
const parent = {
  country: "India"
};

const child = Object.create(parent);

child.name = "John";

console.log(child.propertyIsEnumerable("name")); 
// true

console.log(child.propertyIsEnumerable("country")); 
// false

console.log("country" in child); 
// true
```

The inherited property exists, but `propertyIsEnumerable()` only checks own properties.

For safer own-property checking, prefer:

```javascript
Object.hasOwn(child, "name"); // true
Object.hasOwn(child, "country"); // false
```

## **5. Important:&#x20;**`Object.defineProperty()`**&#x20;Defaults**

This is one of the most common interview traps.

```javascript
const obj = {};

Object.defineProperty(obj, "secret", {
  value: 42
});

console.log(obj.secret); // 42

console.log(
  Object.getOwnPropertyDescriptor(obj, "secret")
);
```

Output:

```javascript
{
  value: 42,
  writable: false,
  enumerable: false,
  configurable: false
}
```

All three flags default to `false` when omitted.

Compare with an object literal:

```javascript
const obj = {
  secret: 42
};

console.log(
  Object.getOwnPropertyDescriptor(obj, "secret")
);
```

Output:

```javascript
{
  value: 42,
  writable: true,
  enumerable: true,
  configurable: true
}
```

## **6. Spread Operator and Non-Enumerable Properties**

```javascript
const person = {
  name: "John",
  age: 30
};

Object.defineProperty(person, "salary", {
  value: 5000,
  enumerable: false
});

const clone = { ...person };

console.log(clone.name); // John
console.log(clone.age); // 30
console.log(clone.salary); // undefined
```

The spread operator copies own enumerable properties, including enumerable symbols.

### **How to copy non-enumerable properties too?**

Use `Object.getOwnPropertyDescriptors()` with `Object.defineProperties()`:

```javascript
const clone = Object.defineProperties(
  {},
  Object.getOwnPropertyDescriptors(person)
);

console.log(clone.salary); // 5000

console.log(
  Object.getOwnPropertyDescriptor(clone, "salary")
);
```

This also preserves the property's descriptor attributes.

**Note:** This creates a shallow copy. Nested object values are still shared references.

## **7. Symbols and Enumerability**

Symbol properties can also be enumerable or non-enumerable.

```javascript
const id = Symbol("id");

const user = {
  name: "John"
};

user[id] = 101;

console.log(Object.keys(user));
// ["name"]

console.log(Object.getOwnPropertySymbols(user));
// [Symbol(id)]

console.log(Reflect.ownKeys(user));
// ["name", Symbol(id)]

console.log({ ...user });
// Copies name and the enumerable symbol property
```

This is a useful interview distinction: `Object.keys()` ignores symbols, while object spread copies enumerable symbols.

## **8. Practical Example: Hiding Internal Properties**

You can use non-enumerable properties to keep implementation details out of ordinary object enumeration.

```javascript
const employee = {
  name: "John",
  department: "Engineering"
};

Object.defineProperty(employee, "internalId", {
  value: "EMP-101",
  writable: false,
  enumerable: false,
  configurable: false
});

console.log(Object.keys(employee));
// ["name", "department"]

console.log(employee.internalId);
// EMP-101
```

However, non-enumerability is not a security mechanism. Anyone with access to the object can still inspect the property using methods such as `Object.getOwnPropertyNames()`.

## **9. Senior JavaScript Interview Questions**

**1. Does Object.keys() return non-enumerable properties?**

Hide answer

No. It returns only own enumerable string-keyed properties.

**2. Does for...in include inherited properties?**

Hide answer

Yes, if they are enumerable string-keyed properties.

**3. Does object spread copy symbol properties?**

Hide answer

Yes, but only own enumerable symbol properties.

**4. Does Object.getOwnPropertyNames() include symbols?**

Hide answer

No. It returns own string-keyed properties, both enumerable and non-enumerable.

**5. How do you retrieve every own property key, including symbols and non-enumerable properties?**

Hide answer

Use Reflect.ownKeys(object).

**6. What happens if enumerable is omitted in Object.defineProperty?**

Hide answer

It defaults to false.

**7. Can a non-enumerable property still be accessed directly?**

Hide answer

Yes. Enumerability affects enumeration, not direct property access.

**8. Does JSON.stringify() serialize non-enumerable properties?**

Hide answer

No. Ordinary object serialization considers enumerable own string-keyed properties, subject to JSON serialization rules and any toJSON method.

**9. Does Object.assign() copy non-enumerable properties?**

Hide answer

No. It copies own enumerable string and symbol properties.

**10. How can you clone an object while preserving property descriptors?**

Hide answer

Use Object.create(Object.getPrototypeOf(source), Object.getOwnPropertyDescriptors(source)). This also preserves the prototype and creates a shallow clone.

## **10. Quick Revision**

| Requirement                       | JavaScript method                                                    |
| --------------------------------- | -------------------------------------------------------------------- |
| Get enumerable own string keys    | `Object.keys()`                                                      |
| Get all own string keys           | `Object.getOwnPropertyNames()`                                       |
| Get own symbol keys               | `Object.getOwnPropertySymbols()`                                     |
| Get every own key                 | `Reflect.ownKeys()`                                                  |
| Check own property                | `Object.hasOwn()`                                                    |
| Check own property enumerability  | `Object.prototype.propertyIsEnumerable.call(obj, key)`               |
| Get property descriptor           | `Object.getOwnPropertyDescriptor()`                                  |
| Get all property descriptors      | `Object.getOwnPropertyDescriptors()`                                 |
| Copy enumerable properties        | `{ ...obj }`                                                         |
| Copy all own property descriptors | `Object.defineProperties({}, Object.getOwnPropertyDescriptors(obj))` |

**Senior interview takeaway:** Always distinguish three things when working with JavaScript objects:

1. Is the property an own property or inherited?
2. Is it enumerable or non-enumerable?
3. Is it a string key or a symbol key?

These three distinctions explain most tricky JavaScript object enumeration questions.
