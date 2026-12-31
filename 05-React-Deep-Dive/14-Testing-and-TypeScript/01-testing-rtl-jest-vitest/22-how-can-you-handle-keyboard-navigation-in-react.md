# **How can you handle keyboard navigation in React components to improve accessibility?**

Keyboard navigation allows users to interact with a React application without using a mouse. It is especially important for users who rely on keyboards or assistive technologies.

In React, we handle keyboard accessibility using:

- Semantic HTML elements.
- `tabIndex`.
- Keyboard events such as `onKeyDown`.
- Focus management using `useRef`.
- ARIA attributes.
- Accessible component patterns.

## **1. Use semantic HTML elements**

Prefer native HTML elements because browsers already provide keyboard support.

Example:

```javascript
function Login() {
  return (
    <form>
      <label htmlFor="username">Username</label>

      <input id="username" type="text" />

      <button type="submit">
        Login
      </button>
    </form>
  );
}
```

Native buttons automatically support:

- Tab navigation.
- Enter key.
- Space key.
- Focus behavior.

Avoid using clickable `div` elements when a button is appropriate.

## **2. Handle keyboard events using onKeyDown**

Suppose we have a custom dropdown that should open when the user presses Enter or Space.

```javascript
import { useState } from "react";

function Dropdown() {
  const [open, setOpen] = useState(false);

  const handleKeyDown = (event) => {
    if (
      event.key === "Enter" ||
      event.key === " "
    ) {
      event.preventDefault();
      setOpen((previous) => !previous);
    }

    if (event.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div>
      <button
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen(!open)}
        onKeyDown={handleKeyDown}
      >
        Select Options
      </button>

      {open && (
        <div role="menu">
          <button role="menuitem">Profile</button>
          <button role="menuitem">Settings</button>
        </div>
      )}
    </div>
  );
}
```

**Important:** Native buttons already respond to Enter and Space. In this example, the extra keyboard handler is unnecessary for the button itself. For a production menu, implement the complete menu keyboard pattern, including focus management, arrow-key navigation and Escape behavior.

## **3. Manage focus using useRef**

Sometimes we need to move focus programmatically.

Example: After opening a modal, move focus to the first input.

```javascript
import { useEffect, useRef } from "react";

function LoginModal() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div role="dialog" aria-modal="true">
      <label htmlFor="email">Email</label>

      <input
        ref={inputRef}
        id="email"
        type="email"
      />

      <button>Submit</button>
    </div>
  );
}
```

For a production modal, we should also:

- Trap Tab and Shift+Tab within the modal.
- Close it with Escape when appropriate.
- Return focus to the element that opened it.
- Prevent interaction with background content while modal is active.

A tested accessible dialog library is often preferable to implementing these behaviors from scratch.

## **4. Use tabIndex correctly**

`tabIndex` controls whether an element participates in sequential keyboard navigation.

| Value           | Meaning                                                      |
| --------------- | ------------------------------------------------------------ |
| `tabIndex={0}`  | Included in normal Tab order                                 |
| `tabIndex={-1}` | Can receive programmatic focus but not normal Tab navigation |
| Positive value  | Creates a custom Tab order; generally avoid                  |

Example:

```javascript
function CustomCard() {
  return (
    <div
      tabIndex={0}
      role="button"
      aria-label="Open account details"
    >
      Account Details
    </div>
  );
}
```

However, a native button is better:

```javascript
<button onClick={openAccount}>
  Account Details
</button>
```

## **5. Implement arrow-key navigation**

For custom components such as tabs, menus and listboxes, arrow keys should move focus between options.

Example: A simplified accessible tab pattern.

```javascript
import { useState } from "react";

function Tabs() {
  const [active, setActive] = useState(0);

  const tabs = ["Overview", "Payments", "Reports"];

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      setActive((prev) => (prev + 1) % tabs.length);
    }

    if (event.key === "ArrowLeft") {
      setActive(
        (prev) => (prev - 1 + tabs.length) % tabs.length
      );
    }

    if (event.key === "Home") {
      setActive(0);
    }

    if (event.key === "End") {
      setActive(tabs.length - 1);
    }
  };

  return (
    <div role="tablist" aria-label="Account sections">
      {tabs.map((tab, index) => (
        <button
          key={tab}
          role="tab"
          aria-selected={active === index}
          aria-controls={`panel-${index}`}
          tabIndex={active === index ? 0 : -1}
          onClick={() => setActive(index)}
          onKeyDown={handleKeyDown}
        >
          {tab}
        </button>
      ))}

      <div
        role="tabpanel"
        id={`panel-${active}`}
      >
        {tabs[active]} content
      </div>
    </div>
  );
}
```

This illustrates roving `tabIndex` and keyboard selection. A complete implementation should also move actual DOM focus to the newly active tab, associate each tab with its panel using matching IDs, and support the chosen activation pattern.

## **6. Provide visible focus indicators**

Users should always be able to identify which element currently has keyboard focus.

CSS example:

```css
button:focus-visible,
input:focus-visible,
a:focus-visible {
  outline: 3px solid #005fcc;
  outline-offset: 3px;
}
```

Avoid:

```css
*:focus {
  outline: none;
}
```

Removing focus indicators without providing an accessible replacement makes keyboard navigation difficult.

## **7. Handle keyboard navigation in a real-world React application**

**Scenario: Banking application**

Suppose we have a payment form with:

- Account selection.
- Beneficiary dropdown.
- Amount input.
- Payment date.
- Submit button.

A keyboard user should be able to:

1. Press Tab to move through fields.
2. Use arrow keys to navigate custom dropdown options.
3. Press Enter or Space to activate buttons.
4. Press Escape to close open popups.
5. See a visible focus indicator.
6. Receive validation errors through accessible announcements.

We should also ensure that validation errors are associated with their inputs using `aria-describedby`.

Example:

```javascript
function PaymentForm() {
  return (
    <form>
      <label htmlFor="amount">
        Payment Amount
      </label>

      <input
        id="amount"
        type="number"
        aria-describedby="amount-error"
        aria-invalid="true"
      />

      <p id="amount-error" role="alert">
        Please enter a valid amount.
      </p>

      <button type="submit">
        Submit Payment
      </button>
    </form>
  );
}
```

In a real form, `aria-invalid` should reflect the actual validation state, and error announcements should avoid unnecessary repetition.

## **8. Tools for testing keyboard accessibility**

| Tool                  | Purpose                                |
| --------------------- | -------------------------------------- |
| Keyboard-only testing | Verify Tab, Enter, Space and Escape    |
| NVDA                  | Screen reader testing on Windows       |
| VoiceOver             | Screen reader testing on Apple devices |
| axe DevTools          | Accessibility issue detection          |
| Lighthouse            | Accessibility auditing                 |
| Playwright            | Automated keyboard interaction tests   |

## **Senior-level interview answer**

"In React, I improve keyboard accessibility by using semantic HTML elements first, because native buttons, links and inputs already provide keyboard support.

For custom components such as dropdowns, tabs and modals, I implement appropriate keyboard interactions using `onKeyDown`, manage focus using `useRef`, and use ARIA attributes to communicate component states to assistive technologies.

I also ensure visible focus indicators, logical Tab order, Escape handling and proper focus restoration. Finally, I test the application using keyboard-only navigation, screen readers and accessibility tools such as axe."

## **Quick interview revision**

| Keyboard key | Expected behavior                                 |
| ------------ | ------------------------------------------------- |
| Tab          | Move to next focusable element                    |
| Shift + Tab  | Move to previous focusable element                |
| Enter        | Activate buttons and links                        |
| Space        | Activate buttons                                  |
| Escape       | Close dialogs and popups                          |
| Arrow keys   | Navigate within components such as tabs and menus |
| Home         | Move to first item in supported widgets           |
| End          | Move to last item in supported widgets            |

**Important senior-level point:** Don't add custom keyboard handlers to native HTML controls unnecessarily. Prefer native browser behavior and implement custom keyboard interactions only when building widgets that need them.
