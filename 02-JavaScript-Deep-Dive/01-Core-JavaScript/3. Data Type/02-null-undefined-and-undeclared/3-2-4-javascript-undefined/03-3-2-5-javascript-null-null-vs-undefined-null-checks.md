# **3.2.5. JavaScript **`null`** — Null vs Undefined, Null Checks, Coercion, Object.is(), and React/API Handling**

## **1. What is **`null`** in JavaScript?**

`null` is a **primitive value** in JavaScript that represents the intentional absence of a value.

Developers typically assign `null` when they want to explicitly indicate that a variable, object property, or application field currently has no value.

```js
let user = null;

console.log(user);        // null
console.log(typeof user); // "object"
```

**Important:** Although `typeof null` returns `"object"`, `null` is not an object. It is a primitive value.

This is a historical JavaScript behavior retained for backward compatibility.

## **2. Common scenarios where **`null`** appears**

### **2.1 Explicitly assigning no value**

```js
let selectedUser = {
  id: 101,
  name: "Alice"
};

selectedUser = null;

console.log(selectedUser); // null
```

This can indicate that no user is currently selected.

### **2.2 API response contains null**

An API may explicitly return `null` when a field has no value.

```js
const response = {
  id: 101,
  name: "Alice",
  middleName: null,
  email: "alice@example.com"
};

console.log(response.middleName); // null
```

### **2.3 Resetting form values**

```js
let selectedDate = new Date();

function resetDate() {
  selectedDate = null;
}

resetDate();

console.log(selectedDate); // null
```

### **2.4 DOM queries**

DOM methods such as `document.getElementById()` return `null` when the requested element does not exist.

```js
const element = document.getElementById("missing-element");

console.log(element); // null
```

This is different from accessing a missing property on an object, which normally returns `undefined`.

### **2.5 Empty initial application state**

```js
const state = {
  selectedAccount: null,
  selectedTransaction: null,
  currentUser: null
};
```

Here, `null` explicitly represents the absence of a selected entity.

## **3. **`null`** vs **`undefined`

This is one of the most frequently asked JavaScript interview questions.

| Feature            | `null`                                           | `undefined`                       |
| ------------------ | ------------------------------------------------ | --------------------------------- |
| Meaning            | Intentional absence of value                     | Value not assigned or unavailable |
| Primitive?         | Yes                                              | Yes                               |
| `typeof`           | `"object"`                                       | `"undefined"`                     |
| Default assignment | Not automatically assigned to ordinary variables | Common default value              |
| `Number()`         | `0`                                              | `NaN`                             |
| Boolean conversion | `false`                                          | `false`                           |
| Loose equality     | `null == undefined` is `true`                    | `undefined == null` is `true`     |
| Strict equality    | `null === undefined` is `false`                  | `undefined === null` is `false`   |

```js
console.log(typeof null);      // "object"
console.log(typeof undefined); // "undefined"

console.log(null == undefined);  // true
console.log(null === undefined); // false

console.log(Number(null));      // 0
console.log(Number(undefined)); // NaN

console.log(Boolean(null));      // false
console.log(Boolean(undefined)); // false
```

### **Practical difference**

```js
let userName;
let selectedUser = null;

console.log(userName);     // undefined
console.log(selectedUser); // null
```

- `userName` has not been assigned a value.
- `selectedUser` has explicitly been assigned an empty value.

**Interview answer:**

"`undefined` usually represents a value that has not been provided or initialized, whereas `null` represents an intentional absence of value. Both are primitive values, but JavaScript historically reports `typeof null` as `object`."

## **4. Why does **`typeof null`** return **`"object"`**?**

This is a famous JavaScript interview question.

```js
console.log(typeof null); // "object"
```

### **Explanation**

In early JavaScript implementations, the internal type representation used by the language resulted in `null` being identified as an object.

This behavior became part of JavaScript's observable behavior. Changing it would break existing applications.

Therefore, it was retained for backward compatibility.

### **Correct way to check null**

Never use this:

```js
const value = null;

if (typeof value === "object") {
  console.log("Value is null");
}
```

This is incorrect because ordinary objects, arrays, and other object values also return `"object"`.

Instead:

```js
const value = null;

if (value === null) {
  console.log("Value is null");
}
```

### **Check whether a value is an object but not null**

```js
function isObject(value) {
  return typeof value === "object" && value !== null;
}

console.log(isObject(null));       // false
console.log(isObject({}));         // true
console.log(isObject([]));         // true
console.log(isObject(undefined));  // false
```

Note that functions are callable objects in JavaScript, but `typeof function() {}` returns `"function"`. If your definition of object includes functions, account for them separately.

## **5. Different ways to check for null**

### **5.1 Strict equality (**`===`**)**

The recommended approach when checking specifically for `null`.

```js
const user = null;

if (user === null) {
  console.log("User is null");
}
```

### **5.2 Loose equality (**`==`**)**

A special feature of loose equality is that `null == undefined` evaluates to `true`.

```js
let value = null;

console.log(value == null); // true
console.log(value == undefined); // true
```

This is useful when you intentionally want to check for both `null` and `undefined`.

```js
function isNullish(value) {
  return value == null;
}

console.log(isNullish(null));      // true
console.log(isNullish(undefined)); // true
console.log(isNullish(0));         // false
console.log(isNullish(""));        // false
```

**Senior-level interview point:** `value == null` is a deliberate and commonly used exception to the general recommendation of using strict equality.

### **5.3 **`Object.is()`

```js
console.log(Object.is(null, null)); // true
console.log(Object.is(null, undefined)); // false
console.log(Object.is(null, 0)); // false
```

`Object.is()` provides a precise equality check, but it is not necessary just to check for null. Prefer `=== null` for that purpose.

## **6. JavaScript null coercion**

JavaScript automatically converts values in certain operations.

Understanding these conversions is important for debugging unexpected application behavior.

### **6.1 Null converted to Number**

```js
console.log(Number(null)); // 0

console.log(null + 10); // 10
console.log(null - 5);  // -5
console.log(null * 5);  // 0
console.log(null / 2);  // 0
```

Why?

In numeric contexts, `null` is converted to `0`.

### **6.2 Null converted to Boolean**

```js
console.log(Boolean(null)); // false

if (null) {
  console.log("Executed");
} else {
  console.log("Not executed");
}

// Not executed
```

`null` is a falsy value.

### **6.3 Null with string concatenation**

```js
console.log(null + "Hello"); // "nullHello"
console.log("Value: " + null); // "Value: null"
```

When one primitive operand of `+` is a string, string concatenation occurs.

### **6.4 Null with comparison operators**

```js
console.log(null == 0);  // false
console.log(null === 0); // false

console.log(null > 0);  // false
console.log(null < 0);  // false
console.log(null >= 0); // true
console.log(null <= 0); // true
```

This is a particularly interesting JavaScript behavior.

Why?

- Relational comparisons convert `null` to numeric zero.
- Abstract equality comparison has a special rule for `null`.
- `null == 0` does not perform the same conversion as `null >= 0`.

**Interview tip:** Do not assume that equality and relational operators always use identical coercion rules.

## **7. **`Object.is()`** vs **`===`** vs **`==`

This is an important senior JavaScript interview topic.

All three operators compare values, but their behavior differs.

### **7.1 Strict equality (**`===`**)**

Strict equality compares values without performing type coercion.

```js
console.log(10 === "10"); // false
console.log(null === undefined); // false
console.log(0 === false); // false

console.log(10 === 10); // true
```

### **7.2 Loose equality (**`==`**)**

Loose equality may perform type conversion according to JavaScript's Abstract Equality Comparison algorithm.

```js
console.log(10 == "10"); // true
console.log(null == undefined); // true
console.log(0 == false); // true
```

### **7.3 Object.is()**

`Object.is()` behaves similarly to strict equality, with two important differences:

1. `Object.is(NaN, NaN)` returns `true`.
2. `Object.is(+0, -0)` returns `false`.

```js
console.log(NaN === NaN); // false
console.log(Object.is(NaN, NaN)); // true

console.log(+0 === -0); // true
console.log(Object.is(+0, -0)); // false

console.log(Object.is(null, undefined)); // false
console.log(Object.is(null, null)); // true
```

### **Comparison table**

| Expression             | `==`  | `===` | `Object.is()` |
| ---------------------- | ----- | ----- | ------------- |
| `10` and `"10"`        | true  | false | false         |
| `null` and `undefined` | true  | false | false         |
| `NaN` and `NaN`        | false | false | true          |
| `+0` and `-0`          | true  | true  | false         |
| `null` and `null`      | true  | true  | true          |
| `{}` and `{}`          | false | false | false         |

### **Why does Object.is() matter in React?**

React uses `Object.is()` for certain equality checks, including state update comparisons and default shallow prop comparisons in `React.memo` (per prop).

Example:

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function updateCount() {
    setCount(0);
  }

  return (
    <button onClick={updateCount}>
      Count: {count}
    </button>
  );
}
```

Calling `setCount(0)` when the current state is already `0` allows React to skip unnecessary work based on its equality comparison.

However, this does not mean React never renders again: parent renders, context updates, and other update sources can still cause rendering.

## **8. Null checks in real-world JavaScript**

### **Scenario 1: Check whether an API field is null**

```js
const response = {
  userId: 101,
  name: "Alice",
  email: null
};

if (response.email === null) {
  console.log("Email is not available");
}
```

### **Scenario 2: Check for both null and undefined**

```js
function getUserName(user) {
  if (user == null) {
    return "Guest";
  }

  return user.name ?? "Unknown";
}

console.log(getUserName(null)); // Guest
console.log(getUserName(undefined)); // Guest
console.log(getUserName({ name: null })); // Unknown
```

### **Scenario 3: Optional chaining**

```js
const user = null;

console.log(user?.profile?.address); // undefined
```

Without optional chaining:

```js
console.log(user.profile.address);
// TypeError
```

Remember: optional chaining returns `undefined` when the chain encounters a nullish value. It does not return `null`.

### **Scenario 4: Nullish coalescing**

```js
const account = {
  balance: null
};

const balance = account.balance ?? 0;

console.log(balance); // 0
```

The fallback applies to both `null` and `undefined`.

### **Scenario 5: Difference between **`||`** and **`??`

```js
const balance = 0;

console.log(balance || 1000); // 1000
console.log(balance ?? 1000); // 0
```

For financial applications, this difference is especially important because zero can be a legitimate balance.

## **9. Practical React handling of null values**

### **Scenario 1: API returns null instead of an object**

Suppose an API returns:

```js
const apiResponse = {
  id: 101,
  name: "Alice",
  address: null
};
```

Unsafe:

```js
function UserProfile({ user }) {
  return <p>{user.address.city}</p>;
}
```

This causes a runtime error because `address` is `null`.

Safe:

```js
function UserProfile({ user }) {
  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.address?.city ?? "Address not available"}</p>
    </div>
  );
}
```

### **Scenario 2: Conditional rendering**

```js
function UserProfile({ user }) {
  if (user === null) {
    return <p>No user selected</p>;
  }

  return <h2>{user.name}</h2>;
}
```

This is useful when `null` represents the absence of a selected user.

### **Scenario 3: Loading, success, empty, and error states**

A common mistake is using only `null` to represent every API state.

A better approach is to represent the states explicitly.

```jsx
import { useEffect, useState } from "react";

function UserList() {
  const [users, setUsers] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch("/api/users");

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();

        setUsers(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  if (loading) return <p>Loading...</p>;

  if (error) return <p>Error: {error}</p>;

  if (!users || users.length === 0) {
    return <p>No users found</p>;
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

**Why initialize **`users`** with **`null`** instead of **`[]`**?**

- `null` indicates that data has not been loaded yet.
- indicates that data has been loaded but contains no records.

This distinction is useful when designing API-driven interfaces.

In larger applications, a dedicated query library such as TanStack Query can manage loading, error, and data states.

### **Scenario 4: Controlled form fields**

```jsx
import { useState } from "react";

function UserForm() {
  const [user, setUser] = useState({
    name: "",
    email: null
  });

  return (
    <input
      value={user.email ?? ""}
      onChange={event =>
        setUser({
          ...user,
          email: event.target.value
        })
      }
    />
  );
}
```

React controlled text inputs should receive a string value rather than switching between `null`/`undefined` and strings. Using `?? ""` provides a safe fallback.

## **10. Common interview mistakes**

\| Mistake | Correct understanding |\
\|---|---|\
\| `null` is an object | `null` is a primitive |\
\| `typeof null` returns `"null"` | It returns `"object"` |\
\| `null` and `undefined` are identical | They have different meanings and strict equality results |\
\| `null == 0` is true | It is false |\
\| `null >= 0` is false | It is true |\
\| `Object.is()` and `===` are identical | They differ for NaN and signed zero |\
\| Optional chaining returns null | It returns undefined when short-circuiting |\
\| `||` and `??` are identical | `||` checks falsiness; `??` checks nullishness |\
\| An empty array is nullish | Arrays are objects and truthy |

## **11. Senior-level interview questions**

Try these without running the code first.

**Null — interview quiz**

10/10 answered

**Q1. What is the output?**

console.log(typeof null);

null

object

undefined

boolean

**Correct**

typeof null returns object due to historical JavaScript behavior.

**Q2. What is the output?**

console.log(null == 0);\
console.log(null >= 0);

true, true

false, true

false, false

true, false

**Answer: false, true**

Abstract equality has a special null rule; relational comparison converts null to zero.

**Q3. What is the output?**

console.log(null + 5);

null5

5

NaN

TypeError

**Correct**

In numeric addition, null converts to zero.

**Q4. What is the output?**

console.log(Object.is(NaN, NaN));\
console.log(NaN === NaN);

true, true

false, false

true, false

false, true

**Answer: true, false**

Object.is treats NaN as equal to itself; strict equality does not.

**Q5. What is the output?**

console.log(Object.is(+0, -0));

true

false

undefined

TypeError

**Correct**

Object.is distinguishes positive and negative zero.

**Q6. What is the output?**

const user = null;\
console.log(user?.name);

null

undefined

TypeError

false

**Correct**

Optional chaining short-circuits and produces undefined.

**Q7. What is the output?**

console.log(null || 'Guest');\
console.log(null ?? 'Guest');

null, null

Guest, Guest

null, Guest

Guest, null

**Answer: Guest, Guest**

Null is falsy and nullish, so both operators select the fallback.

**Q8. What is the output?**

console.log(Boolean([]));\
console.log(Boolean(null));

false, false

true, false

true, true

false, true

**Correct**

All objects, including empty arrays, are truthy. Null is falsy.

**Q9. What is the output?**

const value = { x: null };\
console.log(value.x ?? 10);

null

undefined

10

0

**Answer: 10**

Nullish coalescing uses the fallback for null.

**Q10. Which check detects both null and undefined?**

const value = null;

value === null

value === undefined

value == null

typeof value === 'object'

**Answer: value == null**

The special loose-equality comparison value == null matches only null and undefined.

