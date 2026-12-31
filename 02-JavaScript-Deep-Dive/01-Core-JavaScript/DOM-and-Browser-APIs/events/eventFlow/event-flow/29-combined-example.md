# Combined Example

```jsx
function Card() {

  return (

    <div
      onClick={() =>
        console.log(
          "Open Profile"
        )
      }
    >

      /delete => {

          e.preventDefault();

          e.stopPropagation();

          console.log(
            "Delete User"
          );

        }}
      >
        Delete
      </a>

    </div>

  );
}
```

> **Output:**

```text
Delete User
```

Effects:

```text
✅ Link does not navigate
✅ Parent click does not execute
```

***

