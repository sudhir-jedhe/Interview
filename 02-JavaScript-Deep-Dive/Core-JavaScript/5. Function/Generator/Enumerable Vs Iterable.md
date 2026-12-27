***Enumerable Vs Iterable.md***

### **Enumerable vs Iterable**

**1. Enumerable:**

- Refers to data structures or objects that can be enumerated (looped over).
- Often tied to specific methods like `for...in`, which iterates over enumerable properties (keys) of an object.

**2. Iterable:**

- Refers to objects that implement the `Iterable` protocol.
- Must have a `[Symbol.iterator]` method that returns an iterator object.

---

### **Key Differences:**

| Feature               | Enumerable                                     | Iterable                                                              |
| --------------------- | ---------------------------------------------- | --------------------------------------------------------------------- |
| **Definition**        | Represents objects with enumerable properties. | Represents objects that can produce sequences of values.              |
| **Looping Mechanism** | Used with `for...in` for property keys.        | Used with `for...of` for values of an iterable.                       |
| **Examples**          | Plain objects, arrays (keys).                  | Arrays, Sets, Maps, Strings, custom objects with `[Symbol.iterator]`. |
| **Output**            | Property keys (enumerable).                    | Values of an iterable.                                                |

---

### **When to Use Which Loop?**

#### **`for...in`**

- Use this for enumerating object properties (keys).
- Works only with enumerable properties.
- Avoid for arrays because it iterates over indexes as strings.

```javascript
const obj = { a: 1, b: 2, c: 3 };
for (let key in obj) {
  console.log(key); // Logs: 'a', 'b', 'c'
}
```

#### **`for...of`**

- Use this for iterables like arrays, strings, Maps, Sets, etc.
- Iterates over the values, not the keys.

```javascript
const arr = [1, 2, 3];
for (let value of arr) {
  console.log(value); // Logs: 1, 2, 3
}
```

#### **`Object.keys` / `Object.values` / `Object.entries`**

- For plain objects, prefer these methods to loop through properties or values explicitly.

```javascript
const obj = { a: 1, b: 2, c: 3 };
Object.entries(obj).forEach(([key, value]) => {
  console.log(key, value); // Logs: 'a 1', 'b 2', 'c 3'
});
```

---

### **Handling False Values in Loops**

If data contains "falsy" values (`false`, `null`, `undefined`, `0`, `NaN`, `""`), here are ways to handle them:

#### **Example: Falsy Values in an Array**

```javascript
const arr = [1, null, false, 3, undefined, 0, ''];

for (let value of arr) {
  if (!value) continue; // Skip falsy values
  console.log(value); // Logs: 1, 3
}
```

#### **Using `filter` to Remove Falsy Values**

```javascript
const arr = [1, null, false, 3, undefined, 0, ''];
const filtered = arr.filter(Boolean); // Removes falsy values
console.log(filtered); // [1, 3]
```

#### **Using `for...in`**

- Be cautious with objects as they can have undefined or falsy properties.

```javascript
const obj = { a: 1, b: null, c: 0, d: 4 };
for (let key in obj) {
  if (!obj[key]) continue; // Skip falsy values
  console.log(key, obj[key]); // Logs: 'a 1', 'd 4'
}
```

---

### **Best Practices**

- **Use `for...of`** for iterables like arrays, Maps, and Sets.
- **Use `for...in`** sparingly for objects and avoid it for arrays.
- Filter out falsy values if they aren't required using `filter(Boolean)` or appropriate conditions in your loop.
- Prefer explicit iteration methods (`Object.keys`, `Array.forEach`, etc.) for better readability and maintainability.

In JavaScript, the concept of "enumerable" relates to properties of objects. A property is **enumerable** if it can appear during enumeration of the object, such as when using a `for...in` loop or `Object.keys()`.

However, **false values (falsy values)** like `false`, `null`, `undefined`, `0`, `NaN`, or `""` can still be enumerable properties of an object. The value of a property doesn’t determine its enumerability; only the property descriptor does.

---

### **What Does Enumerable Mean?**

A property in an object is enumerable if:

- It is a property of the object.
- Its `enumerable` descriptor is set to `true`.

#### Example

```javascript
const obj = {
  a: 1,
  b: false, // Falsy value
  c: null,  // Falsy value
  d: undefined, // Falsy value
};

// By default, all properties defined in this way are enumerable.
console.log(Object.keys(obj)); // ["a", "b", "c", "d"]

// Using for...in
for (let key in obj) {
  console.log(key, obj[key]);
  // Logs:
  // a 1
  // b false
  // c null
  // d undefined
}
```

---

### **Making a Property Non-Enumerable**

If you want to exclude certain properties from enumeration (like hiding a property from `for...in` or `Object.keys()`), set its `enumerable` descriptor to `false` using `Object.defineProperty()`.

#### Example

```javascript
const obj = { a: 1, b: false, c: null };

Object.defineProperty(obj, 'b', {
  enumerable: false, // Make 'b' non-enumerable
});

console.log(Object.keys(obj)); // ["a", "c"]

for (let key in obj) {
  console.log(key, obj[key]);
  // Logs:
  // a 1
  // c null
}
```

---

### **Falsy Values and Enumerability**

Falsy values (`false`, `0`, `null`, `undefined`, `NaN`, `""`) can still be enumerable as long as their `enumerable` property is `true`. The falsy nature of the value doesn’t affect its ability to be included in enumeration.

#### Example

```javascript
const obj = { a: 0, b: false, c: NaN, d: "" };

console.log(Object.keys(obj)); // ["a", "b", "c", "d"]

for (let key in obj) {
  console.log(key, obj[key]);
  // Logs:
  // a 0
  // b false
  // c NaN
  // d ""
}
```

---

### **How to Handle Falsy Values During Enumeration**

If you want to ignore properties with falsy values during enumeration, you can add a condition in your loop.

#### Example

```javascript
const obj = { a: 1, b: false, c: null, d: undefined, e: 0, f: "" };

for (let key in obj) {
  if (!obj[key]) continue; // Skip falsy values
  console.log(key, obj[key]);
  // Logs:
  // a 1
}
```

Alternatively, filter out falsy values using `Object.entries()`:

#### Example

```javascript
const obj = { a: 1, b: false, c: null, d: undefined, e: 0, f: "" };

Object.entries(obj)
  .filter(([key, value]) => Boolean(value)) // Only keep truthy values
  .forEach(([key, value]) => console.log(key, value));
// Logs:
// a 1
```

---

### **Summary**

- The **enumerability** of a property is independent of its value.
- Falsy values like `false`, `null`, or `undefined` can still be enumerable.
- Use `Object.defineProperty()` to control enumerability.
- Add filtering conditions in loops if you want to skip falsy values during enumeration.

******************************

# **Enumerable vs Iterable in JavaScript — Senior Interview Notes**

Your notes cover the main difference correctly. However, there is an important distinction to understand:

- **Enumerable** describes an object's properties.
- **Iterable** describes an object's ability to produce a sequence of values.

They are two different JavaScript concepts. An object can be enumerable without being iterable, and iterable without having enumerable properties.

Let's understand this with practical examples.

## **1. What is Enumerable?**

A property is enumerable when its property descriptor has `enumerable: true`.

By default, properties created using object literals are enumerable.

```javascript
const user = {
  name: "John",
  age: 30,
  isActive: false
};

console.log(Object.keys(user));
```

Output:

```javascript
["name", "age", "isActive"]
```

Notice that `isActive: false` is included.

**Important:** Enumerability depends on the property descriptor, not the property's value.

### **Check whether a property is enumerable**

```javascript
const user = {
  name: "John",
  age: 30
};

console.log(
  Object.getOwnPropertyDescriptor(user, "name")
);
```

Output:

```javascript
{
  value: "John",
  writable: true,
  enumerable: true,
  configurable: true
}
```

### **Make a property non-enumerable**

```javascript
const user = {
  name: "John",
  age: 30
};

Object.defineProperty(user, "password", {
  value: "secret123",
  enumerable: false
});

console.log(Object.keys(user));
// ["name", "age"]

console.log(user.password);
// secret123
```

The property still exists and is accessible. It is simply excluded from ordinary property enumeration.

Interview tip

&#x20;Non-enumerable does not mean private or secure. It only controls certain enumeration operations.

## **2. What is Iterable?**

An object is iterable if it implements the iterable protocol.

It must have a method:

```javascript
[Symbol.iterator]()
```

This method returns an iterator object.

An iterator object provides a `next()` method that returns:

```javascript
{
  value: someValue,
  done: false
}
```

### **Example: Array**

```javascript
const numbers = [10, 20, 30];

const iterator = numbers[Symbol.iterator]();

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
```

Output:

```javascript
{ value: 10, done: false }
{ value: 20, done: false }
{ value: 30, done: false }
{ value: undefined, done: true }
```

Arrays are iterable because they implement `Symbol.iterator`.

### **Common built-in iterables**

| Data type    | Iterable?      |
| ------------ | -------------- |
| Array        | Yes            |
| String       | Yes            |
| Map          | Yes            |
| Set          | Yes            |
| TypedArray   | Yes            |
| Generator    | Yes            |
| Plain object | No, by default |

## **3. Enumerable vs Iterable — Main Differences**

| Feature     | Enumerable                   | Iterable                |
| ----------- | ---------------------------- | ----------------------- |
| Meaning     | Properties can be enumerated | Values can be iterated  |
| Protocol    | Property descriptor          | `Symbol.iterator`       |
| Common loop | `for...in`                   | `for...of`              |
| Used by     | `Object.keys()`              | `for...of`, spread      |
| Examples    | Plain object properties      | Arrays, Maps, Sets      |
| Controls    | `enumerable` flag            | Iterator implementation |

### **Important example**

```javascript
const user = {
  name: "John",
  age: 30
};

for (const key in user) {
  console.log(key);
}

// name
// age
```

This works because the object has enumerable properties.

But:

```javascript
for (const value of user) {
  console.log(value);
}
```

Throws:

```plaintext
TypeError: user is not iterable
```

Why?

Because a normal object does not implement `Symbol.iterator`.

## **4. for...in vs for...of**

This is a very common JavaScript interview question.

### **for...in**

Iterates over enumerable string-keyed properties, including inherited enumerable properties.

```javascript
const user = {
  name: "John",
  age: 30
};

for (const key in user) {
  console.log(key, user[key]);
}
```

Output:

```plaintext
name John
age 30
```

Be careful: `for...in` can include inherited properties.

```javascript
const parent = {
  role: "Developer"
};

const child = Object.create(parent);
child.name = "John";

for (const key in child) {
  console.log(key);
}
```

Output:

```plaintext
name
role
```

To restrict iteration to own properties:

```javascript
for (const key in child) {
  if (Object.hasOwn(child, key)) {
    console.log(key);
  }
}
```

### **for...of**

Iterates over values provided by an iterable.

```javascript
const numbers = [10, 20, 30];

for (const value of numbers) {
  console.log(value);
}
```

Output:

```plaintext
10
20
30
```

### **Array difference**

```javascript
const numbers = [10, 20, 30];

for (const key in numbers) {
  console.log(key);
}

for (const value of numbers) {
  console.log(value);
}
```

Output:

```plaintext
// for...in
0
1
2

// for...of
10
20
30
```

Remember:

- `for...in` gives property keys.
- `for...of` gives iterable values.

## **5. Object.keys(), Object.values(), Object.entries()**

These methods are particularly important when working with plain objects.

```javascript
const employee = {
  name: "John",
  salary: 50000,
  department: "IT"
};

console.log(Object.keys(employee));
console.log(Object.values(employee));
console.log(Object.entries(employee));
```

Output:

```javascript
["name", "salary", "department"]

["John", 50000, "IT"]

[
  ["name", "John"],
  ["salary", 50000],
  ["department", "IT"]
]
```

| Method             | Returns                               |
| ------------------ | ------------------------------------- |
| `Object.keys()`    | Own enumerable string keys            |
| `Object.values()`  | Own enumerable string values          |
| `Object.entries()` | Own enumerable string key-value pairs |

These methods exclude inherited and non-enumerable properties.

### **Important interview distinction**

```javascript
const employee = {
  name: "John",
  age: 30
};

console.log(Object.entries(employee));
```

The returned array is itself iterable.

```javascript
for (const [key, value] of Object.entries(employee)) {
  console.log(key, value);
}
```

This combines object enumeration with array iteration.

## **6. Can we make a plain object iterable?**

Yes. We can implement `Symbol.iterator`.

```javascript
const user = {
  name: "John",
  age: 30,

  *[Symbol.iterator]() {
    yield this.name;
    yield this.age;
  }
};

for (const value of user) {
  console.log(value);
}
```

Output:

```plaintext
John
30
```

Now the object is iterable.

We can also use spread:

```javascript
console.log([...user]);
```

Output:

```javascript
["John", 30]
```

**Senior interview takeaway:** Enumerability and iterability are independent. We can customize either behavior separately.

## **7. Falsy values vs Enumerable properties**

One important correction to remember:

Falsy values do not automatically become non-enumerable.

```javascript
const data = {
  a: 0,
  b: false,
  c: null,
  d: undefined,
  e: "",
  f: NaN
};

console.log(Object.keys(data));
```

Output:

```javascript
["a", "b", "c", "d", "e", "f"]
```

All properties are enumerable.

### **Filtering falsy values**

```javascript
const filtered = Object.entries(data)
  .filter(([key, value]) => Boolean(value));

console.log(filtered);
```

Output:

```javascript
[]
```

All values in this example are falsy.

### **Important real-world warning**

Avoid blindly using `filter(Boolean)` when zero or false are valid business values.

For example:

```javascript
const employee = {
  name: "John",
  experience: 0,
  isActive: false
};

const result = Object.entries(employee)
  .filter(([key, value]) => value !== null && value !== undefined);

console.log(result);
```

This preserves valid values such as `0` and `false`.

## **8. Important JavaScript interview traps**

### **Trap 1: Is a string iterable?**

Yes.

```javascript
const name = "React";

for (const character of name) {
  console.log(character);
}
```

Output:

```plaintext
R
e
a
c
t
```

### **Trap 2: Is a plain object iterable?**

No, unless it implements `Symbol.iterator`.

### **Trap 3: Are arrays enumerable?**

Yes. Their numeric indexes are enumerable own properties.

```javascript
const arr = [10, 20];

console.log(Object.keys(arr));
// ["0", "1"]
```

Arrays are also iterable.

### **Trap 4: Does JSON.stringify include non-enumerable properties?**

No. It serializes enumerable own string-keyed properties, subject to its other serialization rules.

```javascript
const user = { name: "John" };

Object.defineProperty(user, "secret", {
  value: "123",
  enumerable: false
});

console.log(JSON.stringify(user));
```

Output:

```javascript
{"name":"John"}
```

### **Trap 5: Does for...of work with objects returned by Object.keys()?**

Yes.

```javascript
const user = {
  name: "John",
  age: 30
};

for (const key of Object.keys(user)) {
  console.log(key);
}
```

Because `Object.keys()` returns an array, and arrays are iterable.

## **9. Real-world React scenario**

Suppose you have a dynamic configuration object and want to render its fields.

```javascript
function UserDetails() {
  const user = {
    name: "John",
    age: 30,
    city: "Pune"
  };

  return (
    <div>
      {Object.entries(user).map(([key, value]) => (
        <p key={key}>
          {key}: {value}
        </p>
      ))}
    </div>
  );
}
```

Here:

1. `Object.entries()` enumerates object properties.
2. It returns an array.
3. `map()` iterates over the array.
4. React renders each key-value pair.

This pattern is useful for dynamic forms, configuration-driven UI, dashboards, and API response rendering.

## **10. Senior interview questions**

| Interview question                                           | Short answer                                                                      |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| What is enumerable?                                          | A property whose enumerable descriptor is true.                                   |
| What is iterable?                                            | An object implementing `Symbol.iterator`.                                         |
| Can an object be enumerable but not iterable?                | Yes, an ordinary object.                                                          |
| Can an object be iterable but have no enumerable properties? | Yes, an object can implement `Symbol.iterator` without enumerable own properties. |
| Is a string iterable?                                        | Yes.                                                                              |
| Is a Map iterable?                                           | Yes. It yields key-value pairs by default.                                        |
| Does for...in include inherited properties?                  | Yes, if they are enumerable.                                                      |
| Does Object.keys include inherited properties?               | No.                                                                               |
| Does for...of work with plain objects?                       | Not by default.                                                                   |
| What does Symbol.iterator return?                            | An iterator object with a `next()` method.                                        |
| Does filter(Boolean) remove zero?                            | Yes.                                                                              |
| Can a non-enumerable property be accessed?                   | Yes, if you have access to its name and the object.                               |

## **11. Quick revision diagram**

**Enumerable — Property-based**

Object properties

# **enumerable: true**

for...in

Object.keys

Object.entries

**Iterable — Value-based**

Object implements `Symbol.iterator`

for...of

Spread

Array.from

**Final interview definition:**

> Enumerable refers to whether an object's property participates in property enumeration, controlled by the enumerable property descriptor. Iterable refers to whether an object implements the iterable protocol through Symbol.iterator, allowing it to produce values for constructs like for...of, spread syntax, and Array.from. Both concepts are independent in JavaScript.

**My recommendation:** For senior JavaScript interviews, pay particular attention to `Object.keys()` vs `Reflect.ownKeys()`, `for...in` vs `for...of`, property descriptors, and the iterable/iterator protocols. These are common follow-up questions.

# **JavaScript Advanced Concepts — Senior Interview Preparation**

These four topics are closely related and frequently appear in senior JavaScript interviews.

1. `Object.keys()` vs `Reflect.ownKeys()`
2. `for...in` vs `for...of`
3. Property descriptors
4. Iterable vs Iterator protocols

Let's understand each with code, output, practical examples, and interview questions.

# **1. Object.keys() vs Reflect.ownKeys()**

Both methods return property keys, but they differ in which properties they include.

## **A. Object.keys()**

`Object.keys()` returns an array containing the object's **own, enumerable, string-keyed properties**.

```javascript
const user = {
  name: "John",
  age: 30
};

console.log(Object.keys(user));
```

Output:

```javascript
["name", "age"]
```

It excludes:

- Inherited properties.
- Non-enumerable properties.
- Symbol properties.

## **B. Reflect.ownKeys()**

`Reflect.ownKeys()` returns all own property keys, including:

- Enumerable properties.
- Non-enumerable properties.
- Symbol properties.

```javascript
const id = Symbol("id");

const user = {
  name: "John",
  age: 30,
  [id]: 101
};

Object.defineProperty(user, "password", {
  value: "secret",
  enumerable: false
});

console.log(Reflect.ownKeys(user));
```

Output:

```javascript
["name", "age", "password", Symbol(id)]
```

## **C. Complete comparison**

```javascript
const secret = Symbol("secret");

const parent = {
  country: "India"
};

const user = Object.create(parent);

user.name = "John";
user.age = 30;
user[secret] = "hidden";

Object.defineProperty(user, "password", {
  value: "12345",
  enumerable: false
});

console.log(Object.keys(user));

console.log(Reflect.ownKeys(user));

console.log(Object.getOwnPropertyNames(user));

console.log(Object.getOwnPropertySymbols(user));
```

Output:

```javascript
Object.keys(user);
// ["name", "age"]

Reflect.ownKeys(user);
// ["name", "age", "password", Symbol(secret)]

Object.getOwnPropertyNames(user);
// ["name", "age", "password"]

Object.getOwnPropertySymbols(user);
// [Symbol(secret)]
```

Notice that `country` is not included because it belongs to the prototype.

### **Comparison table**

| Method                           | Own properties | Inherited | Non-enumerable | Symbols |
| -------------------------------- | -------------- | --------- | -------------- | ------- |
| `Object.keys()`                  | Yes            | No        | No             | No      |
| `Object.values()`                | Yes            | No        | No             | No      |
| `Object.entries()`               | Yes            | No        | No             | No      |
| `Object.getOwnPropertyNames()`   | Yes            | No        | Yes            | No      |
| `Object.getOwnPropertySymbols()` | Yes            | No        | Yes or no      | Yes     |
| `Reflect.ownKeys()`              | Yes            | No        | Yes            | Yes     |
| `for...in`                       | Yes            | Yes       | No             | No      |

**Senior interview takeaway:** Use `Object.keys()` for ordinary object property enumeration. Use `Reflect.ownKeys()` when you need every own property key, including symbols and non-enumerable properties.

# **2. for...in vs for...of**

This is one of the most important JavaScript interview topics.

## **A. for...in**

`for...in` iterates over enumerable string-keyed property names, including inherited enumerable properties.

```javascript
const employee = {
  name: "John",
  age: 30,
  department: "IT"
};

for (const key in employee) {
  console.log(key, employee[key]);
}
```

Output:

```plaintext
name John
age 30
department IT
```

### **Important: Inherited properties**

```javascript
const parent = {
  company: "ABC"
};

const employee = Object.create(parent);

employee.name = "John";

for (const key in employee) {
  console.log(key);
}
```

Output:

```plaintext
name
company
```

To iterate only over own properties:

```javascript
for (const key in employee) {
  if (Object.hasOwn(employee, key)) {
    console.log(key);
  }
}
```

Output:

```plaintext
name
```

## **B. for...of**

`for...of` iterates over values produced by an iterable object.

```javascript
const numbers = [10, 20, 30];

for (const value of numbers) {
  console.log(value);
}
```

Output:

```plaintext
10
20
30
```

It works with:

- Arrays
- Strings
- Maps
- Sets
- TypedArrays
- Generators
- Custom iterables

### **Example with Map**

```javascript
const employee = new Map([
  ["name", "John"],
  ["age", 30]
]);

for (const [key, value] of employee) {
  console.log(key, value);
}
```

Output:

```plaintext
name John
age 30
```

### **Example with String**

```javascript
const text = "React";

for (const character of text) {
  console.log(character);
}
```

Output:

```plaintext
R
e
a
c
t
```

## **C. Complete comparison**

| Feature                                  | for...in              | for...of                           |
| ---------------------------------------- | --------------------- | ---------------------------------- |
| Iterates                                 | Property keys         | Iterator values                    |
| Works with plain objects                 | Yes                   | Not by default                     |
| Works with arrays                        | Yes                   | Yes                                |
| Works with strings                       | Yes (indexes)         | Yes (characters)                   |
| Includes inherited enumerable properties | Yes                   | Depends on iterator implementation |
| Supports Map                             | No direct Map entries | Yes                                |
| Supports Set                             | No direct Set values  | Yes                                |
| Uses `Symbol.iterator`                   | No                    | Yes                                |

### **Common interview trap: Arrays**

```javascript
const numbers = [10, 20, 30];

for (const key in numbers) {
  console.log(key);
}

for (const value of numbers) {
  console.log(value);
}
```

Output:

```plaintext
// for...in
0
1
2

// for...of
10
20
30
```

**Recommendation:** Use `for...of` for array values and `for...in` when you specifically need to enumerate object property names. For plain objects, `Object.entries()` is often clearer.

# **3. JavaScript Property Descriptors**

Every own property of a JavaScript object has a property descriptor.

A descriptor defines how that property behaves.

There are two types:

1. Data descriptor.
2. Accessor descriptor.

## **A. Data descriptor**

A data descriptor contains:

| Property       | Meaning                                         |
| -------------- | ----------------------------------------------- |
| `value`        | Property value                                  |
| `writable`     | Whether value can be changed                    |
| `enumerable`   | Whether property participates in enumeration    |
| `configurable` | Whether property can be deleted or reconfigured |

Example:

```javascript
const user = {};

Object.defineProperty(user, "name", {
  value: "John",
  writable: false,
  enumerable: true,
  configurable: false
});

console.log(user.name); // John

user.name = "David";

console.log(user.name); // John
```

Why is the value still John?

Because `writable: false` prevents changing the property value.

In strict mode, attempting this assignment throws a `TypeError`.

## **B. enumerable**

Controls whether a property appears in operations such as `Object.keys()` and `for...in` (assuming it is an own property).

```javascript
const user = {
  name: "John"
};

Object.defineProperty(user, "password", {
  value: "12345",
  enumerable: false
});

console.log(Object.keys(user));
```

Output:

```javascript
["name"]
```

But:

```javascript
console.log(user.password);
```

Output:

```plaintext
12345
```

The property is accessible but not enumerable.

## **C. writable**

Controls whether the property value can be reassigned.

```javascript
const user = {};

Object.defineProperty(user, "age", {
  value: 30,
  writable: false
});

user.age = 40;

console.log(user.age); // 30
```

## **D. configurable**

Controls whether the property can be deleted or its descriptor changed.

```javascript
const user = {};

Object.defineProperty(user, "id", {
  value: 101,
  configurable: false
});

delete user.id;

console.log(user.id); // 101
```

In strict mode, deleting a non-configurable property throws a `TypeError`.

A non-configurable data property cannot have its `writable` attribute changed from `false` to `true`, although the reverse transition from `true` to `false` is allowed.

## **E. Accessor descriptor**

Instead of `value` and `writable`, accessor descriptors use:

- `get`
- `set`

```javascript
const user = {
  firstName: "John",
  lastName: "Smith",

  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  },

  set fullName(value) {
    const [first, last] = value.split(" ");

    this.firstName = first;
    this.lastName = last;
  }
};

console.log(user.fullName);
// John Smith

user.fullName = "David Miller";

console.log(user.firstName);
// David
```

### **Data vs Accessor descriptor**

| Data descriptor | Accessor descriptor |
| --------------- | ------------------- |
| `value`         | `get`               |
| `writable`      | `set`               |
| `enumerable`    | `enumerable`        |
| `configurable`  | `configurable`      |

A descriptor cannot simultaneously be a data descriptor and an accessor descriptor.

## **F. Get property descriptor**

```javascript
const user = {
  name: "John"
};

console.log(
  Object.getOwnPropertyDescriptor(user, "name")
);
```

Output:

```javascript
{
  value: "John",
  writable: true,
  enumerable: true,
  configurable: true
}
```

## **G. Define multiple properties**

```javascript
const user = {};

Object.defineProperties(user, {
  name: {
    value: "John",
    writable: true,
    enumerable: true,
    configurable: true
  },

  id: {
    value: 101,
    writable: false,
    enumerable: false,
    configurable: false
  }
});

console.log(Object.keys(user));
// ["name"]
```

### **Important interview detail: Default descriptor values**

When you create a property using an object literal:

```javascript
const user = {
  name: "John"
};
```

Its descriptor flags are normally:

```javascript
{
  value: "John",
  writable: true,
  enumerable: true,
  configurable: true
}
```

When you use `Object.defineProperty()` and omit those flags, their defaults are `false`.

```javascript
const user = {};

Object.defineProperty(user, "name", {
  value: "John"
});

console.log(
  Object.getOwnPropertyDescriptor(user, "name")
);
```

Output:

```javascript
{
  value: "John",
  writable: false,
  enumerable: false,
  configurable: false
}
```

This difference is frequently tested in interviews.

# **4. Iterable and Iterator Protocols**

These two concepts are closely related but different.

## **A. Iterable protocol**

An object is iterable when it implements:

```javascript
[Symbol.iterator]()
```

Calling this method must return an iterator.

Example:

```javascript
const numbers = [10, 20, 30];

console.log(
  typeof numbers[Symbol.iterator]
);
// function
```

Arrays are iterable.

## **B. Iterator protocol**

An iterator is an object that implements a `next()` method.

Calling `next()` returns an object with:

```javascript
{
  value: something,
  done: false
}
```

Example:

```javascript
const numbers = [10, 20, 30];

const iterator = numbers[Symbol.iterator]();

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
```

Output:

```javascript
{ value: 10, done: false }
{ value: 20, done: false }
{ value: 30, done: false }
{ value: undefined, done: true }
```

## **C. Build a custom iterable**

This is a common senior JavaScript coding question.

Requirement: Create an object that can be used with `for...of`.

```javascript
const customRange = {
  start: 1,
  end: 5,

  [Symbol.iterator]() {
    let current = this.start;
    const end = this.end;

    return {
      next() {
        if (current <= end) {
          return {
            value: current++,
            done: false
          };
        }

        return {
          value: undefined,
          done: true
        };
      }
    };
  }
};

for (const number of customRange) {
  console.log(number);
}
```

Output:

```plaintext
1
2
3
4
5
```

### **How does it work?**

## **Custom iterable execution**

**customRange**

Implements `Symbol.iterator()`

**Iterator object**

Implements `next()`

**Repeated next() calls**

Call 1

value: 1

Call 2

value: 2

Call 3

value: 3

Call 4

value: 4

Call 5

value: 5

**Final call**

done: true

`for...of` automatically calls `Symbol.iterator()` and repeatedly calls `next()` until `done` becomes `true`.

## **D. Implement a custom iterable using a generator**

The same logic can be written more simply using a generator:

```javascript
const customRange = {
  start: 1,
  end: 5,

  *[Symbol.iterator]() {
    for (
      let current = this.start;
      current <= this.end;
      current++
    ) {
      yield current;
    }
  }
};

console.log([...customRange]);
```

Output:

```javascript
[1, 2, 3, 4, 5]
```

A generator automatically implements both the iterable and iterator protocols.

# **5. Practical real-world examples**

| Scenario                                              | Relevant concept           |
| ----------------------------------------------------- | -------------------------- |
| Inspect every property, including hidden metadata     | `Reflect.ownKeys()`        |
| Build dynamic forms from API objects                  | `Object.entries()`         |
| Hide internal configuration from ordinary enumeration | Non-enumerable descriptors |
| Make object properties read-only                      | `writable: false`          |
| Implement a custom pagination sequence                | Iterator protocol          |
| Generate dates lazily                                 | Generator functions        |
| Create custom data collections                        | Iterable protocol          |
| Implement computed properties                         | Getter and setter          |

## **6. Senior interview questions**

**Q1. What is the difference between Object.keys and Reflect.ownKeys?**

`Object.keys()` returns own enumerable string keys. `Reflect.ownKeys()` returns all own string and symbol keys, including non-enumerable ones.

**Q2. Does for...in iterate over symbols?**

No. It iterates over enumerable string-keyed properties.

**Q3. Does for...of work with plain objects?**

No, not by default. The object must implement `Symbol.iterator`.

**Q4. Can a property be accessible but not enumerable?**

Yes. Set `enumerable: false` using `Object.defineProperty()`.

**Q5. What happens if writable is false?**

The property's value cannot be reassigned. In strict mode, assignment throws a TypeError.

**Q6. What happens if configurable is false?**

The property cannot be deleted or freely reconfigured.

**Q7. What is the difference between iterable and iterator?**

An iterable produces an iterator through `Symbol.iterator`. An iterator produces values through `next()`.

**Q8. Is a generator iterable?**

Yes. A generator object implements both `Symbol.iterator` and `next()`.

**Q9. Can an object be iterable but have no enumerable properties?**

Yes.

```javascript
const obj = {
  [Symbol.iterator]: function* () {
    yield 10;
    yield 20;
  }
};

console.log(Object.keys(obj));
// []

console.log([...obj]);
// [10, 20]
```

**Q10. What is the difference between Object.freeze() and writable: false?**

`writable: false` prevents reassignment of one data property. `Object.freeze()` prevents extensions and makes existing own properties non-configurable; existing data properties also become non-writable. It is shallow, not deep.

# **7. Practice coding questions**

Try these four questions. They cover the concepts from this lesson.

**Knowledge check**

4/4 answered

**1. Which method returns all own string and symbol keys, including non-enumerable keys?**

Object.keys()Object.entries()Reflect.ownKeys()for...in

Incorrect — Reflect.ownKeys returns all own property keys, including symbols and non-enumerable properties.

**2. What does for...of require?**

An enumerable propertyA Symbol.iterator methodAn Object prototypeA writable property

Correct — for...of consumes an iterable through its Symbol.iterator method.

**3. What is the default enumerable value when a property is created with Object.defineProperty and the flag is omitted?**

truefalseundefinednull

Incorrect — Descriptor attributes omitted in Object.defineProperty default to false.

**4. What does a generator object implement?**

Only next()Only Symbol.iteratorBoth next() and Symbol.iteratorNeither

Correct — A generator object is both an iterator and an iterable.

Check answersReset

**Your score: 2/4**

## **8. Final revision sheet**

| Topic               | Remember this                           |
| ------------------- | --------------------------------------- |
| `Object.keys()`     | Own + enumerable + string keys          |
| `Reflect.ownKeys()` | All own keys, including symbols         |
| `for...in`          | Enumerable string property keys         |
| `for...of`          | Iterable values                         |
| `enumerable`        | Controls property enumeration           |
| `writable`          | Controls reassignment                   |
| `configurable`      | Controls deletion/reconfiguration       |
| `get` / `set`       | Accessor properties                     |
| `Symbol.iterator`   | Produces an iterator                    |
| `next()`            | Produces the next iterator result       |
| `yield`             | Pauses a generator and produces a value |

**Senior interview tip:** Be able to implement a custom iterable without a generator, then rewrite it using `function*`. That demonstrates that you understand the underlying iterator protocol rather than simply knowing generator syntax.

This is a common senior JavaScript interview exercise. The goal is to implement the **iterable protocol manually**, understand how `for...of` consumes it, and then simplify the implementation using a generator.

Let's create a custom iterable that generates numbers from `start` to `end`, inclusive.

## **1. Custom iterable without a generator**

We need to implement two protocols:

- **Iterable protocol:** The object must have a `[Symbol.iterator]()` method.
- **Iterator protocol:** The returned iterator must have a `next()` method that returns `{ value, done }`.

### **Implementation**

```javascript
const createRange = (start, end) => {
  return {
    [Symbol.iterator]() {
      let current = start;

      return {
        next() {
          if (current <= end) {
            return {
              value: current++,
              done: false
            };
          }

          return {
            value: undefined,
            done: true
          };
        }
      };
    }
  };
};
```

### **Usage**

```javascript
const numbers = createRange(1, 5);

for (const number of numbers) {
  console.log(number);
}

// Output:
// 1
// 2
// 3
// 4
// 5
```

### **How does it work?**

**Step 1: JavaScript calls&#x20;**`[Symbol.iterator]()`

When JavaScript encounters:

```javascript
for (const number of numbers) {
  console.log(number);
}
```

It internally requests an iterator:

```javascript
const iterator = numbers[Symbol.iterator]();
```

**Step 2: JavaScript repeatedly calls&#x20;**`next()`

```javascript
iterator.next(); // { value: 1, done: false }
iterator.next(); // { value: 2, done: false }
iterator.next(); // { value: 3, done: false }
iterator.next(); // { value: 4, done: false }
iterator.next(); // { value: 5, done: false }
iterator.next(); // { value: undefined, done: true }
```

**Step 3: Iteration stops**

When `done` becomes `true`, the `for...of` loop terminates.

**Iterator execution flow**

`numbers[Symbol.iterator]()`

`iterator.next()`

**done: false**

Return value and continue.

**done: true**

Stop iteration.

## **2. Rewrite using&#x20;**`function*`**&#x20;(Generator)**

A generator automatically implements the iterator protocol, so we don't need to manually create the `next()` method.

### **Implementation**

```javascript
function* createRange(start, end) {
  for (let current = start; current <= end; current++) {
    yield current;
  }
}
```

### **Usage**

```javascript
const numbers = createRange(1, 5);

for (const number of numbers) {
  console.log(number);
}

// Output:
// 1
// 2
// 3
// 4
// 5
```

The generator version produces the same output with much less code.

## **3. Compare both implementations**

| Feature                | Manual iterator        | Generator                            |
| ---------------------- | ---------------------- | ------------------------------------ |
| `[Symbol.iterator]()`  | Implement manually     | Provided automatically               |
| `next()`               | Implement manually     | Provided automatically               |
| State management       | Manual variable        | Maintained automatically             |
| Yielding values        | Return `{value, done}` | Use `yield`                          |
| Code complexity        | More                   | Less                                 |
| Control over iteration | Full control           | Full control with generator features |

## **4. Important: Iterable vs Iterator**

These concepts are related but different.

```javascript
const numbers = createRange(1, 3);

// Iterable
console.log(typeof numbers[Symbol.iterator]); // "function"

// Iterator
const iterator = numbers[Symbol.iterator]();

console.log(typeof iterator.next); // "function"
```

A generator function also produces an object that is both iterable and an iterator:

```javascript
function* generateNumbers() {
  yield 1;
  yield 2;
  yield 3;
}

const iterator = generateNumbers();

console.log(iterator === iterator[Symbol.iterator]());
// true

console.log(iterator.next());
// { value: 1, done: false }
```

**Important distinction:** Calling `[Symbol.iterator]()` on our manual range creates a fresh iterator each time. A generator object, however, is itself a one-shot iterator; once exhausted, it does not restart.

## **5. Real-world use cases**

Custom iterables are useful when you want to control how data is consumed without creating an entire array.

Examples:

- **Pagination:** Generate page numbers on demand.
- **Large datasets:** Process records without loading everything into memory.
- **File processing:** Read records sequentially.
- **Custom data structures:** Make trees, linked lists, and other structures iterable.
- **Infinite sequences:** Generate values only when requested.

### **Example: Infinite ID generator**

```javascript
function* idGenerator() {
  let id = 1;

  while (true) {
    yield id++;
  }
}

const ids = idGenerator();

console.log(ids.next().value); // 1
console.log(ids.next().value); // 2
console.log(ids.next().value); // 3
```

This generates IDs lazily without creating an array of IDs in advance.

## **6. Senior-level interview questions**

**Q1. What happens if an iterator never returns&#x20;**`done: true`**?**

The iteration continues indefinitely. A `for...of` loop may never terminate unless explicitly stopped, for example with `break`.

**Q2. Can an object be iterable without being an iterator?**

Yes. Our `createRange()` object is iterable, but it does not itself have a `next()` method. Its `[Symbol.iterator]()` method returns the iterator.

**Q3. Can an iterator be iterable?**

Yes. A generator object is both an iterator and an iterable because it implements both `next()` and `[Symbol.iterator]()`.

**Q4. Does&#x20;**`for...of`**&#x20;work with ordinary objects?**

Not by default. Ordinary objects don't implement `[Symbol.iterator]()`. You can make them iterable by implementing that method.

**Q5. What is the advantage of generators?**

Generators automatically manage iterator state, pause execution at `yield`, and resume from that point when `next()` is called.

**Q6. What happens when we call&#x20;**`return()`**&#x20;on a generator?**

It terminates the generator and can trigger its `finally` block.

```javascript
function* example() {
  try {
    yield 1;
    yield 2;
  } finally {
    console.log("Cleanup executed");
  }
}

const iterator = example();

console.log(iterator.next());   // { value: 1, done: false }
console.log(iterator.return()); // Cleanup executed
                                // { value: undefined, done: true }
```

## **Interview takeaway**

A strong interview answer would be:

> An iterable is an object that implements `[Symbol.iterator]()` and returns an iterator. An iterator implements `next()` and returns an object containing `value` and `done`. I can implement this protocol manually by maintaining iteration state, or use a generator function, where JavaScript automatically manages the iterator state and execution flow through `yield`.

**The key skill demonstrated:** You understand what generators do internally, rather than simply knowing how to write `function*`.
