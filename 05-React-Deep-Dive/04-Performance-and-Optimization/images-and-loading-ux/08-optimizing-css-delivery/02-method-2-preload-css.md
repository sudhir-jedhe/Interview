# Method 2: Preload CSS

#### Method 2: **Preload CSS**

Use `<link rel="preload">` to preload your CSS file. This allows the browser to fetch the CSS in parallel with other resources like HTML and images:

```html
<link rel="preload" href="styles.css" as="style" />
```

Once the CSS is loaded, you can apply it to the page using the `onload` event, ensuring it's applied as soon as possible.

