***Article Sorting.md***

# Article Sorting (React)

Common machine-coding question:

✅ Sort by **Most Upvoted**

✅ Sort by **Newest**

✅ Sort by **Oldest**

✅ Toggle dropdown

✅ `useMemo` optimisation

---

## Sample Data

```jsx
const articles = [
  {
    id: 1,
    title: "React 19",
    upvotes: 150,
    date: "2026-06-01",
  },
  {
    id: 2,
    title: "Redux Toolkit",
    upvotes: 250,
    date: "2026-07-01",
  },
  {
    id: 3,
    title: "TypeScript",
    upvotes: 100,
    date: "2025-12-15",
  },
];
```

---

## Complete Code

```jsx
import { useMemo, useState } from "react";

export default function Articles() {
  const [sortBy, setSortBy] = useState("upvotes");

  const sortedArticles = useMemo(() => {
    const copy = [...articles];

    switch (sortBy) {
      case "upvotes":
        return copy.sort((a, b) => b.upvotes - a.upvotes);

      case "newest":
        return copy.sort((a, b) => new Date(b.date) - new Date(a.date));

      case "oldest":
        return copy.sort((a, b) => new Date(a.date) - new Date(b.date));

      default:
        return copy;
    }
  }, [sortBy]);

  return (
    <div>
      <h1>Articles</h1>

      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="upvotes">Most Upvoted</option>

        <option value="newest">Most Recent</option>

        <option value="oldest">Oldest</option>
      </select>

      <ul>
        {sortedArticles.map((article) => (
          <li key={article.id}>
            <h3>{article.title}</h3>

            <p>Upvotes: {article.upvotes}</p>

            <p>Date: {article.date}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

---

## Sorting Logic

### Most Upvoted

```js
b.upvotes - a.upvotes;
```

Result:

```text
250
150
100
```

---

### Most Recent

```js
new Date(b.date) - new Date(a.date);
```

Result:

```text
2026-07-01
2026-06-01
2025-12-15
```

---

### Oldest

```js
new Date(a.date) - new Date(b.date);
```

Result:

```text
2025-12-15
2026-06-01
2026-07-01
```

---

## Interview Version (HackerRank Style)

```jsx
const SORT_OPTIONS = {
  UPVOTES: "upvotes",
  NEWEST: "newest",
  OLDEST: "oldest",
};

function sortArticles(articles, sortBy) {
  const copy = [...articles];

  switch (sortBy) {
    case SORT_OPTIONS.UPVOTES:
      return copy.sort((a, b) => b.upvotes - a.upvotes);

    case SORT_OPTIONS.NEWEST:
      return copy.sort((a, b) => new Date(b.date) - new Date(a.date));

    case SORT_OPTIONS.OLDEST:
      return copy.sort((a, b) => new Date(a.date) - new Date(b.date));

    default:
      return copy;
  }
}
```

### Time Complexity

```text
Sorting: O(n log n)

Rendering: O(n)
```

### Senior Interview Answer

> Store the selected sort option in state, derive the sorted list with `useMemo`, sort by upvotes in descending order for popularity, by descending dates for most recent, and ascending dates for oldest. Avoid mutating the original array by sorting a copied array.

**************

# **Article Sorting – Senior React Machine-Coding Review**

Your solution is correct for the basic machine-coding requirement. It demonstrates state management, sorting, immutable array handling and `useMemo`.

For a senior React interview, I would improve a few areas: **data ownership, date handling, stable sorting, performance and edge cases.**

## **1. Issues and improvements**

| Area            | Current implementation            | Improvement                                                                                |
| --------------- | --------------------------------- | ------------------------------------------------------------------------------------------ |
| Articles data   | Referenced as a global variable   | Pass articles through props or import from a data module.                                  |
| Array mutation  | Uses `[...articles]`              | Correct: preserves the original array.                                                     |
| Date comparison | Creates `Date` objects repeatedly | Parse timestamps once or compare numeric timestamps.                                       |
| useMemo         | Depends on `sortBy` only          | Include `articles` in dependencies.                                                        |
| Stable sorting  | No explicit tie-breaking          | Define behavior when two articles have equal values.                                       |
| Invalid dates   | No validation                     | Handle invalid or missing dates.                                                           |
| Dropdown        | Native select                     | Correct for a basic machine-coding question; add accessibility if using a custom dropdown. |

**Important bug:** Your `useMemo` dependency array is:

```javascript
}, [sortBy]);
```

If `articles` changes through props or API data, the sorted list may become stale.

It should be:

```javascript
}, [articles, sortBy]);
```

## **2. Improved reusable sorting function**

Keep sorting logic separate from the React component. This makes it easier to test.

```typescript

type Article = {
  id: number;
  title: string;
  upvotes: number;
  date: string;
};

type SortOption = "upvotes" | "newest" | "oldest";

function sortArticles(
  articles: Article[],
  sortBy: SortOption
): Article[] {
  return [...articles].sort((a, b) => {
    switch (sortBy) {
      case "upvotes":
        return b.upvotes - a.upvotes || a.id - b.id;

      case "newest":
        return (
          Date.parse(b.date) - Date.parse(a.date) ||
          a.id - b.id
        );

      case "oldest":
        return (
          Date.parse(a.date) - Date.parse(b.date) ||
          a.id - b.id
        );

      default:
        return 0;
    }
  });
}

```

The `a.id - b.id` comparison provides deterministic ordering when two articles have equal upvotes or timestamps.

This assumes valid dates and numeric IDs. If API data is untrusted, validate it before sorting.

## **3. Improved React component**

```typescript

import { useMemo, useState } from "react";

type Article = {
  id: number;
  title: string;
  upvotes: number;
  date: string;
};

type SortOption = "upvotes" | "newest" | "oldest";

interface ArticlesProps {
  articles: Article[];
}

function Articles({ articles }: ArticlesProps) {
  const [sortBy, setSortBy] =
    useState<SortOption>("upvotes");

  const sortedArticles = useMemo(() => {
    return sortArticles(articles, sortBy);
  }, [articles, sortBy]);

  return (
    <section>
      <h1>Articles</h1>

      <label htmlFor="article-sort">
        Sort articles:
      </label>

      <select
        id="article-sort"
        value={sortBy}
        onChange={(event) =>
          setSortBy(event.target.value as SortOption)
        }
      >
        <option value="upvotes">Most Upvoted</option>
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
      </select>

      {sortedArticles.length === 0 ? (
        <p>No articles available.</p>
      ) : (
        <ul>
          {sortedArticles.map((article) => (
            <li key={article.id}>
              <h3>{article.title}</h3>
              <p>Upvotes: {article.upvotes}</p>
              <p>Date: {article.date}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Articles;

```

The `sortArticles` function from the previous section should be placed in the same file or imported from a utility module.

## **4. Understand useMemo properly**

A common interview question:

**Why use&#x20;**`useMemo`**&#x20;here?**

Without `useMemo`:

```javascript
const sortedArticles = sortArticles(articles, sortBy);
```

The sorting operation runs on every component render.

With `useMemo`:

```javascript
const sortedArticles = useMemo(
  () => sortArticles(articles, sortBy),
  [articles, sortBy]
);
```

React can reuse the previous result when neither dependency changes.

However, there is an important senior-level distinction:

- `useMemo` is a performance optimization, not a correctness requirement.
- For a small array, sorting without `useMemo` may be perfectly fine.
- `useMemo` does not prevent the component itself from rendering.
- If the parent creates a new `articles` array on every render, the memo recalculates.

## **5. Time complexity**

| Operation              | Complexity |
| ---------------------- | ---------- |
| Copy array             | O(n)       |
| Sorting                | O(n log n) |
| Rendering article list | O(n)       |
| Total                  | O(n log n) |

Space complexity is O(n) for the copied array, excluding implementation-specific sorting workspace and rendering costs.

## **6. Senior-level edge cases**

Consider these scenarios:

1. Two articles have the same upvote count. Which should appear first?
2. Two articles have identical dates.
3. An article has an invalid date.
4. The API returns an empty array.
5. New articles arrive while the user has selected Oldest.
6. The user changes the sort option while an API request is loading.
7. The list contains 50,000 articles. Is client-side sorting still appropriate?
8. The backend already returns sorted and paginated results. Should the frontend sort the current page again?

For large datasets, server-side sorting and pagination may be preferable. Sorting only the currently loaded page does not produce a globally sorted dataset.

## **7. Interview practice**

**Article sorting interview quiz**

8/8 revealed

**Q1. Does JavaScript sort() mutate the original array?**

Yes. Array.prototype.sort() mutates the array. Use a copy such as [...articles].sort(), or toSorted() where supported.

**Q2. Why is articles required in the useMemo dependency array?**

Because sorting depends on both articles and sortBy. If articles changes, the memoized result must be recalculated.

**Q3. Does useMemo stop a React component from re-rendering?**

No. It memoizes a calculated value. React.memo can memoize a component based on props, subject to its comparison behavior.

**Q4. What happens when two articles have the same upvotes?**

The comparator returns zero unless a tie-breaker is defined. Add a secondary comparison such as ID or date for deterministic ordering.

**Q5. Should you use useMemo for 10 articles?**

Usually unnecessary. Measure performance and add memoization only when it provides a meaningful benefit.

**Q6. How would you sort 100,000 articles?**

Consider backend sorting, pagination, and possibly list virtualization. Avoid downloading and sorting the entire dataset unnecessarily.

**Q7. What is the difference between sort() and toSorted()?**

sort() mutates the original array. toSorted() returns a new sorted array.

**Q8. Should the frontend sort data that is already sorted by the backend?**

Not necessarily. Follow the API contract. With server-side pagination, the backend should normally own global sorting.

Hide all

## **8. Final senior interview answer**

> I would keep the selected sorting option in React state and derive the sorted article list using a pure sorting utility. I would avoid mutating the original array and use `useMemo` when sorting is computationally expensive or when memoization provides measurable value.
>
> I would also handle tie-breaking, invalid data, empty states and updates to the article list. For large datasets, I would consider server-side sorting and pagination rather than sorting everything in the browser.

**Senior-level takeaway:** The sorting algorithm is straightforward. The real interview test is whether you understand immutability, derived state, memoization dependencies, deterministic ordering and when sorting belongs on the backend.
