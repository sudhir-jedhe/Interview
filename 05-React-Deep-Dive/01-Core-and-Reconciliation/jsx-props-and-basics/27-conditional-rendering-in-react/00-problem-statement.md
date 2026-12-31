**Conditional rendering** in React refers to the process of rendering components or elements based on certain conditions. React allows you to use JavaScript expressions to conditionally render different UI elements, making it a powerful feature for creating dynamic interfaces.

In React, conditional rendering can be achieved using different techniques, such as:

1. **Using `if` or `if-else` Statements**
2. **Using Ternary Operator**
3. **Using Logical AND (`&&`) Operator**
4. **Using `Switch` Statement**
5. **Using a Function to Return Conditional UI**
6. **Rendering Components Conditionally**

### 1. **Using `if` or `if-else` Statements**

You can use regular JavaScript `if` or `if-else` statements to conditionally render elements in React. However, since React JSX does not allow direct `if` statements inside the return, you can place the `if` statement before the `return` statement in the component function.

#### Example

```jsx
import React, { useState } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  let button;
  if (isLoggedIn) {
    button = <button onClick={() => setIsLoggedIn(false)}>Log Out</button>;
  } else {
    button = <button onClick={() => setIsLoggedIn(true)}>Log In</button>;
  }

  return (
    <div>
      <h1>{isLoggedIn ? "Welcome User" : "Please Log In"}</h1>
      {button}
    </div>
  );
}

export default App;
```

In the above example:

- We are using an `if-else` block to decide which button to render depending on the `isLoggedIn` state.

### 2. **Using the Ternary Operator**

The **ternary operator** (`condition ? expr1 : expr2`) is a shorthand for `if-else` and is often used for conditional rendering in JSX. It's very compact and fits perfectly within JSX expressions.

#### Example

```jsx
import React, { useState } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <h1>{isLoggedIn ? "Welcome User" : "Please Log In"}</h1>
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Log Out" : "Log In"}
      </button>
    </div>
  );
}

export default App;
```

In this case:

- We use a ternary operator to conditionally display a message and button text based on whether the user is logged in or not.

### 3. **Using Logical AND (`&&`) Operator**

You can use the logical AND (`&&`) operator for rendering elements conditionally when the condition is true. This is useful when you want to render something only when a condition is met, and don’t need an "else" case.

#### Example

```jsx
import React, { useState } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <h1>Welcome to the App</h1>
      {isLoggedIn && <p>You are logged in!</p>}
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        Toggle Login Status
      </button>
    </div>
  );
}

export default App;
```

Here:

- If `isLoggedIn` is `true`, the paragraph (`<p>You are logged in!</p>`) will be rendered.
- If `isLoggedIn` is `false`, nothing will be rendered, because the `&&` operator only evaluates the second operand if the first is `true`.

### 4. **Using `Switch` Statement for Complex Conditions**

For more complex conditions, you can use a `switch` statement within the render method or function component. This is especially useful when you have multiple distinct conditions to handle.

#### Example

```jsx
import React, { useState } from "react";

function App() {
  const [status, setStatus] = useState("guest");

  let content;

  switch (status) {
    case "admin":
      content = <h1>Welcome Admin</h1>;
      break;
    case "user":
      content = <h1>Welcome User</h1>;
      break;
    case "guest":
      content = <h1>Please Log In</h1>;
      break;
    default:
      content = <h1>Unknown Status</h1>;
  }

  return (
    <div>
      {content}
      <button onClick={() => setStatus("user")}>Set as User</button>
      <button onClick={() => setStatus("admin")}>Set as Admin</button>
      <button onClick={() => setStatus("guest")}>Set as Guest</button>
    </div>
  );
}

export default App;
```

In this case:

- Based on the value of `status`, different messages are displayed.
- A `switch` statement is used to handle multiple conditions more cleanly than nested `if-else` statements.

### 5. **Rendering Components Conditionally**

You can also render whole components conditionally, just like rendering regular elements. You may want to conditionally render entire child components based on certain conditions.

#### Example

```jsx
import React, { useState } from "react";

function AdminPanel() {
  return <h1>Admin Panel</h1>;
}

function UserDashboard() {
  return <h1>User Dashboard</h1>;
}

function App() {
  const [role, setRole] = useState("user");

  return (
    <div>
      {role === "admin" ? <AdminPanel /> : <UserDashboard />}
      <button onClick={() => setRole("admin")}>Set as Admin</button>
      <button onClick={() => setRole("user")}>Set as User</button>
    </div>
  );
}

export default App;
```

In this example:

- The entire `AdminPanel` or `UserDashboard` component is conditionally rendered based on the `role` state.

### 6. **Returning `null` to Prevent Rendering**

If you don't want to render anything in some conditions, you can simply return `null` from the render function or return statement of the component.

#### Example

```jsx
import React, { useState } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      {isLoggedIn ? <h1>Welcome Back!</h1> : null}
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>Toggle Login</button>
    </div>
  );
}

export default App;
```

In this case:

- If `isLoggedIn` is `false`, it doesn't render anything because we return `null` in that case.

### Best Practices for Conditional Rendering in React

1. **Avoid unnecessary conditions**: If there are too many conditional renderings, consider creating multiple components to break up the logic.
2. **Return early**: If a certain condition stops further rendering, return early from the function. This makes the code more readable.

   ```jsx
   if (!isLoggedIn) {
     return <p>Please log in to continue</p>;
   }
   ```

3. **Use ternary operator for simple conditions**: It's concise and works well for basic conditions.
4. **Use `&&` for simple conditional rendering** when only a single condition is needed.
5. **Switch statement for complex conditions**: It’s cleaner and more scalable when there are many conditions.

### Conclusion

Conditional rendering in React allows you to build flexible UIs by deciding which elements, components, or content should be displayed based on certain conditions. React offers several ways to achieve conditional rendering, such as using `if`, ternary operators, logical AND (`&&`), and `switch` statements. It is important to choose the right approach depending on the complexity of your conditions and maintain code readability.

Your notes are correct and cover the main conditional-rendering techniques in React. For a **Senior React Developer interview**, I would add some important JavaScript pitfalls, component lifecycle behavior, and real-world scenarios.

## **1. Review of your six approaches**

| Technique              | Best use case                             |
| ---------------------- | ----------------------------------------- |
| `if / else`            | Complex conditions and early returns      |
| Ternary `? :`          | Choosing between two UI states            |
| Logical AND `&&`       | Showing UI only when a condition is true  |
| `switch`               | Multiple mutually exclusive states        |
| Conditional components | Switching between independent UI sections |
| Returning `null`       | Hiding the entire component               |

Your examples are valid. However, there are a few important details missing.

## **2. Important interview pitfalls**

### **A. Logical AND (**`&&`**) can render unexpected values**

This is one of the most frequently asked React interview questions.

**Incorrect:**

```javascript
function ProductList({ products }) {
  return (
    <div>
      {products.length && <ProductItems products={products} />}
    </div>
  );
}
```

When `products.length` is `0`, React renders `0` on the screen.

Why? Because JavaScript's `&&` operator returns the first falsy operand rather than always returning `false`.

**Correct:**

```javascript
{products.length > 0 && (
  <ProductItems products={products} />
)}
```

Other safe alternatives:

```javascript
{!!products.length && <ProductItems products={products} />}

{products.length ? <ProductItems products={products} /> : null}
```

### **B. Conditional rendering affects component state**

Consider:

```javascript
function App() {
  const [show, setShow] = useState(true);

  return (
    <div>
      {show && <UserForm />}
      <button onClick={() => setShow(!show)}>
        Toggle
      </button>
    </div>
  );
}
```

When `show` becomes false, `UserForm` is unmounted.

When it becomes true again, React mounts a new `UserForm` instance.

**Consequences:**

- Local state is reset.
- Component effects are cleaned up.
- Local form input values are lost.
- Subscriptions and timers should be cleaned up.

If you want to preserve component state while hiding its UI, consider keeping it mounted and using CSS visibility or the `hidden` attribute, depending on the accessibility and interaction requirements.

### **C. Ternary operators and nested conditions**

Avoid deeply nested ternary operators.

**Difficult to maintain:**

```javascript
return (
  isLoading
    ? <Loader />
    : isError
      ? <ErrorMessage />
      : products.length
        ? <ProductList products={products} />
        : <EmptyState />
);
```

**Better:**

```javascript
function ProductPage({ isLoading, isError, products }) {
  if (isLoading) return <Loader />;

  if (isError) return <ErrorMessage />;

  if (products.length === 0) return <EmptyState />;

  return <ProductList products={products} />;
}
```

This is easier to read, test, and maintain.

## **3. Real-world example: API loading states**

Suppose you are developing an e-commerce product listing page.

The API can return four different states:

1. Loading
2. Error
3. Empty response
4. Successful response

A clean implementation:

```javascript
function ProductPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p>Unable to load products.</p>;
  }

  if (products.length === 0) {
    return <p>No products available.</p>;
  }

  return (
    <div>
      {products.map(product => (
        <div key={product.id}>
          {product.name}
        </div>
      ))}
    </div>
  );
}
```

This example illustrates conditional rendering, but a production implementation must also fetch the data, handle request failures, and update the loading and error states.

## **4. Senior-level concepts: conditional rendering and reconciliation**

An important distinction is that rendering a different component does not always mean React destroys the entire application.

React uses component type, position in the tree, and keys to determine whether to preserve or reset component state.

For example:

```javascript
{isAdmin
  ? <AdminDashboard />
  : <UserDashboard />
}
```

When switching between these components, React unmounts the old component and mounts the new one because their component types differ.

However:

```javascript
{isAdmin
  ? <Dashboard role="admin" />
  : <Dashboard role="user" />
}
```

Here, the component type and position remain the same. React can preserve its local state while updating its props.

This distinction is important when designing tabs, dashboards, forms, and role-based interfaces.

## **5. Additional conditional-rendering techniques**

### **A. Object mapping**

Useful when displaying different UI for multiple known statuses.

```javascript
const statusComponents = {
  loading: <Loader />,
  success: <SuccessMessage />,
  error: <ErrorMessage />,
  empty: <EmptyState />
};

function Status({ status }) {
  return statusComponents[status] ?? <p>Unknown status</p>;
}
```

### **B. Separate rendering functions**

Useful when a component has several UI sections with independent conditions.

```javascript
function Dashboard({ role }) {
  function renderContent() {
    switch (role) {
      case "admin":
        return <AdminPanel />;

      case "user":
        return <UserPanel />;

      default:
        return <AccessDenied />;
    }
  }

  return <main>{renderContent()}</main>;
}
```

### **C. Feature flags**

Useful when enabling features for selected users.

```javascript
function Dashboard({ features }) {
  return (
    <div>
      {features.analytics && <Analytics />}
      {features.reports && <Reports />}
      {features.notifications && <Notifications />}
    </div>
  );
}
```

Remember: hiding a UI element is not security. Backend APIs must independently enforce authorization.

## **6. Senior React interview questions**

Here are 10 practical scenarios to prepare:

1. What is the difference between `condition && component` and `condition ? component : null`?
2. Why does `{array.length && <List />}` sometimes display `0`?
3. What happens to component state when a component is conditionally removed?
4. How can you hide a component without resetting its local state?
5. What happens when you switch between two different component types at the same tree position?
6. How would you implement loading, error, empty, and success states for an API?
7. When would you prefer a `switch` statement over nested ternary operators?
8. How would you implement role-based conditional rendering without compromising security?
9. What is the difference between returning `null` from a component and not rendering that component from its parent?
10. How do React keys influence state preservation when conditionally rendering lists?

**Interview takeaway:** Conditional rendering is not just about displaying or hiding JSX. It also affects component mounting, unmounting, state preservation, effects, and React reconciliation. These are the concepts that distinguish a senior-level understanding from basic JSX knowledge.

# **Senior React Interview: Conditional Rendering – 10 Questions and Answers**

## **Q1. What is the difference between **`condition && component`** and **`condition ? component : null`**?**

Both are used to conditionally render UI, but their behavior is slightly different.

**Using logical AND (**`&&`**):**

```javascript
function App({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn && <Dashboard />}
    </div>
  );
}
```

- If the condition is `true`, React renders `Dashboard`.
- If the condition is `false`, React renders nothing.

**Using ternary (**`? :`**):**

```javascript
function App({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn ? <Dashboard /> : null}
    </div>
  );
}
```

- If the condition is `true`, React renders `Dashboard`.
- If the condition is `false`, the `null` branch renders nothing.

| `&&`                                               | Ternary                                |
| -------------------------------------------------- | -------------------------------------- |
| Best for showing something only when true          | Best for choosing between two outcomes |
| No explicit else branch                            | Supports true and false branches       |
| Can accidentally render `0` or another falsy value | Explicitly controls the false result   |

**Senior-level takeaway:** Use `&&` for simple visibility conditions and ternary when you need alternative UI.

## **Q2. Why does **`{array.length && <List />}`** sometimes display **`0`**?**

This happens because of JavaScript's logical AND operator.

JavaScript returns the first falsy operand when evaluating `&&`.

Example:

```javascript
const array = [];

return (
  <div>
    {array.length && <List />}
  </div>
);
```

Evaluation:

```javascript
0 && <List />
```

The result is `0`, not `false`.

React renders the number `0` as text.

**Correct approaches:**

```javascript
{array.length > 0 && <List />}
```

Or:

```javascript
{!!array.length && <List />}
```

Or:

```javascript
{array.length ? <List /> : null}
```

**Interview takeaway:** Be careful when using `&&` with numbers, strings, and other values that can be falsy. Explicit Boolean conditions are safer.

## **Q3. What happens to component state when a component is conditionally removed?**

When a component is removed from the React tree, React unmounts it and discards its local state.

Example:

```javascript
function App() {
  const [show, setShow] = useState(true);

  return (
    <>
      {show && <UserForm />}

      <button onClick={() => setShow(!show)}>
        Toggle Form
      </button>
    </>
  );
}

function UserForm() {
  const [name, setName] = useState("");

  return (
    <input
      value={name}
      onChange={e => setName(e.target.value)}
    />
  );
}
```

Scenario:

1. User enters a name.
2. `show` becomes `false`.
3. `UserForm` unmounts.
4. Its local state is discarded.
5. `show` becomes `true`.
6. React mounts a new `UserForm` with an empty name.

Other consequences:

- Effects receive cleanup.
- Subscriptions should be removed.
- Timers should be cleared.
- Child component state is also discarded.

**Senior-level takeaway:** Conditional rendering affects component lifecycle and state preservation, not just visibility.

## **Q4. How can you hide a component without resetting its local state?**

Keep the component mounted and hide its visual representation.

