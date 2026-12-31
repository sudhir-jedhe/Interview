# **React Design System and Component Library Architecture**

**Topics:** Reusable Components, Design Tokens, Storybook, Theming, CSS Architecture, Accessibility, Component Versioning, and Building Enterprise UI Libraries.

A Design System is an important part of enterprise React development. It provides a consistent way to build, maintain, test, and distribute UI components across multiple applications and development teams.

Consider a banking organization with several applications:

- Customer banking portal.
- Wealth management portal.
- Insurance portal.
- Internal employee dashboard.
- Admin application.
- Mobile-responsive customer portal.

Without a shared design system, each team may independently implement buttons, forms, modals, tables, dropdowns, and layouts.

This creates inconsistent UI, duplicated code, accessibility issues, and expensive maintenance.

A centralized design system solves this problem.

## **1. What is a Design System?**

A **Design System** is a collection of reusable UI components, design tokens, visual guidelines, accessibility standards, and development practices used to maintain consistency across applications.

For example:

[Browse thousands of Fintech Dashboard images for design inspiration | Dribbble](https://images.openai.com/static-rsc-4/0-9zw4IzPWXWZ3mcDfWzDVuhypJLS0xUXU4XZI0cZcCdiYJQIs30QVw6bBqKejbG2j6uhTxIk6AeYzZzMOrl7MyAr9D0ZVqseFWZ8ULVULRlhfLUX8tzRJw0GEGA9whzeCylNsKO8C5MF8z91VCthyIF90fgd1Gtfsdd4oqgi4k?purpose=inline)

**Application A**

Customer banking portal

[Advisor Services](https://images.openai.com/static-rsc-4/HYjWl9vqUxehh49uZS_psO70WCXWGY7MqVEcYTnthYwVDqqEOBvNEsRj--UaM_5qCl_1Bys0Iuo5vNuZ1lTDvwL6X6ih2Y3ukOWiIUCubIZT6GOMnOZnHHyBjf7E9mtD1ZvooOMzCFvD8cHklSxKNqOxiUNlsJuLcJmjc5XN0kE?purpose=inline)

**Application B**

Wealth management portal

Both applications should share:

- Button styles.
- Typography.
- Color palettes.
- Form controls.
- Modal behavior.
- Navigation patterns.
- Spacing rules.
- Accessibility standards.

The applications can have different business features while sharing a common visual language.

### **What does a Design System contain?**

| Layer              | Responsibility                       |
| ------------------ | ------------------------------------ |
| Design tokens      | Colors, spacing, typography, shadows |
| UI components      | Buttons, inputs, cards, tables       |
| Component patterns | Forms, navigation, dialogs           |
| Layout system      | Grid, containers, responsive layouts |
| Theming            | Light, dark, brand-specific themes   |
| Accessibility      | Keyboard navigation, ARIA, contrast  |
| Documentation      | Component usage and guidelines       |
| Testing            | Unit, visual, accessibility testing  |
| Distribution       | Versioned component packages         |

**Interview answer:** A design system is more than a component library. It combines reusable components, design tokens, standards, documentation, and governance to provide a consistent user experience across applications.

## **2. Design System vs Component Library vs UI Framework**

These terms are related but not identical.

| Design System                                 | Component Library                  | UI Framework                                 |
| --------------------------------------------- | ---------------------------------- | -------------------------------------------- |
| Complete design and implementation guidelines | Reusable UI components             | Broader UI development solution              |
| Includes design tokens and standards          | Primarily reusable components      | May include components, layout and utilities |
| Includes accessibility guidelines             | Implements component accessibility | Depends on framework                         |
| Includes documentation and governance         | Includes component documentation   | Includes framework conventions               |

Examples:

- Material Design.
- IBM Carbon Design System.
- Fluent UI.
- Ant Design.

A company can create its own design system using React components, CSS variables, Storybook, and shared packages.

## **3. What are reusable React components?**

Reusable components are independent UI building blocks that can be used across multiple pages and features.

For example:

```text
Application
│
├── Dashboard
│   ├── Button
│   ├── Card
│   └── DataTable
│
├── Payments
│   ├── Button
│   ├── Input
│   ├── Dropdown
│   └── Modal
│
└── Accounts
    ├── Button
    ├── Card
    └── DataTable
```

Instead of implementing the same button in three places, create one shared Button component.

### **Example: Basic Button component**

```jsx
// Button.jsx

function Button({
  children,
  variant = "primary",
  size = "medium",
  disabled = false,
  type = "button",
  onClick
}) {
  return (
    <button
      type={type}
      className={`button button--${variant} button--${size}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
```

Usage:

```jsx
import Button from "./Button";

function PaymentPage() {
  return (
    <>
      <Button variant="primary">
        Make Payment
      </Button>

      <Button variant="secondary">
        Cancel
      </Button>

      <Button variant="danger">
        Delete Beneficiary
      </Button>
    </>
  );
}
```

### **CSS**

```css
.button {
  border: 0;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
}

.button--primary {
  background: #155eef;
  color: white;
}

.button--secondary {
  background: #e5e7eb;
  color: #111827;
}

.button--danger {
  background: #dc2626;
  color: white;
}

.button--small {
  padding: 6px 12px;
}

.button--medium {
  padding: 10px 18px;
}

.button:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
```

This provides consistency and avoids repeating button implementations.

### **Senior-level improvement**

A production Button should also consider:

- Keyboard accessibility.
- Focus-visible styles.
- Loading state.
- Icon support.
- Ref forwarding where needed.
- Design token integration.
- Correct HTML button semantics.
- TypeScript prop definitions.
- Avoiding unnecessary props that make the component difficult to maintain.

A reusable component should expose a clear, stable API rather than trying to support every imaginable customization.

## **4. Design Tokens**

Design tokens are reusable variables that store the visual values of a design system.

Instead of hardcoding colors, spacing, font sizes, border radii, and shadows throughout the application, define them centrally.

### **Without design tokens**

```css
.primary-button {
  background: #155eef;
}

.primary-link {
  color: #155eef;
}

.primary-badge {
  background: #155eef;
}
```

If the brand color changes, developers must update multiple CSS files.

### **With design tokens**

```text
:root {
  /* Colors */
  --color-primary: #155eef;
  --color-secondary: #475467;
  --color-success: #039855;
  --color-danger: #d92d20;

  /* Typography */
  --font-family: Inter, Arial, sans-serif;
  --font-size-sm: 14px;
  --font-size-md: 16px;
  --font-size-lg: 20px;

  /* Spacing */
  --spacing-1: 4px;
  --spacing-2: 8px;
  --spacing-3: 12px;
  --spacing-4: 16px;
  --spacing-6: 24px;

  /* Borders */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;

  /* Shadows */
  --shadow-sm: 0 1px 2px rgb(16 24 40 / 8%);
  --shadow-md: 0 4px 8px rgb(16 24 40 / 12%);
}
```

Use tokens inside components:

```css
.button {
  background: var(--color-primary);
  color: white;
  padding: var(--spacing-2) var(--spacing-4);
  border-radius: var(--radius-md);
  font-family: var(--font-family);
}
```

### **Token categories**

| Token category | Examples                               |
| -------------- | -------------------------------------- |
| Color          | Primary, secondary, success, danger    |
| Typography     | Font family, size, weight, line height |
| Spacing        | 4px, 8px, 16px, 24px                   |
| Border         | Width, radius, color                   |
| Shadow         | Small, medium, large                   |
| Layout         | Container width, breakpoints           |
| Motion         | Duration, easing                       |
| Z-index        | Modal, dropdown, tooltip               |

### **Semantic tokens vs primitive tokens**

A mature design system should distinguish primitive tokens from semantic tokens.

**Primitive tokens** represent raw design values:

```text
:root {
  --blue-600: #155eef;
  --gray-900: #101828;
  --red-600: #d92d20;
}
```

**Semantic tokens** represent the purpose of a value:

```text
:root {
  --color-action-primary: var(--blue-600);
  --color-text-primary: var(--gray-900);
  --color-feedback-error: var(--red-600);
}
```

Why is this important?

Suppose the company changes its primary brand color. You can update the primitive value without changing every component.

Even better, semantic tokens allow the same component to adapt to different themes.

## **5. Theming architecture**

Theming allows an application to change its visual appearance without changing component implementation.

Common themes include:

- Light theme.
- Dark theme.
- Brand-specific theme.
- High-contrast theme.

### **Example: Light and dark themes**

```css
:root,
[data-theme="light"] {
  --color-background: #ffffff;
  --color-surface: #f9fafb;
  --color-text: #101828;
  --color-border: #d0d5dd;
}

[data-theme="dark"] {
  --color-background: #101828;
  --color-surface: #1d2939;
  --color-text: #ffffff;
  --color-border: #475467;
}
```

Use tokens:

```css
body {
  background: var(--color-background);
  color: var(--color-text);
}

.card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
}
```

### **React theme provider**

```jsx
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(current =>
      current === "light" ? "dark" : "light"
    );
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
```

Usage:

```jsx
function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button onClick={toggleTheme}>
      Switch to {theme === "light" ? "dark" : "light"}
    </button>
  );
}
```

Wrap the application:

```jsx
import { ThemeProvider } from "./ThemeProvider";

function App() {
  return (
    <ThemeProvider>
      <Dashboard />
    </ThemeProvider>
  );
}
```

### **Enterprise theming considerations**

1. Use semantic design tokens.
2. Keep component styles independent of specific themes.
3. Support system preferences using `prefers-color-scheme` where appropriate.
4. Persist user theme preferences.
5. Prevent a visible theme flash during initial page load.
6. Test color contrast in every theme.
7. Support high-contrast and forced-colors environments.

**Important:** Theme context is useful for sharing theme state, but CSS custom properties should do most of the visual work. This avoids forcing every component to calculate its own colors.

## **6. CSS architecture for enterprise React**

CSS architecture defines how styles are organized, reused, isolated, and maintained across an application.

Common approaches include:

| Approach          | Description                          |
| ----------------- | ------------------------------------ |
| Global CSS        | Shared styles across the application |
| CSS Modules       | Locally scoped CSS                   |
| Sass/SCSS         | CSS preprocessing and organization   |
| Styled Components | CSS-in-JS using component styling    |
| Emotion           | CSS-in-JS library                    |
| Tailwind CSS      | Utility-first CSS framework          |
| Vanilla Extract   | Type-safe, build-time CSS            |

### **A. Global CSS**

```css
body {
  margin: 0;
  font-family: Arial, sans-serif;
}

button {
  cursor: pointer;
}
```

Useful for global resets, typography defaults, and CSS variables.

Problem: global class names can conflict as the application grows.

### **B. CSS Modules**

CSS Modules scope class names locally to a component.

Folder:

```text
Button/
├── Button.jsx
└── Button.module.css
```

CSS:

```css
/* Button.module.css */

.button {
  padding: 10px 16px;
  border-radius: 8px;
  background: #155eef;
  color: white;
}
```

React:

```jsx
import styles from "./Button.module.css";

function Button({ children }) {
  return (
    <button className={styles.button}>
      {children}
    </button>
  );
}
```

Benefits:

- Reduced class-name collisions.
- Component-level style ownership.
- Easier refactoring.
- Works well with feature-based architecture.

### **C. Styled Components**

Styled Components allows writing CSS alongside React component definitions.

Install:

```bash
npm install styled-components
```

Example:

```jsx
import styled from "styled-components";

const Button = styled.button`
  padding: 10px 16px;
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  border: none;
`;

function PaymentPage() {
  return <Button>Make Payment</Button>;
}
```

Benefits:

- Component-based styling.
- Dynamic styles.
- Theme integration.
- Scoped component styles.

Consider runtime and bundle-size implications, server rendering requirements, and your library's build strategy before choosing CSS-in-JS.

### **D. Tailwind CSS**

Tailwind uses utility classes directly in JSX.

```jsx
function Button() {
  return (
    <button className="rounded-lg bg-blue-600 px-4 py-2 text-white">
      Submit
    </button>
  );
}
```

Benefits:

- Fast development.
- Consistent utility values.
- Less custom CSS.
- Design-token integration.

Potential drawback: large JSX class strings can become difficult to manage without conventions and reusable components.

### **Which CSS architecture should an enterprise choose?**

There is no universal winner.

For a shared component library, CSS Modules or a carefully designed CSS-variable architecture can provide good encapsulation. Tailwind can also work well if the library and consuming applications share its build and token conventions.

The important requirement is consistency, maintainability, accessibility, and predictable integration.

## **7. Component composition and reusable patterns**

A common mistake is building one component with too many conditional props.

For example:

```html
<Button
  primary
  secondary
  danger
  rounded
  outlined
  loading
  icon
  fullWidth
/>
```

This can become difficult to maintain, especially when multiple flags conflict.

Prefer a clear component API.

```html
<Button variant="primary" size="large">
  Submit
</Button>
```

### **Compound components**

Compound components allow related components to share state and behavior.

Example: Tabs.

```jsx
<Tabs defaultValue="accounts">
  <Tabs.List>
    <Tabs.Trigger value="accounts">
      Accounts
    </Tabs.Trigger>

    <Tabs.Trigger value="transactions">
      Transactions
    </Tabs.Trigger>
  </Tabs.List>

  <Tabs.Content value="accounts">
    Account information
  </Tabs.Content>

  <Tabs.Content value="transactions">
    Transaction history
  </Tabs.Content>
</Tabs>
```

The parent component manages active tab state and shares it with child components using Context.

Benefits:

- Flexible composition.
- Clear component relationships.
- Less prop drilling.
- Consistent behavior.

A production Tabs component must also implement keyboard navigation, focus management, appropriate ARIA attributes, and controlled/uncontrolled modes.

### **Component API design principles**

- Prefer explicit variants.
- Keep props predictable.
- Provide sensible defaults.
- Support composition through children.
- Avoid business-specific logic in shared components.
- Keep accessibility behavior built in.
- Avoid exposing internal implementation details.

## **8. Storybook architecture**

Storybook is a development environment for building, documenting, testing, and reviewing UI components independently from the main application.

Instead of navigating through the entire banking application to test a button, developers can open Storybook and view different button states.

### **Why use Storybook?**

Suppose your shared Button component supports:

- Primary.
- Secondary.
- Danger.
- Small.
- Medium.
- Large.
- Disabled.
- Loading.

Storybook provides a separate example for each state.

[How to build connected components in Storybook](https://images.openai.com/static-rsc-4/IU89hBhXcJX7SytMxLMocMH9GQKurIhrsd6GxgXA7y0sLUOum7p3QlzMLMAkz3Ue6ZdUA1inpCuoegV2OtwHcCLyHun_zZE_3Sw3TOIB-JIX0V6ZYSn80voNSDQbc8G-1y0_S-KkshstVJ29Txr_6UASgbY_W87wjxnZOQie9LI?purpose=inline)

[How we develop the Apify platform locally](https://images.openai.com/static-rsc-4/zBrzfertsr9X002NHjLjtrgTtbIJCXCcNPX0yzIDryDzCgE2zkk_rsrSgfd37dq2xSbgLanHoW2Byj-PT9MRJvHBn-eTTEEtzvGq2DGyMlhYrGE5dEOaPxCOUbXO_AZCsR7WJo2uxdeKb3rhU_CXydTnlh7OdeF760nj8EJzdo4?purpose=inline)

[How to test UIs with Storybook | Storybook docs](https://images.openai.com/static-rsc-4/n_zXgc2syCR6DJs-qcornkGBDBfL_kosGJD4VYulbpMrgXdTsZFKSz5fet3LmY38uFLHTWMRb-ohOgc6CrYtngps5ss_wH0D9iYI9XJJZX0nxFTbGGP1M5Rs9FGAZ8WldBXYwv8HhbLLYZGiE3A6mXocbueXDnLIv4VbM-nQcOs?purpose=inline)

[How to document design system components](https://images.openai.com/static-rsc-4/Av4LS3u7ahB7GyaPw7YNeyr8HRs-e27B-MpQ3_oyTDSvTswVEuyTM0Zp_DQ35hojAAy8ayUXwW0fQs_2pfAxL631aoO3u2x7YXChLPEKByBdgxw2fmIxlK5n3y0DbvRtfZQDNMc_gNQ_tAyaMM08XGqwu3hCkfBLeRefkdWdVec?purpose=inline)

13

### **Install Storybook**

For an existing supported React project, initialize it using:

```bash
npx storybook@latest init
```

This creates the configuration and example stories appropriate for the project.

Start Storybook:

```bash
npm run storybook
```

Build a static Storybook site:

```bash
npm run build-storybook
```

### **Create a Button story**

`Button.stories.jsx`

```js
import Button from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,

  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "danger"]
    },

    size: {
      control: "select",
      options: ["small", "medium", "large"]
    }
  }
};

export default meta;

export const Primary = {
  args: {
    variant: "primary",
    size: "medium",
    children: "Submit"
  }
};

export const Secondary = {
  args: {
    variant: "secondary",
    children: "Cancel"
  }
};

export const Danger = {
  args: {
    variant: "danger",
    children: "Delete"
  }
};

export const Disabled = {
  args: {
    variant: "primary",
    disabled: true,
    children: "Submit"
  }
};
```

### **What are stories?**

A story represents a particular state or use case of a component.

For example:

```text
Button
│
├── Primary
├── Secondary
├── Danger
├── Disabled
├── Loading
└── WithIcon
```

### **Storybook features**

| Feature             | Purpose                              |
| ------------------- | ------------------------------------ |
| Stories             | Show component states                |
| Controls            | Change component props interactively |
| Docs                | Document component usage             |
| Actions             | Inspect component events             |
| Accessibility addon | Identify accessibility issues        |
| Visual testing      | Detect UI changes                    |
| Test integration    | Run component interaction tests      |

### **Storybook for enterprise teams**

A shared component library can publish Storybook documentation so that all product teams can understand:

- Available components.
- Required props.
- Component variants.
- Design guidelines.
- Accessibility behavior.
- Usage examples.
- Deprecated APIs.

**Senior interview point:** Storybook is not just a UI preview tool. It provides an isolated component development and documentation environment that supports collaboration between developers, designers, QA engineers, and product teams.

## **9. Accessibility in a design system**

Accessibility should be part of the shared component architecture, not something added separately by every feature team.

A design system should provide components that work with:

- Keyboard navigation.
- Screen readers.
- Focus management.
- Appropriate semantic HTML.
- ARIA attributes where needed.
- Color contrast.
- Zoom and text resizing.
- Reduced motion preferences.

### **A. Use semantic HTML**

Incorrect:

```jsx
<div onClick={handleSubmit}>
  Submit
</div>
```

Better:

```jsx
<button type="button" onClick={handleSubmit}>
  Submit
</button>
```

A native button already supports keyboard interaction and button semantics.

### **B. Accessible form components**

```jsx
function TextInput({
  label,
  id,
  error,
  ...props
}) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id}>
        {label}
      </label>

      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />

      {error && (
        <p id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
```

Usage:

```jsx
<TextInput
  id="accountNumber"
  label="Account Number"
  error="Account number is required"
/>
```

The error message is associated with the input, helping assistive technologies communicate the validation state.

### **C. Accessible modal component**

A modal dialog should support:

1. An accessible name.
2. Focus moving into the dialog when opened.
3. Keyboard navigation within the dialog.
4. Escape-key behavior when appropriate.
5. Focus restoration when closed.
6. Background interaction being prevented while modal is active.
7. Correct dialog semantics.

Prefer a well-tested dialog primitive rather than implementing all modal behavior from scratch.

### **D. Color contrast**

Text should have sufficient contrast against its background.

WCAG 2.2 AA generally requires:

| Content                             | Minimum contrast ratio |
| ----------------------------------- | ---------------------- |
| Normal text                         | 4.5:1                  |
| Large text                          | 3:1                    |
| UI components and graphical objects | 3:1                    |

Do not communicate status through color alone.

For example, an error message should include text or an icon with an accessible label, not only a red border.

### **E. Keyboard support**

A good component library should support:

- Tab and Shift+Tab.
- Enter and Space for buttons.
- Arrow keys where required by a widget's interaction pattern.
- Escape for dismissible overlays.
- Visible focus indicators.

### **F. Accessibility testing**

Tools and approaches:

- Storybook accessibility addon.
- `jest-axe` or `axe-core`.
- Playwright accessibility checks.
- Keyboard-only manual testing.
- Screen-reader testing.

A useful principle is to make the accessible behavior the default behavior of the shared component.

## **10. Component library folder architecture**

An enterprise component library should be organized around reusable UI components rather than business features.

Example:

```text
enterprise-ui/
│
├── src/
│   │
│   ├── components/
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.module.css
│   │   │   ├── Button.stories.tsx
│   │   │   ├── Button.test.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── Input/
│   │   ├── Select/
│   │   ├── Checkbox/
│   │   ├── Radio/
│   │   ├── Modal/
│   │   ├── Tooltip/
│   │   ├── Dropdown/
│   │   ├── Card/
│   │   ├── Table/
│   │   └── Tabs/
│   │
│   ├── tokens/
│   │   ├── colors.css
│   │   ├── spacing.css
│   │   ├── typography.css
│   │   └── themes.css
│   │
│   ├── hooks/
│   ├── utilities/
│   ├── types/
│   └── index.ts
│
├── .storybook/
├── tests/
├── package.json
├── tsconfig.json
└── vite.config.ts
```

### **Component-level structure**

For each component:

| File                 | Purpose                    |
| -------------------- | -------------------------- |
| `Button.tsx`         | Component implementation   |
| `Button.module.css`  | Component styling          |
| `Button.stories.tsx` | Storybook documentation    |
| `Button.test.tsx`    | Unit and interaction tests |
| `index.ts`           | Public export              |

### **Public API**

`src/components/Button/index.ts`

```text
export { Button } from "./Button";

export type {
  ButtonProps
} from "./Button";
```

Root `src/index.ts`:

```bash
export { Button } from "./components/Button";
export { Input } from "./components/Input";
export { Modal } from "./components/Modal";
export { Card } from "./components/Card";
```

Consumers can import:

```text
import {
  Button,
  Input,
  Modal
} from "@company/ui";
```

Avoid making consumers import internal implementation paths such as:

```js
import Button from "@company/ui/src/components/Button/Button";
```

Public exports allow you to reorganize internal files without breaking consumers.

## **11. Building an enterprise React UI library**

A component library is a separately maintained package that can be installed by multiple React applications.

For example:

```text
Banking Organization
│
├── customer-portal
├── wealth-portal
├── insurance-portal
├── admin-portal
│
└── enterprise-ui
    ├── Button
    ├── Input
    ├── Modal
    ├── Table
    ├── Card
    └── Design Tokens
```

Each application consumes the same package.

### **Step 1: Create the project**

A React component library can use Vite's library build mode.

Example starting point:

```bash
npm create vite@latest enterprise-ui -- --template react-ts
```

Install required dependencies:

```bash
npm install
```

### **Step 2: Configure library build**

`vite.config.ts`

```js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  build: {
    lib: {
      entry: "src/index.ts",
      formats: ["es", "cjs"],
      fileName: (format) => `index.${format}.js`
    },

    rollupOptions: {
      external: ["react", "react-dom"],

      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM"
        }
      }
    }
  }
});
```

This is a starting configuration. A production package also needs correct type declaration generation, CSS asset handling, package export mappings, and a deliberate ESM/CJS compatibility strategy.

### **Step 3: Configure package.json**

```json
{
  "name": "@company/ui",
  "version": "1.0.0",
  "type": "module",
  "files": ["dist"],
  "main": "./dist/index.cjs.js",
  "module": "./dist/index.es.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.es.js",
      "require": "./dist/index.cjs.js"
    }
  },
  "peerDependencies": {
    "react": "^18.0.0 || ^19.0.0",
    "react-dom": "^18.0.0 || ^19.0.0"
  }
}
```

The filenames must match the actual build outputs. Also configure TypeScript declaration generation and ensure the CSS distribution is included and documented.

### **Why use peerDependencies?**

React is normally a peer dependency of a reusable React component library.

This helps avoid bundling a separate React runtime into the UI package, which can cause problems such as multiple React instances and invalid hook calls.

### **Step 4: Build the package**

```bash
npm run build
```

Expected output:

```text
dist/
├── index.es.js
├── index.cjs.js
├── index.d.ts
└── style.css
```

The exact files depend on the build configuration.

### **Step 5: Install in another application**

During local development, you can use a workspace or package linking.

For a published package:

```bash
npm install @company/ui
```

Usage:

```jsx
import { Button } from "@company/ui";
import "@company/ui/style.css";

function App() {
  return (
    <Button variant="primary">
      Submit
    </Button>
  );
}
```

### **Step 6: Publish to a private registry**

An organization can publish its package to:

- GitHub Packages.
- npm private packages.
- Azure Artifacts.
- AWS CodeArtifact.
- An internal package registry.

The consuming applications install the package using the organization's approved registry.

## **12. Component versioning and release management**

A shared UI library is consumed by multiple applications. Changing a component can affect several teams.

Therefore, versioning and release management are critical.

Use Semantic Versioning (SemVer).

Format:

```text
MAJOR.MINOR.PATCH
```

Example:

```text
1.0.0
1.1.0
1.1.1
2.0.0
```

| Version | Meaning                     | Example                  |
| ------- | --------------------------- | ------------------------ |
| Major   | Breaking API change         | Remove a deprecated prop |
| Minor   | Backward-compatible feature | Add a new Button variant |
| Patch   | Backward-compatible bug fix | Fix button alignment     |

### **Example: Button API evolution**

Version 1:

```html
<Button primary>
  Submit
</Button>
```

Version 2:

```html
<Button variant="primary">
  Submit
</Button>
```

Removing the `primary` prop may break existing applications.

A safe migration approach:

1. Introduce the new `variant` prop.
2. Keep the old prop temporarily.
3. Mark the old prop as deprecated.
4. Provide migration documentation.
5. Update consuming applications.
6. Remove the old prop in a major release.

### **Deprecation example**

```ts
export interface ButtonProps {
  variant?: "primary" | "secondary" | "danger";

  /** @deprecated Use variant="primary" instead. */
  primary?: boolean;
}
```

### **Release channels**

An enterprise library can use:

- `1.0.0-alpha.1` — early development.
- `1.0.0-beta.1` — feature testing.
- `1.0.0-rc.1` — release candidate.
- `1.0.0` — stable release.

### **Changelog**

Every release should document:

- Added components.
- New props.
- Bug fixes.
- Breaking changes.
- Deprecated APIs.
- Migration instructions.

This allows application teams to plan upgrades safely.

## **13. Monorepo architecture for a design system**

When an organization maintains multiple applications and shared packages, a monorepo can simplify development.

Example:

```text
enterprise-platform/
│
├── apps/
│   ├── customer-portal/
│   ├── wealth-portal/
│   ├── insurance-portal/
│   └── storybook/
│
├── packages/
│   ├── ui/
│   ├── design-tokens/
│   ├── icons/
│   ├── hooks/
│   ├── eslint-config/
│   └── typescript-config/
│
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

### **Package responsibilities**

| Package             | Responsibility                        |
| ------------------- | ------------------------------------- |
| `ui`                | React reusable components             |
| `design-tokens`     | Shared colors, spacing and typography |
| `icons`             | Shared icon components                |
| `hooks`             | Reusable React hooks                  |
| `storybook`         | Component documentation               |
| `eslint-config`     | Shared linting rules                  |
| `typescript-config` | Shared TypeScript configuration       |

### **Workspace example**

`pnpm-workspace.yaml`

```text
packages:
  - "apps/*"
  - "packages/*"
```

In the customer portal:

```json
{
  "dependencies": {
    "@company/ui": "workspace:*",
    "@company/design-tokens": "workspace:*"
  }
}
```

### **Nx vs Turborepo**

| Nx                                         | Turborepo                          |
| ------------------------------------------ | ---------------------------------- |
| Monorepo platform with project graph       | Task orchestration and caching     |
| Strong generators and boundary tooling     | Simple task pipeline configuration |
| Affected project commands                  | Filtered task execution            |
| Rich dependency visualization              | Efficient workspace task execution |
| Useful for complex enterprise repositories | Useful for package-based monorepos |

Useful commands:

```bash
npx nx graph
```

```bash
npx nx affected -t test
```

```bash
npx turbo run build
```

```bash
npx turbo run test --filter=@company/ui
```

### **Why monorepo for a design system?**

- Shared design tokens.
- Centralized component development.
- Consistent tooling.
- Easier cross-package changes.
- Coordinated version releases.
- Shared Storybook.
- Reusable CI workflows.

A monorepo is not mandatory. Separate repositories can work well when teams have independent release schedules and clear package contracts.

## **14. Testing strategy for a component library**

A component library needs more than unit tests.

A production-ready testing strategy includes several levels.

| Testing type        | What it validates                       |
| ------------------- | --------------------------------------- |
| Unit tests          | Component behavior                      |
| Integration tests   | Interaction between components          |
| Accessibility tests | Semantic and accessibility requirements |
| Visual regression   | Unexpected visual changes               |
| Interaction tests   | Keyboard, mouse and form behavior       |
| Browser tests       | Actual browser compatibility            |
| Consumer tests      | Package works in real applications      |

### **A. Unit testing with React Testing Library**

Example:

```jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { Button } from "./Button";

test("calls onClick when clicked", async () => {
  const user = userEvent.setup();

  const handleClick = vi.fn();

  render(
    <Button onClick={handleClick}>
      Submit
    </Button>
  );

  await user.click(
    screen.getByRole("button", { name: "Submit" })
  );

  expect(handleClick).toHaveBeenCalledTimes(1);
});
```

This verifies the component through its user-facing behavior rather than inspecting internal implementation.

### **B. Accessibility testing**

```jsx
import { render } from "@testing-library/react";
import { axe } from "jest-axe";

import { Button } from "./Button";

test("has no detected accessibility violations", async () => {
  const { container } = render(
    <Button>Submit</Button>
  );

  const results = await axe(container);

  expect(results).toHaveNoViolations();
});
```

This requires the relevant axe and Jest matcher setup. Automated checks are helpful but do not replace manual keyboard and screen-reader testing.

### **C. Visual regression testing**

Suppose a developer changes the shared Button CSS.

The change could unexpectedly affect every application.

Visual regression tools capture component screenshots and compare them against approved baselines.

Examples:

- Storybook visual testing.
- Chromatic.
- Playwright screenshot comparisons.

### **D. Test important component states**

For a Button:

```text
Button
├── Primary
├── Secondary
├── Danger
├── Disabled
├── Loading
├── Focused
├── Hovered
└── WithIcon
```

For a Modal:

```text
Modal
├── Open
├── Closed
├── Keyboard Navigation
├── Escape Handling
├── Focus Restoration
└── Long Content
```

**Senior interview point:** Shared component bugs have a large blast radius. Testing should cover behavior, accessibility, visual output, and compatibility with consuming applications.

## **15. CI/CD pipeline for an enterprise design system**

A design system should have an automated pipeline before a release is published.

## **Component library CI/CD workflow**

**Developer creates a pull request**

Component or token changes

**Code quality checks**

ESLint, TypeScript, formatting

**Automated tests**

Unit, integration, accessibility

**Visual regression checks**

Compare component screenshots

**Build and package validation**

Types, exports, CSS, bundle

**Version and publish**

SemVer and private package registry

**Documentation deployment**

Publish Storybook and release notes

### **Example CI commands**

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run build-storybook
```

A release pipeline can then:

1. Determine the appropriate version.
2. Generate changelog entries.
3. Build the package.
4. Publish to the internal registry.
5. Deploy Storybook.
6. Notify consuming teams.

A release should not be published simply because the code compiles. It should pass the project's compatibility, testing, and documentation requirements.

## **16. Design system governance**

A design system is shared infrastructure. It needs ownership and contribution rules.

Without governance, teams may create inconsistent components or introduce breaking changes.

### **Recommended ownership model**

| Role                      | Responsibility                       |
| ------------------------- | ------------------------------------ |
| Design system team        | Core architecture and standards      |
| UX/UI designers           | Visual consistency and design tokens |
| Feature teams             | Component usage and feedback         |
| Accessibility specialists | Accessibility review                 |
| QA engineers              | Testing and regression               |
| Release manager           | Versioning and publishing            |

### **Contribution guidelines**

Every new component should define:

1. Purpose and use cases.
2. Component API.
3. Design token usage.
4. Accessibility requirements.
5. Responsive behavior.
6. Storybook examples.
7. Automated tests.
8. Documentation.
9. Versioning impact.

### **Component maturity levels**

An organization may classify components as:

- Experimental.
- Beta.
- Stable.
- Deprecated.

This makes it clear which components are ready for production use.

### **Avoid component duplication**

Suppose three teams independently create:

```text
PrimaryButton
CustomButton
CommonButton
```

The design system team should evaluate whether one shared Button component can support all three use cases through variants or composition.

However, not every similar-looking component should be merged. Components with genuinely different behavior or accessibility requirements may deserve separate APIs.

## **17. Real-world enterprise banking scenario**

Imagine a banking organization has three teams:

- Customer banking.
- Wealth management.
- Insurance.

Each application needs:

- Buttons.
- Text inputs.
- Dropdowns.
- Tables.
- Modals.
- Cards.
- Date pickers.

Initially, each team implements these separately.

### **Problems**

| Problem                       | Impact                           |
| ----------------------------- | -------------------------------- |
| Different button styles       | Inconsistent customer experience |
| Duplicated form components    | Higher maintenance               |
| Different validation behavior | Inconsistent UX                  |
| Accessibility gaps            | Compliance and usability risk    |
| CSS conflicts                 | UI defects                       |
| Independent component changes | More regression risk             |

### **Proposed solution**

Create a centralized design system:

```text
@company/design-tokens
@company/ui
@company/icons
@company/hooks
```

All three applications consume these packages.

### **Example implementation**

Customer banking:

```jsx
import { Button, Card } from "@company/ui";

function AccountPage() {
  return (
    <Card>
      <h2>Account Summary</h2>

      <Button variant="primary">
        View Transactions
      </Button>
    </Card>
  );
}
```

Wealth management:

```jsx
import { Button, Card } from "@company/ui";

function InvestmentPage() {
  return (
    <Card>
      <h2>Investment Portfolio</h2>

      <Button variant="primary">
        View Investments
      </Button>
    </Card>
  );
}
```

Both applications use the same Button and Card implementations.

If the brand's primary color changes, the design system team updates the appropriate design token rather than asking every application team to change individual CSS files.

### **Expected benefits**

- Consistent UI.
- Less duplicate development.
- Centralized accessibility.
- Faster feature development.
- Reusable design standards.
- Easier visual maintenance.
- Controlled component releases.

## **18. Common design system mistakes**

| Mistake                                           | Recommended approach                          |
| ------------------------------------------------- | --------------------------------------------- |
| Building components before defining design tokens | Establish design foundations first            |
| Creating one component with too many props        | Use focused APIs and composition              |
| Hardcoding colors                                 | Use semantic tokens                           |
| Mixing business logic into shared UI              | Keep components domain-independent            |
| Ignoring accessibility                            | Build accessibility into components           |
| No Storybook documentation                        | Document every public component               |
| No automated tests                                | Add unit, visual and accessibility tests      |
| Publishing breaking changes without migration     | Follow SemVer and deprecation policies        |
| Duplicating components across applications        | Promote genuinely shared components           |
| Using global CSS everywhere                       | Establish a scoped CSS strategy               |
| Supporting themes with hardcoded colors           | Use theme-aware CSS variables                 |
| No ownership or governance                        | Establish contribution and release guidelines |

## **19. Senior React developer interview questions**

| Question                                     | Expected answer                                                                |
| -------------------------------------------- | ------------------------------------------------------------------------------ |
| What is a design system?                     | A collection of reusable components, tokens, standards and guidelines.         |
| Design system vs component library?          | A component library is one part of a complete design system.                   |
| What are design tokens?                      | Centralized reusable values for visual properties.                             |
| Primitive vs semantic tokens?                | Raw values vs tokens describing their purpose.                                 |
| How do you create reusable React components? | Use focused APIs, composition, variants and sensible defaults.                 |
| What is Storybook?                           | An isolated environment for developing, documenting and testing UI components. |
| What is a Story?                             | A representation of a component in a particular state.                         |
| How do you implement dark mode?              | Theme-aware CSS variables, theme state and persistence.                        |
| What is CSS Modules?                         | Locally scoped CSS for component styling.                                      |
| CSS Modules vs Styled Components?            | Build-time CSS scoping vs CSS-in-JS styling with runtime/theme capabilities.   |
| Why use CSS logical properties?              | They support LTR and RTL layouts more naturally.                               |
| How do you make components accessible?       | Semantic HTML, keyboard support, focus management, ARIA and contrast.          |
| What is compound component architecture?     | Related components share state and behavior through composition.               |
| How do you distribute a component library?   | Build and publish a versioned package to a registry.                           |
| What are peer dependencies?                  | Dependencies expected to be provided by the consuming application.             |
| What is Semantic Versioning?                 | MAJOR, MINOR and PATCH release conventions.                                    |
| How do you handle breaking changes?          | Deprecation, migration guides and major releases.                              |
| How do you test UI libraries?                | Unit, interaction, accessibility, visual and consumer tests.                   |
| How do you manage shared design tokens?      | Centralize them in a dedicated package or token source.                        |
| What is a monorepo?                          | Multiple applications and packages maintained in one repository.               |
| How do you prevent duplicate components?     | Establish shared component ownership and contribution guidelines.              |
| How do you manage design system releases?    | Automated CI/CD, changelogs, SemVer and package publishing.                    |

## **20. Practical senior-level interview scenarios**

**Scenario 1: Multiple teams use different Button components. How would you solve this?**

Expected approach:

- Audit existing components.
- Identify common behavior and differences.
- Define a shared Button API.
- Create design tokens.
- Implement and document the component.
- Add Storybook stories and tests.
- Publish the package.
- Migrate applications gradually.

**Scenario 2: The company wants to change its brand color across five applications.**

Expected approach:

- Use centralized primitive and semantic design tokens.
- Update the brand token.
- Test light and dark themes.
- Run visual regression tests.
- Release the token package.
- Verify all consuming applications.

**Scenario 3: A Button change breaks three applications. What would you do?**

Expected approach:

- Identify the breaking API or styling change.
- Reproduce the problem in consumer applications.
- Roll back or publish a patch if necessary.
- Introduce a backward-compatible API where possible.
- Add regression tests.
- Publish a migration guide if a major change is required.

**Scenario 4: A shared Modal does not support keyboard navigation correctly.**

Expected approach:

- Fix the issue centrally.
- Implement focus management and keyboard behavior.
- Add accessibility tests.
- Verify with keyboard and screen-reader testing.
- Release the corrected component.

**Scenario 5: The same component must support different brands.**

Expected approach:

- Separate component behavior from visual tokens.
- Use semantic tokens.
- Provide brand-specific themes.
- Avoid duplicating the component.
- Test each brand theme.

**Scenario 6: The component library is becoming very large.**

Expected approach:

- Split packages by responsibility.
- Use tree-shakable exports.
- Lazy-load application features where appropriate.
- Avoid unnecessary dependencies.
- Monitor bundle size.
- Maintain a stable public API.

## **21. Recommended enterprise technology stack**

| Requirement             | Recommended tools                 |
| ----------------------- | --------------------------------- |
| React components        | React + TypeScript                |
| Design tokens           | CSS variables / Style Dictionary  |
| CSS architecture        | CSS Modules / Sass / Tailwind     |
| Component documentation | Storybook                         |
| Unit testing            | Vitest / Jest                     |
| Component testing       | React Testing Library             |
| Accessibility testing   | axe-core                          |
| Visual regression       | Chromatic / Playwright            |
| Package building        | Vite library mode                 |
| Package management      | pnpm                              |
| Monorepo                | Nx / Turborepo                    |
| Versioning              | Semantic Versioning               |
| Release automation      | Changesets                        |
| Package registry        | GitHub Packages / Azure Artifacts |
| CI/CD                   | GitHub Actions / Azure DevOps     |

## **22. Final architecture summary**

## **Enterprise design system architecture**

**Design foundations**

Colors · Typography · Spacing · Icons · Tokens

**Shared React component library**

Buttons · Inputs · Tables · Modals · Cards

**Storybook**

Documentation

**Testing**

Unit · A11y · Visual

**Versioned package**

SemVer · CI/CD · Private registry

**Banking**

**Wealth**

**Insurance**

**Key takeaway:** A successful enterprise design system is not just a collection of reusable React components. It is a governed UI platform built around design tokens, accessible components, documentation, testing, versioning, and automated distribution.

For a senior React developer, the important skill is understanding how to build the component once, make it reusable across applications, maintain backward compatibility, and evolve it without breaking consuming teams.

**Next recommended topic:** React Micro Frontend Architecture — Module Federation, independent deployments, shared dependencies, application shells, routing, communication between micro frontends, and enterprise scalability.

