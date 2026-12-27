# **What are Optional Chaining (**`?.`**) and Nullish Coalescing (**`??`**) in JavaScript?**

Both features were introduced in **ES2020** and help us write safer JavaScript code, especially when working with API responses and dynamic data in React applications.

- **Optional Chaining (**`?.`**)** prevents errors when accessing properties of `null` or `undefined`.
- **Nullish Coalescing (**`??`**)** provides a default value only when the expression is `null` or `undefined`.

## **1. Optional Chaining (**`?.`**)**

Optional chaining allows us to safely access nested object properties without checking every level manually.

### **Problem without optional chaining**

Consider an API response:

```javascript
const user = {
  name: "Sudhir",
  address: {
    city: "Pune"
  }
};

console.log(user.address.city); // Pune
console.log(user.contact.phone); // TypeError
```

Why does the second statement fail?

Because `user.contact` is `undefined`, and we cannot access `phone` from `undefined`.

### **Solution using optional chaining**

```javascript
console.log(user.contact?.phone);
```

Output:

```plaintext
undefined
```

Instead of throwing an error, JavaScript returns `undefined` when the value immediately before `?.` is `null` or `undefined`.

### **A. Nested property access**

```javascript
const user = {
  name: "Sudhir",
  address: {
    city: "Pune"
  }
};

const city = user?.address?.city;

console.log(city); // Pune
```

If any intermediate property is `null` or `undefined`, the chain short-circuits.

### **B. Optional function calls**

We can also safely call a function that may not exist.

```javascript
const user = {
  name: "Sudhir"
};

user.getDetails?.(); 
```

If `getDetails` is `null` or `undefined`, JavaScript skips the call.

Note: If the property exists but is not a function, optional call syntax still throws a TypeError.

### **C. Optional array access**

```javascript
const users = ["Sudhir", "Rahul"];

console.log(users?.[0]); // Sudhir

const products = null;

console.log(products?.[0]); // undefined
```

## **2. Nullish Coalescing (**`??`**)**

Nullish coalescing provides a default value when the left-hand expression is specifically:

- `null`
- `undefined`

### **Example**

```javascript
const username = null;

const result = username ?? "Guest";

console.log(result); // Guest
```

If `username` is null or undefined, JavaScript uses `"Guest"`.

### **Important: Difference between&#x20;**`||`**&#x20;and&#x20;**`??`

This is a very common interview question.

Consider:

```javascript
const age = 0;

console.log(age || 18); // 18

console.log(age ?? 18); // 0
```

Why?

Because `||` checks for falsy values, whereas `??` checks only for `null` and `undefined`.

\| Value | `value || "Default"` | `value ?? "Default"` |\
\|---|---|---|\
\| `null` | Default | Default |\
\| `undefined` | Default | Default |\
\| `0` | Default | 0 |\
\| `false` | Default | false |\
\| `""` | Default | "" |\
\| `"Hello"` | Hello | Hello |

Interview tip

&#x20;Use `??` when `0`, `false`, or an empty string are valid values that should be preserved.

## **3. Combining Optional Chaining and Nullish Coalescing**

This is particularly useful when working with API responses.

**Real-world scenario:** You are developing a React dashboard. The API may return incomplete customer information.

```javascript
const user = {
  name: "Sudhir",
  address: null
};

const city = user?.address?.city ?? "Location not available";

console.log(city);
```

Output:

```plaintext
Location not available
```

Execution:

1. `user?.address` safely accesses the address.
2. `?.city` avoids an error because address is null.
3. The expression returns `undefined`.
4. `??` provides the default value.

## **4. Real-world React example**

Suppose an API returns the following response:

```javascript
const response = {
  user: {
    name: "Sudhir",
    profile: {
      city: "Pune"
    }
  },
  account: {
    balance: 0
  }
};
```

We can safely display the information:

```javascript
function UserProfile({ response }) {
  const name = response?.user?.name ?? "Guest";

  const city =
    response?.user?.profile?.city ?? "Unknown";

  const balance =
    response?.account?.balance ?? 0;

  return (
    <div>
      <h2>{name}</h2>
      <p>City: {city}</p>
      <p>Balance: ₹{balance}</p>
    </div>
  );
}
```

**Why is this useful?**

- API responses may contain missing properties.
- Backend data structures may change.
- Some fields may be optional.
- React components should handle incomplete data without crashing.

Important: Optional chaining prevents property-access errors, but it does not validate the entire API response or guarantee that the returned data has the expected type.

## **5. Important differences and limitations**

| Optional chaining (`?.`)                         | Nullish coalescing (`??`)                             |
| ------------------------------------------------ | ----------------------------------------------------- |
| Safely accesses properties or calls methods.     | Provides a fallback value.                            |
| Returns `undefined` when a chain short-circuits. | Uses fallback for `null` or `undefined`.              |
| Helps avoid TypeErrors from nullish access.      | Helps avoid unwanted fallback for valid falsy values. |
| Used with objects, arrays, and functions.        | Used with any expression.                             |

**One important limitation:**

You cannot directly mix `??` with `&&` or `||` without parentheses.

```javascript
// SyntaxError
const result = value || fallback ?? "Default";

// Correct
const result = (value || fallback) ?? "Default";
```

## **6. Senior JavaScript interview questions**

**Test your understanding**

**1. What is the output?**

const user = null;\
console.log(user?.name);

TypeError

null

undefined

Correct — Optional chaining returns undefined when its left-hand value is null or undefined.

**2. What is the output?**

const value = 0;\
console.log(value ?? 100);

100

0

undefined

Incorrect — Nullish coalescing preserves 0 because it only checks null and undefined.

**3. What is the output?**

const value = false;\
console.log(value || true);\
console.log(value ?? true);

true, true

false, false

true, false

Incorrect — OR treats false as falsy and uses true. Nullish coalescing preserves false.

**4. What happens here?**

const user = {};\
console.log(user.getName?.());

undefined

TypeError

null

Incorrect — The optional call is skipped because getName is undefined.

**Score: 1/4**Try again

## **7. Interview-ready answer**

"Optional chaining allows us to safely access nested object properties, array elements, or function calls without explicitly checking whether each intermediate value exists. It returns undefined when the chain encounters null or undefined.

Nullish coalescing provides a default value only when an expression is null or undefined. Unlike the OR operator, it preserves valid falsy values such as 0, false, and empty strings.

In React applications, I use both features frequently when handling optional API response fields and displaying fallback values without causing runtime errors."

**Remember:**

- `?.` → Safely access something.
- `??` → Provide a default when something is null or undefined.
- `||` → Provide a default for any falsy value.
