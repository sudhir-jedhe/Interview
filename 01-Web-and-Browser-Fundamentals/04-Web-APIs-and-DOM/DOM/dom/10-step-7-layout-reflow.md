# Step 7: Layout (Reflow)

Now the browser calculates:

```text
Position
Width
Height
Margins
Coordinates
```

Example:

```css
width: 300px;
height: 100px;
```

Browser computes:

```text
x = 10
y = 20
width = 300
height = 100
```

This process is called:

```text
Layout
or
Reflow
```

---

## What Triggers Reflow?

```javascript
element.style.width = "500px";
```

```javascript
element.classList.add("active");
```

```javascript
window.resize();
```

These require recalculating positions of elements.

---

