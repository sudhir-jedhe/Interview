# stopPropagation in React

Event propagation means an event travels up the DOM tree through the bubbling phase. React's `onClick` participates in bubbling by default.

***

## Without stopPropagation

```jsx
function App() {

  return (

    <div
      onClick={() =>
        console.log("Parent")
      }
    >

      <button
        onClick={() =>
          console.log("Button")
        }
      >
        Click
      </button>

    </div>
  );
}
```

> **Output:**

```text
Button
Parent
```

Because:

```text
Button Click
      ↓
Bubble Up
      ↓
Parent Click
```

***

## With stopPropagation

```jsx
function App() {

  const handleButtonClick =
    (e) => {

      e.stopPropagation();

      console.log(
        "Button"
      );
    };

  return (

    <div
      onClick={() =>
        console.log("Parent")
      }
    >

      <button
        onClick={
          handleButtonClick
        }
      >
        Click
      </button>

    </div>
  );
}
```

> **Output:**

```text
Button
```

Now the event stops at:

```text
Button
```

and never reaches:

```text
Parent
```

***

