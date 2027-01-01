# Method 1: Dummy State Update (Most Common)

### Method 1: Dummy State Update (Most Common)

```js id="y5qrzc"
import { useState } from "react";

function MyComponent() {
  const [, forceRender] = useState(0);

  const handleClick = () => {
    forceRender((prev) => prev + 1);
  };

  return <button onClick={handleClick}>Force Re-render</button>;
}
```

Every time the state changes, React re-renders the component.

---
