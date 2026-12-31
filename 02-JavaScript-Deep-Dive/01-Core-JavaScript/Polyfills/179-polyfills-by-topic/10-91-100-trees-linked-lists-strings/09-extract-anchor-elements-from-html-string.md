# Extract Anchor Elements from HTML String

**99. Extract Anchor Elements from HTML String**

```javascript
function extractAnchors(html) {
  return html.match(/<a\b[^>]*>(.*?)<\/a>/gi) || [];
}
```

