# What Changes With Shadow DOM?

Shadow DOM creates a:

```text
Style Boundary
```

A selector outside the shadow tree cannot normally compete with selectors inside the shadow tree because they belong to different scopes. Styles are either globally scoped or scoped to a shadow tree, and selectors do not bleed between scopes.

Example:

## Main Page

```css
button {
  color: red;
}
```

---

## Shadow Component

```html
<my-button>
  #shadow-root
  <button>Save</button></my-button
>
```

```css
button {
  color: blue;
}
```

Result:

```text
Blue ✅
```

Even if the page contains:

```css
button {
  color: red !important;
}
```

the shadow-scoped button styling is isolated by the shadow boundary. Shadow DOM was specifically designed so page styles do not accidentally break component internals.

---

