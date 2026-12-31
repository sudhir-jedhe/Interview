# 5. Third-Party Widget Safety

Imagine shipping:

```text
Date Picker
Chat Widget
Analytics Widget
Payment Widget
```

to be embedded on any website.

---

## CSS Modules

Customer CSS may still break the widget.

```css
input {
  display: none;
}
```

could affect internal elements.

---

## Shadow DOM

The widget remains isolated regardless of page CSS.

This is one of the primary reasons Web Components rely on Shadow DOM. [2](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM)[5](https://javascript.plainenglish.io/inside-shadow-dom-encapsulation-styling-and-modern-patterns-213223f9fd2d)

---

