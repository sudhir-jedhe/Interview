# Advanced Highlighting

Highlight multiple occurrences.

```tsx
function highlight(
  text: string,
  query: string
) {
  if (!query) return text;

  const regex = new RegExp(
    query,
    "gi"
  );

  const matches = [];
  let lastIndex = 0;

  text.replace(
    regex,
    (match, offset) => {
      matches.push(
        text.slice(
          lastIndex,
          offset
        )
      );

      matches.push(
        <mark key={offset}>
          {match}
        </mark>
      );

      lastIndex =
        offset + match.length;
    }
  );

  matches.push(
    text.slice(lastIndex)
  );

  return matches;
}
```

***

