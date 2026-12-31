# How Would You Optimize Repaints?

Prefer:

```css
transform
opacity
```

instead of:

```css
top
left
width
height
```

because transform/opacity are often handled by compositor layers and may avoid layout work. Modern browsers use compositor layers and GPU-assisted compositing to optimise rendering. [1](https://persistentsystems.sharepoint.com/sites/DevPi/ResponsiveAssets/js/jquery.dataTables.min.js?web=1)[2](https://persistentsystems.sharepoint.com/sites/CBox_QE/ResponsiveAssets/JS/jquery.dataTables.min.js?web=1)

---

