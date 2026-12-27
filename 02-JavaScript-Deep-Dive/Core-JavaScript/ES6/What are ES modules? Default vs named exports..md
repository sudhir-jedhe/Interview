# **What are ES Modules? Default vs Named Exports in JavaScript**

**ES Modules (ECMAScript Modules)** are the standard JavaScript mechanism for splitting code into separate files and sharing functionality between them.

They help us organize applications into reusable, maintainable modules.

For example, in a React application, we might keep:

- Components in separate files.
- API services in separate files.
- Utility functions in separate files.
- Constants and configurations in separate files.

JavaScript provides two main keywords:

- `export` – To make variables, functions, classes, etc. available to other modules.
- `import` – To use exported functionality from another module.

## **1. Named Exports**

Named exports allow us to export multiple variables, functions, or classes from a single file.

**Example: mathUtils.js**

```javascript
export const PI = 3.14;

export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}
```

**Importing named exports:**

```javascript
import { PI, add, subtract } from "./mathUtils.js";

console.log(PI);          // 3.14
console.log(add(10, 20)); // 30
```

**Important points:**

- We can have multiple named exports in one file.
- We must use curly braces `{}` when importing by exported name.
- Import names must match exported names unless we use aliases.
- We can import only the functionality we need.

### **Import using an alias**

```javascript
import { add as addition } from "./mathUtils.js";

console.log(addition(10, 20)); // 30
```

### **Import all named exports**

```javascript
import * as MathUtils from "./mathUtils.js";

console.log(MathUtils.PI);
console.log(MathUtils.add(10, 20));
```

## **2. Default Exports**

A default export allows us to export one primary value from a module.

**Example: User.js**

```javascript
function User() {
  return "Hello User";
}

export default User;
```

**Importing a default export:**

```javascript
import User from "./User.js";

console.log(User()); // Hello User
```

**Important points:**

- A module can have only one default export.
- We don't use curly braces when importing a default export.
- We can choose any valid local name while importing it.

For example:

```javascript
import MyUser from "./User.js";

console.log(MyUser());
```

Even though the exported function is named `User`, we can import it as `MyUser`.

## **3. Default vs Named Exports**

| Feature           | Named Export                | Default Export              |
| ----------------- | --------------------------- | --------------------------- |
| Number per module | Multiple                    | Only one                    |
| Export syntax     | `export const name`         | `export default name`       |
| Import syntax     | `import { name }`           | `import name`               |
| Curly braces      | Required for named imports  | Not required                |
| Import alias      | `import { add as sum }`     | Any local import name       |
| Common use        | Utilities, hooks, constants | Primary component or module |

## **4. Can we use both in the same file?**

Yes! JavaScript allows both named and default exports in one module.

**Example: userUtils.js**

```javascript
export const userRole = "Admin";

export function getUserName() {
  return "Sudhir";
}

function UserProfile() {
  return "User Profile Component";
}

export default UserProfile;
```

**Importing both:**

```javascript
import UserProfile, {
  userRole,
  getUserName
} from "./userUtils.js";

console.log(userRole);
console.log(getUserName());
console.log(UserProfile());
```

Notice that the default import comes before the named imports.

## **5. Real-world React application example**

Suppose you are developing a large React application.

You might organize your files like this:

```plaintext
src/
 ├── components/
 │    ├── Header.jsx
 │    ├── Footer.jsx
 │    └── Button.jsx
 │
 ├── hooks/
 │    └── useAuth.js
 │
 ├── services/
 │    └── userService.js
 │
 ├── utils/
 │    └── validation.js
 │
 └── App.jsx
```

**Header.jsx – Default export**

```javascript
function Header() {
  return <h1>My Application</h1>;
}

export default Header;
```

**userService.js – Named exports**

```javascript
export async function getUsers() {
  const response = await fetch("/api/users");

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
}

export async function getUserById(id) {
  const response = await fetch(`/api/users/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }

  return response.json();
}
```

**App.jsx – Importing both**

```javascript
import Header from "./components/Header";
import { getUsers, getUserById } from "./services/userService";

function App() {
  return (
    <>
      <Header />
      <h2>Dashboard</h2>
    </>
  );
}

export default App;
```

## **6. How do ES Modules work internally?**

**Module communication**

**userService.js**

Exports `getUsers()` and `getUserById()`

Import / Export bindings

**App.jsx**

Imports and uses API functions

When JavaScript loads ES modules:

1. **Parsing:** It identifies import and export declarations.
2. **Linking:** It connects imports to their corresponding exports.
3. **Evaluation:** It executes the modules in dependency order.

Some important characteristics:

- ES Modules use strict mode automatically.
- Modules have their own scope.
- Imports are live bindings, not ordinary copied values.
- Modules are evaluated once per module instance and cached.
- They support static analysis and tree shaking by bundlers.

### **What are live bindings?**

Consider this example:

```javascript
// counter.js
export let count = 0;

export function increment() {
  count++;
}
```

```javascript
// app.js
import { count, increment } from "./counter.js";

console.log(count); // 0

increment();

console.log(count); // 1
```

The imported `count` reflects the updated exported binding.

You cannot directly reassign an imported binding:

```javascript
count = 10; // TypeError
```

## **7. Common Senior JavaScript Interview Questions**

**Q1. Can we have multiple default exports in one file?**

No. A module can have only one default export.

**Q2. Can we rename named exports during import?**

Yes.

```javascript
import { getUsers as fetchUsers } from "./userService.js";
```

**Q3. What happens if we forget curly braces when importing a named export?**

```javascript
// Incorrect
import getUsers from "./userService.js";
```

You will get a module linking error if there is no default export.

**Q4. What is the difference between ES Modules and CommonJS?**

| ES Modules               | CommonJS                              |
| ------------------------ | ------------------------------------- |
| `import` / `export`      | `require()` / `module.exports`        |
| Static module structure  | Dynamic `require()` is supported      |
| Native browser support   | Traditionally used in Node.js         |
| Supports top-level await | No native top-level await in CommonJS |
| Supports live bindings   | Uses CommonJS export object semantics |

**Q5. What is tree shaking?**

Tree shaking is a bundler optimization that removes unused code from the final production bundle.

For example:

```javascript
// mathUtils.js
export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}
```

```javascript
import { add } from "./mathUtils.js";
```

A production bundler may remove the unused `subtract` function, provided the module and its side effects allow it.

## **8. Test your understanding**

**1. How many default exports can a JavaScript module have?**

One

Multiple

Zero only

Correct — A module can have only one default export.

**2. Which syntax imports a named export?**

import add from './math.js'

import { add } from './math.js'

import \* add from './math.js'

Correct — Named exports are imported using curly braces.

**3. Can we use default and named exports in the same file?**

No

Yes

Only in React

Correct — A module can contain one default export and multiple named exports.

**4. What are live bindings?**

Imported values are always copied once

Imports reflect updates to exported bindings

Imports automatically create new variables

Correct — ES module imports are read-only live bindings to the exported values.

**Score: 4/4**

Try again

**Interview-ready answer:**

"ES Modules are the standard JavaScript module system used to organize code into reusable files. They provide import and export functionality. Named exports allow multiple members to be exported and must be imported using their names, usually with curly braces. Default exports allow one primary export per module and can be imported using any local name. ES Modules also support static analysis, live bindings, and tree shaking, which are useful for building optimized React applications."
