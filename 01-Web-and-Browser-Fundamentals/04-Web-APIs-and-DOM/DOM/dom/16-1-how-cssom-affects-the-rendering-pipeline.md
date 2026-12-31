# 1. How CSSOM Affects the Rendering Pipeline

CSSOM (CSS Object Model) is the browser's representation of all CSS rules.

### Rendering Pipeline

```text
HTML
  ↓
DOM Tree
  ↓
CSS
  ↓
CSSOM Tree
  ↓
DOM + CSSOM
  ↓
Render Tree
  ↓
Layout (Reflow)
  ↓
Paint
  ↓
Composite
```

### Why CSSOM Matters

The browser cannot build the Render Tree until it has:

```text
DOM
+
CSSOM
```

because it needs to know:

- Which elements are visible
- Final computed styles
- Element dimensions
- Positioning information

Example:

```html
<div class="box">Hello</div>
```

```css
.box {
  display: none;
}
```

The element:

✅ Exists in DOM

❌ Does not appear in Render Tree

because CSSOM determines that it is hidden.

---

## CSS is Render-Blocking

Example:

```html
styles.css
```

The browser pauses rendering until:

```text
CSS Downloaded
     ↓
CSS Parsed
     ↓
CSSOM Created
```

This avoids Flash Of Unstyled Content (FOUC). [1](https://persistentsystems.sharepoint.com/sites/DevPi/ResponsiveAssets/js/jquery.dataTables.min.js?web=1)

---

## Architect Insight

A large CSS file impacts:

- First Paint
- Largest Contentful Paint (LCP)
- Time to Interactive (TTI)

Common optimisations:

```text
Critical CSS
Minification
Code Splitting
CSS Modules
```

---

