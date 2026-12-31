# Example

## CSS Modules

```jsx
import styles from "./Button.module.css";

<button className={styles.button}>Save</button>;
```

Provides:

✅ Unique class names

But:

❌ DOM visible

❌ Styles may leak in

❌ Global selectors still apply

---

## Shadow DOM

```javascript
const shadow = host.attachShadow({
  mode: "open",
});
```

```html
#shadow-root <button>Save</button>
```

Provides:

✅ CSS isolation

✅ DOM isolation

✅ Selector isolation

✅ Reusable component boundary

---

