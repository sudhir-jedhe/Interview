# Highlight Keywords in HTML String

**55. Highlight Keywords in HTML String**

```javascript
function highlightKeywords(html, keywords) {
  const regex = new RegExp(`\\b(${keywords.join("|")})\\b`, "gi");
  return html.replace(regex, "<em>$1</em>").replace(/<\/em>(\s*)<em>/g, "$1");
}
```

