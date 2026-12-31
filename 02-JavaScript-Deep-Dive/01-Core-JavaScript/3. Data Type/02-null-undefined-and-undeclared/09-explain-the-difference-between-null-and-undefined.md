 Explain the difference between `null` and `undefined`

- **`null`**: A deliberate assignment of "no value" or "empty value" to a variable. It is an object.

  ```javascript
  let value = null;
  ```

- **`undefined`**: A variable that has been declared but not assigned a value. It’s the default value for uninitialized variables.

  ```javascript
  let value;
  console.log(value); // undefined
  ```

********************

# **3.2.3 Difference Between **`null`** and **`undefined`** in JavaScript**

Both `null` and `undefined` represent the absence of a meaningful value, but they have different meanings and use cases.

- `null`**:** Represents an intentional absence of a value. Developers explicitly assign it.
- `undefined`**:** Represents an uninitialized or missing value. JavaScript commonly produces it automatically.

One important correction: `null` is a primitive value, not actually an object. However, `typeof null` returns `"object"` because of a historical JavaScript behavior.

## **1. **`null`** — Intentional absence of value**

When developers want to explicitly indicate that a variable currently has no value, they can assign `null`.

```js
let user = null;

console.log(user);
// null

console.log(typeof user);
// "object"
```

**Real-world example:**

Imagine an application where a user has not selected a profile image.

```js
const employee = {
  name: "John",
  profileImage: null
};
```

Here, `null` explicitly indicates that no profile image is currently assigned.

## **2. **`undefined`** — Missing or uninitialized value**

JavaScript assigns `undefined` to variables declared with `var` or `let` when no initial value is supplied.

```js
let userName;

console.log(userName);
// undefined

console.log(typeof userName);
// "undefined"
```

Other common situations where JavaScript produces `undefined`:

**Example 1: Missing object property**

```js
const employee = {
  name: "John"
};

console.log(employee.age);
// undefined
```

**Example 2: Function without a return statement**

```js
function getUser() {
  const name = "John";
}

console.log(getUser());
// undefined
```

**Example 3: Missing function argument**

```js
function greet(name) {
  console.log(name);
}

greet();
// undefined
```

**Example 4: Array element outside its available indexes**

```js
const numbers = [10, 20, 30];

console.log(numbers[5]);
// undefined
```

**Example 5: Explicitly returning undefined**

```js
function getValue() {
  return undefined;
}

console.log(getValue());
// undefined
```

## **3. Difference Between **`null`** and **`undefined`

| Feature                         | `null`                       | `undefined`                            |
| ------------------------------- | ---------------------------- | -------------------------------------- |
| Meaning                         | Intentional absence of value | Missing or uninitialized value         |
| Type                            | Primitive                    | Primitive                              |
| `typeof`                        | `"object"`                   | `"undefined"`                          |
| Default variable value          | No                           | Yes, for uninitialized `var` and `let` |
| Default missing object property | No                           | Yes                                    |
| Default function return         | No                           | Yes                                    |
| Can be assigned explicitly      | Yes                          | Yes                                    |
| Numeric conversion              | `0`                          | `NaN`                                  |
| Boolean conversion              | `false`                      | `false`                                |

## **4. Important JavaScript Comparisons**

### **A. Equality operators**

JavaScript provides loose equality (`==`) and strict equality (`===`).

```js
console.log(null == undefined);
// true

console.log(null === undefined);
// false
```

Why?

- `==` performs type coercion and treats `null` and `undefined` as equal to each other.
- `===` checks type and value without type coercion.

**Interview point:** `null == undefined` is one of the special equality cases explicitly defined by JavaScript.

### **B. Numeric conversion**

```js
console.log(Number(null));
// 0

console.log(Number(undefined));
// NaN
```

Using arithmetic:

```js
console.log(null + 10);
// 10

console.log(undefined + 10);
// NaN
```

This difference is important when processing API data and performing calculations.

### **C. Boolean conversion**

```js
console.log(Boolean(null));
// false

console.log(Boolean(undefined));
// false
```

Both are falsy values.

Other falsy values include:

- `false`
- `0`
- `-0`
- `0n`
- `NaN`
- `""`

### **D. Object property comparison**

```js
const user = {
  name: "John",
  age: null
};

console.log(user.age);
// null

console.log(user.email);
// undefined
```

Here:

- `age` exists and explicitly contains `null`.
- `email` does not exist, so reading it returns `undefined`.

You can distinguish these cases using `Object.hasOwn()`:

```js
console.log(Object.hasOwn(user, "age"));
// true

console.log(Object.hasOwn(user, "email"));
// false
```

This distinction is useful when working with API responses and optional properties.

## **5. **`null`** vs **`undefined`** in JavaScript Functions**

Consider the following example:

```js
function getEmployee(employeeId) {
  if (employeeId === undefined) {
    console.log("Employee ID was not provided");
  }

  if (employeeId === null) {
    console.log("Employee ID was explicitly cleared");
  }
}

getEmployee();
// Employee ID was not provided

getEmployee(null);
// Employee ID was explicitly cleared

getEmployee(101);
// No message
```

This helps distinguish a missing argument from an explicitly empty value.

## **6. **`null`** vs **`undefined`** in React Applications**

This distinction is particularly important when consuming REST APIs.

Imagine the backend returns:

```json
{
  "id": 101,
  "name": "John",
  "profileImage": null
}
```

Here, `profileImage: null` indicates that the backend explicitly provides an empty profile image value.

React example:

```js
function EmployeeProfile({ employee }) {
  return (
    <div>
      <h2>{employee.name}</h2>

      {employee.profileImage === null ? (
        <p>No profile image available</p>
      ) : (
        <img
          src={employee.profileImage}
          alt={employee.name}
        />
      )}
    </div>
  );
}
```

However, if the API response does not contain the `profileImage` property, its value will be `undefined`.

For defensive rendering, you can handle both:

```js
function EmployeeProfile({ employee }) {
  const profileImage = employee.profileImage;

  return (
    <div>
      <h2>{employee.name}</h2>

      {profileImage == null ? (
        <p>No profile image available</p>
      ) : (
        <img src={profileImage} alt={employee.name} />
      )}
    </div>
  );
}
```

Here, `profileImage == null` intentionally matches both `null` and `undefined`.

## **7. Important Interview Concept: Nullish Coalescing (**`??`**) vs OR (**`||`**)**

Both operators provide fallback values, but their behavior differs.

### **Using OR (**`||`**)**

```js
const age = 0;

const result = age || 18;

console.log(result);
// 18
```

The OR operator uses the fallback for any falsy value.

### **Using Nullish Coalescing (**`??`**)**

```js
const age = 0;

const result = age ?? 18;

console.log(result);
// 0
```

The nullish coalescing operator uses the fallback only when the value is `null` or `undefined`.

\| Value | `value || 100` | `value ?? 100` |\
\|---|---:|---:|\
\| `null` | 100 | 100 |\
\| `undefined` | 100 | 100 |\
\| `0` | 100 | 0 |\
\| `false` | 100 | false |\
\| `""` | 100 | `""` |\
\| `50` | 50 | 50 |

**Senior developer takeaway:** Prefer `??` when zero, false, or an empty string are valid values and should not trigger a fallback.

## **8. Quick Interview Questions**

**Q1. Is **`null`** an object in JavaScript?**

No. `null` is a primitive value. `typeof null` returning `"object"` is a historical JavaScript bug retained for backward compatibility.

**Q2. What is the difference between **`null`** and **`undefined`**?**

`null` represents an intentional absence of value, whereas `undefined` commonly represents a missing or uninitialized value.

**Q3. Why does **`null == undefined`** return true?**

Because JavaScript's abstract equality comparison explicitly treats `null` and `undefined` as equal to each other.

**Q4. Why does **`Number(null)`** return zero but **`Number(undefined)`** return NaN?**

Their numeric conversion rules are different: `null` converts to zero, while `undefined` converts to NaN.

**Q5. How do you check whether an object property exists, even if its value is undefined?**

Use `Object.hasOwn()`.

```js
const user = {
  name: undefined
};

console.log(Object.hasOwn(user, "name"));
// true
```

**Q6. When should you use null instead of undefined?**

Use `null` when you deliberately want to represent an empty or cleared value. Let `undefined` represent missing or uninitialized values where appropriate.

## **9. Quick Revision Code**

```js
let a;
let b = null;
let c = 10;

console.log(a);              // undefined
console.log(b);              // null

console.log(typeof a);       // "undefined"
console.log(typeof b);       // "object"

console.log(a == b);         // true
console.log(a === b);        // false

console.log(Number(a));      // NaN
console.log(Number(b));      // 0

console.log(Boolean(a));     // false
console.log(Boolean(b));     // false

console.log(a ?? 100);       // 100
console.log(b ?? 100);       // 100
console.log(c ?? 100);       // 10
```

**Remember these three statements for interviews:**

1. `null` is intentional absence; `undefined` generally indicates a missing or uninitialized value.
2. `typeof null` is `"object"` because of historical JavaScript behavior.
3. `null == undefined` is true, but `null === undefined` is false.

**Recommended next topic:** `==` vs `===` in JavaScript — Type Coercion, Abstract Equality, Strict Equality, and tricky interview examples.
