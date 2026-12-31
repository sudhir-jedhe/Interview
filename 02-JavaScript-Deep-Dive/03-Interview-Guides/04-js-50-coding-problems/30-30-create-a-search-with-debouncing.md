# Create a search with debouncing

## **30. Create a search with debouncing**

**Problem:** Search only after typing pauses.

```javascript
function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

const search = debounce((query) => {
  console.log("Searching:", query);
}, 500);

search("Re");
search("Rea");
search("React");
```

Only the final query is executed after the delay.

**React implementation:**

```javascript
import { useEffect, useState } from "react";

function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(query)}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Search failed");
        }

        const data = await response.json();

        setResults(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }, 500);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return (
    <>
      <input value={query} onChange={(event) => setQuery(event.target.value)} />

      {results.map((item) => (
        <p key={item.id}>{item.name}</p>
      ))}
    </>
  );
}
```

**Senior follow-up:** Debouncing reduces requests, while cancellation and request identity protect against outdated responses.

