# 1. React Example Using `stopImmediatePropagation()`

⚠️ In React, `stopImmediatePropagation()` is **not directly exposed** on React's SyntheticEvent. To use it, you must access the native event.

## Example

```jsx
function App() {

  const handleClick1 = () => {
    console.log("Handler 1");
  };

  const handleClick2 = (e) => {

    e.nativeEvent.stopImmediatePropagation();

    console.log("Handler 2");
  };

  return (
    <button
      onClick={handleClick1}
      onMouseDown={handleClick2}
    >
      Click Me
    </button>
  );
}
```

***

## More Realistic DOM Example

```jsx
import { useEffect, useRef } from "react";

function App() {

  const btnRef = useRef();

  useEffect(() => {

    const btn = btnRef.current;

    btn.addEventListener(
      "click",
      () => {
        console.log("First");
      }
    );

    btn.addEventListener(
      "click",
      (e) => {

        e.stopImmediatePropagation();

        console.log("Second");
      }
    );

    btn.addEventListener(
      "click",
      () => {
        console.log("Third");
      }
    );

  }, []);

  return (
    <button ref={btnRef}>
      Click
    </button>
  );
}
```

<details><summary>Show Output</summary>


```text
First
Second
```

```text
Third ❌
```

because:

```javascript
stopImmediatePropagation()
```

stops all remaining handlers on the same element.

***


</details>

