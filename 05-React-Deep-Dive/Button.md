***Button.md***

```js
//index.js
import React, { Component } from "react";
import styles from "./index.module.css";
import cx from "classnames";
import PropTypes from "prop-types";

class Button extends Component {
  static propTypes = {
    onClick: PropTypes.func,
    children: PropTypes.node,
    variant: PropTypes.string,
    className: PropTypes.string,
    label: PropTypes.string,
    size: PropTypes.string,
    disabledClassName: PropTypes.string,
    disabled: PropTypes.bool
  };

  static defaultProps = {
    className: "",
    label: "",
    size: "",
    variant: "basic",
    disabled: false,
    disabledClassName: ""
  };

  handleButtonClick = event => {
    const { onClick, disabled } = this.props;

    if (disabled) return;

    onClick &&
      onClick({
        event
      });
  };

  renderChildren = () => {
    const { label, children } = this.props;

    if (label) {
      return label;
    }

    if (children) {
      return children;
    }

    return "Button";
  };

  render() {
    const {
      className,
      size,
      variant,
      disabled,
      disabledClassName
    } = this.props;

    const _className = cx(
      className,
      styles[size],
      styles.button,
      styles[variant],
      {
        [styles.disabled]: disabled,
        [disabledClassName]: disabled
      }
    );

    return (

        {this.renderChildren()}

    );
  }
}

export default Button;




//index.modules.css
.button {
    position: relative;
    font-size: 14px;
    font-weight: 600;
    text-align: center;
    padding: 0.7em 1.2em;
    cursor: pointer;
    user-select: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 32px;
    min-width: 96px;
    border-radius: 4px;
    background-color: #fff;
    border: 1px solid;
    color: #fff;
    -webkit-transition: background 0.2s ease;
    -moz-transition: background 0.2s ease;
    -o-transition: background 0.2s ease;
    transition: background 0.2s ease;
  }

  .medium {
    font-size: 16px;
  }

  .large {
    font-size: 18px;
  }

  .outline {
    background-color: #fff;
    border-color: #3777d1;
    color: #3777d1;
  }

  .outline:hover {
    background-color: #3777d1;
    border-color: #3777d1;
    color: #fff;
  }

  .basic {
    background-color: #3777d1;
    border-color: #3777d1;
    color: #fff;
  }

  .basic:hover {
    background-color: #fff;
    border-color: #fff;
    color: #3777d1;
  }

  .link {
    background-color: transparent;
    color: #4c4c4c;
    box-shadow: none;
  }

  .link:hover {
    color: #40a9ff;
    background-color: transparent;
  }

  .secondary {
    background-color: #fff;
    border-color: rgb(186, 186, 186);
    color: #4c4c4c;
  }

  .secondary:hover {
    background-color: #eee;
    border-color: #eee;
  }

  .primary {
    background-color: #2fcb53;
    border-color: #2fcb53;
    color: #fff;
  }

  .primary:hover {
    background-color: #48dd84;
    border-color: #48dd84;
  }

  .danger {
    color: #fff;
    background-color: rgb(214, 69, 64);
    border-color: rgb(214, 69, 64);
  }

  .danger:hover {
    background-color: rgb(208, 50, 45);
    border-color: rgb(208, 50, 45);
  }

  .disabled {
    background-color: #fff;
    border-color: #bababa;
    color: #bababa;
    box-shadow: none;
    opacity: 0.7;
    cursor: not-allowed;
    border: 1px solid;
  }

  .disabled:hover {
    background-color: #fff;
    color: #bababa;
    border-color: #bababa;
  }


  ReactDOM.render(
    <div className="abc">
      <Button label="Basic" variant="basic" />
      <Button label="Link" variant="link" />
      <Button label="Secondary" variant="secondary" />
      <Button label="Danger" variant="danger" />
      <Button label="Disabled" disabled={true} />
      <Button label="Primary" variant="primary" />
      <Button label="Outline" variant="outline" />
      <Button label="Medium" variant="primary" size="medium" />
      <Button label="Large" variant="outline" size="large" />
    </div>,
    document.getElementById("root")
  );
```

# **Button Component — Senior React Code Review**

Your implementation is a reusable Button component using **class components, CSS Modules, classnames, and PropTypes**.

The overall approach is good, but there are some important issues to fix before using it in a production component library.

## **1. Issues in the current implementation**

| Issue                  | Explanation                                                              | Recommended fix                         |
| ---------------------- | ------------------------------------------------------------------------ | --------------------------------------- |
| Missing button element | `render()` does not return an actual HTML button                         | Use `<button>`                          |
| Click event handling   | Passing `{ event }` instead of the native event changes the callback API | Pass `event` directly                   |
| Disabled handling      | Manual disabled check is insufficient                                    | Use native `disabled` attribute         |
| Missing `type`         | Button inside a form defaults to submit                                  | Default to `type="button"`              |
| `renderChildren()`     | Empty children such as `0` are ignored                                   | Use explicit fallback logic             |
| PropTypes              | `variant` and `size` accept any string                                   | Use `oneOf()`                           |
| Accessibility          | No accessible loading or focus handling                                  | Add focus styles and appropriate labels |
| CSS hover              | Disabled buttons can still have hover styling conflicts                  | Use `:not(:disabled):hover`             |

**Most important:** Native HTML buttons already provide keyboard accessibility, disabled behavior, focus handling, and form integration. Don't unnecessarily recreate browser behavior.

## **2. Improved production-ready Button component**

I would keep the class component for an interview exercise if the goal is to understand legacy React code, but for a new component library, I would use a functional component.

```javascript

// Button.jsx

import React from "react";
import PropTypes from "prop-types";
import cx from "classnames";

import styles from "./Button.module.css";

const Button = ({
  onClick,
  children,
  variant,
  className,
  label,
  size,
  disabledClassName,
  disabled,
  type,
  fullWidth,
  loading,
  ...rest
}) => {
  const buttonClassName = cx(
    styles.button,
    styles[variant],
    size && styles[size],
    className,
    {
      [styles.disabled]: disabled,
      [disabledClassName]: disabled && disabledClassName,
      [styles.fullWidth]: fullWidth,
      [styles.loading]: loading,
    }
  );

  const handleClick = (event) => {
    if (disabled || loading) return;

    onClick?.(event);
  };

  const content = label || children || "Button";

  return (
    <button
      type={type}
      className={buttonClassName}
      onClick={handleClick}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <>
          <span className={styles.spinner} aria-hidden="true" />
          <span>{content}</span>
        </>
      ) : (
        content
      )}
    </button>
  );
};

Button.propTypes = {
  onClick: PropTypes.func,
  children: PropTypes.node,
  variant: PropTypes.oneOf([
    "basic",
    "primary",
    "secondary",
    "outline",
    "link",
    "danger",
  ]),
  className: PropTypes.string,
  label: PropTypes.string,
  size: PropTypes.oneOf(["small", "medium", "large", ""]),
  disabledClassName: PropTypes.string,
  disabled: PropTypes.bool,
  type: PropTypes.oneOf(["button", "submit", "reset"]),
  fullWidth: PropTypes.bool,
  loading: PropTypes.bool,
};

Button.defaultProps = {
  variant: "basic",
  className: "",
  label: "",
  size: "",
  disabled: false,
  disabledClassName: "",
  type: "button",
  fullWidth: false,
  loading: false,
};

export default Button;

```

### **Why use&#x20;**`...rest`**?**

It allows the reusable component to accept native button attributes without defining every possible prop.

For example:

```javascript
<Button
  label="Save"
  variant="primary"
  type="submit"
  aria-label="Save customer details"
  title="Save customer details"
  data-testid="save-button"
/>
```

Be careful not to spread props after controlled properties such as `disabled`, `onClick`, or `className`, because that could override the component's intended behavior.

## **3. Improved CSS Module**

```css

/* Button.module.css */

.button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  min-width: 96px;
  height: 36px;
  padding: 0.7em 1.2em;

  font-size: 14px;
  font-weight: 600;
  text-align: center;

  border: 1px solid transparent;
  border-radius: 4px;

  cursor: pointer;
  user-select: none;

  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease;
}

.button:focus-visible {
  outline: 3px solid rgba(55, 119, 209, 0.35);
  outline-offset: 2px;
}

/* Sizes */

.small {
  font-size: 12px;
  height: 28px;
}

.medium {
  font-size: 16px;
  height: 40px;
}

.large {
  font-size: 18px;
  height: 48px;
}

/* Variants */

.basic {
  background: #3777d1;
  border-color: #3777d1;
  color: #fff;
}

.basic:not(:disabled):hover {
  background: #fff;
  color: #3777d1;
}

.primary {
  background: #2fcb53;
  border-color: #2fcb53;
  color: #fff;
}

.primary:not(:disabled):hover {
  background: #48dd84;
}

.outline {
  background: #fff;
  border-color: #3777d1;
  color: #3777d1;
}

.outline:not(:disabled):hover {
  background: #3777d1;
  color: #fff;
}

.secondary {
  background: #fff;
  border-color: #bababa;
  color: #4c4c4c;
}

.secondary:not(:disabled):hover {
  background: #eee;
}

.link {
  background: transparent;
  border-color: transparent;
  color: #4c4c4c;
  box-shadow: none;
}

.link:not(:disabled):hover {
  color: #40a9ff;
}

.danger {
  background: #d64540;
  border-color: #d64540;
  color: #fff;
}

.danger:not(:disabled):hover {
  background: #d0322d;
}

/* Disabled */

.disabled,
.button:disabled {
  background: #f5f5f5;
  border-color: #bababa;
  color: #999;
  cursor: not-allowed;
  opacity: 0.7;
}

/* Additional features */

.fullWidth {
  width: 100%;
}

.loading {
  cursor: wait;
}

.spinner {
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .button {
    transition: none;
  }

  .spinner {
    animation: none;
  }
}

```

## **4. Usage examples**

```javascript

import Button from "./Button";

function App() {
  return (
    <div className="button-container">
      <Button label="Basic" variant="basic" />

      <Button label="Primary" variant="primary" />

      <Button label="Secondary" variant="secondary" />

      <Button label="Danger" variant="danger" />

      <Button label="Outline" variant="outline" />

      <Button label="Link" variant="link" />

      <Button label="Medium" size="medium" />

      <Button label="Large" size="large" />

      <Button label="Disabled" disabled />

      <Button label="Loading" loading />

      <Button
        label="Save"
        variant="primary"
        onClick={(event) => {
          console.log(event);
        }}
      />
    </div>
  );
}

export default App;

```

## **5. Important senior-level concepts**

### **A. Why use CSS Modules?**

CSS Modules provide locally scoped class names.

Without CSS Modules:

```css
.button {
  background: blue;
}
```

This class can conflict with another `.button` class elsewhere.

With CSS Modules:

```javascript
<button className={styles.button}>
  Save
</button>
```

The build system generates a locally scoped class name.

### **B. Why use&#x20;**`classnames`**?**

It makes conditional class handling easier.

Without `classnames`:

```javascript
const className =
  styles.button +
  (disabled ? " " + styles.disabled : "");
```

With `classnames`:

```javascript
const className = cx(styles.button, {
  [styles.disabled]: disabled,
});
```

It also supports conditional combinations and arrays of classes.

### **C. Why use&#x20;**`PropTypes.oneOf()`**?**

This restricts the allowed values.

```javascript
variant: PropTypes.oneOf([
  "basic",
  "primary",
  "secondary",
  "danger",
])
```

It provides runtime development warnings when an unsupported variant is passed.

For a TypeScript component library, use a union type instead.

```typescript
type ButtonVariant =
  | "basic"
  | "primary"
  | "secondary"
  | "danger"
  | "outline"
  | "link";
```

### **D. Why use native&#x20;**`disabled`**?**

Compare:

```javascript
<button className={styles.disabled}>
  Save
</button>
```

This only changes appearance.

```javascript
<button disabled>
  Save
</button>
```

This actually prevents normal interaction, removes the button from the tab order, and exposes its disabled state to assistive technology.

## **6. Senior React interview scenarios**

**Test your understanding**

6/6

**1. A developer passes disabled=true, but the click handler still executes. How do you fix it?**

Use the native disabled attribute on the button. Also ensure the component doesn't accidentally override it through prop spreading. Native disabled behavior should be the primary protection.

**2. Why should a reusable button default to type=button?**

A button inside a form defaults to submit. Defaulting to button prevents accidental form submission. Callers explicitly set type=submit when needed.

**3. How would you prevent users from submitting a form multiple times?**

Use a loading or submitting state, disable the button while the request is pending, and enforce duplicate-submission protection on the backend when the operation requires it.

**4. Why might styles[variant] return undefined?**

The caller passed an unsupported variant or the corresponding CSS Module class does not exist. Restrict variants with PropTypes or TypeScript and provide a fallback.

**5. Should a button component support both label and children?**

It can, but the API should define precedence clearly. Children are generally more flexible because they allow icons and formatted content. Avoid ambiguous combinations.

**6. How would you test a reusable Button component?**

Test rendering, variants, sizes, click callbacks, disabled behavior, form type, keyboard interaction, accessible names, and loading state using React Testing Library.

## **7. Additional scenarios to consider in a real component library**

- Icon-only buttons need an accessible name, such as `aria-label`.
- Loading buttons should communicate their busy state.
- Buttons inside forms need explicit submit/reset behavior.
- A link that navigates should generally be an anchor, not a button.
- Disabled controls should not rely only on CSS.
- Focus indicators must remain visible for keyboard users.
- Button variants should be consistent across the design system.

**My recommendation:** In a senior interview, explain that a Button is not simply a styled HTML element. It is a design-system primitive that must provide consistent styling, predictable behavior, accessibility, extensibility, and backward compatibility.

# **Button Component — 7 Advanced Production Scenarios**

These seven points are important when building a reusable Button component for an enterprise React application or design system.

Let's understand each with practical implementation examples.

## **1. Icon-only buttons need an accessible name**

**Scenario:** You have a delete button that displays only a trash icon.

Problem:

```javascript
<button>
  <TrashIcon />
</button>
```

A screen reader may announce this simply as "button" without explaining its purpose.

Solution:

```javascript
<button
  type="button"
  aria-label="Delete customer"
  onClick={handleDelete}
>
  <TrashIcon aria-hidden="true" />
</button>
```

For a reusable component:

```javascript
<Button
  icon={<TrashIcon />}
  aria-label="Delete customer"
  variant="danger"
/>
```

**Senior-level consideration:**

- Icon-only buttons must have an accessible name.
- Decorative icons should use `aria-hidden="true"`.
- Tooltips can supplement accessible names but should not replace them.

## **2. Loading buttons should communicate their busy state**

**Scenario:** A user clicks Submit Payment. The API takes three seconds to respond. The user clicks multiple times.

Solution:

```javascript
function PaymentForm() {
  const [loading, setLoading] = React.useState(false);

  const handlePayment = async () => {
    if (loading) return;

    setLoading(true);

    try {
      await submitPayment();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      loading={loading}
      disabled={loading}
      onClick={handlePayment}
    >
      Submit Payment
    </Button>
  );
}
```

Inside the reusable button:

```javascript
<button
  disabled={disabled || loading}
  aria-busy={loading || undefined}
>
  {loading ? (
    <>
      <Spinner aria-hidden="true" />
      <span>Processing...</span>
    </>
  ) : (
    children
  )}
</button>
```

**Senior-level consideration:**

Disabling the button prevents ordinary repeated interaction, but it does not guarantee that the backend operation executes only once.

For important operations such as payments, use backend idempotency keys and appropriate transaction handling.

## **3. Buttons inside forms need explicit submit/reset behavior**

**Scenario:** You have Save and Cancel buttons inside a form.

Incorrect:

```javascript
<form onSubmit={handleSubmit}>
  <button onClick={handleCancel}>
    Cancel
  </button>

  <button onClick={handleSubmit}>
    Save
  </button>
</form>
```

The default button type is `submit`, so Cancel can accidentally submit the form.

Correct:

```javascript
<form onSubmit={handleSubmit}>
  <button type="button" onClick={handleCancel}>
    Cancel
  </button>

  <button type="submit">
    Save
  </button>

  <button type="reset">
    Reset
  </button>
</form>
```

Recommended defaults for reusable components:

```javascript
Button.defaultProps = {
  type: "button",
};
```

**Senior-level consideration:** Let the form's `onSubmit` handle submission and validation. Avoid manually invoking the same submit handler from both the button's click event and the form's submit event.

## **4. A link that navigates should generally be an anchor, not a button**

**Scenario:** A user clicks "View Profile" and navigates to another page.

Incorrect:

```javascript
<button onClick={() => navigate("/profile")}>
  View Profile
</button>
```

Better:

```javascript
<a href="/profile">
  View Profile
</a>
```

For React Router:

```javascript
import { Link } from "react-router-dom";

<Link to="/profile">
  View Profile
</Link>
```

Why?

| Button                        | Anchor / Link                      |
| ----------------------------- | ---------------------------------- |
| Performs an action            | Navigates somewhere                |
| Submit, delete, save          | Open a page or route               |
| Triggers application behavior | Represents a destination           |
| Supports disabled state       | Supports link navigation semantics |

A link should not be made to look disabled using only CSS if navigation must be prevented. If navigation is unavailable, render non-interactive text or another appropriate semantic element.

**Senior-level consideration:** Semantic HTML improves keyboard behavior, screen-reader interpretation, browser context menus, and opening links in new tabs.

## **5. Disabled controls should not rely only on CSS**

**Scenario:** A developer applies a disabled CSS class but forgets to prevent clicks.

Incorrect:

```javascript
<button className={disabled ? "disabled" : ""}>
  Save
</button>
```

This button still receives interaction.

Correct:

```javascript
<button disabled={disabled}>
  Save
</button>
```

For custom interactive elements, additional logic may be required, but prefer native buttons whenever possible.

An important distinction:

| Attribute                  | Behavior                                                                       |
| -------------------------- | ------------------------------------------------------------------------------ |
| `disabled`                 | Prevents normal interaction and removes from tab order                         |
| `aria-disabled="true"`     | Communicates disabled state but does not prevent interaction                   |
| CSS `pointer-events: none` | Prevents pointer interaction, but not all keyboard or programmatic interaction |

**When would you use&#x20;**`aria-disabled`**?**

Sometimes a control needs to remain discoverable in keyboard navigation while unavailable. In that case, use `aria-disabled="true"` and explicitly prevent activation in the event handler.

## **6. Focus indicators must remain visible for keyboard users**

**Scenario:** A user navigates through a banking application using the Tab key.

If the button has no visible focus indicator, the user cannot easily identify which control is currently selected.

Use:

```css
.button:focus-visible {
  outline: 3px solid #3777d1;
  outline-offset: 3px;
}
```

Avoid:

```css
.button:focus {
  outline: none;
}
```

`focus-visible` is useful because it generally shows focus styling for keyboard navigation without necessarily showing the same outline for every pointer interaction.

**Senior-level consideration:**

- Maintain sufficient contrast.
- Do not remove browser focus styles without replacing them.
- Test with keyboard-only navigation.
- Ensure focus remains visible in all button variants and themes.

## **7. Button variants should be consistent across the design system**

**Scenario:** Your application has 30 screens and 50 developers. Each developer creates buttons with different colors, sizes, and hover behavior.

This creates inconsistent UX and increases maintenance costs.

Define centralized variants:

```javascript
export const BUTTON_VARIANTS = {
  PRIMARY: "primary",
  SECONDARY: "secondary",
  OUTLINE: "outline",
  DANGER: "danger",
  LINK: "link",
};
```

Define sizes:

```javascript
export const BUTTON_SIZES = {
  SMALL: "small",
  MEDIUM: "medium",
  LARGE: "large",
};
```

Usage:

```javascript
<Button variant={BUTTON_VARIANTS.PRIMARY}>
  Save
</Button>

<Button variant={BUTTON_VARIANTS.DANGER}>
  Delete
</Button>

<Button size={BUTTON_SIZES.LARGE}>
  Continue
</Button>
```

You can also centralize design tokens:

```css
:root {
  --button-primary-bg: #3777d1;
  --button-primary-hover: #285fae;

  --button-danger-bg: #d64540;

  --button-radius: 4px;

  --button-height-small: 28px;
  --button-height-medium: 36px;
  --button-height-large: 48px;
}
```

**Senior-level consideration:**

- Maintain consistent variants across applications.
- Use design tokens rather than hardcoded colors everywhere.
- Avoid allowing arbitrary variants without design-system approval.
- Support theming without duplicating component logic.
- Document component behavior and visual states in Storybook.

## **8. Complete production checklist**

Use this checklist when reviewing a reusable Button component.

**Component review**

# **0%**

Uses a native button element

Supports accessible names for icon-only buttons

Supports loading and aria-busy

Defaults to type=button

Supports submit and reset types

Uses native disabled behavior

Supports keyboard navigation

Has visible focus indicators

Uses consistent design-system variants

Supports small, medium and large sizes

Supports custom className

Does not trigger duplicate critical operations

Has unit and accessibility tests

Supports theming and design tokens

Reset checklist

## **9. Final senior-level interview answer**

If the interviewer asks, "How would you design a reusable Button component for an enterprise React application?", you can answer:

> I would build the Button as a reusable design-system component using semantic HTML and a consistent API.
>
> It would support variants, sizes, icons, loading states, disabled states, and custom styling.
>
> I would use native button behavior for keyboard accessibility, form submission, and disabled handling. Icon-only buttons would have accessible names, and keyboard focus indicators would remain visible.
>
> I would centralize design tokens and variants to maintain visual consistency across applications.
>
> Finally, I would add unit tests, accessibility tests, Storybook documentation, and backward-compatible changes to ensure the component remains reliable as the design system grows.

**Key senior-level principle:** A reusable component must be predictable, accessible, extensible, and consistent—not just visually reusable.
z