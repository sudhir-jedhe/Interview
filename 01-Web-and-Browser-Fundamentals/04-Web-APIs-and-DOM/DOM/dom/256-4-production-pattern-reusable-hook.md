# 4. Production Pattern (Reusable Hook)

```js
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

```js
const ref = useRef();

useWebComponentEvent(ref, "user-selected", (e) => {
  console.log(e.detail);
});
```

---
