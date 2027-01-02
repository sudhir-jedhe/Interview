# **Remove a Property from a JavaScript Object**

## **1. Problem Statement**

Given a JavaScript object, remove a specific property without affecting the other properties.

There are two common approaches:

1. Object destructuring with rest syntax – creates a new object.
2. `delete` operator – modifies the original object.

## **2. Input**

```javascript
const person = {
  name: "person1",
  age: 50,
  address: "address1",
};
```

## **3. Output**

```javascript
{
  name: "person1",
  address: "address1"
}
```

## **4. Approach 1: Object Destructuring with Rest Operator**

Your first implementation:

```javascript
const person = {
  name: "person1",
  age: 50,
  address: "address1",
};

const { age, ...updatedPerson } = person;

console.log(updatedPerson);

// {
//   name: "person1",
//   address: "address1"
// }
```

### **Explanation**

```javascript
const { age, ...updatedPerson } = person;
```

- `age` extracts the `age` property.
- `...updatedPerson` collects all remaining enumerable own properties into a new object.
- The original object remains unchanged.

```javascript
console.log(person.age); // 50
console.log(updatedPerson.age); // undefined
```

**Complexity:**

- Time: O(n), where n is the number of enumerable own properties.
- Space: O(n) for the new object.

### **Remove multiple properties**

```javascript
const { age, address, ...updatedPerson } = person;

console.log(updatedPerson);

// { name: "person1" }
```

### **Create a reusable function**

```javascript
function omitProperty(sourceObject, propertyName) {
  const { [propertyName]: removedValue, ...remainingProperties } = sourceObject;
  return remainingProperties;
}

const person = {
  name: "person1",
  age: 50,
  address: "address1",
};

console.log(omitProperty(person, "age"));

// { name: "person1", address: "address1" }
```

## **5. Approach 2: Using the&#x20;**`delete`**&#x20;Operator**

Your second implementation:

```javascript
let person = {
  name: "person1",
  age: 50,
  address: "address1",
};

delete person.age;

console.log(person);

// { name: "person1", address: "address1" }
```

### **Explanation**

```javascript
delete person.age;
```

- Removes the `age` property from the object.
- Modifies the original object.
- Returns `true` if the deletion succeeds (or if the property does not exist).

Your original output:

```javascript
console.log(person.name + " is " + person.age + " years old.");
```

Output:

```plaintext
person1 is undefined years old.
```

This happens because `age` no longer exists.

**Complexity:** Typically O(1) for an ordinary property deletion, although JavaScript engine performance can vary.

### **Delete using a dynamic property name**

```javascript
const propertyName = "age";

delete person[propertyName];

console.log(person);
```

## **6. Difference between Destructuring and&#x20;**`delete`

| Feature              | Destructuring | `delete`            |
| -------------------- | ------------- | ------------------- |
| Creates a new object | Yes           | No                  |
| Modifies original    | No            | Yes                 |
| Syntax               | Rest operator | Delete operator     |
| Multiple properties  | Easy          | Multiple statements |
| Original reference   | Preserved     | Modified            |
| Typical time         | O(n)          | Typically O(1)      |

**Recommendation:** Use destructuring when you need an immutable approach. Use `delete` when modifying the original object is intentional.

## **7. Alternative: Using&#x20;**`Object.fromEntries()`

You can also remove a property by filtering object entries.

```javascript
function omitProperty(sourceObject, propertyName) {
  return Object.fromEntries(
    Object.entries(sourceObject).filter(
      ([propertyKey]) => propertyKey !== propertyName,
    ),
  );
}

const person = {
  name: "person1",
  age: 50,
  address: "address1",
};

console.log(omitProperty(person, "age"));

// { name: "person1", address: "address1" }
```

**How it works:**

1. `Object.entries()` converts the object into key-value pairs.
2. `filter()` removes the selected property.
3. `Object.fromEntries()` creates a new object.

**Important:** `Object.entries()` includes only enumerable own string-keyed properties. Unlike object spread, it does not copy enumerable symbol properties.

## **8. Important JavaScript Edge Cases**

### **Case 1: Delete a non-existing property**

```javascript
const userProfile = { name: "Alex" };

console.log(delete userProfile.age);
// true

console.log(userProfile);
// { name: "Alex" }
```

Deleting a property that does not exist normally returns `true`.

### **Case 2: Delete a nested property**

```javascript
const user = {
  name: "Alex",
  address: {
    city: "Pune",
    country: "India",
  },
};

delete user.address.city;

console.log(user);
```

Output:

```javascript
{
  name: "Alex",
  address: {
    country: "India"
  }
}
```

### **Case 3: Destructuring is shallow**

```javascript
const user = {
  name: "Alex",
  age: 25,
  address: {
    city: "Pune",
  },
};

const { age, ...updatedUser } = user;

updatedUser.address.city = "Mumbai";

console.log(user.address.city);
// Mumbai
```

Why? The nested `address` object is shared between the original and the new object.

### **Case 4: Non-configurable properties**

```javascript
const user = {};

Object.defineProperty(user, "name", {
  value: "Alex",
  configurable: false,
});

console.log(delete user.name);
// false (in non-strict mode)
```

In strict mode, attempting to delete a non-configurable property throws a `TypeError`.

### **Case 5: Arrays**

```javascript
const numbers = [10, 20, 30];

delete numbers[1];

console.log(numbers);
// [10, empty, 30]

console.log(numbers.length);
// 3
```

`delete` creates a hole; it does not shift array elements.

To remove an array element and shift subsequent elements, use:

```javascript
numbers.splice(1, 1);
```

## **9. Interview Follow-up Questions**

1. What is the difference between `delete`, setting a property to `undefined`, and setting it to `null`?
2. How would you remove multiple properties dynamically?
3. How would you implement a reusable `omit()` function?
4. How would you remove a nested property using a path such as `"address.city"`?
5. What happens when deleting a non-configurable property?
6. What is the difference between object spread and `Object.assign()`?
7. Does destructuring create a deep copy or shallow copy?
8. How would you remove a property without copying inherited properties?
9. How does `delete` behave with arrays and sparse arrays?
10. What is the difference between `Object.keys()`, `Object.getOwnPropertyNames()`, and `Reflect.ownKeys()`?

**Interview takeaway:** Destructuring with rest is generally the cleanest immutable solution. `delete` is appropriate when you intentionally want to modify an existing object.

# **Remove Object Properties – 10 Advanced JavaScript Interview Questions**

Let's use this object for the examples:

```javascript
const user = {
  name: "Alex",
  age: 25,
  email: "alex@example.com",
  address: {
    city: "Pune",
    country: "India",
  },
};
```

## **1. Difference between&#x20;**`delete`**,&#x20;**`undefined`**, and&#x20;**`null`

These three operations have different meanings.

### **A. Using&#x20;**`delete`

```javascript
const user = {
  name: "Alex",
  age: 25,
};

delete user.age;

console.log(user);
// { name: "Alex" }

console.log("age" in user);
// false
```

`delete` removes the property itself.

### **B. Setting property to&#x20;**`undefined`

```javascript
const user = {
  name: "Alex",
  age: 25,
};

user.age = undefined;

console.log(user);
// { name: "Alex", age: undefined }

console.log("age" in user);
// true
```

The property still exists, but its value is `undefined`.

### **C. Setting property to&#x20;**`null`

```javascript
const user = {
  name: "Alex",
  age: 25,
};

user.age = null;

console.log(user);
// { name: "Alex", age: null }

console.log("age" in user);
// true
```

The property exists and explicitly contains `null`.

### **Comparison**

| Feature           | `delete`    | `undefined`        | `null`    |
| ----------------- | ----------- | ------------------ | --------- |
| Removes property  | Yes         | No                 | No        |
| Property exists   | No          | Yes                | Yes       |
| Value             | Not present | Undefined          | Null      |
| JSON.stringify    | Omitted     | Omitted in objects | Preserved |
| `Object.hasOwn()` | false       | true               | true      |

Example:

```javascript
const sampleObject = {
  a: undefined,
  b: null,
  c: 10,
};

delete sampleObject.c;

console.log(JSON.stringify(sampleObject));
// {"b":null}
```

**Interview takeaway:** Use `delete` to remove a property, `undefined` to represent an existing property with no assigned value, and `null` to represent an intentionally empty value.

## **2. Remove multiple properties dynamically**

Suppose you want to remove `age` and `email`.

### **Approach A: Using a loop and&#x20;**`delete`

```javascript
function removeProperties(targetObject, propertiesToRemove) {
  for (const propertyName of propertiesToRemove) {
    delete targetObject[propertyName];
  }

  return targetObject;
}

const user = {
  name: "Alex",
  age: 25,
  email: "alex@example.com",
  city: "Pune",
};

console.log(removeProperties(user, ["age", "email"]));

// { name: "Alex", city: "Pune" }
```

This modifies the original object.

### **Approach B: Immutable approach using&#x20;**`Object.entries()`

```javascript
function removeProperties(sourceObject, propertiesToRemove) {
  const propertiesToRemoveSet = new Set(propertiesToRemove);

  return Object.fromEntries(
    Object.entries(sourceObject).filter(
      ([propertyKey]) => !propertiesToRemoveSet.has(propertyKey),
    ),
  );
}

const user = {
  name: "Alex",
  age: 25,
  email: "alex@example.com",
  city: "Pune",
};

const updatedUser = removeProperties(user, ["age", "email"]);

console.log(updatedUser);
// { name: "Alex", city: "Pune" }

console.log(user);
// Original object remains unchanged
```

**Complexity:**

- Time: O(n + m) expected.
- Space: O(n + m), including the result and lookup Set.

Here, `n` is the number of object properties and `m` is the number of properties to remove.

## **3. Implement a reusable&#x20;**`omit()`**&#x20;function**

An `omit()` function creates a new object without specified properties.

### **Implementation**

```javascript
function omit(sourceObject, keysToRemove) {
  const omittedKeysSet = new Set(keysToRemove);

  return Object.fromEntries(
    Object.entries(sourceObject).filter(
      ([propertyKey]) => !omittedKeysSet.has(propertyKey),
    ),
  );
}
```

### **Usage**

```javascript
const user = {
  name: "Alex",
  age: 25,
  email: "alex@example.com",
  city: "Pune",
};

const updatedUser = omit(user, ["age", "email"]);

console.log(updatedUser);

// {
//   name: "Alex",
//   city: "Pune"
// }
```

### **Alternative using object destructuring**

For a fixed set of properties:

```javascript
const { age, email, ...updatedUser } = user;

console.log(updatedUser);
```

### **Important considerations**

The `Object.entries()` implementation:

- Copies enumerable own string-keyed properties.
- Does not copy inherited properties.
- Does not copy symbol properties.
- Creates a shallow copy.
- Does not preserve property descriptors or the original prototype.

If symbol properties must also be preserved, use `Reflect.ownKeys()` and property descriptors.

## **4. Remove a nested property using a path such as&#x20;**`"address.city"`

Suppose we want to remove `city` from the nested `address` object.

### **Approach A: Modify the original object**

```javascript
function deleteNestedProperty(targetObject, propertyPath) {
  const pathSegments = propertyPath.split(".");
  const finalPropertyKey = pathSegments.pop();

  let currentTarget = targetObject;

  for (const segmentKey of pathSegments) {
    if (
      currentTarget === null ||
      typeof currentTarget !== "object" ||
      !Object.hasOwn(currentTarget, segmentKey)
    ) {
      return false;
    }

    currentTarget = currentTarget[segmentKey];
  }

  if (currentTarget === null || typeof currentTarget !== "object") {
    return false;
  }

  return delete currentTarget[finalPropertyKey];
}

const user = {
  name: "Alex",
  address: {
    city: "Pune",
    country: "India",
  },
};

deleteNestedProperty(user, "address.city");

console.log(user);
```

Output:

```javascript
{
  name: "Alex",
  address: {
    country: "India"
  }
}
```

### **Approach B: Immutable nested removal**

If you don't want to modify the original object, copy each level along the path.

```javascript
function omitNested(sourceObject, propertyPath) {
  const pathSegments = propertyPath.split(".");

  function removeAtDepth(currentValue, segmentIndex) {
    if (
      currentValue === null ||
      typeof currentValue !== "object" ||
      !Object.hasOwn(currentValue, pathSegments[segmentIndex])
    ) {
      return currentValue;
    }

    const currentKey = pathSegments[segmentIndex];
    const shallowCopy = Array.isArray(currentValue)
      ? currentValue.slice()
      : { ...currentValue };

    if (segmentIndex === pathSegments.length - 1) {
      delete shallowCopy[currentKey];
    } else {
      shallowCopy[currentKey] = removeAtDepth(
        currentValue[currentKey],
        segmentIndex + 1,
      );
    }

    return shallowCopy;
  }

  return removeAtDepth(sourceObject, 0);
}
```

Usage:

```javascript
const updatedUser = omitNested(user, "address.city");

console.log(updatedUser);
```

**Important:** This is a shallow-copy strategy along the specified path. It assumes ordinary objects and arrays. It does not handle special objects, symbols in path segments, or paths containing literal dots in property names.

**Complexity:** O(d + p), where `d` is the path depth and `p` is the number of properties copied along the path.

## **5. What happens when deleting a non-configurable property?**

JavaScript property descriptors determine whether a property can be deleted.

A property created normally is usually configurable:

```javascript
const user = {
  name: "Alex",
};

console.log(Object.getOwnPropertyDescriptor(user, "name"));
```

Output:

```javascript
{
  value: "Alex",
  writable: true,
  enumerable: true,
  configurable: true
}
```

Now create a non-configurable property:

```javascript
const user = {};

Object.defineProperty(user, "name", {
  value: "Alex",
  writable: true,
  enumerable: true,
  configurable: false,
});

console.log(delete user.name);
// false (non-strict mode)
```

In strict mode:

```javascript
"use strict";

const user = {};

Object.defineProperty(user, "name", {
  value: "Alex",
  configurable: false,
});

delete user.name;
// TypeError
```

### **Property descriptor comparison**

| Descriptor            | Meaning                                   |
| --------------------- | ----------------------------------------- |
| `configurable: true`  | Property can normally be deleted          |
| `configurable: false` | Property cannot be deleted                |
| `writable: false`     | Value cannot normally be reassigned       |
| `enumerable: false`   | Property is excluded from `Object.keys()` |

**Important:** `writable: false` does not prevent deletion. Deletion is controlled by `configurable`.

## **6. Difference between object spread and&#x20;**`Object.assign()`

Both can copy properties from one object to another, but their behavior is not identical.

### **A. Object spread**

```javascript
const source = {
  name: "Alex",
  age: 25,
};

const copy = {
  ...source,
};

console.log(copy);
// { name: "Alex", age: 25 }
```

Spread creates a new object and copies enumerable own properties.

### **B. Object.assign()**

```javascript
const source = {
  name: "Alex",
  age: 25,
};

const copy = Object.assign({}, source);

console.log(copy);
// { name: "Alex", age: 25 }
```

`Object.assign()` copies enumerable own properties into the target object.

### **Key differences**

| Feature                                 | Object spread                            | `Object.assign()`                |
| --------------------------------------- | ---------------------------------------- | -------------------------------- |
| Creates a new object                    | Yes                                      | Only if you provide a new target |
| Mutates target                          | No                                       | Yes                              |
| Shallow copy                            | Yes                                      | Yes                              |
| Copies enumerable own string properties | Yes                                      | Yes                              |
| Copies enumerable own symbols           | Yes                                      | Yes                              |
| Invokes source getters                  | Yes                                      | Yes                              |
| Invokes target setters                  | No, defines properties on the new object | Yes, uses assignment             |
| Preserves source prototype              | No                                       | No                               |

### **Important interview example: Getters and setters**

```javascript
const source = {
  get name() {
    console.log("Getter called");
    return "Alex";
  },
};

const spreadCopy = { ...source };
// Getter called

const assignCopy = Object.assign({}, source);
// Getter called
```

Both invoke the source getter.

But consider the target:

```javascript
const target = {
  set name(value) {
    console.log("Setter called:", value);
  },
};

Object.assign(target, { name: "Alex" });
// Setter called: Alex
```

With spread:

```javascript
const updatedTarget = {
  ...target,
  name: "Alex",
};

console.log(updatedTarget.name);
// Alex
```

Object spread creates an own data property rather than invoking the setter on the original target.

**Interview takeaway:** Both perform shallow copying, but `Object.assign()` writes into an existing target using assignment semantics, whereas object spread creates properties on a new object.

## **7. Does destructuring create a deep copy or shallow copy?**

Destructuring with rest creates a **shallow copy** of the remaining properties.

Example:

```javascript
const user = {
  name: "Alex",
  age: 25,
  address: {
    city: "Pune",
  },
};

const { age, ...updatedUser } = user;

updatedUser.name = "Sam";
updatedUser.address.city = "Mumbai";

console.log(user.name);
// Alex

console.log(user.address.city);
// Mumbai
```

Why?

- `name` is a primitive value, so assigning a new value in the copied object does not change the original.
- `address` is an object, so both objects reference the same nested object.

### **Visual explanation**

**Original object**

`user`

- name → `"Alex"`
- age → `25`
- address →&#x20;

  Object reference A

**Rest destructuring creates another object**

`updatedUser`

- name → `"Alex"` (copied value)
- address →&#x20;

  Object reference A

Both objects point to the same nested address object.

### **How can you create a deeper copy?**

For structured-clone-compatible values:

```javascript
const copiedUser = structuredClone(user);

copiedUser.address.city = "Mumbai";

console.log(user.address.city);
// Pune
```

`structuredClone()` supports many built-in types and circular references, but it does not clone every JavaScript value (for example, functions).

## **8. Remove a property without copying inherited properties**

This is an important distinction between own and inherited properties.

```javascript
const parent = {
  country: "India",
};

const user = Object.create(parent);

user.name = "Alex";
user.age = 25;

console.log(user.country);
// India
```

Here:

- `name` and `age` are own properties.
- `country` is inherited from `parent`.

### **Approach A: Object spread**

```javascript
const copiedUser = { ...user };

console.log(copiedUser);
// { name: "Alex", age: 25 }

console.log(Object.hasOwn(copiedUser, "country"));
// false
```

Object spread copies enumerable own properties only.

### **Approach B:&#x20;**`Object.keys()`**&#x20;+&#x20;**`Object.fromEntries()`

```javascript
function omitOwnProperty(sourceObject, propertyName) {
  return Object.fromEntries(
    Object.keys(sourceObject)
      .filter((propertyKey) => propertyKey !== propertyName)
      .map((propertyKey) => [propertyKey, sourceObject[propertyKey]]),
  );
}

const updatedUser = omitOwnProperty(user, "age");

console.log(updatedUser);
// { name: "Alex" }
```

### **Approach C: Preserve property descriptors**

If you need to preserve getters, setters, enumerability, writability, and configurability:

```javascript
function omitWithDescriptors(sourceObject, propertyName) {
  const clonedObject = Object.create(Object.getPrototypeOf(sourceObject));

  for (const propertyKey of Reflect.ownKeys(sourceObject)) {
    if (propertyKey === propertyName) continue;

    const propertyDescriptor = Object.getOwnPropertyDescriptor(
      sourceObject,
      propertyKey,
    );

    Object.defineProperty(clonedObject, propertyKey, propertyDescriptor);
  }

  return clonedObject;
}
```

This copies only own properties, including non-enumerable and symbol properties, and preserves the original prototype.

**Important:** It is a shallow copy. Nested objects remain shared.

## **9. How does&#x20;**`delete`**&#x20;behave with arrays and sparse arrays?**

Arrays are objects with special indexed properties and a `length` property.

### **A. Using&#x20;**`delete`

```javascript
const numbers = [10, 20, 30, 40];

delete numbers[1];

console.log(numbers);
// [10, empty, 30, 40]

console.log(numbers.length);
// 4

console.log(1 in numbers);
// false
```

`delete` removes the indexed property but does not change the array length.

### **B. Using&#x20;**`splice()`

```javascript
const numbers = [10, 20, 30, 40];

numbers.splice(1, 1);

console.log(numbers);
// [10, 30, 40]

console.log(numbers.length);
// 3
```

`splice()` removes the element and shifts subsequent elements.

### **C. Sparse array behavior**

```javascript
const numbers = [10, , 30];

console.log(numbers.length); // 3

console.log(Object.keys(numbers));
// ["0", "2"]

console.log(numbers.includes(undefined));
// true

console.log(numbers.indexOf(undefined));
// -1
```

### **D. Compare array operations**

| Operation                    | Removes property                   | Shifts elements    | Changes length     |
| ---------------------------- | ---------------------------------- | ------------------ | ------------------ |
| `delete numbers[index]`      | Yes                                | No                 | No                 |
| `splice(index, 1)`           | Yes                                | Yes                | Yes                |
| `filter()`                   | Creates new array                  | Compacts result    | Original unchanged |
| `numbers.length = newLength` | Removes elements beyond new length | No shifting needed | Yes                |

### **E. Does&#x20;**`map()`**&#x20;preserve holes?**

```javascript
const numbers = [10, , 30];

const doubledNumbers = numbers.map((currentNumber) => currentNumber * 2);

console.log(doubledNumbers);
// [20, empty, 60]

console.log(1 in doubledNumbers);
// false
```

Yes. `map()` preserves sparse holes.

**Interview takeaway:** `delete` is not the correct choice when you want to remove an array element and shift the remaining elements. Use `splice()` for in-place removal or `filter()` for a new compact array.

## **10. Difference between&#x20;**`Object.keys()`**,&#x20;**`Object.getOwnPropertyNames()`**, and&#x20;**`Reflect.ownKeys()`

These methods retrieve property keys, but they differ in which properties they include.

### **Example**

```javascript
const user = {
  name: "Alex",
  age: 25,
};

Object.defineProperty(user, "secret", {
  value: "hidden",
  enumerable: false,
});

const userIdSymbol = Symbol("id");

user[userIdSymbol] = 101;
```

### **A.&#x20;**`Object.keys()`

Returns enumerable own string-keyed properties.

```javascript
console.log(Object.keys(user));

// ["name", "age"]
```

It excludes:

- Non-enumerable properties.
- Symbol properties.
- Inherited properties.

### **B.&#x20;**`Object.getOwnPropertyNames()`

Returns all own string-keyed properties, including non-enumerable ones.

```javascript
console.log(Object.getOwnPropertyNames(user));

// ["name", "age", "secret"]
```

It excludes:

- Symbol properties.
- Inherited properties.

### **C.&#x20;**`Reflect.ownKeys()`

Returns all own property keys, including string keys, symbol keys, enumerable properties, and non-enumerable properties.

```javascript
console.log(Reflect.ownKeys(user));

// ["name", "age", "secret", Symbol(id)]
```

### **Comparison table**

| Feature                   | `Object.keys()` | `Object.getOwnPropertyNames()` | `Reflect.ownKeys()` |
| ------------------------- | --------------- | ------------------------------ | ------------------- |
| Own properties            | Yes             | Yes                            | Yes                 |
| Inherited properties      | No              | No                             | No                  |
| Enumerable properties     | Yes             | Yes                            | Yes                 |
| Non-enumerable properties | No              | Yes                            | Yes                 |
| String keys               | Yes             | Yes                            | Yes                 |
| Symbol keys               | No              | No                             | Yes                 |

### **D. Include inherited properties with&#x20;**`for...in`

```javascript
const parent = {
  country: "India",
};

const user = Object.create(parent);

user.name = "Alex";

for (const propertyKey in user) {
  console.log(propertyKey);
}
```

Output:

```plaintext
name
country
```

`for...in` iterates enumerable string properties from both the object and its prototype chain.

To restrict it to own properties:

```javascript
for (const propertyKey in user) {
  if (Object.hasOwn(user, propertyKey)) {
    console.log(propertyKey);
  }
}
```

### **Quick revision: Which method should you use?**

Object.keys()

**Ordinary enumerable properties**

getOwnPropertyNames()

**All own string properties**

Reflect.ownKeys()

**All own string and symbol properties**

for...in

**Enumerable string properties, including inherited ones**

## **Final interview revision**

| Topic                   | Key concept                                                   |
| ----------------------- | ------------------------------------------------------------- |
| `delete` vs `undefined` | Property removal vs retaining property                        |
| `null`                  | Explicit empty value                                          |
| Multiple properties     | Loop + `delete` or immutable `omit()`                         |
| Reusable `omit()`       | `Object.entries()` + `Object.fromEntries()`                   |
| Nested property         | Traverse path and delete at final level                       |
| Non-configurable        | Cannot be deleted                                             |
| Spread vs assign        | New object creation vs assignment into target                 |
| Destructuring           | Shallow copy                                                  |
| Own properties          | `Object.hasOwn()`                                             |
| Sparse arrays           | `delete` creates holes                                        |
| Property enumeration    | `Object.keys()`, `getOwnPropertyNames()`, `Reflect.ownKeys()` |

**Senior-level takeaway:** The most important concepts in object-property manipulation are property descriptors, ownership, enumerability, configurability, prototypes, and shallow versus deep copying. Understanding these makes it easier to implement reliable utilities such as `omit()`, `pick()`, and immutable state updates.
