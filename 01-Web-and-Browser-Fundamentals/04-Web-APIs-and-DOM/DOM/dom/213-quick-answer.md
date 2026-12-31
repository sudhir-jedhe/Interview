# Quick Answer

## CSS Modules Solve

✅ Class name collisions

```css
.button
```

becomes:

```css
.button_x7a92
```

at build time.

---

## Shadow DOM Solves

✅ Class collisions

✅ Style leakage

✅ DOM encapsulation

✅ Query selector isolation

✅ Framework independence

✅ True component boundaries

✅ Third-party CSS protection

Shadow DOM creates a separate DOM tree with scoped styles that do not bleed across boundaries. External styles generally do not affect elements inside the shadow tree, and styles inside do not leak out. [1](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scoping)[2](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM)

---

