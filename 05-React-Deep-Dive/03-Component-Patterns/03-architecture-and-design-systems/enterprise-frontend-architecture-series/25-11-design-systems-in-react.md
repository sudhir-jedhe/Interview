# **11. Design Systems in React**

A Design System is a collection of reusable UI components, design rules, tokens, documentation, and interaction guidelines.

It helps multiple teams build consistent user interfaces.

Examples include:

- Material Design
- Fluent Design System
- Ant Design
- Carbon Design System

## **11.1 Why do enterprises need a Design System?**

Imagine five teams building different modules of a banking application.

Without a design system:

- Different button styles.
- Different colors.
- Different spacing.
- Different modal behavior.
- Different form validation patterns.
- Inconsistent accessibility.

With a design system, all teams use shared components and visual guidelines.

[Design System Implementation: A Step-By-Step Guide | Figma](https://images.openai.com/static-rsc-4/iNdl2CHexl2rhUEPeh-g6EUoHY_vnQo96UlSzFGBVAcwdFYBAFdGJuzYDiadTyGqgd0nm5P_ADQP2u158zm5cJzpK2gCrVAmIyPSgd-fy9xI0tQ3tEx-LtVnZbPSgOnTadYgXlJfak-Cfj12jkxFdy4_lpTFg71xYtBxDPaCdAg?purpose=inline)

[figma.com](https://www.figma.com/resource-library/design-system-implementation/?utm_source=chatgpt.com)

## **11.2 Main Design System Layers**

**Design Tokens**

Colors, typography, spacing, borders, shadows

**Base Components**

Button, Input, Checkbox, Select, Badge

**Composite Components**

Search Form, Data Table, Date Range Picker, Dialog

**Application Features**

Dashboard, Payments, Accounts, Reports

## **11.3 Design Tokens**

Design tokens store reusable design values.

Example:

```css
:root {
  /* Colors */
  --color-primary: #155eef;
  --color-success: #12b76a;
  --color-danger: #f04438;

  /* Spacing */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;

  /* Typography */
  --font-family: Arial, sans-serif;
  --font-size-sm: 14px;
  --font-size-md: 16px;
  --font-size-lg: 24px;

  /* Borders */
  --border-radius: 8px;
}
```

Usage:

```css
.primary-button {
  background: var(--color-primary);
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--border-radius);
  font-family: var(--font-family);
}
```

## **11.4 Reusable Design System Components**

Button:

```jsx
function Button({
  variant = "primary",
  children,
  disabled = false,
  ...props
}) {
  return (
    <button
      className={`button button--${variant}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
```

Usage:

```html
<Button variant="primary">
  Save
</Button>

<Button variant="danger">
  Delete
</Button>

<Button variant="secondary">
  Cancel
</Button>
```

A real design-system component should also provide accessible focus styles, disabled behavior, consistent sizing, loading states where applicable, and a documented API.

## **11.5 Storybook**

Storybook is a tool for developing, documenting, and testing UI components independently.

Example stories:

```js
import Button from "./Button";

export default {
  title: "Components/Button",
  component: Button
};

export const Primary = {
  args: {
    variant: "primary",
    children: "Save"
  }
};

export const Danger = {
  args: {
    variant: "danger",
    children: "Delete"
  }
};
```

Storybook helps teams:

- Preview components.
- Document component APIs.
- Test visual variations.
- Review UI changes.
- Maintain component consistency.

## **11.6 Design System vs Component Library**

| Design System                     | Component Library                  |
| --------------------------------- | ---------------------------------- |
| Broader design language           | Reusable UI code                   |
| Includes design tokens            | Includes components                |
| Includes accessibility guidelines | May include accessibility behavior |
| Includes usage documentation      | Documents component APIs           |
| Defines visual consistency        | Implements UI functionality        |

A component library can be part of a design system, but the two are not the same thing.

