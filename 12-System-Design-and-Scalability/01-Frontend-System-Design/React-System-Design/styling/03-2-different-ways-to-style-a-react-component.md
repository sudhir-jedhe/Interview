# 2. Different Ways to Style a React Component

React supports many styling techniques.

Choosing the right one is a **senior architectural decision**.

Let’s cover all options in detail.

---

## 1. Global CSS

Old but still used.

Bad in large apps due to:

- Global namespace
- Conflicts
- Poor maintainability

---

## 2. CSS Modules

Scoped CSS by file.

Example:

```jsx
import styles from "./Button.module.css";

<button className={styles.primary}>Click</button>;
```

Great for:

- Localized styles
- Small/medium apps
- SSR frameworks

---

## 3. Styled Components (CSS-in-JS)

Uses tagged template literals:

```jsx
const Button = styled.button`
  background: #2563eb;
  color: white;
  padding: 8px;
`;
```

Pros:

✅ Dynamic styles

✅ Scoped

✅ Theming support

Cons:

❌ Runtime cost

❌ SSR complexity

Popular in older React apps.

---

## 4. Emotion

Similar to styled-components but faster.

```jsx
import { css } from "@emotion/react";

<button
  css={css`
    background: red;
  `}
>
  Click
</button>;
```

Used in Chakra UI internals.

---

## 5. Tailwind CSS

Utility-first CSS.

Example:

```jsx
<button className="bg-blue-500 text-white px-4 py-2 rounded-md">Click</button>
```

Pros:

✅ Extremely fast development

✅ No CSS files

✅ Consistent design

✅ Great for enterprise design systems

Used by:

- Vercel
- OpenAI
- Netflix internal tools
- Shopify
- GitHub

Most popular styling technique in modern React apps.

---

## 6. CSS Variables (Native)

Great for theming:

```css
:root {
  --primary: #2563eb;
}

.button {
  background: var(--primary);
}
```

Used in modern design systems.

---

## 7. Vanilla Extract (Zero-runtime CSS-in-JS)

Compiles to CSS at build time.

Great for:

- Enterprise
- Performance
- Type safety

Used by:

- Vercel
- Facebook
- Airbnb internal tools

---

## 8. Sass / SCSS

Still widely used for large codebases.

Great for:

- Variables
- Mixins
- Nesting
- Modularity

---

## 9. Radix UI + Compound Components

For accessibility-focused apps.

Style with:

- Tailwind
- Vanilla CSS
- CSS variables

Used by:

- Vercel
- Linear
- Notion
- ChakraUI

---

## Which Should You Use?

| Use Case          | Recommended              |
| ----------------- | ------------------------ |
| Small SPAs        | CSS Modules              |
| Modern apps       | Tailwind                 |
| Design systems    | Vanilla Extract + Tokens |
| Enterprise SaaS   | Tailwind + Design System |
| Dashboards        | Tailwind + Radix         |
| Ultra performance | Vanilla Extract          |
| Legacy apps       | Sass + CSS Modules       |

---

