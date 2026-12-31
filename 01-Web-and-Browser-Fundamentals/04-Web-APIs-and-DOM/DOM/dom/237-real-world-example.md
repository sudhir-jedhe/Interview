# Real-World Example

## CSS Modules

```css
.btn_x7af3
```

avoids naming collisions.

But global rules still affect components:

```css
button {
  font-size: 24px;
}
```

may impact your button.

---

## Shadow DOM

```html
<my-button>
  #shadow-root
  <button></button
></my-button>
```

Global rules generally cannot style the internal button because of the shadow boundary.

---

