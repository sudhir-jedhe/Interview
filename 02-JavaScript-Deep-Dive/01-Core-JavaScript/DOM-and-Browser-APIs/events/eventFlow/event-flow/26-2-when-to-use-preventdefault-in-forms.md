# 2. When to Use `preventDefault()` in Forms

This is one of the most common React interview questions.

## Without preventDefault

```jsx
function LoginForm() {

  const handleSubmit = () => {
    console.log("Submit");
  };

  return (
    <form onSubmit={handleSubmit}>
      <button>
        Submit
      </button>
    </form>
  );
}
```

### Behaviour

```text
Submit
↓
Page Reload
```

Browser performs its default action.

***

## With preventDefault

```jsx
function LoginForm() {

  const handleSubmit = (e) => {

    e.preventDefault();

    console.log(
      "Custom Submit"
    );
  };

  return (
    <form onSubmit={handleSubmit}>
      <button>
        Submit
      </button>
    </form>
  );
}
```

### Behaviour

```text
Submit
↓
No Page Refresh
↓
AJAX/API Call
↓
React State Update
```

***

## Real React Example

```jsx
function LoginForm() {

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      const result =
        await loginApi();

      console.log(result);
    };

  return (
    <form
      onSubmit={handleSubmit}
    >
      <button>
        Login
      </button>
    </form>
  );
}
```

Used for:

```text
✅ Login Forms
✅ Registration Forms
✅ Search Forms
✅ Contact Forms
✅ API Submissions
```

***

