# Form Example

Very common React interview question.

```jsx
function LoginForm() {

  const handleSubmit =
    (e) => {

      e.preventDefault();

      console.log(
        "Form Submitted"
      );
    };

  return (

    <form
      onSubmit={
        handleSubmit
      }
    >

      <button>
        Submit
      </button>

    </form>

  );
}
```

### Without preventDefault

```text
Page Reload
```

### With preventDefault

```text
No Reload
Custom Submit Logic
```

***

