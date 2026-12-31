# Solution 2: Async/await

### **Solution 2: Async/await**

```javascript
async function getData() {
  const response = await fetch("/api/users");

  if (!response.ok) {
    throw new Error("API request failed");
  }

  return response.json();
}

async function displayData() {
  const data = await getData();

  console.log(data);
}

displayData();
```

`async/await` makes asynchronous code easier to read, but it does not make the operation synchronous. An `async` function always returns a Promise.

**Senior interview takeaway:** Avoid synchronous AJAX or blocking workarounds in browser applications. Use Promises, async/await, callbacks, or React data-fetching mechanisms.

## **6. Primitive vs non-primitive data types**

| Primitive | Non-primitive |
| --------- | ------------- |
| String    | Object        |
| Number    | Array         |
| Boolean   | Function      |
| Undefined | Date          |
| Null      | Map           |
| Symbol    | Set           |
| BigInt    | RegExp        |

Important distinctions:

- Primitive values are immutable.
- Objects are mutable by default.
- Primitive values are passed by value.
- Object references are also passed by value.
- Reassigning an object parameter does not reassign the caller's variable.

Remember that `const` prevents reassignment of a variable, not mutation of the object it references.

```javascript
const user = {
  name: "Alex"
};

user.name = "John"; // Allowed

// user = {}; // TypeError
```

## **7. React real-world scenario: Preventing unintended state mutations**

**Scenario:** You have a React component that receives user information through props. You need to update the user's city without modifying the original object.

Incorrect approach:

```javascript
function UserProfile({ user }) {
  const updateCity = () => {
    user.address.city = "Mumbai";
  };

  return (
    <button onClick={updateCity}>
      Update City
    </button>
  );
}
```

This mutates the original object received through props.

Correct approach using immutable updates:

```javascript
import React, { useState } from "react";

function UserProfile() {
  const [user, setUser] = useState({
    name: "Alex",
    address: {
      city: "Pune"
    }
  });

  const updateCity = () => {
    setUser(previousUser => ({
      ...previousUser,
      address: {
        ...previousUser.address,
        city: "Mumbai"
      }
    }));
  };

  return (
    <div>
      <h3>{user.name}</h3>
      <p>{user.address.city}</p>

      <button onClick={updateCity}>
        Update City
      </button>
    </div>
  );
}

export default UserProfile;
```

**Why this matters in React:**

1. React state should be treated as immutable.
2. Mutating an existing object can cause missed updates when components rely on reference equality.
3. Creating new object references makes state changes easier to detect.
4. Shallow copying is insufficient for nested objects unless you also copy the nested objects being changed.

## **8. Senior-level interview questions**

**Q1. Is JavaScript pass-by-value or pass-by-reference?**

JavaScript is pass-by-value. When passing objects, the copied value is an object reference. This behavior is called call by sharing.

**Q2. Why does modifying an object inside a function affect the original object?**

Because the parameter and the original variable contain references to the same object.

**Q3. Why does reassigning an object parameter not affect the original variable?**

Because the parameter is a local variable containing its own copy of the reference. Reassigning it changes only the local variable.

**Q4. What is the difference between shallow copy and deep copy?**

A shallow copy copies the top-level properties but preserves references to nested objects. A deep copy recursively duplicates supported nested data.

**Q5. What is the difference between **`Object.assign()`** and spread syntax?**

Both create shallow copies when used with an object.

```javascript
const copy1 = Object.assign({}, original);
const copy2 = { ...original };
```

**Q6. Why should we avoid storing mutable objects on a prototype?**

All instances can share the same inherited object. Mutating it through one instance can unexpectedly affect other instances.

**Q7. What happens when an inherited primitive property is incremented?**

JavaScript creates an own property on the instance rather than modifying the inherited primitive property.

**Q8. Does passing an array to a function mean call by reference?**

Technically, no. JavaScript passes a copy of the array reference by value. Mutations to the shared array are visible outside the function.

**Q9. Does **`const`** make an object immutable?**

No. It prevents reassignment of the variable, but object properties can still be modified.

**Q10. How do you prevent a function from accidentally mutating an object?**

Use immutable update patterns, shallow or deep copies as appropriate, and optionally `Object.freeze()` for shallow runtime protection.

## **9. Quick revision cheat sheet**

| Operation                                       | Original object affected? |
| ----------------------------------------------- | ------------------------- |
| Change primitive parameter                      | No                        |
| Reassign object parameter                       | No                        |
| Modify object property                          | Yes                       |
| Push into passed array                          | Yes                       |
| Reassign array parameter                        | No                        |
| Modify nested shared object                     | Yes                       |
| Shallow-copy then modify top-level property     | No                        |
| Shallow-copy then modify nested shared property | Yes                       |
| Deep-copy then modify copied nested property    | No                        |

**Final senior interview takeaway:**

The most important concept is not simply primitive versus object. It is the difference between **mutating a shared object and reassigning a local reference**.

JavaScript always passes arguments by value. For objects, that value happens to be a reference to the object. This is why JavaScript is described as using **Call by Sharing** rather than true Call by Reference.
