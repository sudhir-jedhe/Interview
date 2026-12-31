# React Example Using useRef

DOM traversal is rarely needed in React, but sometimes useful.

```jsx
import {
  useRef
} from "react";

function App() {

  const inputRef =
    useRef();

  const handleClick =
    () => {

      console.log(
        inputRef.current
          .parentElement
      );
    };

  return (
    <div>

      <input
        ref={inputRef}
      />

      <button
        onClick={
          handleClick
        }
      >
        Check Parent
      </button>

    </div>
  );
}
```

***

