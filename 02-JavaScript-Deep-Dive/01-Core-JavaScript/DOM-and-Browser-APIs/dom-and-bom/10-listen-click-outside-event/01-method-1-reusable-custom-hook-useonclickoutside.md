# Method 1: Reusable Custom Hook (useOnClickOutside)

### Method 1: Reusable Custom Hook (`useOnClickOutside`)

This is the industry-standard approach. It attaches event listeners to the `document` for both `mousedown` and `touchstart` events.

```tsx
import { useEffect, RefObject } from "react";

type EventType = MouseEvent | TouchEvent;

/**
 * Custom hook to detect clicks outside of a specified element.
 *
 * @param ref - Ref object attached to the target HTML element
 * @param handler - Callback function invoked when a click outside occurs
 */
export function useOnClickOutside<T extends HTMLElement = HTMLElement>(
  ref: RefObject<T | null>,
  handler: (event: EventType) => void,
): void {
  useEffect(() => {
    const listener = (event: EventType) => {
      const el = ref?.current;

      // Do nothing if clicking ref's element or descendant elements
      if (!el || el.contains(event.target as Node)) {
        return;
      }

      handler(event);
    };

    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);

    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref, handler]);
}
````

#### Usage Example: Modal or Dropdown

```tsx
import React, { useRef, useState } from "react";
import { useOnClickOutside } from "./useOnClickOutside";

export const Dropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useOnClickOutside(dropdownRef, () => setIsOpen(false));

  return (
    <div ref={dropdownRef} className="relative inline-block">
      <button onClick={() => setIsOpen((prev) => !prev)}>Toggle Menu</button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white border shadow-md rounded-md p-4">
          <p>Dropdown Content</p>
          <button onClick={() => setIsOpen(false)}>Option 1</button>
        </div>
      )}
    </div>
  );
};
```

---

