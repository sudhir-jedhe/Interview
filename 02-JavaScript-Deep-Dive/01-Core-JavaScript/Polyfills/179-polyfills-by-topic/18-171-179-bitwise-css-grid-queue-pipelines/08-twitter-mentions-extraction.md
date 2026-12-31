# Twitter Mentions Extraction

**178. Twitter Mentions Extraction**

```javascript
function extractMentions(text) {
  const matches = text.match(/(^|\s)@([a-zA-Z0-9_]{1,15})(?=\b|$)/g) || [];
  return matches.map((m) => m.trim().slice(1));
}
```

