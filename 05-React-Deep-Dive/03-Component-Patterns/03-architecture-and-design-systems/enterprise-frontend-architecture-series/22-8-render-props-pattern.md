# **8. Render Props Pattern**

Render Props is a pattern in which a component receives a function prop and calls it to determine what UI should be rendered.

It separates reusable behavior from presentation.

## **8.1 Example: Mouse Position Tracking**

```js
import { useEffect, useState } from "react";

function MouseTracker({ render }) {
  const [position, setPosition] = useState({
    x: 0,
    y: 0
  });

  useEffect(() => {
    function handleMouseMove(event) {
      setPosition({
        x: event.clientX,
        y: event.clientY
      });
    }

    window.addEventListener(
      "mousemove",
      handleMouseMove
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );
    };
  }, []);

  return render(position);
}
```

Usage:

```jsx
function App() {
  return (
    <MouseTracker
      render={({ x, y }) => (
        <h2>
          Mouse: {x}, {y}
        </h2>
      )}
    />
  );
}
```

The tracking logic is reusable while the caller controls the UI.

### **Children as a Function**

Render Props can also use the `children` prop.

```js
function DataProvider({ children }) {
  const user = {
    name: "John",
    role: "Admin"
  };

  return children(user);
}
```

Usage:

```jsx
<DataProvider>
  {user => (
    <h2>
      {user.name} - {user.role}
    </h2>
  )}
</DataProvider>
```

## **8.2 HOC vs Render Props vs Custom Hooks**

| Feature         | HOC                | Render Props        | Custom Hook                    |
| --------------- | ------------------ | ------------------- | ------------------------------ |
| Reuses logic    | Yes                | Yes                 | Yes                            |
| Returns         | Enhanced component | UI through function | Values/functions               |
| JSX composition | Wrapper            | Function callback   | Calling component renders JSX  |
| Wrapper nesting | Possible           | Less common         | No additional wrapper required |
| Modern usage    | Selective          | Selective           | Very common                    |

These are alternative techniques, not mutually exclusive rules. Use the simplest pattern that makes the dependency and UI flow understandable.

