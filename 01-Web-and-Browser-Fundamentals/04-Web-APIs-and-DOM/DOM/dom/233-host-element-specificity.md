# Host Element Specificity

The host element sits on the boundary.

```html
<my-card></my-card>
```

Inside Shadow DOM:

```css
:host {
  display: block;
}
```

Shadow DOM provides dedicated selectors such as `:host` for styling the host element from within the shadow tree.

---

## Example

```css
:host {
  color: blue;
}
```

This styles:

```html
<my-card></my-card>
```

itself.

Specificity is similar to a pseudo-class selector.

---

