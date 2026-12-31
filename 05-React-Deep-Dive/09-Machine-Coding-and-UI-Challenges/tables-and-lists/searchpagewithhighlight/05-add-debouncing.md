# Add Debouncing

Avoid filtering on every key stroke.

## useDebounce Hook

```tsx
import {
  useEffect,
  useState,
} from "react";

export function useDebounce(
  value: string,
  delay = 300
) {
  const [debouncedValue,
         setDebouncedValue] =
    useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
```

Usage:

```tsx
const debouncedSearch =
  useDebounce(searchTerm, 300);
```

***

