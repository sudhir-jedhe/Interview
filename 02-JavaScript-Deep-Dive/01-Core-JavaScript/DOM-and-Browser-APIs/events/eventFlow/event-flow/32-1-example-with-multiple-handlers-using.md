# 1. Example with Multiple Handlers Using `stopImmediatePropagation()`

In React, `stopImmediatePropagation()` is available through the **native DOM event** (`e.nativeEvent`).

## Example

```jsx
import { useEffect, useRef } from "react";

export default function App() {
  const btnRef = useRef();

  useEffect(() => {
    const btn = btnRef.current;

    const handler1 = () => {
      console.log("Handler 1");
    };

    const handler2 = (e) => {
      console.log("Handler 2");

      e.stopImmediatePropagation();
    };

    const handler3 = () => {
      console.log("Handler 3");
    };

    btn.addEventListener("click", handler1);
    btn.addEventListener("click", handler2);
    btn.addEventListener("click", handler3);

    return () => {
      btn.removeEventListener("click", handler1);
      btn.removeEventListener("click", handler2);
      btn.removeEventListener("click", handler3);
    };
  }, []);

  return <button ref={btnRef}>Click Me</button>;
}
```

<details><summary>Show Output</summary>


```text
Handler 1
Handler 2
```

```text
Handler 3 ❌
```

Because:

```javascript
stopImmediatePropagation()
```

stops:

✅ Remaining handlers on same element

✅ Further bubbling

***


</details>

