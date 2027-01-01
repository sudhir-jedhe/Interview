# Approach 1: Conditional class names

### **Approach 1: Conditional class names**

`Button.module.css`

```css
.button {
  padding: 10px 20px;
  border-radius: 5px;
}

.primary {
  background-color: blue;
  color: white;
}

.secondary {
  background-color: gray;
  color: white;
}
```

`Button.jsx`

```js
import styles from "./Button.module.css";

function Button({ variant }) {
  return (
    <button
      className={`${styles.button} ${
        variant === "primary" ? styles.primary : styles.secondary
      }`}
    >
      Submit
    </button>
  );
}
```
