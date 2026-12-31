# Why are repaint and reflow expensive?

## **12. Why are repaint and reflow expensive?**

They represent different stages of browser rendering.

- **Reflow/layout:** Calculates element geometry and positions.
- **Repaint:** Updates visual appearance such as colors and shadows.
- **Composite:** Combines rendered layers into the final frame.

A layout change can trigger more downstream work.

For example:

```javascript
element.style.width = "500px";
```

This may require layout and repaint.

Whereas:

```javascript
element.style.backgroundColor = "red";
```

Usually requires repaint but not layout.

The exact rendering work depends on the browser and element.

