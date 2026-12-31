***deleteNestedProperty.md***

Deleting a nested property in JavaScript/React can be done in several ways depending on whether you want to **mutate** the original object or **keep immutability** (recommended in React).

***

# 1. Delete Nested Property (Mutates Original Object)

```js
const user = {
  id: 1,
  profile: {
    name: "Sudhir",
    age: 30,
    address: {
      city: "Pune",
      state: "MH"
    }
  }
};

delete user.profile.address.city;

console.log(user);
```

Output:

```js
{
  id: 1,
  profile: {
    name: "Sudhir",
    age: 30,
    address: {
      state: "MH"
    }
  }
}
```

***

# 2. Immutable Approach (React Recommended)

Using object destructuring:

```js
const user = {
  profile: {
    name: "Sudhir",
    age: 30,
    address: {
      city: "Pune",
      state: "MH"
    }
  }
};

const {
  city,
  ...addressWithoutCity
} = user.profile.address;

const updatedUser = {
  ...user,
  profile: {
    ...user.profile,
    address: addressWithoutCity
  }
};

console.log(updatedUser);
```

***

# 3. Delete Property Using Dynamic Path

Example:

```js
"path = profile.address.city"
```

Utility function:

```js
function removeNestedProperty(obj, path) {
  const keys = path.split(".");

  const clone = structuredClone(obj);

  let current = clone;

  for (let i = 0; i < keys.length - 1; i++) {
    current = current[keys[i]];
  }

  delete current[keys[keys.length - 1]];

  return clone;
}
```

Usage:

```js
const user = {
  profile: {
    address: {
      city: "Pune",
      state: "MH"
    }
  }
};

const result = removeNestedProperty(
  user,
  "profile.address.city"
);

console.log(result);
```

Output:

```js
{
  profile: {
    address: {
      state: "MH"
    }
  }
}
```

***

# 4. React State Update Example

```tsx
const [user, setUser] = useState({
  profile: {
    name: "Sudhir",
    address: {
      city: "Pune",
      state: "MH"
    }
  }
});

const removeCity = () => {
  setUser(prev => {
    const { city, ...restAddress } =
      prev.profile.address;

    return {
      ...prev,
      profile: {
        ...prev.profile,
        address: restAddress
      }
    };
  });
};
```

✅ React re-renders correctly  
✅ Original state remains immutable

***

# 5. Generic Recursive Utility (Interview Favourite)

```js
function unset(obj, path) {
  const keys = path.split(".");

  const clone = structuredClone(obj);

  let current = clone;

  while (keys.length > 1) {
    current = current[keys.shift()];
  }

  delete current[keys[0]];

  return clone;
}
```

Usage:

```js
unset(user, "profile.address.city");
unset(user, "profile.name");
unset(user, "settings.theme.color");
```

***

# Lodash Solution

If using Lodash:

```js
import _ from "lodash";

_.unset(user, "profile.address.city");
```

This is often the cleanest solution for deeply nested objects.

# Interview Tip

For a **Senior React interview**, mention:

* `delete` mutates the object ❌
* Use spread operators/destructuring for React state ✅
* For dynamic paths, create a reusable `unset()` utility or use `lodash.unset`
* Time Complexity: **O(depth of path)**, not O(n) over the whole object

This demonstrates knowledge of both JavaScript object manipulation and React immutability principles.

This is a clean, well-structured guide that covers the spectrum from raw JS mechanics to React best practices and interview concepts.

A few quick observations and optional refinements you can add to elevate this further:

### 1. Nuance on #5 (Iterative vs. Recursive & Safety)

In section 5, the implementation uses a `while` loop rather than recursion:

* **Iteration vs. Recursion:** Labeling it an *iterative* utility keeps the jargon precise for interviewers.
* **Safety Guard:** If any intermediate key doesn't exist (e.g., `unset(user, "profile.nonexistent.city")`), `current[keys.shift()]` will eventually evaluate to `undefined`, throwing a `TypeError: Cannot read properties of undefined`.
* **Guard fix:**

```js
function safeUnset(obj, path) {
  const clone = structuredClone(obj);
  const keys = path.split(".");
  let current = clone;

  for (let i = 0; i < keys.length - 1; i++) {
    if (!current || typeof current !== "object") return clone; // Early return if path doesn't exist
    current = current[keys[i]];
  }

  if (current) {
    delete current[keys[keys.length - 1]];
  }

  return clone;
}

```

---

### 2. Modern React Alternative: Immer

In large React applications with deeply nested state, manual spread operators (`...`) become verbose and error-prone (the "spread drill"). Mentioning **Immer** is a huge plus in senior React interviews:

```tsx
import { produce } from "immer";

// Mutate a draft copy safely — Immer handles immutability under the hood
setUser(
  produce((draft) => {
    delete draft.profile.address.city;
  })
);

```

---

### Key Interview Takeaways to Accentuate

* **`structuredClone` Availability:** Note that `structuredClone` is supported in all modern browsers and Node.js v17+, but it fails on functions, DOM nodes, or symbols.
* **React Re-render Trigger:** React uses shallow equality (`Object.is`) on state. Mutating `user.profile.address.city` keeps the `user` reference identical, so React ignores the state update. Re-creating object references at every level of the target path forces React to detect the change.

# **Delete Nested Property in JavaScript and React — Senior Interview Guide**

Your guide covers the main approaches. There are a few technical refinements worth making, especially around safe path traversal, immutable updates, `structuredClone()`, and Immer.

## **1. Mutate the original object using&#x20;**`delete`

```javascript
const user = {
  id: 1,
  profile: {
    name: "Sudhir",
    age: 30,
    address: {
      city: "Pune",
      state: "MH"
    }
  }
};

delete user.profile.address.city;

console.log(user.profile.address);
// { state: "MH" }
```

* Directly modifies the original object.
* Deletes only the specified property.
* Does not modify other nested properties.

Use this approach when mutation is acceptable, not directly on React state.

## **2. Immutable nested property removal using destructuring**

```javascript
const user = {
  profile: {
    name: "Sudhir",
    age: 30,
    address: {
      city: "Pune",
      state: "MH"
    }
  }
};

const { city, ...restAddress } = user.profile.address;

const updatedUser = {
  ...user,
  profile: {
    ...user.profile,
    address: restAddress
  }
};

console.log(updatedUser);
```

Output:

```javascript
{
  profile: {
    name: "Sudhir",
    age: 30,
    address: {
      state: "MH"
    }
  }
}
```

**Important:** Only the objects along the modified path are copied. Unrelated nested objects retain their references.

## **3. Dynamic nested property removal with safety checks**

Your original `structuredClone()` approach works for supported cloneable data, but it clones the entire object.

For a more efficient immutable update, copy only the objects along the path.

```javascript
function unset(obj, path) {
  const keys = Array.isArray(path)
    ? path
    : path.split(".");

  if (keys.length === 0) return obj;

  function remove(current, index) {
    if (
      current === null ||
      typeof current !== "object"
    ) {
      return current;
    }

    const key = keys[index];

    if (!Object.hasOwn(current, key)) {
      return current;
    }

    const result = Array.isArray(current)
      ? [...current]
      : { ...current };

    if (index === keys.length - 1) {
      if (Array.isArray(result)) {
        result.splice(Number(key), 1);
      } else {
        delete result[key];
      }

      return result;
    }

    const updatedChild = remove(
      current[key],
      index + 1
    );

    if (updatedChild === current[key]) {
      return current;
    }

    result[key] = updatedChild;

    return result;
  }

  return remove(obj, 0);
}
```

### **Example**

```javascript
const user = {
  profile: {
    name: "Sudhir",
    address: {
      city: "Pune",
      state: "MH"
    }
  }
};

const result = unset(
  user,
  "profile.address.city"
);

console.log(result);
```

Output:

```javascript
{
  profile: {
    name: "Sudhir",
    address: {
      state: "MH"
    }
  }
}
```

The original object remains unchanged.

This version also supports array indexes, such as `"users.1.name"`.

## **4. React state update**

```javascript
import { useState } from "react";

function Profile() {
  const [user, setUser] = useState({
    profile: {
      name: "Sudhir",
      address: {
        city: "Pune",
        state: "MH"
      }
    }
  });

  const removeCity = () => {
    setUser(prev =>
      unset(prev, "profile.address.city")
    );
  };

  return (
    <div>
      <p>{user.profile.address.city ?? "City removed"}</p>
      <button onClick={removeCity}>
        Remove City
      </button>
    </div>
  );
}
```

Why does this work?

React compares state values using `Object.is` when deciding whether an update can be skipped. Returning new references along the modified path allows React to detect the update.

## **5. Using Immer for deeply nested React state**

Senior React concept

For complex nested state, Immer can simplify immutable updates.

```javascript
import { produce } from "immer";

setUser(
  produce(draft => {
    delete draft.profile.address.city;
  })
);
```

Immer:

* Creates an immutable next state.
* Allows mutation-style operations on a draft.
* Preserves unchanged object references where possible.
* Reduces repetitive spread syntax.

The mutation is applied to Immer's draft, not directly to the original state.

## **6.&#x20;**`structuredClone()`**&#x20;vs structural sharing**

| Feature                          | `structuredClone()` | Path-based immutable update    |
| -------------------------------- | ------------------- | ------------------------------ |
| Deep cloning                     | Yes                 | No                             |
| Copies entire object graph       | Yes                 | No                             |
| Preserves unchanged references   | No                  | Yes                            |
| Handles circular references      | Yes                 | Depends on implementation      |
| Supports functions               | No                  | Can retain function references |
| Suitable for React state updates | Sometimes           | Usually preferable             |

`structuredClone()` supports many built-in data types, including `Date`, `Map`, and `Set`, and circular references. It does not clone functions or symbol values. It also does not preserve ordinary custom prototypes or property descriptors.

## **7. Important interview edge cases**

| Scenario                     | Expected behavior                |
| ---------------------------- | -------------------------------- |
| Property exists              | Remove it                        |
| Property missing             | Return unchanged object          |
| Intermediate path missing    | Return unchanged object          |
| Intermediate value is `null` | Return unchanged object          |
| Array index targeted         | Remove element and shift indexes |
| Empty path                   | Return unchanged object          |
| Original object              | Must remain unchanged            |

One more distinction: `O(depth)` describes the path traversal, but copying objects along the path costs time proportional to their sizes. Therefore, the complete complexity is approximately the sum of the sizes of the containers copied along the path.

## **8. Senior React / JavaScript interview questions**

1\. Why is directly deleting a nested React state property problematic?It mutates existing state references. React may skip the update when the same state reference is returned.2. What is structural sharing?It means creating new references only for modified objects while reusing unchanged nested references.3. Why is structuredClone not always the best option for React state?It clones the entire supported object graph, replacing references even for unchanged branches. This can cause unnecessary downstream updates.4. What happens if an intermediate nested property does not exist?Naive traversal can throw a TypeError. A safe utility checks each intermediate value before continuing.5. What is the difference between unset and omit?omit commonly removes selected properties by key, while unset removes a property at a specified nested path.6. How does Immer detect changes?It uses proxy-based drafts to track operations and produce an immutable next state.7. What is the difference between splice and delete on arrays?splice removes an element and shifts subsequent elements. delete creates a hole and preserves array length.8. How would you optimize repeated nested property updates?Use structural sharing, batch related state updates, avoid unnecessary cloning, and consider a normalized state structure.

**Final interview takeaway:** For senior React roles, explain the difference between mutation, deep cloning, and structural sharing. A strong solution creates new references only along the modified path, preserves unrelated references, and safely handles missing paths and arrays.
