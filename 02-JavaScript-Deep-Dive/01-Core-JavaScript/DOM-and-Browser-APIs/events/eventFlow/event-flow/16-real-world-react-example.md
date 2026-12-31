# Real-World React Example

### Card with Inner Actions

```jsx
function UserCard() {

  const openProfile =
    () => {
      console.log(
        "Open Profile"
      );
    };

  const deleteUser =
    (e) => {

      e.stopPropagation();

      console.log(
        "Delete User"
      );
    };

  return (

    <div
      className="card"
      onClick={openProfile}
    >

      <h3>Sudhir</h3>

      <button
        onClick={deleteUser}
      >
        Delete
      </button>

    </div>
  );
}
```

### Without stopPropagation

```text
Delete User
Open Profile
```

### With stopPropagation

```text
Delete User
```

Only the button action executes.

***

