# Method 1: Async CSS Loading

#### Method 1: **Async CSS Loading**

Use JavaScript to load CSS asynchronously:

```html
<link
  rel="stylesheet"
  href="styles.css"
  media="print"
  onload="this.media='all'"
/>
```

This will load the CSS in the background without blocking the rendering of the page. The `media="print"` part ensures that the CSS is initially ignored, and it’s switched to `all` once it’s loaded.

