# Highlight Keywords in HTML String

### 55. Highlight Keywords in HTML String

Wraps unique or overlapping keyword matches in `<em>...</em>` tags without broken nesting.

```javascript
function highlightKeywords(html, keywords) {
  const ranges = [];

  // Find all match intervals [start, end]
  for (const keyword of keywords) {
    if (!keyword) continue;
    let start = html.indexOf(keyword);
    while (start !== -1) {
      ranges.push([start, start + keyword.length]);
      start = html.indexOf(keyword, start + 1);
    }
  }

  if (ranges.length === 0) return html;

  // Sort and merge overlapping/adjacent intervals
  ranges.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

  const merged = [ranges[0]];
  for (let i = 1; i < ranges.length; i++) {
    const last = merged[merged.length - 1];
    const curr = ranges[i];

    if (curr[0] <= last[1]) {
      last[1] = Math.max(last[1], curr[1]);
    } else {
      merged.push(curr);
    }
  }

  // Construct highlighted string
  let result = '';
  let cursor = 0;

  for (const [start, end] of merged) {
    result += html.slice(cursor, start);
    result += `<em>${html.slice(start, end)}</em>`;
    cursor = end;
  }
  result += html.slice(cursor);

  return result;
}

```

---

