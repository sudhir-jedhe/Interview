# 3. Protection From Framework CSS

Imagine:

```text
Bootstrap
Tailwind
Material UI
Legacy CSS
```

all loaded together.

---

## CSS Modules Problem

Even though classes are renamed:

```css
.btn_x123
```

global rules still apply:

```css
button {
  border: none;
}
```

```css
* {
  margin: 0;
}
```

Unexpected visual issues may occur.

---

## Shadow DOM

```html
<custom-grid></custom-grid>
```

inside:

```html
#shadow-root
```

Bootstrap styles do not automatically leak in.

Your component remains stable.

Shadow DOM provides an encapsulation barrier that prevents many global framework styles from reaching internal markup. [4](https://www.xjavascript.com/blog/can-shadow-dom-elements-inherit-css/)[2](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM)

---

