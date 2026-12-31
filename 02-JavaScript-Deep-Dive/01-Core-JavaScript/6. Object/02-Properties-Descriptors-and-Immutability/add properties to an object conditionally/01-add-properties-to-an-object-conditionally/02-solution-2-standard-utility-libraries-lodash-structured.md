#### Solution 2: Standard Utility Libraries (Lodash / Structured Clone)

In large production apps, writing custom recursive logic can lead to unhandled edge cases (like cyclic references, Date objects, or Map/Set types). Using well-tested utilities is recommended:

##### A. Lodash `merge` (Mutates Target) / `mergeWith`

`lodash.merge` recursively merges properties from source objects into the target object:

```javascript
import merge from "lodash/merge";

const defaultConfig = { theme: { color: "blue", size: "large" } };
const userConfig = { theme: { color: "red" } };

const result = merge({}, defaultConfig, userConfig);
console.log(result);
// Output: { theme: { color: 'red', size: 'large' } }

```

##### B. Modern `structuredClone()` (Deep Copying First)

If you just need to clone an object deeply before making manual conditional edits, modern JS includes `structuredClone()` natively across all modern runtimes:

```javascript
const original = { a: { b: 1 } };

// Deep clone without Lodash or JSON.parse/stringify
const cloned = structuredClone(original);
cloned.a.b = 2;

console.log(original.a.b); // 1 (Original remains untouched)

```

---

### Summary Checklist

| Goal                                   | Technique                                                     | Pros & Cons                       |
| -------------------------------------- | ------------------------------------------------------------- | --------------------------------- |
| **1-2 Levels Deep Conditional Spread** | `{ ...obj, nested: { ...obj.nested, ...(cond && { key }) } }` | 🟢 No dependencies, immutable.<br> |

<br>🔴 Verbose for 3+ nested levels. |
| **Deep Object Merging** | Recursive `deepMerge()` function OR `lodash.merge()` | 🟢 Preserves default values deep in tree.<br>

<br>🔴 Watch out for array merging strategies (replace vs append). |
| **Safe Deep Mutation** | `obj.path ??= {}; obj.path.key = val;` | 🟢 Concise procedural logic.<br>

<br>🔴 Mutates input object. |

# **JavaScript: Add Properties to an Object Conditionally**

Your notes cover the main JavaScript patterns, including conditional spread, `Object.assign()`, TypeScript inference, nested updates, and deep merging.

The examples are mostly correct. However, there are some important production-level details and a few subtle traps worth correcting.

## **1. Recommended approaches**

### **A. Traditional **`if`** – best for simple conditional logic**

```javascript
const user = {
  name: "Alice"
};

const isAdmin = true;

if (isAdmin) {
  user.isAdmin = true;
}

console.log(user);
// { name: "Alice", isAdmin: true }
```

Use this when modifying an existing object.

### **B. Conditional spread – best for creating a new object**

```javascript
const isActive = true;

const user = {
  name: "Alice",
  ...(isActive ? { isActive: true } : {})
};

console.log(user);
// { name: "Alice", isActive: true }
```

The original object is not mutated.

### **C. Logical AND with spread**

```javascript
const isPremium = false;

const user = {
  name: "Alice",
  ...(isPremium && { premium: true })
};

console.log(user);
// { name: "Alice" }
```

This works because spreading `false` into an object contributes no enumerable properties.

**Important distinction:** The condition should actually represent the business rule.

```javascript
const count = 0;

const data = {
  ...(count && { count })
};

// {}
```

Here, `count: 0` is omitted. If zero is a valid value that should be included, use a different condition:

```javascript
const data = {
  ...(count >= 0 && { count })
};

// { count: 0 }
```

### **D. Conditional property with a dynamic key**

This is particularly useful in reusable functions.

```javascript
function addConditionalProperty(obj, key, value, condition) {
  return {
    ...obj,
    ...(condition ? { [key]: value } : {})
  };
}

const user = { name: "Alice" };

const result = addConditionalProperty(
  user,
  "role",
  "Admin",
  true
);

console.log(result);
// { name: "Alice", role: "Admin" }
```

`[key]` is a computed property name, allowing the property name to be determined at runtime.

## **2. Important distinction: omitted vs undefined vs null**

These three cases behave differently.

```javascript
const obj1 = {};
const obj2 = { role: undefined };
const obj3 = { role: null };

console.log("role" in obj1); // false
console.log("role" in obj2); // true
console.log("role" in obj3); // true

console.log(Object.keys(obj1)); // []
console.log(Object.keys(obj2)); // ["role"]
console.log(Object.keys(obj3)); // ["role"]
```

| Value       | Property exists? | JSON serialization |
| ----------- | ---------------- | ------------------ |
| Omitted     | No               | Omitted            |
| `undefined` | Yes              | Omitted            |
| `null`      | Yes              | `"role": null`     |

This distinction matters when constructing API payloads, validating object properties, and implementing form submissions.

## **3. Important correction: **`??=`** does not mean property is absent**

Your notes describe nullish assignment as assigning when the property does not exist or is null/undefined.

More precisely, it assigns when the current value is `null` or `undefined`.

```javascript
const config = {
  timeout: 0,
  retries: null
};

config.timeout ??= 5000;
config.retries ??= 3;
config.theme ??= "dark";

console.log(config);

// {
//   timeout: 0,
//   retries: 3,
//   theme: "dark"
// }
```

Compare the operators:

\| Operator | Assigns when |\
\|---|---|\
\| `||=` | Existing value is falsy |\
\| `&&=` | Existing value is truthy |\
\| `??=` | Existing value is null or undefined |

For configuration defaults, `??=` is often safer than `||=` because `0`, `false`, and `""` may be valid values.

## **4. Nested conditional object updates**

Your nested spread example is correct. The important rule is to copy every level that you want to preserve.

```javascript
const user = {
  name: "Alice",
  settings: {
    theme: "dark",
    notifications: {
      email: false,
      sms: false
    }
  }
};

const enableEmail = true;

const updatedUser = {
  ...user,
  settings: {
    ...user.settings,
    notifications: {
      ...user.settings.notifications,
      ...(enableEmail ? { email: true } : {})
    }
  }
};

console.log(updatedUser);
```

The original object remains unchanged.

React / Redux best practice

This pattern is particularly useful when updating nested component state:

```javascript
setUser(previous => ({
  ...previous,
  settings: {
    ...previous.settings,
    notifications: {
      ...previous.settings.notifications,
      email: true
    }
  }
}));
```

## **5. Deep merge: an important correction**

Your custom `deepMerge()` is a useful learning example, but it is not a fully safe production implementation.

Consider these limitations:

1. `isObject()` treats `Date`, `Map`, `Set`, and class instances as ordinary objects.
2. It does not handle circular references.
3. It can share references to newly assigned nested objects from the source.
4. It does not protect against dangerous property names such as `__proto__`.
5. It replaces arrays rather than merging their elements. This may be correct, but the policy should be explicit.

### **A safer plain-object deep merge**

The following implementation deliberately supports only plain objects and arrays. Arrays and non-plain values are replaced rather than recursively merged.

```javascript
function isPlainObject(value) {
  if (value === null || typeof value !== "object") {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);

  return prototype === Object.prototype || prototype === null;
}

function deepMerge(target, source) {
  if (!isPlainObject(target) || !isPlainObject(source)) {
    return source;
  }

  const result = { ...target };

  for (const key of Object.keys(source)) {
    // Avoid prototype pollution through dangerous keys.
    if (key === "__proto__" ||
        key === "constructor" ||
        key === "prototype") {
      continue;
    }

    const sourceValue = source[key];
    const targetValue = target[key];

    if (isPlainObject(sourceValue) &&
        isPlainObject(targetValue)) {
      result[key] = deepMerge(targetValue, sourceValue);
    } else {
      result[key] = sourceValue;
    }
  }

  return result;
}
```

Example:

```javascript
const defaults = {
  theme: {
    mode: "light",
    font: "Arial"
  },
  features: {
    analytics: true,
    logging: false
  }
};

const preferences = {
  theme: {
    mode: "dark"
  },
  features: {
    logging: true
  }
};

const result = deepMerge(defaults, preferences);

console.log(result);
```

Output:

```javascript
{
  theme: {
    mode: "dark",
    font: "Arial"
  },
  features: {
    analytics: true,
    logging: true
  }
}
```

**Important limitation:** This is still a simplified merge utility, not a universal deep merge. It does not clone every source value, handle cycles, or define special handling for dates, maps, sets, and class instances. Use a well-tested library when those cases matter.

### **Deep merge vs structuredClone**

These operations solve different problems.

| Method                 | Purpose                       |
| ---------------------- | ----------------------------- |
| `{ ...obj }`           | Shallow copy                  |
| `Object.assign()`      | Shallow copy / merge          |
| `structuredClone(obj)` | Deep clone supported values   |
| `deepMerge(a, b)`      | Recursively combine objects   |
| `_.merge(a, b)`        | Library-based recursive merge |

`structuredClone()` does not merge two objects. It creates a deep copy of one supported value.

## **6. TypeScript: conditional property types**

A common pattern:

```typescript
type User = {
  name: string;
  isAdmin?: boolean;
};

function createUser(name: string, isAdmin: boolean): User {
  return {
    name,
    ...(isAdmin && { isAdmin: true })
  };
}
```

The property is optional because it may not be included at runtime.

### **Discriminated unions**

When the condition determines different object shapes, explicitly define the union.

```typescript
type AdminAccount = {
  id: string;
  role: "admin";
  permissions: string[];
};

type RegularAccount = {
  id: string;
  role: "user";
};

type Account = AdminAccount | RegularAccount;

function createAccount(isAdmin: boolean): Account {
  if (isAdmin) {
    return {
      id: "101",
      role: "admin",
      permissions: ["read", "write"]
    };
  }

  return {
    id: "102",
    role: "user"
  };
}
```

TypeScript can now narrow the type:

```typescript
const account = createAccount(true);

if (account.role === "admin") {
  console.log(account.permissions);
}
```

This explicit approach is generally easier to maintain than relying on complex conditional-spread inference.

## **7. Comparison of all approaches**

| Approach           | Mutates original?         | Best use                         |
| ------------------ | ------------------------- | -------------------------------- |
| `if`               | Yes                       | Simple conditional updates       |
| Ternary assignment | Yes                       | Conditional value assignment     |
| `&&` assignment    | Yes                       | Short conditional updates        |
| Conditional spread | No                        | Creating immutable objects       |
| `Object.assign()`  | Yes, target               | Merging properties               |
| `reduce()`         | Depends                   | Dynamic property construction    |
| `??=`              | Yes                       | Setting missing/nullish defaults |
| Nested spread      | No                        | Immutable nested updates         |
| Deep merge         | Depends on implementation | Combining nested configuration   |

## **8. Real-world interview scenarios**

Here are practical scenarios where conditional properties are useful.

**Scenario 1: API request payload**

Only send optional fields when the user provides them.

```javascript
function buildPayload(form) {
  return {
    name: form.name,
    email: form.email,
    ...(form.phone ? { phone: form.phone } : {}),
    ...(form.age != null ? { age: form.age } : {})
  };
}
```

Notice the different conditions: `age != null` allows zero, while `phone` excludes an empty string.

**Scenario 2: Role-based UI configuration**

```javascript
function getMenu(user) {
  return {
    dashboard: true,
    profile: true,
    ...(user.isAdmin
      ? { users: true, reports: true }
      : {})
  };
}
```

**Scenario 3: Search filters**

```javascript
function buildSearchParams(filters) {
  return {
    ...(filters.category && { category: filters.category }),
    ...(filters.status && { status: filters.status }),
    ...(filters.minPrice != null && {
      minPrice: filters.minPrice
    })
  };
}
```

**Scenario 4: React component props**

```javascript
function UserCard({ user, showAdminActions }) {
  const props = {
    name: user.name,
    ...(showAdminActions && {
      canEdit: true,
      canDelete: true
    })
  };

  return <UserDetails {...props} />;
}
```

## **9. Senior JavaScript interview questions**

Try answering these before revealing the answers.

**Interview practice**

12/12 revealed

1.What is the difference between adding a property with an if statement and conditional spread?

An if statement can mutate an existing object. Conditional spread creates a new object and conditionally includes properties.

2.What is the difference between an omitted property and a property set to undefined?

An omitted property does not exist. A property set to undefined exists and can be detected with Object.hasOwn() or the in operator.

3.Why can ...(value && { value }) accidentally omit zero?

Because zero is falsy, so the expression evaluates to zero and the property is not spread. Use an explicit business condition such as value != null.

4.Does Object.assign() perform a deep merge?

No. It copies own enumerable properties shallowly and mutates its target.

5.What is the difference between ??= and ||= ?

??= assigns only when the existing value is null or undefined. ||= assigns for any falsy value, including 0, false, and an empty string.

6.Why must every nested level be spread during an immutable update?

Because object spread is shallow. Copying only the root while changing a nested object can overwrite sibling properties or mutate shared references.

7.Does structuredClone() merge two objects?

No. It deep-clones supported values. It does not combine the properties of two inputs.

8.How would you conditionally add a property whose name is dynamic?

Use a computed property name: { ...(condition ? { [key]\: value } : {}) }.

9.What is a discriminated union in TypeScript?

A union of object types sharing a literal-valued property, such as role: 'admin' or role: 'user'. TypeScript narrows the valid properties based on that discriminator.

10.What is a major security concern when implementing deep merge?

Prototype pollution. Untrusted keys such as \_\_proto\_\_ or constructor.prototype can affect object prototypes if handled unsafely.

11.Does conditional spread mutate the original nested objects?

It does not mutate them by itself, but it is shallow. Nested references are shared unless those nested levels are copied too.

12.When would you choose a library instead of writing deepMerge()?

When handling complex values, cycles, untrusted input, special array policies, and production edge cases. A maintained, tested utility is preferable.

Hide all answers

## **Final interview takeaway**

Remember these five rules:

1. Use `if` for straightforward conditional mutation.
2. Use conditional spread for immutable object creation.
3. Use `??=` for nullish defaults, not general conditional insertion.
4. Copy every changed nested level when updating React state.
5. Don't confuse deep cloning with deep merging.

These distinctions are especially useful in senior JavaScript and React interviews.
