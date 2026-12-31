# 6. Use Roving Tabindex for Complex Widgets

Instead of:

```html
tabindex="0" tabindex="0" tabindex="0"
```

Use:

```html
tabindex="0" tabindex="-1" tabindex="-1"
```

and move focus using arrow keys.

Common for:

```text
Tabs
Menus
Grid Navigation
Tree Views
```

---

