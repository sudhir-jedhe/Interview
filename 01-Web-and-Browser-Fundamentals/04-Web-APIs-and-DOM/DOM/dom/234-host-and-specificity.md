# :host() and Specificity

```css
:host(.primary) {
  background: green;
}
```

Example:

```html
<my-button class="primary"></my-button>
```

The selector combines:

```text
:host
+
.primary
```

allowing state-based styling of the host element. Shadow DOM scoping APIs explicitly include `:host()` support.

---

