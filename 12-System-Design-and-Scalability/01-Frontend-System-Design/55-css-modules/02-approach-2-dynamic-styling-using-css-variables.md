### **Approach 2: Dynamic styling using CSS variables**

```javascript
function ProgressBar({ percentage }) {
  return (
    <div
      className={styles.progress}
      style={{ "--progress": `${percentage}%` }}
    />
  );
}
```

```css
.progress {
  width: var(--progress);
  height: 8px;
  background-color: green;
}
```

**Real-world scenario:** In a banking application, transaction status determines the color:

- Success → Green
- Failed → Red
- Pending → Orange

CSS Modules can handle this using conditional classes.

**Senior interview answer:**

"Yes, CSS Modules support dynamic styling through conditional class names and CSS custom properties. I generally use conditional classes for predefined variants and CSS variables for dynamic values such as progress percentages or calculated widths."

## **2. How does Styled Components implement ThemeProvider?**

<details><summary>Show Answer</summary>


Styled Components provides `ThemeProvider` to share common design values across React components.

It uses React Context internally to make the theme object available to styled components in its component tree.


</details>

### **Step 1: Define theme objects**

```javascript
const lightTheme = {
  colors: {
    primary: "#0052cc",
    background: "#ffffff",
    text: "#222222"
  }
};

const darkTheme = {
  colors: {
    primary: "#66a3ff",
    background: "#222222",
    text: "#ffffff"
  }
};
```

### **Step 2: Create styled components**

```javascript
import styled from "styled-components";

const Card = styled.div`
  background: ${({ theme }) => theme.colors.background};

  color: ${({ theme }) => theme.colors.text};

  padding: 20px;
`;
```

### **Step 3: Wrap application with ThemeProvider**

```javascript
import { ThemeProvider } from "styled-components";

function App() {
  return (
    <ThemeProvider theme={lightTheme}>
      <Card>
        Account Dashboard
      </Card>
    </ThemeProvider>
  );
}
```

### **Step 4: Implement theme switching**

```javascript
function App() {
  const [darkMode, setDarkMode] = useState(false);

  const theme = darkMode ? darkTheme : lightTheme;

  return (
    <ThemeProvider theme={theme}>
      <button onClick={() => setDarkMode(!darkMode)}>
        Toggle Theme
      </button>

      <Card>Account Dashboard</Card>
    </ThemeProvider>
  );
}
```

**How it works:**

**ThemeProvider**

Provides theme object through React Context

**Header**

Consumes theme

**Dashboard**

Consumes theme

**Button**

Consumes theme

**Card**

Consumes theme

**Advantages:**

- Centralized theme management.
- Consistent application design.
- Easy dark/light mode switching.
- Reusable design tokens.
- Less duplication of styling values.

**Senior interview answer:**

"Styled Components ThemeProvider uses React Context internally to distribute a theme object throughout the component tree. Styled components access theme properties through the theme prop. This helps maintain consistent styling and implement dynamic themes such as light and dark modes."

## **3. What is the difference between CSS Modules and Sass Modules?**

<details><summary>Show Answer</summary>


CSS Modules and Sass Modules are related but serve different purposes.

- CSS Modules provide local scoping of CSS class names.
- Sass provides additional CSS preprocessing features such as variables, mixins, nesting and functions.
- Sass Modules use `@use` and `@forward` to organize and share Sass code.

Importantly, Sass Modules and CSS Modules are not mutually exclusive. You can use Sass files with CSS Modules, commonly called **SCSS Modules**.


</details>

### **Comparison**

| Feature        | CSS Modules                                    | Sass Modules                  |
| -------------- | ---------------------------------------------- | ----------------------------- |
| Main purpose   | Local CSS scoping                              | Modular Sass code             |
| Variables      | CSS custom properties                          | Sass variables                |
| Mixins         | No built-in mixins                             | Supported                     |
| Nesting        | Native CSS nesting where supported             | Supported                     |
| Class scoping  | Automatically localized by CSS Modules tooling | Not automatic with Sass alone |
| File extension | `.module.css`                                  | `.scss`                       |
| Reusability    | CSS classes                                    | Mixins, functions and modules |

### **CSS Modules example**

`Button.module.css`

```css
.button {
  background: blue;
  color: white;
}
```

### **Sass Modules example**

`_variables.scss`

```scss
$primary-color: blue;
```

`_buttons.scss`

```scss
@use "variables" as vars;

.button {
  background: vars.$primary-color;
}
```

### **Combining Sass and CSS Modules**

`Button.module.scss`

```scss
@use "variables" as vars;

.button {
  background: vars.$primary-color;

  &:hover {
    opacity: 0.8;
  }
}
```

**Senior interview answer:**

"CSS Modules provide local scoping of class names, whereas Sass Modules provide modular Sass features such as variables, mixins and functions using @use and @forward. We can combine both by using SCSS Modules, which provide Sass preprocessing along with locally scoped CSS classes."

## **4. How do CSS Modules work with Next.js SSR?**

<details><summary>Show Answer</summary>


Next.js supports CSS Modules out of the box.

CSS Modules generate locally scoped class names during the build process. Next.js includes the required CSS in the server-rendered page and loads the corresponding styles so that the page is styled when delivered to the browser.


</details>

### **Example**

`app/components/Button.module.css`

```css
.button {
  background: blue;
  color: white;
  padding: 12px;
}
```

`app/components/Button.jsx`

```javascript
import styles from "./Button.module.css";

export default function Button() {
  return (
    <button className={styles.button}>
      Submit
    </button>
  );
}
```

### **How SSR works**

**Next.js server**

Renders React components into HTML

**CSS Modules**

Provides generated class names and CSS assets

**HTML + CSS delivered**

Browser receives rendered markup and styles

**Hydration**

React attaches client-side event handling where needed

### **Important considerations**

1. CSS Modules work with both Server and Client Components.
2. You do not need to add `"use client"` just to import a CSS Module.
3. Global styles should be managed through the appropriate Next.js global stylesheet entry point.
4. Keep server and client rendering consistent to avoid hydration mismatches.
5. Next.js handles CSS bundling and stylesheet loading.

**Senior interview answer:**

"Next.js supports CSS Modules natively. During the build, local class names are generated and the styles are included in the application's CSS assets. During SSR, Next.js renders the component HTML with the corresponding class names, and the browser receives the required styles. React hydration then attaches client-side behavior without requiring CSS Modules to run in the browser."

## **5. How would you migrate an existing Styled Components application to CSS Modules?**

<details><summary>Show Answer</summary>


I would follow an incremental migration strategy rather than replacing the entire styling architecture at once.


</details>

### **Step 1: Audit existing styles**

Identify:

- Styled components.
- Dynamic prop-based styles.
- ThemeProvider usage.
- Global styles.
- Shared design-system components.
- Components with performance issues.

### **Step 2: Extract theme variables**

Existing Styled Components theme:

```javascript
const theme = {
  primary: "blue",
  secondary: "gray"
};
```

Move common values into CSS custom properties:

```css
:root {
  --primary-color: blue;
  --secondary-color: gray;
}
```

### **Step 3: Convert styled components into CSS Modules**

**Before: Styled Components**

```javascript
const Button = styled.button`
  background: ${props =>
    props.$primary ? "blue" : "gray"};

  color: white;
`;
```

**After: CSS Modules**

`Button.module.css`

```css
.button {
  color: white;
}

.primary {
  background: blue;
}

.secondary {
  background: gray;
}
```

`Button.jsx`

```javascript
import styles from "./Button.module.css";

function Button({ primary }) {
  return (
    <button
      className={`${styles.button} ${
        primary ? styles.primary : styles.secondary
      }`}
    >
      Submit
    </button>
  );
}
```

### **Step 4: Migrate incrementally**

A possible migration order:

1. Shared buttons and input components.
2. Cards and reusable components.
3. Dashboard widgets.
4. Forms and tables.
5. Remaining application-specific styles.

### **Step 5: Test and validate**

- Visual regression testing.
- Responsive layout testing.
- Theme switching.
- Accessibility testing.
- Bundle-size comparison.
- Performance profiling.

### **Migration architecture**

**Existing React Application**

**Styled Components**

Legacy

Existing components

**CSS Modules**

New

Migrated components

**Fully migrated application**

**Senior interview answer:**

"I would migrate incrementally. First, I would audit styled components and identify dynamic styling and theme dependencies. Then I would extract common design tokens into CSS variables and migrate reusable components one by one into CSS Modules. I would maintain compatibility during the transition and validate visual behavior, accessibility, bundle size and performance before removing the old styling dependencies."

## **6. How do you prevent CSS conflicts in React micro-frontends?**

<details><summary>Show Answer</summary>


In a micro-frontend architecture, multiple independently developed React applications may run inside the same browser page.

For example:

- Accounts micro-frontend.
- Payments micro-frontend.
- Investments micro-frontend.
- Customer Profile micro-frontend.

If all applications use global CSS classes with names such as `.button`, `.header`, or `.container`, their styles may conflict.


</details>

### **Recommended techniques**

**1. CSS Modules**

Each micro-frontend uses locally scoped CSS class names.

```css
/* Payments.module.css */
.button {
  background: blue;
}
```

This minimizes accidental naming conflicts.

**2. CSS namespacing**

Use application-specific prefixes for global styles.

```css
.payments-app .header {
  background: blue;
}

.accounts-app .header {
  background: gray;
}
```

**3. Design tokens**

Share consistent CSS variables across applications.

```css
:root {
  --brand-primary: #0052cc;
  --brand-success: #16803c;
  --brand-danger: #d32f2f;
}
```

**4. Shadow DOM**

For stronger style isolation, use Shadow DOM to encapsulate a micro-frontend's DOM and styles.

However, this introduces additional considerations for theming, global fonts, accessibility and third-party integrations.

**5. Shared design system**

Create reusable components and standardized design tokens to maintain consistency across independently deployed applications.

### **Architecture example**

**Application Shell**

Routing and shared layout

**Accounts**

Accounts.module.css

**Payments**

Payments.module.css

**Investments**

Investments.module.css

**Shared Design System**

Common tokens, typography and UI standards

### **Comparison of isolation techniques**

| Technique            | Isolation level                  | Best use                       |
| -------------------- | -------------------------------- | ------------------------------ |
| CSS Modules          | Local class scoping              | Most React micro-frontends     |
| CSS namespacing      | Partial isolation                | Global styles                  |
| Shadow DOM           | Strong style encapsulation       | Independently embedded widgets |
| Shared design system | Consistency, not isolation       | Enterprise-wide UI standards   |
| CSS-in-JS            | Depends on library/configuration | Dynamic component styling      |

**Important:** CSS Modules do not isolate every possible style. Global selectors, CSS variables, fonts, resets and inherited styles can still affect micro-frontends.

**Senior interview answer:**

"In micro-frontends, I primarily use CSS Modules to prevent class-name collisions. I also apply application-specific namespacing for global styles, maintain shared design tokens and use a common design system. For applications requiring stronger isolation, I consider Shadow DOM. My goal is to maintain independent deployments while ensuring consistent styling across the application."

## **Final interview revision**

| Question                        | Important keywords                   |
| ------------------------------- | ------------------------------------ |
| 1. CSS Modules dynamic styling  | Conditional classes, CSS variables   |
| 2. ThemeProvider                | React Context, theme object          |
| 3. CSS Modules vs Sass Modules  | Local scope, @use, mixins            |
| 4. CSS Modules with Next.js SSR | Build-time classes, SSR, hydration   |
| 5. Migration                    | Audit, tokens, incremental migration |
| 6. Micro-frontend CSS conflicts | CSS Modules, namespacing, Shadow DOM |

**Senior developer tip:** In interviews, don't just explain how a styling technology works. Explain why you selected it, what problems it solves, what limitations it introduces, and how you would validate the decision in production.
