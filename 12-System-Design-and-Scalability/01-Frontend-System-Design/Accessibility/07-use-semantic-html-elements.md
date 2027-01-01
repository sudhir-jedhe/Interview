# Use semantic HTML elements

You're developing a complex React application and need to ensure proper accessibility for users with disabilities. How would you approach implementing accessible navigation menus?

For a complex React application, I would implement accessible navigation menus by following **WCAG guidelines, semantic HTML, keyboard navigation, ARIA attributes, and screen-reader compatibility**.

My goal would be to ensure that users can navigate the entire application using a keyboard, screen reader, or other assistive technology without depending on a mouse.

## **1. Use semantic HTML elements**

I would use semantic HTML instead of generic `div` elements.

For example:

```javascript
function Navigation() {
  return (
    <nav aria-label="Main navigation">
      <ul>
        <li>
          <a href="/dashboard">Dashboard</a>
        </li>
        <li>
          <a href="/accounts">Accounts</a>
        </li>
        <li>
          <a href="/payments">Payments</a>
        </li>
      </ul>
    </nav>
  );
}
```

**Why?**

- `<nav>` identifies the navigation region.
- `<a>` provides native keyboard accessibility.
- `<ul>` and `<li>` communicate the menu structure.
- `aria-label` helps screen-reader users identify different navigation regions.

## **2. Implement keyboard navigation**

Users should be able to navigate menus without a mouse.

Important keyboard interactions:

| Key         | Expected behavior                                       |
| ----------- | ------------------------------------------------------- |
| Tab         | Move to the next focusable element                      |
| Shift + Tab | Move to the previous element                            |
| Enter       | Activate a link or button                               |
| Space       | Activate a button                                       |
| Escape      | Close an open submenu                                   |
| Arrow keys  | Navigate items in custom menu widgets where appropriate |

For a standard website navigation menu, native Tab navigation is usually sufficient.

For custom widgets such as ARIA menus or listboxes, I would implement the keyboard interaction pattern defined by WAI-ARIA.

## **3. Implement accessible dropdown menus**

Consider a banking application with navigation items such as Accounts, Payments and Investments.

A dropdown should:

- Open using keyboard and mouse.
- Expose its expanded state.
- Allow users to reach submenu links.
- Close using Escape.
- Return focus to the trigger when appropriate.

Example:

```js
import { useState, useRef } from "react";

function DropdownMenu() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);

  const closeMenu = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div>
      <button
        ref={buttonRef}
        aria-expanded={open}
        aria-controls="accounts-menu"
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) {
            closeMenu();
          }
        }}
      >
        Accounts
      </button>

      {open && (
        <ul id="accounts-menu">
          <li>
            <a href="/accounts/savings">Savings Account</a>
          </li>
          <li>
            <a href="/accounts/current">Current Account</a>
          </li>
        </ul>
      )}
    </div>
  );
}
```

**Important:** This is a simplified example. In production, I would also manage focus when opening the submenu, close it appropriately when focus leaves, and handle outside clicks. If focus is moved into the submenu, Escape should return it to the trigger.

For ordinary website navigation, I generally prefer semantic navigation links and disclosure buttons rather than `role="menu"`. ARIA menu roles are intended for application-style menus and require more complex keyboard behavior.

## **4. Provide visible focus indicators**

Keyboard users must be able to identify which element currently has focus.

```css
a:focus-visible,
button:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 3px;
}
```

I would avoid removing browser outlines unless an equally visible replacement is provided.

## **5. Support screen readers with ARIA attributes**

ARIA attributes provide additional information about interactive elements.

| Attribute             | Purpose                                                    |
| --------------------- | ---------------------------------------------------------- |
| `aria-label`          | Provides an accessible name                                |
| `aria-expanded`       | Indicates whether a dropdown is open                       |
| `aria-controls`       | Identifies the controlled element                          |
| `aria-current="page"` | Identifies the current page                                |
| `aria-haspopup`       | Indicates that an element opens a popup                    |
| `aria-hidden`         | Hides content from assistive technologies when appropriate |

Example:

```html
<a href="/dashboard" aria-current="page"> Dashboard </a>
```

I would use ARIA only where necessary. Semantic HTML should be the starting point.

## **6. Handle focus management during navigation**

In a Single Page Application, React Router changes the page without a full browser refresh.

This can create accessibility problems because screen-reader users may not know that navigation has occurred.

I would:

- Update the document title after route changes.
- Move focus to the main heading or main content after navigation, where appropriate.
- Preserve logical focus when opening and closing menus.
- Ensure focus is not lost when components unmount.
- Announce important navigation or status changes when necessary.

Example:

```js
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

function PageContent({ children }) {
  const location = useLocation();
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, [location.pathname]);

  return (
    <main>
      <h1 ref={headingRef} tabIndex={-1}>
        Page Content
      </h1>

      {children}
    </main>
  );
}
```

In a production application, I would use the actual page heading and coordinate focus management with the routing architecture.

## **7. Test accessibility**

I would combine automated testing with manual testing.

| Tool                  | Purpose                                |
| --------------------- | -------------------------------------- |
| Lighthouse            | Accessibility audit                    |
| axe DevTools          | Detect accessibility violations        |
| React Testing Library | Test keyboard interactions             |
| Playwright            | End-to-end keyboard navigation         |
| NVDA                  | Screen-reader testing on Windows       |
| VoiceOver             | Screen-reader testing on macOS and iOS |

Example React Testing Library test:

```javascript
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

test("opens and closes dropdown using keyboard", async () => {
  const user = userEvent.setup();

  render(<DropdownMenu />);

  const button = screen.getByRole("button", {
    name: "Accounts",
  });

  await user.click(button);

  expect(button).toHaveAttribute("aria-expanded", "true");

  await user.keyboard("{Escape}");

  expect(button).toHaveAttribute("aria-expanded", "false");
  expect(button).toHaveFocus();
});
```

I would also test:

- Keyboard-only navigation.
- Screen-reader announcements.
- Zoom up to 200% or more.
- Color contrast.
- Mobile navigation.
- Focus visibility and logical focus order.

## **8. Real-world production scenario**

**Scenario: Banking application with complex navigation**

Imagine an application with:

- Main navigation.
- Nested account menus.
- Investment dropdowns.
- User profile menu.
- Mobile navigation drawer.

I would create a reusable accessible navigation component with:

1. Semantic navigation structure.
2. Consistent keyboard interaction.
3. Correct ARIA attributes.
4. Focus management.
5. Responsive behavior.
6. Automated accessibility tests.

I would also establish accessibility standards in the shared component library so every development team follows the same implementation.

## **9. Senior-level interview answer**

"I would approach accessible navigation by following WCAG guidelines and using semantic HTML as the foundation.

First, I would use navigation, lists, links and buttons appropriately. Then I would implement keyboard accessibility, ensuring users can navigate using Tab, Shift+Tab, Enter, Space and Escape.

For dropdown menus, I would manage expanded states using ARIA attributes and ensure proper focus management. I would also provide visible focus indicators and support screen readers through meaningful labels and accessible names.

Since React applications are often single-page applications, I would pay special attention to focus management during route changes.

Finally, I would validate the implementation using axe, Lighthouse, React Testing Library, Playwright and manual screen-reader testing.

For a large application, I would build reusable accessible navigation components and enforce accessibility checks through the CI/CD pipeline."

**Important senior-level distinction:** A navigation menu and an ARIA application menu are not necessarily the same thing. For typical website navigation, use links and disclosure buttons. Use `role="menu"` only when implementing the full application-menu keyboard interaction pattern.
