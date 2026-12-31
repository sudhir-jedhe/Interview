# Search Component

## SearchPage.tsx

```tsx
import React, {
  useMemo,
  useState,
} from "react";

const items = [
  "React JS",
  "React Native",
  "Angular",
  "Vue",
  "JavaScript",
  "Learning React",
];

function highlightText(
  text: string,
  query: string
) {
  if (!query) {
    return text;
  }

  const regex = new RegExp(
    `(${query})`,
    "gi"
  );

  return text
    .split(regex)
    .map((part, index) =>
      part.toLowerCase() ===
      query.toLowerCase() ? (
        <mark key={index}>
          {part}
        </mark>
      ) : (
        part
      )
    );
}

export default function SearchPage() {
  const [searchTerm, setSearchTerm] =
    useState("");

  const filteredResults =
    useMemo(() => {
      return items.filter((item) =>
        item
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          )
      );
    }, [searchTerm]);

  return (
    <div className="search-page">
      <input
        type="text"
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) =>
          setSearchTerm(
            e.target.value
          )
        }
      />

      <ul>
        {filteredResults.map(
          (item) => (
            <li key={item}>
              {highlightText(
                item,
                searchTerm
              )}
            </li>
          )
        )}
      </ul>
    </div>
  );
}
```

***

