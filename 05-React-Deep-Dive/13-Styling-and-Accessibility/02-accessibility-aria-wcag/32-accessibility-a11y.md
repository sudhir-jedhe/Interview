# **Accessibility (A11y) — Senior React Developer Deep Dive**

Your cheat sheet covers the right fundamentals. For senior-level React interviews, take accessibility one step further: understand **semantic HTML, keyboard interaction, focus management, screen-reader announcements, dynamic state, and automated testing**.

Accessibility is not simply adding ARIA attributes. It is ensuring that users can perceive, understand, navigate and operate the application.

## **1. Important corrections to your cheat sheet**

Before diving into implementation, a few details need refinement.

| Your statement                                 | More accurate understanding                                                                                   |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Only one H1 per page                           | One primary H1 is a useful convention, not an absolute WCAG requirement.                                      |
| Empty `alt=""` should be avoided               | Correct for informative images, but empty alt is correct for decorative images.                               |
| Semantic HTML improves SEO                     | It can improve document structure and machine understanding, but accessibility and SEO are separate concerns. |
| ARIA improves accessibility                    | Incorrect ARIA can make accessibility worse.                                                                  |
| Every clickable element needs keyboard support | Use native interactive elements such as buttons and links wherever possible.                                  |
| WCAG AA is recommended                         | WCAG 2.2 AA is a common target for modern web applications.                                                   |
| Lighthouse accessibility audit                 | Useful for detecting issues, but cannot establish complete accessibility compliance.                          |

**Remember:** Native HTML first. ARIA second. Custom JavaScript interaction only when necessary.

## **2. The four WCAG principles — POUR**

**P — Perceivable**

Users must be able to perceive the information.

Examples: alt text, captions, contrast, text resizing.

**O — Operable**

Users must be able to operate the interface.

Examples: keyboard navigation, visible focus, no keyboard traps.

**U — Understandable**

Users must understand the information and operation.

Examples: clear labels, predictable navigation, useful errors.

**R — Robust**

Content must work with different browsers and assistive technologies.

Examples: valid semantics, accessible names, correct roles and states.

## **3. Semantic HTML — the foundation**

Consider these two implementations.

**Bad:**

```javascript
<div className="button" onClick={submit}>
  Submit
</div>
```

**Good:**

```javascript
<button type="button" onClick={submit}>
  Submit
</button>
```

Why is the second better?

The native button automatically provides:

- Keyboard focus.
- Enter and Space activation.
- Button semantics for screen readers.
- Native disabled behavior.
- Consistent browser interaction.

With a `div`, you would need to recreate much of this behavior.

### **Semantic HTML mapping**

| Requirement         | Correct element                  |
| ------------------- | -------------------------------- |
| Navigation          | `nav`                            |
| Main content        | `main`                           |
| Page heading        | `h1`                             |
| Section             | `section`                        |
| Independent content | `article`                        |
| Action              | `button`                         |
| Navigation          | `a`                              |
| Form                | `form`                           |
| Input label         | `label`                          |
| Related fields      | `fieldset`                       |
| Status message      | `output` or suitable live region |

A common interview question:

**What is the difference between a button and an anchor?**

- Button: performs an action.
- Anchor: navigates to a resource or location.

Don't use an anchor without a meaningful `href` just to make something clickable.

## **4. Images and text alternatives**

There are three common situations.

**Informative image:**

```javascript
<img
  src="/sales-chart.png"
  alt="Sales increased from 100 units in 2023 to 180 units in 2024"
/>
```

**Decorative image:**

```javascript
<img src="/decoration.png" alt="" />
```

**Functional image:**

```javascript
<button aria-label="Close dialog">
  <img src="/close.svg" alt="" />
</button>
```

The button provides the accessible name. The icon is decorative within the button.

For complex charts, provide a meaningful summary and an accessible data table or equivalent detailed information. A caption alone may not communicate all the data.

## **5. Keyboard accessibility**

This is one of the most important practical interview topics.

Standard keyboard behavior:

| Key         | Typical behavior                                   |
| ----------- | -------------------------------------------------- |
| Tab         | Move forward through focusable elements            |
| Shift + Tab | Move backward                                      |
| Enter       | Activate links and buttons                         |
| Space       | Activate buttons; scroll in ordinary page contexts |
| Escape      | Close many dialogs, menus and popovers             |
| Arrow keys  | Navigate within certain composite widgets          |

Not every interactive component should respond to every key. Follow the relevant interaction pattern.

### **Focus indicators**

```css
:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 3px;
}
```

Avoid:

```css
*:focus {
  outline: none;
}
```

Unless you provide an equally visible replacement.

### **Tab order**

Avoid using positive `tabIndex` values:

```javascript
// ❌
<button tabIndex={5}>Save</button>

// ❌
<div tabIndex={0}>Click me</div>

// ✅
<button>Save</button>
```

`tabIndex={0}` is appropriate when a custom component genuinely needs to participate in keyboard navigation, but native elements are preferable.

## **6. Forms — labels, validation and errors**

Consider a login form.

```javascript
function LoginForm() {
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!email.includes("@")) {
      setError("Enter a valid email address");
      return;
    }

    setError("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="email">Email address</label>

      <input
        id="email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "email-error" : undefined}
      />

      {error && (
        <p id="email-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit">Sign in</button>
    </form>
  );
}
```

Important details:

- Use an actual label.
- Associate descriptions with `aria-describedby`.
- Use `aria-invalid` when validation fails.
- Explain how to fix the error.
- Preserve entered values when validation fails.
- Move focus appropriately when submitting a form with multiple errors.

For a large form, consider an error summary that links to invalid fields.

## **7. ARIA — use it correctly**

ARIA stands for Accessible Rich Internet Applications.

It communicates semantic information and state to assistive technologies.

It does not automatically implement keyboard behavior.

| Attribute          | Purpose                              |
| ------------------ | ------------------------------------ |
| `aria-label`       | Accessible name                      |
| `aria-labelledby`  | Name from another element            |
| `aria-describedby` | Additional description               |
| `aria-hidden`      | Hide content from accessibility tree |
| `aria-expanded`    | Expanded/collapsed state             |
| `aria-controls`    | Identifies controlled content        |
| `aria-current`     | Identifies current item              |
| `aria-live`        | Announces dynamic updates            |
| `aria-invalid`     | Indicates invalid input              |
| `aria-pressed`     | Toggle button state                  |

### **Example: Accessible expandable menu**

```javascript
function Menu() {
  const [open, setOpen] = React.useState(false);

  return (
    <div>
      <button
        aria-expanded={open}
        aria-controls="navigation-menu"
        onClick={() => setOpen((value) => !value)}
      >
        Menu
      </button>

      <ul id="navigation-menu" hidden={!open}>
        <li>
          <a href="/home">Home</a>
        </li>
        <li>
          <a href="/about">About</a>
        </li>
        <li>
          <a href="/contact">Contact</a>
        </li>
      </ul>
    </div>
  );
}
```

The button communicates its expanded state.

For a production menu, also consider:

- Whether focus should move into the menu.
- Escape-key behavior.
- Closing when appropriate.
- Focus restoration.
- Whether this is actually a disclosure menu or a menu-button widget.

Don't add `role="menu"` to an ordinary navigation list unless implementing the corresponding menu keyboard interaction pattern.

## **8. Accessible modal implementation**

This is a common senior React interview scenario.

A modal must handle more than visibility.

Requirements:

1. Dialog has an accessible name.
2. Focus moves into the dialog when opened.
3. Tab navigation remains within the modal.
4. Escape closes it when appropriate.
5. Focus returns to the opener when closed.
6. Background content is unavailable while modal is active.
7. Dialog is announced correctly by assistive technologies.

A native HTML `<dialog>` can provide useful behavior.

```javascript
import { useEffect, useRef } from "react";

function AccessibleDialog({ open, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog ref={dialogRef} aria-labelledby="dialog-title" onClose={onClose}>
      <h2 id="dialog-title">Confirm Payment</h2>

      <p>Do you want to continue?</p>

      <button onClick={onClose}>Cancel</button>

      <button onClick={onClose}>Confirm</button>
    </dialog>
  );
}
```

This is a starting point. A production implementation must also handle the dialog's initial focus, focus restoration, controlled close behavior, and avoiding state synchronization loops. The native dialog provides modal focus behavior and Escape handling when opened with `showModal()`.

## **9. Dynamic UI — screen-reader announcements**

Consider a search box.

A user searches for a customer. The API returns 25 results.

A sighted user sees the result count, but a screen-reader user may not know that the content changed.

Use a live region:

```javascript
function SearchResults({ results, loading }) {
  return (
    <section>
      <div role="status" aria-live="polite">
        {loading
          ? "Searching customers..."
          : `${results.length} customers found`}
      </div>

      {results.map((customer) => (
        <p key={customer.id}>{customer.name}</p>
      ))}
    </section>
  );
}
```

Common live-region choices:

- `aria-live="polite"`: announce when convenient.
- `aria-live="assertive"`: interruptive announcement for urgent information.
- `role="alert"`: important error or alert message.
- `role="status"`: advisory information.

Don't announce every keystroke or every minor state change. Excessive announcements make applications difficult to use.

## **10. Color contrast and visual accessibility**

WCAG contrast requirements:

| Content                             | AA                                            | AAA                                   |
| ----------------------------------- | --------------------------------------------- | ------------------------------------- |
| Normal text                         | 4.5:1                                         | 7:1                                   |
| Large text                          | 3:1                                           | 4.5:1                                 |
| UI components and graphical objects | 3:1 for applicable non-text contrast criteria | No equivalent general 7:1 requirement |

Large text generally means at least 18pt regular or 14pt bold.

Also consider:

- Don't communicate success and failure through color alone.
- Support browser zoom and text resizing.
- Avoid text embedded in images where actual text can be used.
- Provide visible hover, focus, selected and disabled states.
- Respect reduced-motion preferences.

Example:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

This is a broad fallback; individual animations should still be designed appropriately.

## **11. React accessibility architecture**

For a large React application, accessibility should be part of the component architecture.

A possible structure:

```plaintext
src/
├── shared/
│   └── ui/
│       ├── Button/
│       ├── Modal/
│       ├── Input/
│       ├── Select/
│       ├── Tabs/
│       ├── Tooltip/
│       └── DataTable/
│
├── capabilities/
│   ├── authentication/
│   ├── orders/
│   └── payments/
│
└── accessibility/
    ├── focus-management/
    ├── announcements/
    └── keyboard/
```

Shared components should establish consistent accessible behavior.

For example, a reusable Button should handle:

- Native button semantics.
- Disabled state.
- Accessible naming.
- Focus visibility.
- Loading state.
- Preventing accidental duplicate submissions where appropriate.

A reusable Modal should handle focus, keyboard navigation, accessible naming and dismissal.

**Important:** Accessibility should not be a single utility folder. It must be part of every component's implementation and acceptance criteria.

## **12. Accessibility testing strategy**

No single tool can prove that an application is fully accessible.

Use multiple testing layers.

**Recommended testing stack**

**axe DevTools**

Automated accessibility checks.

[Official website](https://www.deque.com/axe/devtools/?utm_source=chatgpt.com)

[File:Google Lighthouse logo.svg - Wikimedia Commons](https://images.openai.com/static-rsc-4/sgZB_rMlyP6h0CdtiUfP6Wadh8zIW6XK-_QXOKW0LrXCItsvewVQvZa3xhntuyPElN6kR-nvYIJ8B5X95jBDbV6Sxvyd9wJYoD-hlu1MEkQNh5onjg3yVX2P3IKmdw_lFJXddPs_RTGQDMeJKJH7EXv3ucZsEyn4s5LSEB5UzSU?purpose=inline)

**Lighthouse**

Automated accessibility audits.

[Documentation](https://developer.chrome.com/docs/lighthouse/?utm_source=chatgpt.com)

[| James L. Warnken](https://images.openai.com/static-rsc-4/ZW1vf4e8f5ufYJv75X8wgAVutR1LkUf3_WrwDb16o4usGNPKetfHD6x-A-CtoG3K4iXDId-2X4N159-hXOQWRtdaP4iN-EtMv5Purp5TljFQVr8sy8Ns8XvDdtooL8TxtL3ltvQItQ1TEZtApOB5cvXhFTMZWeXHZax3sZyrii8?purpose=inline)

**NVDA**

Screen-reader testing.

[Official website](https://www.nvaccess.org/?utm_source=chatgpt.com)

[Accessibility | Universal Design for Learning](https://images.openai.com/static-rsc-4/jmMiYcrELupz-cLJQKqAG0G8zR7AZ_Xo0_TaU05cbJs0ggQ507DTkEEmLEXQ-uCqEAwYzO5Jd5YIXkZ3t3MqwJxCSq7L1rU6dVfUPvJru7twSQE2kK7dZ41rHMMuiUzZZxp5FxST7IYYIE9QMjhvdu2o04OocG2gK2KFNGCXCbM?purpose=inline)

**WebAIM**

Contrast checking and accessibility resources.

[Official website](https://webaim.org/?utm_source=chatgpt.com)

### **React automated tests**

Use `jest-axe` or `axe-core` with React Testing Library.

```javascript
import { render } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";

expect.extend(toHaveNoViolations);

test("button has no detectable accessibility violations", async () => {
  const { container } = render(<button>Save</button>);

  const results = await axe(container);

  expect(results).toHaveNoViolations();
});
```

This catches some accessibility issues, but it cannot verify every interaction or screen-reader experience.

### **Manual testing checklist**

- Can you navigate the complete page using only a keyboard?
- Can you see where keyboard focus is?
- Does Tab follow a sensible order?
- Can you close dialogs with Escape?
- Does focus return to the correct element?
- Are errors announced?
- Are form fields properly labelled?
- Does the page work with a screen reader?
- Does content remain usable at 200% zoom?
- Does the interface respect reduced-motion preferences?

# **13. Senior React accessibility interview scenarios**

These are particularly useful for real-world architecture and implementation discussions.

**10 interview questions**

10/10 revealed

**1. A custom div button works with a mouse but not a keyboard. How do you fix it?**

Replace it with a native button. If a custom role is genuinely necessary, implement focusability, Enter/Space behavior, disabled semantics and visible focus.

Hide answer

**2. A modal opens, but keyboard users can still focus background buttons. What is wrong?**

The modal does not correctly isolate interaction. Use showModal() or an established dialog implementation, manage focus and make background content inert while open.

Hide answer

**3. An API returns an error, but screen-reader users don't notice it. What do you do?**

Render a meaningful error message using an appropriate alert or live region, associate it with the relevant field, and consider focus placement for form-level errors.

Hide answer

**4. A button contains only a search icon. How do you make it accessible?**

Give the button an accessible name, such as aria-label='Search'. Hide a decorative icon from the accessibility tree.

Hide answer

**5. A table has 50,000 rows. How do you make virtual scrolling accessible?**

Preserve logical keyboard navigation and meaningful table semantics. Ensure assistive technology can understand the visible content and provide an alternative interaction when necessary.

Hide answer

**6. A tooltip appears only on mouse hover. What is wrong?**

It must also work for keyboard focus, remain available while the pointer moves into it when required, and not contain essential information that is inaccessible otherwise.

Hide answer

**7. A toast disappears after two seconds. Is that accessible?**

Not necessarily. Important information may disappear before users can perceive it. Use suitable announcements, sufficient display time and a way to access important information again.

Hide answer

**8. A custom dropdown uses div elements. What should you implement?**

Prefer a native select when suitable. Otherwise implement the correct combobox/listbox pattern, keyboard interactions, focus behavior, selection state and accessible relationships.

Hide answer

**9. A form has ten invalid fields. Where should focus go?**

Provide an error summary or focus the first invalid field, associate each error with its input and ensure users can navigate to the remaining errors.

Hide answer

**10. Lighthouse reports 100 accessibility score. Can you declare the app WCAG compliant?**

No. Automated tools detect only a subset of issues. Manual keyboard, screen-reader, visual and user testing are still required.

Hide answer

## **14. Recommended accessibility acceptance criteria**

Use these as part of your Definition of Done for every React feature.

**A11y Definition of Done**

# **0%**

All interactive controls are keyboard accessible.

All inputs have accessible labels.

All informative images have appropriate text alternatives.

Decorative images and icons are hidden from assistive technology where appropriate.

Focus indicators are visible.

Keyboard focus is managed correctly for dialogs and overlays.

Errors and important dynamic updates are announced.

Color is not the only way information is communicated.

Text and relevant UI contrast requirements are met.

Automated accessibility checks run in CI.

Critical user journeys receive manual keyboard and screen-reader testing.

Reset checklist

## **15. Official references**

- [W3C — WCAG standards](https://www.w3.org/WAI/standards-guidelines/wcag/?utm_source=chatgpt.com)
- [W3C — ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/?utm_source=chatgpt.com)
- [MDN — Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility?utm_source=chatgpt.com)
- [React documentation](https://react.dev/?utm_source=chatgpt.com)

**Final senior-level takeaway:**

Accessibility is an architectural quality, not a last-minute UI enhancement.

A well-designed React application should make accessible behavior the default in its shared components, feature implementations, testing strategy and development workflow.
