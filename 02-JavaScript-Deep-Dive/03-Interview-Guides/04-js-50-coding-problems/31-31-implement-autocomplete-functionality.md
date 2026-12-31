# Implement autocomplete functionality

## **31. Implement autocomplete functionality**

```javascript
const restaurants = [
  "Pizza House",
  "Burger King",
  "Italian Kitchen",
  "Domino's",
  "Indian Restaurant",
];

function autocomplete(items, query) {
  if (!query.trim()) return [];

  return items.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase()),
  );
}

console.log(autocomplete(restaurants, "pi"));
// ["Pizza House"]
```

**React implementation:**

```javascript
import { useMemo, useState } from "react";

function Autocomplete({ items }) {
  const [query, setQuery] = useState("");

  const suggestions = useMemo(() => {
    return items.filter((item) =>
      item.name.toLowerCase().includes(query.toLowerCase()),
    );
  }, [items, query]);

  return (
    <div>
      <input
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={suggestions.length > 0}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      <ul role="listbox">
        {suggestions.map((item) => (
          <li key={item.id} role="option">
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

**Production improvements:**

- Debounced server-side search.
- Arrow key navigation.
- Enter to select.
- Escape to close.
- Active option management.
- Screen reader announcements.
- Loading, error and empty states.

