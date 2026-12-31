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

*****************

Your explanation is correct. For a Senior React Developer interview, I would add a few important details and correct one misconception about performance.

## **1. How uncontrolled components work**

An uncontrolled component allows the DOM to maintain the current input value.

React doesn't need to store the value in `useState`. Instead, React uses a ref to access the DOM element when required.

```typescript
import { useRef } from "react";

function ContactForm() {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = nameRef.current?.value;
    const email = emailRef.current?.value;

    console.log({ name, email });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        ref={nameRef}
        type="text"
        placeholder="Name"
        defaultValue=""
      />

      <input
        ref={emailRef}
        type="email"
        placeholder="Email"
        defaultValue=""
      />

      <button type="submit">Submit</button>
    </form>
  );
}
```

## **2. Controlled vs uncontrolled components**

**Controlled component**

React manages the value

```typescript
const [name, setName] = useState("");

<input
  value={name}
  onChange={e => setName(e.target.value)}
/>
```

Flow:

User types

onChange updates state

React renders with updated value

**Uncontrolled component**

DOM manages the value

```typescript
const nameRef = useRef<HTMLInputElement>(null);

<input ref={nameRef} defaultValue="" />
```

Flow:

User types

DOM updates input value

React reads value through ref on submission

## **3. Important senior-level interview points**

**A.&#x20;**`value`**&#x20;vs&#x20;**`defaultValue`

- `value` makes an input controlled when paired with React state and an update handler.
- `defaultValue` specifies the initial value of an uncontrolled input.
- Changing `defaultValue` after the input has mounted does not update its current value.

**B. Do uncontrolled components prevent re-renders?**

Not necessarily.

They avoid React state updates caused by typing into that input. However, the component can still re-render because of parent updates, context changes, or other state updates.

**C. Can we validate uncontrolled inputs?**

Yes. You can use browser-native validation:

```typescript
<input
  ref={emailRef}
  type="email"
  required
/>
```

Or custom validation:

```typescript
const email = emailRef.current?.value;

if (!email || !email.includes("@")) {
  alert("Please enter a valid email");
  return;
}
```

**D. Can we reset uncontrolled forms?**

Yes. Use the native form reset method:

```typescript
const formRef = useRef<HTMLFormElement>(null);

function handleReset() {
  formRef.current?.reset();
}
```

This restores form controls to their default values.

**E. Can we use uncontrolled inputs with React Hook Form?**

Yes. React Hook Form commonly uses uncontrolled inputs and refs to reduce unnecessary React rendering and simplify form registration.

## **4. Real-world scenarios**

| Scenario                              | Suitable approach                  |
| ------------------------------------- | ---------------------------------- |
| Simple contact form                   | Uncontrolled                       |
| Login form submitted once             | Either approach                    |
| Live username availability check      | Controlled                         |
| Dynamic form fields                   | Usually controlled or form library |
| Real-time password strength indicator | Controlled                         |
| File input                            | Usually uncontrolled with ref      |
| Third-party DOM-based widget          | Uncontrolled/ref integration       |

## **5. Senior React interview questions**

**Test your understanding**

6/6

**1. Can an uncontrolled input trigger a React re-render when the user types?**

Not by itself. Typing updates the DOM value without updating React state. Other updates can still cause a render.

**2. What is the difference between defaultValue and value?**

defaultValue sets the initial value of an uncontrolled input. value controls the current value through React.

**3. Can we change an uncontrolled input's value programmatically?**

Yes, through its DOM ref, but this is imperative and should be used deliberately.

**4. Why are file inputs generally uncontrolled?**

Browsers restrict programmatically setting a file input's selected files for security reasons. The selected files are accessed through the DOM element's files property.

**5. Can we use validation with uncontrolled components?**

Yes. Native HTML validation or custom validation using refs can be used.

**6. Are uncontrolled components always faster than controlled components?**

No. They avoid state updates for each keystroke, but actual performance depends on component complexity, rendering cost, and form architecture.

Reset

## **6. Interview-ready answer**

> An uncontrolled component is a React form element where the DOM manages the current input value instead of React state. We use `useRef` to access the DOM element and read its value when needed, such as during form submission.
>
> We typically use `defaultValue` instead of `value`. Uncontrolled components are useful for simple forms, file inputs, and integration with third-party DOM libraries.
>
> Controlled components are more suitable when we need real-time validation, conditional UI, or synchronization between form values and other application state.

**One senior-level takeaway:** Choose controlled or uncontrolled inputs based on how much React needs to know about the input value—not simply based on which approach produces fewer renders.
