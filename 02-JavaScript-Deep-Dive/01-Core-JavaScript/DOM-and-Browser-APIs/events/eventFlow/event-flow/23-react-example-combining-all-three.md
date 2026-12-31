# React Example Combining All Three

```jsx
function App() {

  const handleClick =
    (e) => {

      e.preventDefault();

      e.stopPropagation();

      console.log(
        "Button Clicked"
      );
    };

  return (

    <div
      onClick={() =>
        console.log("Parent")
      }
    >

      /home
        Home
      </a>

    </div>

  );
}
```

Output:

```text
Button Clicked
```

Effects:

```text
✅ Parent not triggered

✅ Navigation prevented

✅ Custom logic executed
```

***

