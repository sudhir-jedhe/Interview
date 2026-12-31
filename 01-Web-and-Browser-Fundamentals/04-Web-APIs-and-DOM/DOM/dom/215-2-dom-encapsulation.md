# 2. DOM Encapsulation

CSS Modules only affect CSS.

They do NOT hide DOM structure.

---

## CSS Modules

Anyone can do:

```javascript
document.querySelector(".button_x7a92");
```

and manipulate your component.

---

## Shadow DOM

```html
my-component #shadow-root
```

Internal structure is separated from the page DOM.

Shadow DOM was specifically designed so page code cannot accidentally break a reusable component’s internal implementation. [2](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM)

---

