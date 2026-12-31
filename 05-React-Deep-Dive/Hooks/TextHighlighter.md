# **React&#x20;**`TextHighlighter`**&#x20;Component**

**Real-world scenario:** In an application, users search for a keyword and all matching occurrences in a paragraph, table, or search result should be highlighted.

Features:

- Case-insensitive matching.
- Highlights multiple occurrences.
- Supports dynamic search keywords.
- Handles empty search values.
- Uses React elements instead of unsafe HTML injection.

## **1. Complete implementation**

```typescript

import React from "react";

interface TextHighlighterProps {
  text: string;
  search: string;
  highlightClassName?: string;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function TextHighlighter({
  text,
  search,
  highlightClassName = "highlight",
}: TextHighlighterProps) {
  if (!search.trim()) {
    return <>{text}</>;
  }

  const regex = new RegExp(
    `(${escapeRegExp(search.trim())})`,
    "gi"
  );

  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, index) =>
        regex.test(part) ? (
          <mark
            key={index}
            className={highlightClassName}
          >
            {part}
          </mark>
        ) : (
          <React.Fragment key={index}>
            {part}
          </React.Fragment>
        )
      )}
    </>
  );
}

export default TextHighlighter;

```

## **2. Usage**

```typescript
function App() {
  return (
    <div>
      <h2>Search Results</h2>

      <p>
        <TextHighlighter
          text="React is a JavaScript library. React makes UI development easier."
          search="react"
        />
      </p>
    </div>
  );
}
```

## **3. CSS**

```css
.highlight {
  background-color: yellow;
  color: black;
  font-weight: bold;
}
```

**Expected result**

Search keyword: react

React

&#x20;is a JavaScript library.&#x20;

React

&#x20;makes UI development easier.

## **4. Important interview concepts**

| Question                             | Answer                                                       |
| ------------------------------------ | ------------------------------------------------------------ |
| Why use `RegExp`?                    | To find all matching occurrences.                            |
| Why use `gi`?                        | `g` matches all occurrences; `i` ignores case.               |
| Why escape regex characters?         | To treat search input literally rather than as regex syntax. |
| Why use `split()`?                   | To separate matching and non-matching text.                  |
| Why use `map()`?                     | To render each text segment.                                 |
| Why use `<mark>`?                    | Semantic HTML for highlighted text.                          |
| Why avoid `dangerouslySetInnerHTML`? | Prevents unnecessary HTML injection and XSS risks.           |
| Why use React keys?                  | Helps React identify list elements.                          |

## **5. Test edge cases**

**Try different inputs**

Test 1: react

Test 2: SCRIPT

Test 3: $

Test 4: Empty search

Test 5: React

SEARCH: react

**React is great. React is flexible.**

Expected: All literal, case-insensitive matches are highlighted.

**Senior-level improvement:** The implementation above has one subtle issue: `RegExp.test()` with the global `g` flag maintains `lastIndex`. A safer implementation uses direct string comparison:

```typescript
const parts = text.split(regex);

return (
  <>
    {parts.map((part, index) =>
      part.toLowerCase() === search.trim().toLowerCase() ? (
        <mark key={index}>{part}</mark>
      ) : (
        <React.Fragment key={index}>
          {part}
        </React.Fragment>
      )
    )}
  </>
);
```

This avoids stateful regular-expression matching.

**Interview takeaway:** A good `TextHighlighter` demonstrates string manipulation, regular expressions, reusable components, conditional rendering, security awareness, and React list rendering.
