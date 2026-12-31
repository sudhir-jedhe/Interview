# 2. `preventDefault()` in Custom Form Validation

Most common React usage.

## Without preventDefault

```jsx
function LoginForm() {

  const handleSubmit = () => {
    console.log("Submit");
  };

  return (
    <form onSubmit={handleSubmit}>
      <button>Submit</button>
    </form>
  );
}
```

### What happens?

```text
Form Submitted
↓
Page Reloads
```

Browser performs default form action.

***

## With Custom Validation

```jsx
function LoginForm() {

  const handleSubmit = (e) => {

    e.preventDefault();

    const email = "";

    if (!email) {

      alert(
        "Email Required"
      );

      return;
    }

    console.log(
      "Valid Form"
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
    >

      <input
        placeholder="Email"
      />

      <button>
        Submit
      </button>

    </form>
  );
}
```

***

### Flow

```text
Submit Click
      ↓
preventDefault()
      ↓
Validation
      ↓
API Call
      ↓
State Update
```

Instead of:

```text
Submit
↓
Browser Reload
```

***

## Interview Example

```jsx
const handleSubmit =
  async (e) => {

    e.preventDefault();

    if (!isValid()) {
      return;
    }

    await loginUser();
  };
```

Used in:

```text
✅ Login Forms
✅ Registration Forms
✅ Payment Forms
✅ Search Forms
✅ Multi-Step Wizards
```

***

