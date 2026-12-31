# 1. Custom Toggle Button

Native button is preferred, but a custom widget may require ARIA.

```jsx
import { useState } from "react";

export default function Toggle() {
  const [pressed, setPressed] =
    useState(false);

  const handleKeyDown = e => {
    if (
      e.key === "Enter" ||
      e.key === " "
    ) {
      e.preventDefault();

      setPressed(prev => !prev);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={pressed}
      onClick={() =>
        setPressed(prev => !prev)
      }
      onKeyDown={handleKeyDown}
      style={{
        padding: "10px",
        border: "1px solid black",
        cursor: "pointer"
      }}
    >
      {pressed
        ? "Enabled"
        : "Disabled"}
    </div>
  );
}
```

### ARIA Used

```jsx
role="button"
aria-pressed="true|false"
```

***

