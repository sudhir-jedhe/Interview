# ::slotted()

Used for projected content.

```html
<my-card>
  <h1>Hello</h1>
</my-card>
```

Shadow DOM:

```css
::slotted(h1) {
  color: red;
}
```

Shadow DOM exposes `::slotted()` specifically for styling slotted content.

---

