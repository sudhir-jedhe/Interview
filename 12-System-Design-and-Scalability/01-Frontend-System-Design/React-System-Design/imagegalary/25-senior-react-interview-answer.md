# Senior React Interview Answer

> I would implement search by maintaining a query state and filtering images based on title or metadata. Category filters can be combined with search to create a multi-criteria filtering pipeline. For image preview, I would build a Lightbox component that renders conditionally when a thumbnail is selected. The lightbox would support image navigation, keyboard shortcuts (Escape, ArrowLeft, ArrowRight), and overlay click-to-close behaviour. For large galleries, I would add lazy loading, debounced search, infinite scrolling, and virtualization to ensure performance remains smooth with thousands of images.

## 1. Debounced Search Input

Without debouncing:

```txt
r
re
rea
reac
react
```

Triggers 5 API calls.

With debouncing:

```txt
User Stops Typing 300ms
        ↓
Single API Call
```

---

### Custom Hook

```jsx
import { useState, useEffect } from "react";

export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
```

---

### Gallery Search

```jsx
import { useState } from "react";
import { useDebounce } from "./useDebounce";

function Gallery({ images }) {

  const [search,
    setSearch] =
    useState("");

  const debouncedSearch =
    useDebounce(search, 500);

  const filteredImages =
    images.filter(image =>
      image.title
        .toLowerCase()
        .includes(
          debouncedSearch.toLowerCase()
        )
    );

  return (
    <>
      <input
        placeholder="Search images..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <div className="gallery">
        {filteredImages.map(image => (
          {image.url}
        ))}
      </div>
    </>
  );
}
```

---

## Interview Answer

> Debouncing reduces the frequency of expensive operations by delaying execution until the user stops typing. It improves performance, reduces API traffic, and improves UX in search-heavy applications.

---

