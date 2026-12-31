# React Example

```jsx
import { useEffect, useState } from "react";

function CartBadge() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const handler = (event) => {
      setCount(event.detail.totalItems);
    };

    window.addEventListener("cart:updated", handler);

    return () => {
      window.removeEventListener("cart:updated", handler);
    };
  }, []);

  return <span>Cart ({count})</span>;
}
```

---

