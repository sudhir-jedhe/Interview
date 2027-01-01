# Approach 1: Debouncing using setTimeout

### **Approach 1: Debouncing using setTimeout**

```js
import { useState, useEffect } from "react";

function SearchUsers() {
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!search.trim()) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      const response = await fetch(
        `/api/users?search=${encodeURIComponent(search)}`,
      );

      const data = await response.json();
      setResults(data);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search users"
      />

      {results.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </>
  );
}
```

**How it works:**

1. User types a character.
2. React updates the search state.
3. A 500 ms timer starts.
4. If the user types again, the previous timer is cleared.
5. API executes only after the user stops typing for 500 ms.
