# Approach 2: Browser Custom Events

### **Approach 2: Browser Custom Events**

Useful for simple event-based communication.

Producer:

```typescript
window.dispatchEvent(
  new CustomEvent("user:updated", {
    detail: {
      userId: "123",
    },
  }),
);
```

Consumer:

```typescript
import { useEffect } from "react";

function ReportsApp() {
  useEffect(() => {
    function handleUserUpdate(event: Event) {
      const customEvent = event as CustomEvent;

      console.log(customEvent.detail.userId);

      // Refresh relevant report data.
    }

    window.addEventListener(
      "user:updated",
      handleUserUpdate
    );

    return () => {
      window.removeEventListener(
        "user:updated",
        handleUserUpdate
      );
    };
  }, []);

  return <div>Reports</div>;
}
```

Important considerations:

- Define event names and payload schemas.
- Validate incoming payloads.
- Clean up listeners.
- Avoid using events as a replacement for a shared database.
- Avoid broadcasting sensitive information.

