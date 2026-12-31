# React Example Using useRef for DOM Traversal

React generally prefers a declarative approach, but sometimes you need to access DOM elements directly.

***

## Example: Find Parent Element

```jsx
import {
  useRef
} from "react";

function App() {

  const inputRef =
    useRef(null);

  const handleClick =
    () => {

      const parent =
        inputRef.current
          .parentElement;

      console.log(parent);

      console.log(
        parent.tagName
      );
    };

  return (
    <div
      className="container"
    >

      <input
        ref={inputRef}
        placeholder="type here"
      />

      <button
        onClick={
          handleClick
        }
      >
        Find Parent
      </button>

    </div>
  );
}

export default App;
```

***

