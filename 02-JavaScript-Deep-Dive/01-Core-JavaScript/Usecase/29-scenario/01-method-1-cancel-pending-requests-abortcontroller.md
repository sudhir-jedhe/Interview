# Method 1: Cancel Pending Requests (AbortController)

### Method 1: Cancel Pending Requests (AbortController)

The cleanest client-side fix is to cancel the previous HTTP request as soon as a new search query is triggered. Modern browsers and libraries (like `fetch` or `axios`) support this via the native `AbortController` API.

#### Using `useEffect` with `AbortController`

```jsx
import { useState, useEffect } from "react";

function SearchComponent() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    // 1. Create an AbortController instance
    const controller = new AbortController();
    const { signal } = controller;

    async function fetchResults() {
      try {
        const response = await fetch(`/api/search?q=${query}`, { signal });
        const data = await response.json();
        setResults(data);
      } catch (error) {
        // Ignore errors caused by manual cancellation
        if (error.name !== "AbortError") {
          console.error("Fetch error:", error);
        }
      }
    }

    fetchResults();

    // 2. Cleanup function runs when `query` changes or component unmounts
    return () => {
      controller.abort(); // Cancels the previous request in-flight
    };
  }, [query]);

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      {/* Render results */}
    </div>
  );
}
```

---

