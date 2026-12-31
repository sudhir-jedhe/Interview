# Method 2: Track Latest Request ID / Ref

### Method 2: Track Latest Request ID / Ref

If aborting the request isn't feasible (or you want to preserve background caching), you can keep track of the most recent query using a mutable reference (`useRef`) and only update state if the response matches the current query.

```jsx
import { useState, useEffect, useRef } from "react";

function SearchComponent() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const latestQueryRef = useRef(query);

  // Keep the ref updated with the latest query string
  useEffect(() => {
    latestQueryRef.current = query;
  }, [query]);

  useEffect(() => {
    if (!query) return;

    async function fetchResults() {
      const currentQuery = query;
      const response = await fetch(`/api/search?q=${currentQuery}`);
      const data = await response.json();

      // Only update state if the query hasn't changed since request started
      if (currentQuery === latestQueryRef.current) {
        setResults(data);
      }
    }

    fetchResults();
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

