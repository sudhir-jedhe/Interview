# Extract HTML Tags

### 99. Extract HTML Tags

Extracts all valid HTML tag names in order of appearance in the markup string.

```javascript
function extractTags(html) {
  const matches = html.matchAll(/<\/?([a-zA-Z0-9]+)[^>]*>/g);
  const tags = [];

  for (const match of matches) {
    tags.push(match[1]);
  }

  return tags;
}

```

---

