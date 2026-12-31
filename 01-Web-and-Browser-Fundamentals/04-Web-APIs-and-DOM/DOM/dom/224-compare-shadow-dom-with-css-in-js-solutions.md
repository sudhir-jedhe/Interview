# Compare Shadow DOM with CSS-in-JS Solutions

Examples of CSS-in-JS:

```text
Styled Components
Emotion
JSS
Linaria
```

Both Shadow DOM and CSS-in-JS aim to reduce styling conflicts, but they achieve it very differently.

---

## Architecture Comparison

| Feature                      | Shadow DOM    | CSS-in-JS                  |
| ---------------------------- | ------------- | -------------------------- |
| Style Isolation              | Browser-level | Library/build-time         |
| DOM Isolation                | ✅ Yes        | ❌ No                      |
| Query Selector Isolation     | ✅ Yes        | ❌ No                      |
| Global CSS Protection        | ✅ Yes        | ⚠️ Partial                 |
| Works Across Frameworks      | ✅ Yes        | Usually framework-specific |
| Supports Web Components      | ✅ Native     | ❌ No                      |
| Requires Runtime Library     | ❌ No         | Often Yes                  |
| Encapsulates Markup + Styles | ✅ Yes        | ❌ Styles Only             |

Shadow DOM creates a separate DOM tree with scoped styles and encapsulation boundaries, while CSS-in-JS primarily scopes styles through generated class names or runtime styling systems.

---

## CSS-in-JS Example

```jsx
const Button = styled.button`
  color: white;
  background: blue;
`;
```

Generated:

```css
.css-abc123 {
  color: white;
}
```

This avoids class-name collisions.

However:

```javascript
document.querySelector("button");
```

can still access the component because it remains part of the main DOM tree.

---

## Shadow DOM Example

```javascript
const shadow = host.attachShadow({
  mode: "open",
});
```

```html
<my-button>
  #shadow-root
  <button>Save</button></my-button
>
```

Benefits:

```text
Separate DOM Tree
Separate CSS Scope
Separate Query Scope
```

Global page styles generally do not penetrate the shadow boundary by default.

---

