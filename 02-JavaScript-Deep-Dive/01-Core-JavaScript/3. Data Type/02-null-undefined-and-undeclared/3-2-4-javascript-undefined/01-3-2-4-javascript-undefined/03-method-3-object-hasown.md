# Method 3: Object.hasOwn()

### **Method 3: **`Object.hasOwn()`

Useful when checking whether an object explicitly contains a property, even if its value is `undefined`.

```js
const user = {
  name: "Alice",
  age: undefined
};

console.log(user.age); // undefined

console.log(Object.hasOwn(user, "age"));    // true
console.log(Object.hasOwn(user, "salary")); // false
```

This distinction is important when working with API responses and optional fields.

## **4. **`undefined`** vs **`null`

Both represent an absence of value, but their meanings differ.

| Feature         | `undefined`                        | `null`                          |
| --------------- | ---------------------------------- | ------------------------------- |
| Meaning         | Value is not assigned or available | Intentional absence of a value  |
| Type            | Primitive                          | Primitive                       |
| `typeof`        | `"undefined"`                      | `"object"` (legacy behavior)    |
| `Number()`      | `NaN`                              | `0`                             |
| Loose equality  | `undefined == null` is `true`      | `null == undefined` is `true`   |
| Strict equality | `undefined === null` is `false`    | `null === undefined` is `false` |

```js
console.log(typeof undefined); // "undefined"
console.log(typeof null);      // "object"

console.log(null == undefined);  // true
console.log(null === undefined); // false

console.log(Number(undefined)); // NaN
console.log(Number(null));      // 0

console.log(10 + undefined); // NaN
console.log(10 + null);      // 10
```

**Interview point:** `typeof null === "object"` is a historical JavaScript behavior retained for backward compatibility. `null` itself is a primitive value.

## **5. Handling **`undefined`** safely in modern JavaScript**

### **5.1 Default parameters**

```js
function welcome(name = "Guest") {
  console.log(`Welcome, ${name}`);
}

welcome();          // Welcome, Guest
welcome(undefined); // Welcome, Guest
welcome(null);      // Welcome, null
```

### **5.2 Logical OR (**`||`**)**

Returns the right-hand value when the left-hand value is falsy.

```js
const username = "";
const result = username || "Guest";

console.log(result); // Guest
```

Be careful: `0`, `false`, and `""` also trigger the fallback.

### **5.3 Nullish coalescing (**`??`**)**

Returns the right-hand value only when the left-hand value is `null` or `undefined`.

```js
const score = 0;

const result = score ?? 100;

console.log(result); // 0
```

Comparison:

\| Value | `value || 100` | `value ?? 100` |\
\|---|---:|---:|\
\| `undefined` | 100 | 100 |\
\| `null` | 100 | 100 |\
\| `0` | 100 | 0 |\
\| `false` | 100 | false |\
\| `""` | 100 | `""` |

### **5.4 Optional chaining (**`?.`**)**

Prevents errors when accessing properties through a `null` or `undefined` intermediate value.

```js
const user = {};

console.log(user.profile?.address?.city); // undefined
```

However, optional chaining must start at the potentially nullish part of the chain.

```js
const user = undefined;

console.log(user?.profile?.address?.city); // undefined
```

Without optional chaining:

```js
console.log(user.profile.address.city);
// TypeError
```

### **5.5 Destructuring defaults**

You can provide fallback values when destructuring.

```js
const user = {
  name: "Alice",
  age: undefined
};

const { name, age = 25 } = user;

console.log(name); // Alice
console.log(age);  // 25
```

A default is applied when the property is `undefined`, not when it is `null`.

```js
const { city = "Pune" } = { city: null };

console.log(city); // null
```

## **6. Real-world React examples**

### **Scenario 1: API response contains missing properties**

Suppose an API returns an incomplete user object.

```js
const user = {
  id: 101,
  name: "Alice"
};

function UserProfile({ user }) {
  return (
    <div>
      <h2>{user.name ?? "Unknown User"}</h2>
      <p>{user.email ?? "Email not available"}</p>
    </div>
  );
}
```

This prevents missing values from appearing as `undefined` in the UI.

### **Scenario 2: Optional callback props**

A reusable component may receive an optional callback.

```jsx
function SaveButton({ onSave }) {
  const handleSave = () => {
    onSave?.();
  };

  return <button onClick={handleSave}>Save</button>;
}
```

If `onSave` is `undefined` or `null`, the optional call safely does nothing.

If `onSave` exists but is not a function, optional chaining does not prevent a `TypeError`.

### **Scenario 3: Distinguishing missing values from valid zero values**

In a banking application, a balance of zero is valid and must not be replaced with a default amount.

```js
const account = {
  balance: 0
};

const balance = account.balance ?? 1000;

console.log(balance); // 0
```

Using `||` here would incorrectly replace the zero balance with `1000`.

## **7. Common interview mistakes**

\| Mistake | Correct understanding |\
\|---|---|\
\| `undefined` is not a primitive | It is a primitive value and type |\
\| `undefined` and undeclared are the same | An undeclared identifier has no accessible binding |\
\| `typeof` always prevents errors | It throws for lexical bindings in the TDZ |\
\| Missing property means property exists with `undefined` | It may be absent entirely; use `Object.hasOwn()` |\
\| Default parameters apply to `null` | They apply to `undefined` or omitted arguments |\
\| `||` and `??` behave identically | `||` checks falsiness; `??` checks nullishness |\
\| Optional chaining handles every error | It handles nullish access, not arbitrary errors or invalid method types |

## **8. Senior JavaScript interview questions**

**Test your understanding**

8/8 answered

**Q1. What is the output?**

let x;\
console.log(x);

null

undefined

ReferenceError

NaN

**Correct**

A declared let variable without an initializer evaluates to undefined after its declaration executes.

**Q2. What is the output?**

function test(a = 10) {\
  return a;\
}\
console.log(test(undefined));

undefined

null

10

ReferenceError

**Correct**

An explicitly passed undefined triggers the default parameter.

**Q3. What is the output?**

const user = { age: undefined };\
console.log(Object.hasOwn(user, 'age'));

false

undefined

true

TypeError

**Correct**

The property exists as an own property, even though its value is undefined.

**Q4. What happens here?**

console.log(typeof userName);\
let userName = 'Alex';

undefined

'undefined'

ReferenceError

null

**Correct**

The lexical binding is in its Temporal Dead Zone.

**Q5. What is the output?**

console.log(null ?? 'Guest');

null

Guest

undefined

TypeError

**Correct**

Nullish coalescing uses the fallback only for null or undefined. Here the left operand is null, so the result is Guest.

**Q6. What is the output?**

console.log(0 || 50);\
console.log(0 ?? 50);

0 and 0

50 and 50

50 and 0

0 and 50

**Correct answer: 50 and 0**

Zero is falsy but is not nullish.

**Q7. What is the output?**

const values = [undefined, , 10];\
console.log(1 in values);

true

false

undefined

TypeError

**Correct**

Index 1 is an array hole, not an explicitly present property.

**Q8. What is the output?**

function getValue() {\
  return;\
}\
console.log(getValue() === undefined);

true

false

null

ReferenceError

**Correct answer: true**

A return statement without an expression returns undefined.

