***defineProperty.md***

### First Code Example: `Object.defineProperty` on an Array

Let's look at the first code example and break down what happens.

```javascript
let array = [];
Object.defineProperty(array, 1, { value: 4 });
Object.defineProperty(array, 2, { value: "4" });
array.length = 1; // Error here
// TypeError: can't delete non-configurable array element
```

### Explanation

1. **`Object.defineProperty`**: This method is used to define a property on an object with fine-grained control over its behavior. You can specify properties such as `value`, `writable`, `configurable`, `enumerable`, etc.

2. **First two `Object.defineProperty` calls**:
   - `Object.defineProperty(array, 1, { value: 4 })` defines an element at index `1` of the array with a value of `4`.
   - `Object.defineProperty(array, 2, { value: "4" })` defines an element at index `2` of the array with a value of `"4"`.
   - By default, properties created with `Object.defineProperty` are **non-configurable** (unless explicitly set to be configurable). This means you cannot delete or modify the property structure later.

3. **`array.length = 1;`**:
   - In JavaScript, when you set the `length` of an array, it truncates the array to that length. This would mean the array should only have 1 element.
   - However, since indices `1` and `2` were defined with `Object.defineProperty`, these indices are **non-configurable** by default, which causes an error when attempting to shrink the length to `1` (as the array can’t delete non-configurable properties).

### Error Explanation

- **Error Message**: `TypeError: can't delete non-configurable array element`.
- This error occurs because the `length` of the array is being set to `1`, which would delete the elements at indices `1` and `2`. But these elements were defined as **non-configurable**, so JavaScript prevents their deletion when adjusting the array's length.
  
### Solution

To avoid this error, ensure that properties you define are configurable if you expect the array length to change:

```javascript
Object.defineProperty(array, 1, { value: 4, configurable: true });
Object.defineProperty(array, 2, { value: "4", configurable: true });
```

### Second Code Example: `Object.create()` and Prototype Chain

Now, let's look at the second code example.

```javascript
const a = {};
Object.defineProperty(a, "foo1", {
  value: 1,
});

const b = Object.create(a);
b.foo2 = 1;

console.log(b.foo1); // 1
console.log(b.foo2); // 1

b.foo1 = 2; // Modifying foo1 directly on object b
b.foo2 = 2; // Modifying foo2 directly on object b

console.log(b.foo1); // 2
console.log(b.foo2); // 2
```

### Explanation

1. **`Object.create(a)`**:
   - `Object.create(a)` creates an object `b` with `a` as its prototype. This means that `b` will inherit properties from `a` unless they are overwritten on `b` itself.

2. **`Object.defineProperty(a, "foo1", { value: 1 })`**:
   - The property `foo1` is added to object `a` with a value of `1`. This property is **non-writable** by default (it can't be changed), but it is **readable** because it has a value.
   - Since `b` is created with `a` as its prototype, `b` will inherit `foo1` from `a`.

3. **Adding `foo2` to `b`**:
   - `b.foo2 = 1` creates a new property `foo2` on `b` directly, so now `b` has its own `foo2` property.
   - `console.log(b.foo2)` prints `1`.

4. **Modifying `foo1` and `foo2`**:
   - `b.foo1 = 2` changes the value of `foo1` on `b`. This **does not affect** `a`, because `foo1` is defined as a non-writable property on `a` (i.e., `a.foo1` can't be changed, but `b` can override it locally).
   - `b.foo2 = 2` updates the value of `foo2` on `b`. Since `foo2` is directly added to `b`, it can be freely modified.

### Console Output

```javascript
console.log(b.foo1); // 1   --> Inherited from object `a`
console.log(b.foo2); // 1   --> Directly defined on object `b`

b.foo1 = 2;
b.foo2 = 2;

console.log(b.foo1); // 2   --> Directly modified on `b`
console.log(b.foo2); // 2   --> Directly modified on `b`
```

### Key Points

1. **Inheritance with `Object.create()`**: When you use `Object.create()`, the new object (`b`) inherits all the properties of the object passed as the prototype (`a`), unless overridden.
  
2. **Modifying inherited properties**: You can modify properties on the new object (`b`) without affecting the prototype object (`a`), but only if the properties are not defined as **read-only** (such as `foo1` in `a`).

3. **Direct properties on `b`**: Properties added directly to `b` (such as `foo2`) can be modified freely on `b`.

### Conclusion

- In the first example, the error occurs because non-configurable properties on an array cannot be deleted when adjusting the array's length.
- In the second example, `Object.create()` is used to create a new object with an existing object as its prototype. Properties on `b` can be modified, but inherited properties from `a` that are non-writable cannot be modified unless overridden directly on `b`.

Your analysis of the **First Code Example** is spot on! Truncating an array via `.length` requires deleting elements from indices equal to or greater than the new length. Because `Object.defineProperty()` sets `configurable: false` by default, those elements cannot be deleted, raising a `TypeError`.

However, there is a **major logical error in your explanation of the Second Code Example**.

---

### The Error in Example 2: Non-Writable Prototype Properties

In non-strict mode, `b.foo1 = 2` **silently fails** (or throws a `TypeError` in strict mode). It does **not** create a shadow property on `b`, and `b.foo1` remains `1`.

#### Why `b.foo1 = 2` fails

When you assign a value to a property on an object via assignment (`b.foo1 = 2`), JavaScript looks up the prototype chain:

1. It finds `foo1` on prototype `a`.
2. It checks the property descriptor on `a`. Since `Object.defineProperty` defaults `writable` to `false`, `a.foo1` is **non-writable**.
3. **The Prototype Read-Only Rule:** In JavaScript, if a property on an object's prototype is non-writable, **you cannot create a shadowed property on the child object using simple assignment (`=` operator)**.

---

### Actual Execution Output

Here is what actually happens when running your exact code:

```javascript
const a = {};
Object.defineProperty(a, "foo1", {
  value: 1, // writable: false, configurable: false by default
});

const b = Object.create(a);
b.foo2 = 1;

console.log(b.foo1); // 1
console.log(b.foo2); // 1

b.foo1 = 2; // SILENT FAILURE (in non-strict mode) / TypeError (in strict mode)
b.foo2 = 2; // Works normally

console.log(b.foo1); // 1 ❌ (NOT 2)
console.log(b.foo2); // 2 ✅

```

---

### How to Override a Non-Writable Prototype Property

If you explicitly intend to shadow `foo1` on `b` despite `a.foo1` being non-writable, you cannot use assignment (`=`). You must use `Object.defineProperty()` directly on object `b`:

```javascript
// Overrides/shadows foo1 on b, despite a.foo1 being read-only:
Object.defineProperty(b, "foo1", {
  value: 2,
  writable: true,
  configurable: true,
  enumerable: true,
});

console.log(b.foo1); // 2
console.log(a.foo1); // 1 (a remains untouched)

```

### Property Lookup & Shadowing Rules Summary

| Property State on Prototype (`a`) | Assignment on Child (`b.prop = val`) Result                                                         |
| --------------------------------- | --------------------------------------------------------------------------------------------------- |
| **`writable: true`**              | Creates a shadowed property on `b`. `a` is unchanged.                                               |
| **`writable: false`**             | **Fails silently** (or throws `TypeError` in strict mode). No property is created on `b`.           |
| **Getter/Setter defined**         | Triggers the setter on `a`. No property is created on `b` unless the setter explicitly creates one. |

# `Object.defineProperty()`**&#x20;and&#x20;**`Object.create()`**&#x20;— JavaScript Interview Guide**

Your correction is important. There is a subtle but frequently tested JavaScript concept here: **a child object cannot shadow an inherited non-writable data property using ordinary assignment.**

Let's break down both examples and the underlying property descriptor rules.

## **1.&#x20;**`Object.defineProperty()`**&#x20;on an array**

```javascript
const array = [];

Object.defineProperty(array, 1, {
  value: 4
});

Object.defineProperty(array, 2, {
  value: "4"
});

console.log(array); // [empty, 4, "4"]

array.length = 1; // TypeError
```

Why does this happen?

When you define a property using `Object.defineProperty()`, unspecified descriptor attributes default to `false`.

| Attribute      | Default |
| -------------- | ------- |
| `writable`     | `false` |
| `enumerable`   | `false` |
| `configurable` | `false` |

Therefore, the array properties at indexes `1` and `2` cannot be deleted.

When JavaScript tries to reduce `array.length` to `1`, it must delete those properties. Because they are non-configurable, truncation fails.

### **Correct solution**

```javascript
const array = [];

Object.defineProperty(array, 1, {
  value: 4,
  writable: true,
  enumerable: true,
  configurable: true
});

Object.defineProperty(array, 2, {
  value: "4",
  writable: true,
  enumerable: true,
  configurable: true
});

array.length = 1;

console.log(array); // [empty]
```

**Interview point:** Array length truncation can fail when an element that needs to be removed is non-configurable.

## **2.&#x20;**`Object.create()`**&#x20;and prototype inheritance**

Consider this example:

```javascript
const a = {};

Object.defineProperty(a, "foo1", {
  value: 1
});

const b = Object.create(a);

b.foo2 = 1;

console.log(b.foo1); // 1
console.log(b.foo2); // 1

b.foo1 = 2;
b.foo2 = 2;

console.log(b.foo1); // 1
console.log(b.foo2); // 2
```

Why does `b.foo1 = 2` fail?

Because `foo1` is inherited from `a` and has `writable: false`.

JavaScript does not create a shadow property through ordinary assignment when the inherited data property is non-writable.

- Non-strict mode: assignment silently fails.
- Strict mode: assignment throws a `TypeError`.

### **Verify using property descriptors**

```javascript
console.log(
  Object.getOwnPropertyDescriptor(a, "foo1")
);
```

Output:

```javascript
{
  value: 1,
  writable: false,
  enumerable: false,
  configurable: false
}
```

Notice that `foo1` belongs to `a`, not `b`.

```javascript
console.log(Object.hasOwn(b, "foo1")); // false
console.log(Object.hasOwn(b, "foo2")); // true
```

### **How to override the inherited property**

Use `Object.defineProperty()` directly on `b`.

```javascript
Object.defineProperty(b, "foo1", {
  value: 2,
  writable: true,
  enumerable: true,
  configurable: true
});

console.log(b.foo1); // 2
console.log(a.foo1); // 1
```

This creates an own property on `b` that shadows the inherited property.

## **3. Important prototype assignment scenarios**

| Prototype property | Child assignment | Result                        |
| ------------------ | ---------------- | ----------------------------- |
| `writable: true`   | `b.x = 20`       | Creates own property on child |
| `writable: false`  | `b.x = 20`       | Fails or throws               |
| Getter only        | `b.x = 20`       | Fails or throws               |
| Getter and setter  | `b.x = 20`       | Calls inherited setter        |
| Property absent    | `b.x = 20`       | Creates own property          |

Example: inherited writable property.

```javascript
const parent = {};

Object.defineProperty(parent, "name", {
  value: "Parent",
  writable: true
});

const child = Object.create(parent);

child.name = "Child";

console.log(parent.name); // Parent
console.log(child.name);  // Child
console.log(Object.hasOwn(child, "name")); // true
```

The child receives its own property.

## **4. Getter and setter behavior in prototype inheritance**

This is another important interview scenario.

```javascript
const parent = {
  set name(value) {
    this._name = value;
  },

  get name() {
    return this._name;
  }
};

const child = Object.create(parent);

child.name = "Sudhir";

console.log(child.name); // Sudhir
console.log(Object.hasOwn(child, "_name")); // true
console.log(Object.hasOwn(child, "name")); // false
```

Explanation:

1. JavaScript finds the inherited setter.
2. The setter executes with `this` referring to `child`.
3. `this._name = value` creates an own property on `child`.
4. The inherited getter reads `child._name`.

The setter itself is not copied onto the child.

## **5. Important interview concepts**

| JavaScript API                       | Purpose                                                |
| ------------------------------------ | ------------------------------------------------------ |
| `Object.defineProperty()`            | Define a property with a descriptor                    |
| `Object.getOwnPropertyDescriptor()`  | Read a property's descriptor                           |
| `Object.getOwnPropertyDescriptors()` | Read all own property descriptors                      |
| `Object.create()`                    | Create an object with a specified prototype            |
| `Object.getPrototypeOf()`            | Get an object's prototype                              |
| `Object.setPrototypeOf()`            | Change an object's prototype                           |
| `Object.hasOwn()`                    | Check whether a property belongs directly to an object |
| `Reflect.ownKeys()`                  | Get all own string and symbol keys                     |

## **6. Senior JavaScript interview questions**

Here are 12 practical follow-up questions:

1\. What happens if you redefine a non-configurable property using Object.defineProperty()?You cannot change its configurable or enumerable attributes, change its data/accessor kind, or make a non-writable property writable. Limited changes, such as changing the value of a writable property, are allowed.2. What is the difference between writable and configurable?writable controls whether a data property's value can be changed. configurable controls whether the property can be deleted or its descriptor attributes changed.3. Can Object.defineProperty() create a property on an object with a null prototype?Yes. Object.defineProperty() works on ordinary objects regardless of their prototype. Object.create(null) creates an object without Object.prototype.4. What happens when you delete an inherited property?Deleting a property from a child does not delete the property from its prototype. If the child has no own property, delete generally returns true.5. What is the difference between Object.freeze(), Object.seal(), and Object.preventExtensions()?preventExtensions blocks new own properties. seal also prevents deletion and reconfiguration. freeze additionally makes own data properties non-writable. These operations are shallow\.6. Can an array have a non-writable length property?Yes. Object.defineProperty(array, 'length', { writable: false }) can make its length non-writable. Array length cannot then be changed.7. What happens when a child has an own property with the same name as its prototype?The child's own property shadows the inherited property during normal property lookup.8. Can a getter and setter exist with the same property name?Yes. An accessor descriptor can contain both get and set functions.9. What happens when you assign to an inherited getter-only property?The inherited accessor has no setter, so assignment fails silently in non-strict mode or throws in strict mode.10. What is the difference between Object.create(proto) and Object.assign({}, proto)?Object.create(proto) establishes prototype inheritance. Object.assign({}, proto) copies the source's own enumerable properties into a new object.11. Why does Object.keys() not return inherited properties?Object.keys() returns only own enumerable string-keyed properties. Use for...in if you need inherited enumerable string keys too.12. How can you inspect whether a property is inherited or owned?Use Object.hasOwn(obj, key) for own properties and Object.getPrototypeOf(obj) or key in obj to investigate the prototype chain.

**Final takeaway:** For senior JavaScript interviews, understand the difference between own and inherited properties, data descriptors and accessor descriptors, and how assignment behaves when a prototype property is non-writable. These concepts are essential for understanding JavaScript's prototype system.
