In **uncontrolled components**, form data is managed by the **DOM itself**, rather than being stored in React state.

We typically access the input values using **React refs (**`useRef`**)** when we need to read the data.

### **Example**

```javascript
import React, { useRef } from "react";

function LoginForm() {
  const usernameRef = useRef(null);
  const passwordRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const username = usernameRef.current.value;
    const password = passwordRef.current.value;

    console.log({ username, password });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Username"
        ref={usernameRef}
        defaultValue=""
      />

      <input
        type="password"
        placeholder="Password"
        ref={passwordRef}
      />

      <button type="submit">Login</button>
    </form>
  );
}

export default LoginForm;
```

### **How does it work?**

1. React creates the input elements.
2. The DOM maintains their current values.
3. Users enter data directly into the inputs.
4. React does not update state on every keystroke.
5. On form submission, `useRef` accesses the current values.

### **Controlled vs Uncontrolled**

| Feature             | Controlled                      | Uncontrolled                           |
| ------------------- | ------------------------------- | -------------------------------------- |
| Data management     | React state                     | DOM                                    |
| Access values       | State variable                  | `useRef`                               |
| Input attribute     | `value`                         | `defaultValue`                         |
| Change handling     | `onChange`                      | Not required for basic data collection |
| Re-render on typing | State update can trigger render | No React state update required         |
| Validation          | React-driven                    | DOM validation or custom validation    |

**Senior-level interview answer:**

"In uncontrolled components, the DOM maintains the form values. We use `useRef` to access the current input values, typically when submitting the form. Unlike controlled components, we don't need to update React state on every keystroke, which can be useful for simple forms or integrations with DOM-based libraries."

**Real-world use case:** A simple contact form where we only need to collect the user's name, email and message when they click Submit.

**Uncontrolled components offer a more *imperative* approach to handling form inputs, suitable for simpler form requirements.**

They let the DOM manage input values, and React accesses those values using refs when needed.

Correct! **Uncontrolled components offer a more imperative approach** to handling form inputs.

- **Imperative:** The DOM manages the input value, and React accesses it using `useRef`.
- **Declarative:** React manages the input value through state using `useState`.

**Example – Uncontrolled component:**

```javascript
import { useRef } from "react";

function LoginForm() {
  const nameRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(nameRef.current.value);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input ref={nameRef} defaultValue="" />
      <button type="submit">Submit</button>
    </form>
  );
}
```

**Interview tip:** Uncontrolled components are useful for simple forms, while controlled components are preferable when you need real-time validation, conditional rendering, or dynamic input handling.
