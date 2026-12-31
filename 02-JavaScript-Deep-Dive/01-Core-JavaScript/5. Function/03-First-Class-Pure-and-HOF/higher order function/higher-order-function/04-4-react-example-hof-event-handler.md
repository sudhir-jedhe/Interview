# 4. React Example: HOF Event Handler

```jsx
function App() {

  const createClickHandler =
    id =>
      () => {

        console.log(
          "Clicked:",
          id
        );

      };

  return (
    <button
      onClick={
        createClickHandler(
          101
        )
      }
    >
      Edit
    </button>
  );
}
```

Output:

```text
Clicked: 101
```

Here:

```javascript
createClickHandler()
```

returns another function.

***

