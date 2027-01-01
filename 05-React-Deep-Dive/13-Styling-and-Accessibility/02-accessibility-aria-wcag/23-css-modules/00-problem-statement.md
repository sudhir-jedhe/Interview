# How It Works

**CSS Modules** is a build-time approach that automatically scopes CSS class names locally by default. Instead of manually inventing unique class naming conventions (like BEM) to prevent global style conflicts, CSS Modules automatically generates unique class names (e.g., `Button_btn__a8f3z`) during compilation.

It is natively supported in **Vite**, **Next.js**, **Create React App**, **Gatsby**, and **Webpack** with zero additional configuration.

---

## 1. How It Works

CSS Modules relies on a file naming convention: any file ending in `.module.css` (or `.module.scss`) is treated as a scoped CSS Module rather than a global stylesheet.

### Step 1: Create a Scoped Stylesheet

```css
/* Button.module.css */
.button {
  background-color: #4f46e5;
  color: white;
  padding: 10px 20px;
  border-radius: 6px;
  border: none;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.button:hover {
  background-color: #4338ca;
}

/* Modifier class */
.danger {
  background-color: #ef4444;
}

.danger:hover {
  background-color: #dc2626;
}
```

### Step 2: Import and Apply in React

Import styles as a JavaScript object where CSS class names become keys mapping to uniquely generated class strings:

```js
// Button.tsx
import React from 'react';
import styles from './Button.module.css';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'danger';
  onClick?: () => void;
}

export function Button({ children, variant = 'primary', onClick }: ButtonProps) {
  // Combine base style with conditional modifier
  const className = `${styles.button} ${variant === 'danger' ? styles.danger : ''}`;

  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  );
}

```

---

## 2. Advanced Features

### Combining Class Names (`clsx` or `classnames`)

When dealing with multiple conditional classes, using template literals can become messy. It is standard practice to pair CSS Modules with `clsx` or `classnames`:

```bash
npm install clsx

```

```js
import clsx from "clsx";
import styles from "./Button.module.css";

export function Button({ $variant, $fullWidth, children }) {
  return (
    <button
      className={clsx(styles.button, {
        [styles.danger]: $variant === "danger",
        [styles.fullWidth]: $fullWidth,
      })}
    >
      {children}
    </button>
  );
}
```

### Composition (`composes`)

CSS Modules allows one class to inherit styles from another class within the same file or from a shared utility file:

```css
/* utilities.module.css */
.basePadding {
  padding: 12px 24px;
}

/* Button.module.css */
.button {
  composes: basePadding from "./utilities.module.css";
  border-radius: 6px;
  border: none;
}
```

### Global Escape Hatch (`:global`)

To override third-party library styles or target un-scoped elements, wrap rules in `:global`:

```css
/* Target child elements or external DOM without scoping */
.container :global(.select2-dropdown) {
  border-color: #4f46e5;
}

/* Define a truly global class from within a module */
:global(.no-scroll) {
  overflow: hidden;
}
```

---

## 3. TypeScript Integration

When importing `.module.css` in TypeScript, TS might throw an error: `Cannot find module './Button.module.css' or its corresponding type declarations`.
