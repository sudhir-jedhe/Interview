# Step 8: Paint

After layout is complete, the browser paints:

```text
Text
Border
Background
Shadow
Image
Colour
```

Example:

```css
background: blue;
border: 1px solid black;
```

The browser paints each visual element.

---

## What Triggers Repaint?

```javascript
element.style.color = "red";
```

Colour changes.

Layout remains same.

Only paint is required.

---

