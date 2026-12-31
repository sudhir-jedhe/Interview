# 4. Production Pattern (Reusable Hook)

```jsx
import { useEffect } from "react";

export function useWebComponentEvent(ref, eventName, handler) {
  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    element.addEventListener(eventName, handler);

    return () => {
      element.removeEventListener(eventName, handler);
    };
  }, [ref, eventName, handler]);
}
```

Usage:

```jsx
const ref = useRef();

useWebComponentEvent(ref, "user-selected", (e) => {
  console.log(e.detail);
});
```

---

