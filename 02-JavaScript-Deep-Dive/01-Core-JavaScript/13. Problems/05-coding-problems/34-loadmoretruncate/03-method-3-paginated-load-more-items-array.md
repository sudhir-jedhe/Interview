# Method 3: Paginated "Load More" Items Array

### Method 3: Paginated "Load More" Items Array

If you want to truncate a **list/array of items** (e.g., rendering 5 items at a time with a "Load More" button):

```tsx
import React, { useState } from "react";

interface LoadMoreListProps<T> {
  items: T[];
  initialCount?: number;
  step?: number;
  renderItem: (item: T, index: number) => React.ReactNode;
}

export function LoadMoreList<T>({
  items,
  initialCount = 5,
  step = 5,
  renderItem,
}: LoadMoreListProps<T>) {
  const [visibleCount, setVisibleCount] = useState(initialCount);

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + step, items.length));
  };

  const handleShowLess = () => {
    setVisibleCount(initialCount);
  };

  const visibleItems = items.slice(0, visibleCount);
  const hasMore = visibleCount < items.length;

  return (
    <div>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {visibleItems.map((item, index) => renderItem(item, index))}
      </ul>

      <div style={{ marginTop: "16px", display: "flex", gap: "8px" }}>
        {hasMore && (
          <button onClick={handleLoadMore}>
            Load More ({items.length - visibleCount} remaining)
          </button>
        )}
        {visibleCount > initialCount && (
          <button onClick={handleShowLess}>Collapse</button>
        )}
      </div>
    </div>
  );
}
```

How can I convert this Load More list pattern into an infinite scroll component using Intersection Observer?

Here is how to convert the **Load More** list pattern into an **Infinite Scroll** component using the native `IntersectionObserver` API in React.

This implementation attaches an observer to a invisible "sentinel" element placed right after the bottom of your visible list. When that element scrolls into the viewport, it triggers loading the next batch of items.

---

### Custom Hook: `useIntersectionObserver`

Extracting the observer into a reusable hook keeps the component code clean and ensures proper cleanup of event listeners.

```tsx
import { useEffect, useRef } from "react";

interface UseIntersectionObserverProps {
  onIntersect: () => void;
  enabled?: boolean;
  threshold?: number;
  rootMargin?: string;
}

export function useIntersectionObserver({
  onIntersect,
  enabled = true,
  threshold = 1.0,
  rootMargin = "100px", // Pre-fetches 100px BEFORE user reaches bottom
}: UseIntersectionObserverProps) {
  const targetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          onIntersect();
        }
      },
      { threshold, rootMargin },
    );

    const el = targetRef.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, [onIntersect, enabled, threshold, rootMargin]);

  return targetRef;
}
```

---

### Component Implementation: `InfiniteScrollList`

```tsx
import React, { useState, useCallback } from "react";
import { useIntersectionObserver } from "./useIntersectionObserver";

interface InfiniteScrollListProps<T> {
  items: T[];
  initialCount?: number;
  step?: number;
  renderItem: (item: T, index: number) => React.ReactNode;
}

export function InfiniteScrollList<T>({
  items,
  initialCount = 10,
  step = 10,
  renderItem,
}: InfiniteScrollListProps<T>) {
  const [visibleCount, setVisibleCount] = useState(initialCount);
  const [isLoading, setIsLoading] = useState(false);

  const hasMore = visibleCount < items.length;

  // Callback executed when sentinel comes into view
  const loadMore = useCallback(() => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);

    // Simulate minor async loading buffer (useful for smoother UX)
    setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + step, items.length));
      setIsLoading(false);
    }, 300);
  }, [isLoading, hasMore, step, items.length]);

  // Target ref attached to invisible element at bottom of list
  const observerRef = useIntersectionObserver({
    onIntersect: loadMore,
    enabled: hasMore && !isLoading,
    rootMargin: "200px", // Triggers loading 200px before reaching bottom
  });

  const visibleItems = items.slice(0, visibleCount);

  return (
    <div className="infinite-scroll-container">
      <ul style={{ listStyle: "none", padding: 0 }}>
        {visibleItems.map((item, index) => renderItem(item, index))}
      </ul>

      {/* Invisible Sentinel Target */}
      <div
        ref={observerRef}
        style={{ height: "20px", margin: "10px 0", textAlign: "center" }}
      >
        {isLoading && <p style={{ color: "#6b7280" }}>Loading more items...</p>}
        {!hasMore && (
          <p style={{ color: "#9ca3af", fontSize: "14px" }}>
            You've reached the end of the list.
          </p>
        )}
      </div>
    </div>
  );
}
```

---

### Usage Example

```tsx
import React from "react";
import { InfiniteScrollList } from "./InfiniteScrollList";

// Sample dataset of 100 items
const sampleItems = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  title: `Item #${i + 1}`,
  description: `This is the detailed description for item number ${i + 1}.`,
}));

export const App = () => {
  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <h1>Infinite Scroll List</h1>

      <InfiniteScrollList
        items={sampleItems}
        initialCount={10}
        step={10}
        renderItem={(item) => (
          <li
            key={item.id}
            style={{
              padding: "16px",
              borderBottom: "1px solid #e5e7eb",
              background: "#fff",
            }}
          >
            <h3 style={{ margin: 0 }}>{item.title}</h3>
            <p style={{ margin: "4px 0 0", color: "#4b5563" }}>
              {item.description}
            </p>
          </li>
        )}
      />
    </div>
  );
};
```

---

### Key Optimizations Used

1. **`rootMargin: '200px'`**: Starts fetching the next batch **200 pixels before** the user actually reaches the bottom, creating a seamless, invisible loading experience.
2. **`enabled` Guard**: Deactivates the observer whenever `hasMore` is false or a load operation is already in progress, preventing redundant state updates.
3. **Automatic Cleanup**: Disconnects the `IntersectionObserver` when the component unmounts or completes loading all items.

How do I configure and use Tailwind CSS line-clamp classes for truncating text with a Read More toggle?

**No separate plugin is required.** Since Tailwind CSS v3.3+, `line-clamp` utilities are built directly into the core framework.

The best way to build a "Read More / Show Less" toggle is by combining Tailwind's `line-clamp-{n}` and `line-clamp-none` utilities with a bit of component state.

---

### React Component Implementation

Here is a clean, accessible React component using Tailwind CSS:

```tsx
import React, { useState } from "react";

interface ReadMoreProps {
  text: string;
  lines?: number; // Number of lines to show when collapsed (default: 3)
}

export const ExpandableText: React.FC<ReadMoreProps> = ({
  text,
  lines = 3,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Dynamic class mapping for initial line clamping
  const lineClampClasses: Record<number, string> = {
    1: "line-clamp-1",
    2: "line-clamp-2",
    3: "line-clamp-3",
    4: "line-clamp-4",
    5: "line-clamp-5",
    6: "line-clamp-6",
  };

  const currentClampClass = lineClampClasses[lines] || `line-clamp-[${lines}]`;

  return (
    <div className="space-y-2">
      <p
        className={`text-gray-700 transition-all duration-300 ${
          isExpanded ? "line-clamp-none" : currentClampClass
        }`}
      >
        {text}
      </p>

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 rounded"
        aria-expanded={isExpanded}
      >
        {isExpanded ? "Show less" : "Read more"}
      </button>
    </div>
  );
};
```

---

### Pure CSS / HTML Toggle (No JS Required)

If you are working in static HTML or want a zero-JavaScript solution, you can use a hidden `<input type="checkbox">` alongside Tailwind's `peer` utilities:

```html
<div className="max-w-md p-4 border rounded-lg shadow-sm">
  <input type="checkbox" id="read-more-toggle" className="peer hidden" />

  <p className="text-gray-700 line-clamp-3 peer-checked:line-clamp-none">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
    tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
    quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
    consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
    cillum dolore eu fugiat nulla pariatur.
  </p>

  <label
    htmlFor="read-more-toggle"
    className="inline-block mt-2 text-sm font-semibold text-blue-600 hover:underline cursor-pointer select-none peer-checked:before:content-['Show_less'] before:content-['Read_more']"
  >
  </label>
</div>
```

---

### Useful Tailwind `line-clamp` Utilities Reference

| Utility                           | Description                                       |
| --------------------------------- | ------------------------------------------------- |
| `line-clamp-1` ... `line-clamp-6` | Clamps text to $1$ through $6$ lines.             |
| `line-clamp-none`                 | Removes line clamping completely.                 |
| `line-clamp-[8]`                  | Arbitrary value syntax for custom line counts.    |
| `md:line-clamp-4`                 | Responsive line clamping at specific breakpoints. |
| `hover:line-clamp-none`           | Automatically removes clamp on mouse hover.       |

---

### Legacy Support (Only for Tailwind < 3.3)

If your project uses an older version of Tailwind (< v3.3), install the official plugin:

```bash
npm install -D @tailwindcss/line-clamp

```

And register it in your `tailwind.config.js`:

```javascript
module.exports = {
  plugins: [require("@tailwindcss/line-clamp")],
};
```

Here is a clean, reusable React component that handles text truncation with a **"Load More" / "Show Less"** (or expandable) toggle.

---

### Component Implementation (`TruncatedText.jsx`)

```jsx
import React, { useState } from 'react';

const TruncatedText = ({ text, maxLength = 100 }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // If text is shorter than the max length, just render it normally
  if (text.length <= maxLength) {
    return <p className="text-gray-700">{text}</p>;
  }

  // Determine what text to display
  const displayedText = isExpanded ? text : text.slice(0, maxLength) + '...';

  return (
    <div className="text-gray-700 leading-relaxed">
      <p className="inline">{displayedText}</p>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="ml-2 text-blue-600 font-medium hover:underline focus:outline-none"
      >
        {isExpanded ? 'Show Less' : 'Load More'}
      </button>
    </div>
  );
};

export default TruncatedText;

```

---

### Example Usage (`App.jsx`)

```jsx
import React from 'react';
import TruncatedText from './TruncatedText';

function App() {
  const longDescription = 
    "React is a free and open-source front-end JavaScript library for building user interfaces based on components. It is maintained by Meta and a community of individual developers and companies. React can be used as a base in the development of single-page or mobile applications.";

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-xl shadow-md space-y-4">
      <h2 className="text-xl font-bold text-black">Product Overview</h2>
      <TruncatedText text={longDescription} maxLength={80} />
    </div>
  );
}

export default App;

```

---

### Alternative: Word-Based Truncation (Instead of Characters)

If you prefer cutting off text by a specific **number of words** instead of characters (which prevents cutting words right in the middle), use this alternative logic for the `displayedText`:

```jsx
const words = text.split(' ');
const isTooLong = words.length > maxLength; // here maxLength acts as maxWords

const displayedText = isExpanded || !isTooLong
  ? text
  : words.slice(0, maxLength).join(' ') + '...';

```
