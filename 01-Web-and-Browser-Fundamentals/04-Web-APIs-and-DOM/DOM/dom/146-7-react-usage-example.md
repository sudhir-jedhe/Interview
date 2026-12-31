# 7. React Usage Example

```tsx
import { useEffect } from "react";
import { eventBus } from "./eventBus";

function CartBadge() {
  useEffect(() => {
    const unsubscribe = eventBus.subscribe("cart:item-added", (payload) => {
      console.log(payload.quantity);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return <div>Cart Badge</div>;
}
```

---

