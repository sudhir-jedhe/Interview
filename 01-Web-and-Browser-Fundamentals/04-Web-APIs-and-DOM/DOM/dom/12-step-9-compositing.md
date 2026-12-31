# Step 9: Compositing

Modern browsers use multiple layers.

Example:

```css
transform: translateX()
opacity
position: fixed
```

can create separate compositor layers.

```text
Layer 1
Layer 2
Layer 3
```

The GPU combines them.

This stage is called:

```text
Compositing
```

---

# Step 10: Pixels on Screen

After compositing:

```text
GPU
 ↓
Screen Buffer
 ↓
Pixels Displayed
```

User finally sees:

```html
Hello World
```

on screen.

---

