# 2. Managing Focus with useRef

A very common React interview topic.

***

## Auto Focus Input

```jsx
import {
  useEffect,
  useRef
} from "react";

function LoginForm() {

  const emailRef =
    useRef(null);

  useEffect(() => {
    emailRef.current.focus();
  }, []);

  return (
    <input
      ref={emailRef}
      placeholder="Email"
    />
  );
}
```

### Result

```text
Page Loads
    ↓
Input Automatically Focused
```

***

## Focus Next Input

```jsx
import {
  useRef
} from "react";

function Form() {

  const passwordRef =
    useRef(null);

  const handleEnter =
    (event) => {

      if (
        event.key === "Enter"
      ) {

        passwordRef.current
          .focus();
      }
    };

  return (
    <>
      <input
        placeholder="Username"
        onKeyDown={
          handleEnter
        }
      />

      <input
        ref={passwordRef}
        placeholder="Password"
      />
    </>
  );
}
```

***

## Focus Invalid Field

```jsx
const emailRef =
  useRef();

function submit() {

  if (!email) {

    emailRef.current
      .focus();

    return;
  }
}
```

Very useful for:

```text
Forms
Validation
Accessibility (WCAG)
```

***

