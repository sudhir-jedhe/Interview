# 1. True CSS Isolation

---

## CSS Modules

### Component

```css
.title {
  color: red;
}
```

Generated:

```css
.title_a123
```

This prevents naming collisions.

---

But global CSS still affects elements.

Example:

```css
div {
  font-size: 50px;
}
```

or

```css
* {
  box-sizing: border-box;
}
```

may still impact your component.

CSS Modules only scope class names—they do not create a browser-level boundary. [3](https://bing.com/search?q=Shadow+DOM+vs+CSS+Modules+encapsulation)

---

## Shadow DOM

```html
<my-button>
  #shadow-root
  <button></button
></my-button>
```

Global styles cannot penetrate the shadow boundary by default.

```css
button {
  color: red;
}
```

outside the component does not affect:

```html
#shadow-root button
```

inside the component. [1](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scoping)[2](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM)

---

