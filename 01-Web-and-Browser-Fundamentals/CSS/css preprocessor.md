# **CSS Preprocessors – SASS Interview Questions**

## **1. Have you used any CSS preprocessors?**

**Answer:**

Yes, I have worked with CSS preprocessors such as **SASS (Syntactically Awesome Style Sheets)**.

SASS is a CSS preprocessor that provides additional features such as variables, nesting, mixins, functions and reusable styles.

We write styles in `.scss` or `.sass` files, and the SASS compiler converts them into standard CSS that browsers understand.

Other CSS preprocessors include:

- LESS
- Stylus

**Example:**

Normal CSS:

```css
.header {
  background-color: blue;
}

.button {
  background-color: blue;
}
```

Using SASS:

```scss
$primary-color: blue;

.header {
  background-color: $primary-color;
}

.button {
  background-color: $primary-color;
}
```

If the primary color changes, we update it in one place.

## **2. What are the advantages of SASS over CSS?**

SASS provides additional programming-like features that make CSS easier to maintain and reuse.

| Feature     | Advantage                                         |
| ----------- | ------------------------------------------------- |
| Variables   | Store reusable colors, fonts and spacing          |
| Nesting     | Organize styles based on HTML/component hierarchy |
| Mixins      | Reuse groups of CSS declarations                  |
| Functions   | Perform calculations and return values            |
| Partials    | Split styles into smaller files                   |
| Import/Use  | Organize and reuse styles across files            |
| Inheritance | Share common styles using `@extend`               |
| Operators   | Perform mathematical calculations                 |

### **A. Variables**

```scss
$primary-color: #2563eb;
$font-size: 16px;

.button {
  background: $primary-color;
  font-size: $font-size;
}
```

### **B. Nesting**

Instead of writing repetitive selectors:

```css
.card {
  padding: 20px;
}

.card .title {
  font-size: 20px;
}

.card .description {
  color: gray;
}
```

We can write:

```scss
.card {
  padding: 20px;

  .title {
    font-size: 20px;
  }

  .description {
    color: gray;
  }
}
```

### **C. Partials and modules**

We can divide styles into multiple files.

```plaintext
styles/
  _variables.scss
  _mixins.scss
  _buttons.scss
  _header.scss
  main.scss
```

Then use Sass modules:

```scss
@use "variables";
@use "mixins";
@use "buttons";
```

This makes large applications easier to maintain.

## **3. What is a Mixin in SASS?**

**Definition:** A Mixin is a reusable block of CSS declarations that we can include in multiple selectors.

It helps avoid writing the same CSS repeatedly.

### **Example: Without Mixin**

```scss
.button {
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 5px;
}

.card {
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 5px;
}
```

Here, we repeat the same CSS properties.

### **Example: With Mixin**

First, create a Mixin:

```scss
@mixin flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 5px;
}
```

Now reuse it:

```scss
.button {
  @include flex-center;
}

.card {
  @include flex-center;
}
```

The same CSS declarations can be reused in multiple places.

### **4. Can we pass parameters to a Mixin?**

Yes! This is an important interview follow-up.

Example:

```scss
@mixin button-style($bg-color, $text-color) {
  background-color: $bg-color;
  color: $text-color;
  padding: 10px 20px;
  border-radius: 5px;
}

.primary-button {
  @include button-style(blue, white);
}

.danger-button {
  @include button-style(red, white);
}
```

Output conceptually:

```css
.primary-button {
  background-color: blue;
  color: white;
  padding: 10px 20px;
  border-radius: 5px;
}

.danger-button {
  background-color: red;
  color: white;
  padding: 10px 20px;
  border-radius: 5px;
}
```

### **5. What is the difference between Mixin and Extend in SASS?**

| Mixin (`@include`)                               | Extend (`@extend`)                     |
| ------------------------------------------------ | -------------------------------------- |
| Reuses CSS declarations                          | Shares selector rules                  |
| Can accept parameters                            | Does not accept parameters             |
| Generates declarations in each included selector | Groups selectors into shared CSS rules |
| Useful for configurable styles                   | Useful for shared static styles        |

Example:

```scss
%common-button {
  padding: 10px 20px;
  border-radius: 5px;
}

.primary-button {
  @extend %common-button;
  background: blue;
}

.secondary-button {
  @extend %common-button;
  background: gray;
}
```

Here, `%common-button` is a placeholder selector. It does not generate CSS by itself.

## **6. How do you use SASS in a React project?**

Install SASS:

```bash
npm install sass
```

Create a file:

`Button.scss`

```scss
$primary-color: #2563eb;

@mixin button-style($color) {
  background-color: $color;
  padding: 10px 20px;
  border-radius: 5px;
  color: white;
}

.primary-button {
  @include button-style($primary-color);
}
```

Use it in React:

```javascript
import "./Button.scss";

function Button() {
  return (
    <button className="primary-button">
      Submit
    </button>
  );
}

export default Button;
```

React build tooling compiles the SCSS into CSS.

## **7. Interview-ready answer**

Yes, I have worked with CSS preprocessors, especially SASS.

The main advantage of SASS over traditional CSS is maintainability and reusability.

SASS provides features such as variables, nesting, mixins, functions, partials and inheritance.

For example, we can define common colors and spacing using variables instead of repeating values throughout the application.

A Mixin is a reusable block of CSS declarations. We define it using @mixin and reuse it using @include.

We can also pass parameters to mixins, which is useful when developing reusable button styles, responsive layouts and common component styles.

In React applications, I prefer organizing SCSS into modular files so that component styles are easier to maintain and scale.

## **8. Senior-level follow-up questions**

Try preparing these next:

1. What is the difference between SASS and SCSS?
2. What is the difference between `@use` and `@import` in SASS?
3. What are SASS functions?
4. What is the difference between `@mixin` and `@function`?
5. What is the difference between CSS Modules and SASS?
6. How do you implement responsive breakpoints using SASS mixins?
7. How do you organize SASS architecture in a large React application?
8. Does using SASS improve browser performance compared to CSS?

**Senior interview tip:** Be prepared to explain how you used variables, mixins and partials in a real React project, rather than only defining their syntax.

# **Advanced SASS / SCSS – 8 Senior React Interview Questions**

Let's understand each question with practical examples from a large React banking application.

## **1. What is the difference between SASS and SCSS?**

Both SASS and SCSS are syntax formats of the same Sass preprocessor. They provide the same features but use different syntax.

| SASS                            | SCSS                            |
| ------------------------------- | ------------------------------- |
| Indentation-based syntax        | CSS-like syntax                 |
| Does not use `{}`               | Uses `{}`                       |
| Does not require semicolons     | Uses semicolons                 |
| Uses `.sass` extension          | Uses `.scss` extension          |
| Less similar to traditional CSS | More similar to traditional CSS |

**SASS syntax:**

```sass
$primary-color: blue

.button
  background: $primary-color
  padding: 10px

  &:hover
    background: darkblue
```

**SCSS syntax:**

```scss
$primary-color: blue;

.button {
  background: $primary-color;
  padding: 10px;

  &:hover {
    background: darkblue;
  }
}
```

Both compile into standard CSS.

**Which one would you prefer in React?**

I generally prefer SCSS because its syntax is closer to regular CSS, making it easier for developers to understand and maintain.

**Interview answer:**

SASS and SCSS are two syntax formats of the Sass preprocessor.

SASS uses indentation-based syntax without curly braces and semicolons, whereas SCSS follows CSS-like syntax with curly braces and semicolons.

Both provide the same functionality, including variables, mixins, nesting and functions.

In React projects, I generally prefer SCSS because it is closer to traditional CSS and easier for developers to adopt.

## **2. What is the difference between&#x20;**`@use`**&#x20;and&#x20;**`@import`**&#x20;in SASS?**

Both are used to reuse styles from other files, but `@use` is the modern recommended approach.

| `@use`                       | `@import`                                 |
| ---------------------------- | ----------------------------------------- |
| Modern Sass module system    | Legacy Sass import mechanism              |
| Loads a module once          | Can evaluate the same file multiple times |
| Provides namespace support   | Shares members in a global scope          |
| Avoids many naming conflicts | Can create naming conflicts               |
| Supports private members     | No equivalent module privacy              |
| Recommended                  | Deprecated in Dart Sass                   |

### **Example using&#x20;**`@import`

`_variables.scss`

```scss
$primary-color: blue;
$font-size: 16px;
```

`main.scss`

```scss
@import "variables";

.button {
  background: $primary-color;
  font-size: $font-size;
}
```

The variables become available in the importing stylesheet's scope.

### **Example using&#x20;**`@use`

`_variables.scss`

```scss
$primary-color: blue;
$font-size: 16px;
```

`main.scss`

```scss
@use "variables";

.button {
  background: variables.$primary-color;
  font-size: variables.$font-size;
}
```

Notice that we access variables using the module namespace.

We can also create our own namespace:

```scss
@use "variables" as v;

.button {
  background: v.$primary-color;
}
```

Or use a wildcard namespace:

```scss
@use "variables" as *;

.button {
  background: $primary-color;
}
```

However, explicit namespaces are generally easier to maintain in large projects.

**Important:** Sass `@import` is deprecated in modern Dart Sass. Prefer `@use` and `@forward`.

**Interview answer:**

Earlier, we used @import to include variables and styles from different SCSS files.

However, modern Sass recommends @use because it provides a module system with namespaces and avoids global scope conflicts.

For example, instead of directly accessing $primary-color after importing a file, we can access it using variables.$primary-color.

In large applications, I prefer @use because it makes dependencies explicit and improves maintainability.

## **3. What are SASS functions?**

SASS functions are reusable operations that accept parameters, perform calculations or transformations, and return a value.

We use them when we need to calculate or generate CSS values dynamically.

SASS provides built-in functions and also allows us to create custom functions.

### **A. Built-in functions**

Example 1: Color functions

```scss
$primary-color: blue;

.button {
  background: lighten($primary-color, 20%);
}
```

Note: `lighten()` is a legacy color function in modern Sass. Prefer modern color functions such as `color.adjust()`.

Example:

```scss
@use "sass:color";

$primary-color: #2563eb;

.button {
  background: color.adjust(
    $primary-color,
    $lightness: 15%
  );
}
```

Example 2: Mathematical functions

```scss
@use "sass:math";

.container {
  width: math.div(1200px, 2);
}
```

Output:

```css
.container {
  width: 600px;
}
```

### **B. Custom SASS functions**

Suppose we want to calculate spacing based on a base unit.

```scss
@function spacing($multiplier) {
  @return $multiplier * 8px;
}

.card {
  padding: spacing(2);
  margin: spacing(3);
}
```

Output:

```css
.card {
  padding: 16px;
  margin: 24px;
}
```

**Real-world React example:**

In a banking dashboard, we can create a spacing system:

- `spacing(1)` = 8px
- `spacing(2)` = 16px
- `spacing(3)` = 24px
- `spacing(4)` = 32px

This helps maintain consistent spacing throughout the application.

**Interview answer:**

SASS functions are reusable operations that accept parameters and return calculated values.

SASS provides built-in functions for colors, numbers, strings and lists. We can also create custom functions using @function and return values using @return.

For example, I can create a spacing function that accepts a multiplier and returns spacing based on an 8-pixel design unit.

This helps maintain consistent design values across the application.

## **4. What is the difference between&#x20;**`@mixin`**&#x20;and&#x20;**`@function`**?**

This is a very common interview question.

| Mixin                                | Function                            |
| ------------------------------------ | ----------------------------------- |
| Defined using `@mixin`               | Defined using `@function`           |
| Included using `@include`            | Called like a normal function       |
| Used to reuse CSS declarations       | Used to calculate and return values |
| Can generate multiple CSS properties | Returns a value                     |
| Can accept parameters                | Can accept parameters               |

### **Mixin example**

```scss
@mixin flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

.card {
  @include flex-center;
}
```

Output:

```css
.card {
  display: flex;
  justify-content: center;
  align-items: center;
}
```

### **Function example**

```scss
@function calculate-spacing($value) {
  @return $value * 8px;
}

.card {
  padding: calculate-spacing(2);
}
```

Output:

```css
.card {
  padding: 16px;
}
```

**Easy way to remember:**

- Mixin = Reuse CSS styles.
- Function = Calculate and return a value.

**Interview answer:**

The main difference is that a Mixin is used to reuse a group of CSS declarations, whereas a Function is used to calculate and return a value.

For example, I use a Mixin for common flexbox styles or responsive breakpoints.

I use a Function for calculating spacing, dimensions or other design-system values.

Mixins are included using @include, whereas functions are called directly inside CSS property values.

## **5. What is the difference between CSS Modules and SASS?**

This is particularly important in React interviews.

First understand that they solve different problems:

- SASS is a CSS preprocessor.
- CSS Modules provide locally scoped CSS class names.

They can also be used together.

| CSS Modules                                                    | SASS                                              |
| -------------------------------------------------------------- | ------------------------------------------------- |
| Provides local CSS scoping                                     | Provides additional stylesheet features           |
| Prevents class-name conflicts                                  | Supports variables, mixins, functions and nesting |
| Generates locally scoped class names through the build tooling | Compiles SCSS into CSS                            |
| Supports regular CSS syntax                                    | Uses `.scss` or `.sass` syntax                    |
| Can be used without SASS                                       | Can be used globally or with CSS Modules          |

### **A. Normal CSS problem**

Suppose two React components use the same class name.

`Header.css`

```css
.button {
  background: blue;
}
```

`Footer.css`

```css
.button {
  background: red;
}
```

Because both use the global `.button` class, styles can conflict depending on the cascade and stylesheet loading order.

### **B. CSS Modules solution**

`Header.module.css`

```css
.button {
  background: blue;
}
```

React component:

```javascript
import styles from "./Header.module.css";

function Header() {
  return (
    <button className={styles.button}>
      Submit
    </button>
  );
}
```

The build tooling generates a locally scoped class name, for example:

```html
<button class="Header_button_x7k2">
  Submit
</button>
```

### **C. Can we use CSS Modules with SASS?**

Yes!

Create:

`Header.module.scss`

```scss
$primary-color: blue;

.button {
  background: $primary-color;
  padding: 10px 20px;

  &:hover {
    background: darkblue;
  }
}
```

React:

```javascript
import styles from "./Header.module.scss";

function Header() {
  return (
    <button className={styles.button}>
      Submit
    </button>
  );
}
```

Here:

- SCSS provides variables and nesting.
- CSS Modules provide local class-name scoping.

**Interview answer:**

CSS Modules and SASS solve different problems.

CSS Modules provide local scoping, which prevents class-name conflicts between React components.

SASS is a CSS preprocessor that provides features such as variables, mixins, nesting and functions.

We can use both together by creating .module.scss files.

In a large React application, I would consider CSS Modules with SCSS when component-level style isolation and reusable styling features are both required.

## **6. How do you implement responsive breakpoints using SASS mixins?**

A Mixin is useful when we repeatedly write the same media queries across components.

Suppose our application supports:

| Device  | Breakpoint       |
| ------- | ---------------- |
| Mobile  | Up to 767px      |
| Tablet  | 768px–1023px     |
| Desktop | 1024px and above |

These are example project breakpoints, not universal standards.

### **Step 1: Define breakpoint variables**

`_breakpoints.scss`

```scss
$mobile: 767px;
$tablet: 1023px;
$desktop: 1024px;
```

### **Step 2: Create responsive mixins**

`_mixins.scss`

```scss
@use "breakpoints" as bp;

@mixin mobile {
  @media (max-width: bp.$mobile) {
    @content;
  }
}

@mixin tablet {
  @media (min-width: 768px) and
         (max-width: bp.$tablet) {
    @content;
  }
}

@mixin desktop {
  @media (min-width: bp.$desktop) {
    @content;
  }
}
```

### **Step 3: Use mixins in a React component stylesheet**

`Dashboard.scss`

```scss
@use "mixins" as m;

.dashboard {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 20px;

  @include m.tablet {
    grid-template-columns: 1fr 1fr;
  }

  @include m.mobile {
    grid-template-columns: 1fr;
    gap: 10px;
  }
}
```

**What is&#x20;**`@content`**?**

`@content` allows us to pass CSS declarations into a Mixin.

For example:

```scss
@mixin mobile {
  @media (max-width: 767px) {
    @content;
  }
}

.card {
  @include mobile {
    padding: 10px;
    font-size: 14px;
  }
}
```

The styles passed inside `@include` are inserted inside the media query.

**Interview answer:**

I create common breakpoint variables and responsive mixins in a shared SCSS file.

For example, I define mobile, tablet and desktop breakpoints and create mixins using @media and @content.

Then individual React component stylesheets can reuse these mixins instead of repeating media queries.

This makes responsive styling consistent and easier to maintain across the application.

## **7. How do you organize SASS architecture in a large React application?**

For a large React application, I prefer a modular, component-oriented SCSS architecture.

Example folder structure:

**src/**

**styles/**

\_variables.scss

\_mixins.scss

\_functions.scss

\_breakpoints.scss

\_typography.scss

\_index.scss

global.scss

**components/**

Button/

Button.tsx

Button.module.scss

Input/

Input.tsx

Input.module.scss

**features/**

Dashboard/

Transactions/

Payments/

App.tsx

### **What does each file contain?**

| File                 | Responsibility                |
| -------------------- | ----------------------------- |
| `_variables.scss`    | Colors, spacing, font sizes   |
| `_mixins.scss`       | Reusable styling patterns     |
| `_functions.scss`    | Custom calculations           |
| `_breakpoints.scss`  | Responsive breakpoints        |
| `_typography.scss`   | Font families and text styles |
| `global.scss`        | Global styles and resets      |
| `Button.module.scss` | Button-specific styles        |
| `Input.module.scss`  | Input-specific styles         |

### **Example: Centralized design tokens**

`_variables.scss`

```scss
$primary-color: #2563eb;
$success-color: #16a34a;
$error-color: #dc2626;

$spacing-xs: 4px;
$spacing-sm: 8px;
$spacing-md: 16px;
$spacing-lg: 24px;

$border-radius: 6px;
```

### **Best practices**

1. Keep component styles close to their React components.
2. Use CSS Modules to prevent naming conflicts where appropriate.
3. Maintain common design tokens in shared files.
4. Avoid deeply nested selectors.
5. Avoid excessive `!important`.
6. Use `@use` and `@forward` instead of legacy `@import`.
7. Avoid duplicating global styles in individual components.
8. Use consistent naming conventions.

**Interview answer:**

In a large React application, I organize SCSS into shared styles and component-specific styles.

The shared styles folder contains variables, mixins, functions, breakpoints and typography.

Each reusable React component has its own SCSS module, such as Button.module.scss or Input.module.scss.

I use CSS Modules to avoid global class-name conflicts and centralized design tokens to maintain consistent colors, spacing and typography.

This approach improves maintainability, reusability and scalability.

## **8. Does using SASS improve browser performance compared to CSS?**

**Answer: No, SASS does not automatically improve browser runtime performance compared to CSS.**

This is a common trick interview question.

SASS is a preprocessor. It compiles SCSS into regular CSS before the browser loads the application.

The browser does not understand SASS directly.

**SASS compilation process**

**SCSS source**

Variables, mixins, nesting

Sass compiler (build time)

**Compiled CSS**

Standard CSS declarations

Browser downloads and parses CSS

**Rendered React application**

### **Does SASS have any performance impact?**

It can indirectly affect performance depending on how styles are written.

For example:

**Bad practice: Excessive nesting**

```scss
.dashboard {
  .container {
    .content {
      .card {
        .title {
          color: blue;
        }
      }
    }
  }
}
```

This can generate unnecessarily complex selectors.

**Better approach:**

```scss
.dashboard-card-title {
  color: blue;
}
```

Other considerations:

- Avoid unused CSS.
- Avoid duplicate styles.
- Avoid overly broad selectors.
- Minify production CSS.
- Split CSS appropriately when using route-level code splitting.
- Use efficient selectors and avoid unnecessary style recalculation caused by DOM changes.

### **Interview answer**

No, SASS itself does not directly improve browser runtime performance because it is compiled into standard CSS before deployment.

The browser only downloads and processes the generated CSS.

However, SASS can improve maintainability and help developers organize styles efficiently.

If we write excessive nesting or generate duplicate CSS, it can increase stylesheet size and selector complexity.

So I focus on clean SCSS architecture, avoiding unused styles, minimizing CSS output and using code splitting where appropriate.

# **Final senior-level revision**

| Question            | Key point to remember                        |
| ------------------- | -------------------------------------------- |
| SASS vs SCSS        | Different syntax, same preprocessor          |
| `@use` vs `@import` | Module system vs legacy global import        |
| SASS functions      | Calculate and return values                  |
| Mixin vs Function   | Reuse CSS vs return calculated value         |
| CSS Modules vs SASS | Local scoping vs preprocessing               |
| Responsive mixins   | Reusable media queries with `@content`       |
| SASS architecture   | Shared design tokens + component styles      |
| SASS performance    | No automatic runtime performance improvement |

## **Practical interview challenge**

Try this real-world scenario:

**You are working on a banking dashboard with 50 React components. The client changes the primary brand color, spacing system and mobile breakpoint.**

As a Senior React Developer:

1. How would you update the design without modifying all 50 components individually?
2. How would you structure SASS variables and mixins?
3. How would you avoid CSS conflicts?
4. How would you ensure the changes do not break existing responsive layouts?

This scenario tests whether you understand SASS as an architecture and maintainability tool, rather than just knowing its syntax.

For a large React banking dashboard with 50 components, I would use a **centralized design system with reusable SASS tokens, mixins, and component-level styles**. This allows design changes to be managed centrally without modifying every component.

## **1. How would you update the design without modifying all 50 components individually?**

I would centralize common design values such as:

- Primary and secondary colors
- Font sizes and font families
- Spacing
- Border radius
- Shadows
- Responsive breakpoints

For example, if the client changes the primary brand color, I would update one SASS variable instead of modifying 50 components.

`_variables.scss`

```scss
$primary-color: #2563eb;
$secondary-color: #64748b;

$font-family: Arial, sans-serif;

$spacing-sm: 8px;
$spacing-md: 16px;
$spacing-lg: 24px;

$border-radius: 8px;
```

`Button.scss`

```scss
@use "../styles/variables" as v;

.button {
  background-color: v.$primary-color;
  padding: v.$spacing-md;
  border-radius: v.$border-radius;
  font-family: v.$font-family;
}
```

Now changing the primary color in the variables file updates all components that consume that token.

## **2. How would you structure SASS variables and mixins?**

I would organize SASS into reusable, clearly separated files.

**Suggested folder structure:**

```plaintext
src/
 ├── styles/
 │    ├── _variables.scss
 │    ├── _mixins.scss
 │    ├── _breakpoints.scss
 │    ├── _typography.scss
 │    ├── _functions.scss
 │    └── _index.scss
 │
 ├── components/
 │    ├── Button/
 │    │    ├── Button.tsx
 │    │    └── Button.module.scss
 │    ├── Header/
 │    └── Dashboard/
```

`_mixins.scss`

```scss
@mixin flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

@mixin responsive-mobile {
  @media (max-width: 767px) {
    @content;
  }
}
```

Usage:

```scss
@use "../../styles/mixins" as m;

.card {
  @include m.flex-center;

  @include m.responsive-mobile {
    flex-direction: column;
  }
}
```

This avoids repeating the same CSS across multiple components.

## **3. How would you avoid CSS conflicts?**

I would use the following practices:

1. **CSS Modules:** Use locally scoped class names to prevent global naming conflicts.
2. **Component-based styling:** Keep styles close to their respective React components.
3. **Consistent naming conventions:** Use meaningful names such as `.dashboard-card` rather than generic names like `.box`.
4. **Avoid unnecessary global styles:** Keep global CSS limited to resets, typography and design tokens.
5. **Avoid deep nesting:** Excessive nesting creates complex selectors and makes maintenance difficult.
6. **Avoid excessive&#x20;**`!important`**:** Resolve conflicts through proper selector design and cascade management.

Example:

```typescript
import styles from "./Button.module.scss";

function Button() {
  return <button className={styles.button}>Submit</button>;
}
```

```scss
.button {
  background-color: blue;

  &:hover {
    background-color: darkblue;
  }
}
```

CSS Modules help ensure that the button's styles don't accidentally affect other components.

## **4. How would you ensure changes do not break existing responsive layouts?**

I would follow a regression-testing approach.

**Step 1: Centralize breakpoints**

```scss
$mobile: 767px;
$tablet: 1023px;
$desktop: 1024px;
```

**Step 2: Use reusable responsive mixins**

```scss
@mixin tablet {
  @media (min-width: 768px) and (max-width: 1023px) {
    @content;
  }
}

@mixin mobile {
  @media (max-width: 767px) {
    @content;
  }
}
```

**Step 3: Test different screen sizes**

- Mobile: 375px and 430px
- Tablet: 768px and 1024px
- Desktop: 1366px and 1920px

**Step 4: Perform regression testing**

- Verify navigation and sidebar layouts.
- Check tables, cards, forms and dashboard widgets.
- Check text wrapping and horizontal scrolling.
- Verify buttons and modal layouts.
- Test existing pages to ensure no visual regressions.

**Step 5: Automate visual regression testing**

Use tools such as Playwright screenshot comparisons to detect unexpected UI changes.

## **Senior-level interview answer**

In a large React application with around 50 components, I would introduce a centralized SASS-based design system rather than updating individual components.

First, I would define common design tokens such as colors, typography, spacing, border radius and breakpoints in centralized SASS files.

Second, I would create reusable mixins for common layouts, flexbox, responsive behavior and other repeated styling patterns.

Third, I would use CSS Modules for component-level style isolation to avoid global CSS conflicts. I would also follow consistent naming conventions and avoid unnecessary nesting and `!important`.

Finally, I would validate the changes across mobile, tablet and desktop breakpoints. I would run existing functional tests and use Playwright visual regression testing to identify unintended UI changes.

This approach makes the application easier to maintain, keeps the design consistent and allows future design changes with minimal code modifications.

**Senior follow-up question:** Suppose the client changes the primary brand color, but some components use hardcoded colors instead of SASS variables. How would you identify and migrate those components without breaking the existing UI?

I would handle this through a **gradual design-token migration**, rather than replacing colors across the entire application blindly.

### **1. Identify hardcoded colors**

First, I would search the codebase for hardcoded color values.

For example:

```bash
grep -RInE '#[0-9a-fA-F]{3,8}\b|rgb\(|rgba\(|hsl\(' src/
```

I would also use IDE search, ESLint/stylelint rules, or a custom script to identify color declarations.

I would classify the results into:

- Primary brand colors.
- Secondary colors.
- Status colors (success, warning, error).
- Neutral colors (background, border, text).
- Component-specific colors.

### **2. Create centralized design tokens**

I would define the new brand colors in a central file.

`_variables.scss`

```scss
$primary-color: #2563eb;
$primary-hover: #1d4ed8;
$secondary-color: #64748b;

$success-color: #16a34a;
$error-color: #dc2626;
$warning-color: #f59e0b;
```

For a larger application, I would consider CSS custom properties for runtime theme changes.

```scss
:root {
  --color-primary: #2563eb;
  --color-primary-hover: #1d4ed8;
}
```

### **3. Migrate components gradually**

Suppose different components currently use hardcoded colors:

**Before:**

```scss
.button {
  background-color: #0055aa;
}

.header {
  background-color: #0055aa;
}

.sidebar {
  border-color: #0055aa;
}
```

**After:**

```scss
@use "../../styles/variables" as v;

.button {
  background-color: v.$primary-color;
}

.header {
  background-color: v.$primary-color;
}

.sidebar {
  border-color: v.$primary-color;
}
```

I would migrate components feature by feature and verify each change.

### **4. Avoid changing unrelated colors**

An important point: I wouldn't replace every occurrence of the old color automatically.

For example, the same color might be used for:

- Primary buttons.
- Error messages.
- Transaction status indicators.
- Charts.

These may have different business meanings.

I would map colors to semantic tokens so that changing the brand color doesn't accidentally change error or success indicators.

### **5. Test before releasing**

I would perform:

- Visual regression testing using Playwright.
- Component testing through Storybook.
- Responsive testing across mobile, tablet and desktop.
- Accessibility checks for text/background contrast.
- Functional regression testing for critical banking workflows.

I would also introduce a linting rule or code-review guideline to discourage new hardcoded brand colors.

## **Interview-ready answer**

First, I would scan the codebase to identify hardcoded colors using IDE search, command-line tools or Stylelint.

Then I would classify those colors into semantic categories such as primary, secondary, success, error and warning.

I would introduce centralized design tokens using SASS variables or CSS custom properties and gradually migrate the components to use those tokens.

I would avoid blindly replacing every matching color because the same color might have different business meanings in different components.

I would migrate feature by feature, validate the changes using Storybook and Playwright visual regression testing, and perform responsive and accessibility checks.

Finally, I would add linting rules and code-review guidelines to prevent new hardcoded brand colors.

This ensures the design change is consistent, controlled and doesn't introduce unexpected UI regressions.

## **Senior-level follow-up**

**What if the application supports multiple themes, such as Light Mode, Dark Mode and different client branding? Would you still use only SASS variables, or would you choose CSS custom properties?**

For an application supporting **Light Mode, Dark Mode and multiple client brands**, I would prefer **CSS custom properties combined with SASS**, rather than relying only on SASS variables.

The reason is that SASS variables are resolved at build time, whereas CSS custom properties can change dynamically at runtime without recompiling CSS.

## **1. SASS variables vs CSS custom properties**

| Feature                 | SASS variables                            | CSS custom properties                 |
| ----------------------- | ----------------------------------------- | ------------------------------------- |
| Processing              | Build time                                | Runtime                               |
| Dynamic theme switching | Not directly                              | Yes                                   |
| Browser support         | Compiled into CSS                         | Native browser feature                |
| Theme customization     | Requires generated styles or classes      | Easy using selectors                  |
| Best use                | Breakpoints, mixins, spacing calculations | Colors, backgrounds, text and borders |

## **2. Create centralized theme variables**

I would create a common theme file using CSS custom properties.

`_themes.scss`

```scss
:root,
[data-theme="light"] {
  --color-primary: #2563eb;
  --color-background: #ffffff;
  --color-text: #1e293b;
  --color-card: #f8fafc;
}

[data-theme="dark"] {
  --color-primary: #60a5fa;
  --color-background: #0f172a;
  --color-text: #f8fafc;
  --color-card: #1e293b;
}

[data-brand="client-a"] {
  --color-primary: #7c3aed;
}

[data-brand="client-b"] {
  --color-primary: #059669;
}
```

Now the application can use the same design tokens while changing the theme or client branding.

## **3. Consume theme variables in components**

`Button.module.scss`

```scss
.button {
  background-color: var(--color-primary);
  color: white;
}

.card {
  background-color: var(--color-card);
  color: var(--color-text);
}
```

Notice that components don't need to know which theme is active.

## **4. Implement theme switching in React**

```typescript
import { useState } from "react";

function App() {
  const [theme, setTheme] = useState("light");

  return (
    <div data-theme={theme}>
      <button
        onClick={() =>
          setTheme(theme === "light" ? "dark" : "light")
        }
      >
        Switch Theme
      </button>

      <Dashboard />
    </div>
  );
}

export default App;
```

When the theme changes, CSS custom properties update automatically. React doesn't need to modify individual component styles.

## **5. How would you support different client branding?**

I would separate the theme from the brand.

For example:

```typescript
<div data-theme="dark" data-brand="client-a">
  <App />
</div>
```

- `data-theme` controls light/dark appearance.
- `data-brand` controls client-specific colors.

This separation makes it easier to support multiple clients without duplicating components.

For a production application, I would also validate the allowed theme and brand values and persist the user's preference where appropriate.

## **6. Where would I still use SASS variables?**

I would continue using SASS for static design values and reusable styling logic.

```scss
$mobile-breakpoint: 767px;
$tablet-breakpoint: 1023px;

@mixin mobile {
  @media (max-width: $mobile-breakpoint) {
    @content;
  }
}
```

SASS is useful for:

- Breakpoints.
- Mixins.
- Functions.
- Spacing calculations.
- Reusable styling patterns.

CSS custom properties are useful for:

- Brand colors.
- Background colors.
- Text colors.
- Borders.
- Runtime theme switching.

## **Interview-ready answer**

For an application supporting multiple themes and client branding, I would use a combination of SASS and CSS custom properties.

I would use SASS for compile-time features such as mixins, functions, breakpoints and reusable styling logic.

For theme-dependent values like primary colors, backgrounds, text colors and borders, I would use CSS custom properties because they can be updated dynamically at runtime.

I would maintain separate theme configurations for light and dark modes and separate brand configurations for different clients.

In React, I would manage the selected theme through Context API or a centralized state management solution, depending on the application complexity.

This approach avoids duplicating components, supports runtime theme switching and makes the design system scalable for multiple clients.

## **Senior-level follow-up questions**

1. How would you prevent CSS custom property conflicts between multiple themes?
2. How would you persist the selected theme after refreshing the browser?
3. How would you avoid a flash of the wrong theme (FOUC) during initial page loading?
4. How would you implement tenant-based dynamic branding when the theme comes from an API?

These are common deeper discussion areas for a senior frontend architecture interview.

For a senior React developer interview, I would explain these four scenarios using a **centralized theme architecture with CSS custom properties, React Context, and API-driven tenant configuration**.

## **1. How would you prevent CSS custom property conflicts between multiple themes?**

I would follow three practices:

- Use a consistent naming convention.
- Scope theme variables using attributes or classes.
- Keep brand tokens separate from semantic design tokens.

**Example:**

```scss
:root {
  --app-color-primary: #2563eb;
  --app-color-background: #ffffff;
  --app-color-text: #1e293b;
}

[data-theme="dark"] {
  --app-color-primary: #60a5fa;
  --app-color-background: #0f172a;
  --app-color-text: #ffffff;
}

[data-brand="client-a"] {
  --app-brand-primary: #7c3aed;
}

[data-brand="client-b"] {
  --app-brand-primary: #059669;
}
```

Components consume semantic variables:

```scss
.button {
  background: var(--app-brand-primary);
  color: var(--app-color-text);
}
```

**Important:** I would define a clear precedence strategy. For example, the active theme controls background and text, while the selected brand controls primary brand colors.

I would also avoid defining competing selectors with equal specificity.

## **2. How would you persist the selected theme after refreshing the browser?**

I would persist the theme preference in localStorage.

**React example:**

```typescript
import { useEffect, useState } from "react";

type Theme = "light" | "dark";

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("theme");

    return savedTheme === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div>
      {children}
    </div>
  );
}
```

When the user selects dark mode, the preference is saved. On the next page load, React reads it and restores the theme.

**Senior-level consideration:**

For a banking application, I would distinguish between:

- User theme preference: localStorage or server-side user preferences.
- Authentication tokens: secure, HttpOnly cookies where appropriate.
- Tenant branding: trusted tenant configuration from the backend.

I would not store authentication credentials in localStorage just because I use it for theme preferences.

## **3. How would you avoid a flash of the wrong theme (FOUC) during initial page loading?**

FOUC occurs when the browser initially renders the default theme and later switches to the user's saved theme.

For example:

1. User previously selected dark mode.
2. Browser loads the application.
3. Light mode appears briefly.
4. React loads and reads localStorage.
5. Dark mode gets applied.

To avoid this, I would apply the theme **before React renders**.

Add a small inline script in `index.html`, inside the head:

```html
<script>
  (function () {
    const theme = localStorage.getItem("theme") || "light";

    document.documentElement.dataset.theme =
      theme === "dark" ? "dark" : "light";
  })();
</script>
```

Then React can initialize with the same stored preference.

Additional improvements:

- Define default theme variables in CSS.
- Avoid waiting for an API to load basic theme preferences.
- Use server-rendered theme information when using SSR.
- Avoid transitions during initial theme initialization if they cause visible flickering.

For production, I would also account for Content Security Policy (CSP), for example by using an approved nonce or external initialization script.

## **4. How would you implement tenant-based dynamic branding when the theme comes from an API?**

Consider a multi-tenant banking application where:

- Client A uses purple branding.
- Client B uses green branding.
- Client C uses blue branding.

The backend provides branding configuration based on the authenticated tenant.

**Step 1: API response**

```json
{
  "tenantId": "client-a",
  "branding": {
    "primaryColor": "#7c3aed",
    "secondaryColor": "#64748b",
    "backgroundColor": "#ffffff",
    "textColor": "#1e293b"
  }
}
```

**Step 2: Create a reusable theme provider**

```typescript
import React, { createContext, useEffect, useState } from "react";

type Branding = {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  textColor: string;
};

const defaultBranding: Branding = {
  primaryColor: "#2563eb",
  secondaryColor: "#64748b",
  backgroundColor: "#ffffff",
  textColor: "#1e293b",
};

export const ThemeContext = createContext(defaultBranding);

export function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [branding, setBranding] = useState(defaultBranding);

  useEffect(() => {
    const controller = new AbortController();

    async function loadBranding() {
      try {
        const response = await fetch("/api/tenant/branding", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to load branding");
        }

        const data = await response.json();

        setBranding(data.branding);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Branding API failed", error);
        }
      }
    }

    loadBranding();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const root = document.documentElement;

    root.style.setProperty(
      "--app-brand-primary",
      branding.primaryColor
    );

    root.style.setProperty(
      "--app-brand-secondary",
      branding.secondaryColor
    );

    root.style.setProperty(
      "--app-background",
      branding.backgroundColor
    );

    root.style.setProperty(
      "--app-text",
      branding.textColor
    );
  }, [branding]);

  return (
    <ThemeContext.Provider value={branding}>
      {children}
    </ThemeContext.Provider>
  );
}
```

**Step 3: Consume variables in SCSS**

```scss
.dashboard {
  background: var(--app-background);
  color: var(--app-text);
}

.primary-button {
  background: var(--app-brand-primary);
}
```

Now all components automatically reflect the tenant's branding.

### **Important production considerations**

For a real multi-tenant banking application, I would additionally:

1. Validate API color values before applying them to CSS.
2. Identify the tenant using trusted server-side authentication context, not an arbitrary client-supplied tenant ID.
3. Avoid displaying the wrong tenant's cached branding.
4. Provide fallback branding if the API fails.
5. Cache branding carefully, separating it by tenant.
6. Consider loading branding before rendering the main application to avoid FOUC.
7. Test color contrast and accessibility for every tenant theme.

## **Architecture overview**

**Tenant Branding API**

Tenant ID, primary color, secondary color, background

**React Theme Provider**

Fetch, validate and manage theme configuration

**CSS Custom Properties**

Apply tenant-specific design tokens

**React Components**

Dashboard, Header, Sidebar, Cards, Buttons

## **Interview-ready answer**

For multiple themes and tenant-based branding, I would implement a centralized theme management architecture.

First, I would use namespaced CSS custom properties and scope them through data attributes to avoid CSS conflicts.

Second, I would persist the user's theme preference using localStorage or a server-side preference, depending on the application requirements.

To prevent FOUC, I would apply the saved theme before React renders, using a small initialization script in the HTML head.

For tenant-based branding, I would fetch the tenant's design configuration from the backend, validate the values and dynamically update CSS custom properties through a centralized React Theme Provider.

I would also handle API failures with default branding, isolate cached configurations by tenant and validate accessibility contrast.

This approach allows us to support multiple clients and themes without duplicating React components or maintaining separate stylesheets for every tenant.

## **Test your senior-level understanding**

**Scenario:** The user switches to Dark Mode, but the tenant's API returns a new primary brand color. Which approach is best?

**Choose the best approach:**

A. Replace all CSS classes dynamically in React.

B. Keep theme and brand tokens separate, updating only the tenant's brand variables.

C. Reload the entire application whenever the API returns new colors.

D. Create separate React components for every tenant.

Check answer
