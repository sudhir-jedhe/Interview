## **17. What are A11y issues? How do you handle them?**

**A11y (Accessibility)** means making web applications usable by everyone, including people with visual, hearing, motor, or cognitive disabilities.

The abbreviation A11y represents _Accessibility_ (A + 11 letters + y).

The goal is to ensure users can interact with an application using different assistive technologies, such as screen readers, keyboard navigation, and voice control.

## **1. Common accessibility (A11y) issues**

| Issue                    | Example                                | Solution                               |
| ------------------------ | -------------------------------------- | -------------------------------------- |
| Missing alt text         | Image has no description               | Add meaningful `alt`                   |
| Poor keyboard navigation | Cannot access buttons using Tab        | Use semantic HTML and keyboard support |
| Missing labels           | Input has no accessible name           | Use `<label>`                          |
| Poor color contrast      | Light text on light background         | Meet WCAG contrast requirements        |
| Missing focus indicator  | Cannot identify focused element        | Add visible `:focus-visible` styles    |
| Incorrect HTML           | Using `div` instead of button          | Use semantic elements                  |
| Missing ARIA             | Custom component has no role/name      | Add appropriate ARIA attributes        |
| Dynamic content          | Screen reader doesn't announce updates | Use `aria-live` when appropriate       |
| Modal accessibility      | Keyboard focus escapes the modal       | Implement focus management             |
| Heading hierarchy        | Skipping heading levels unnecessarily  | Maintain logical heading structure     |

## **2. How do you handle A11y in React?**

### **A. Use semantic HTML**

Bad:

```javascript
<div onClick={handleSubmit}>Submit</div>
```

Good:

```javascript
<button type="button" onClick={handleSubmit}>
  Submit
</button>
```

Why?

- Keyboard support is built in.
- Screen readers understand the element.
- It supports standard button behavior.

### **B. Provide accessible labels**

Bad:

```javascript
<input type="text" placeholder="Enter email" />
```

Good:

```javascript
<label htmlFor="email">Email</label>
<input id="email" type="email" />
```

### **C. Add alternative text to images**

```javascript
<img src="/profile.png" alt="User profile" />
```

For decorative images:

```javascript
<img src="/decoration.png" alt="" />
```

### **D. Support keyboard navigation**

Users should be able to navigate using:

- Tab – Move forward.
- Shift + Tab – Move backward.
- Enter – Activate buttons and links.
- Space – Activate buttons and toggle controls.
- Escape – Close dialogs and menus when appropriate.
- Arrow keys – Navigate within certain widgets.

Example:

```javascript
function Button() {
  return <button onClick={() => alert("Clicked")}>Submit</button>;
}
```

Native buttons already support keyboard interaction.

### **E. Manage focus in modals**

When opening a modal:

1. Move focus into the modal.
2. Keep keyboard focus within the modal.
3. Support Escape to close it when appropriate.
4. Restore focus to the element that opened it.

Use an accessible dialog implementation rather than relying only on `aria-modal`.

### **F. Use ARIA attributes appropriately**

ARIA provides additional accessibility information when native HTML isn't sufficient.

Example:

```javascript
function SearchBox() {
  return (
    <div>
      <label htmlFor="search">Search products</label>

      <input id="search" type="search" aria-describedby="search-help" />

      <p id="search-help">Enter a product name.</p>
    </div>
  );
}
```

For dynamic updates:

```javascript
<div aria-live="polite">{loading ? "Loading..." : "Products loaded"}</div>
```

Use native HTML semantics first. Incorrect or unnecessary ARIA can make accessibility worse.

## **3. Important React A11y scenarios**

| Component    | Accessibility considerations                     |
| ------------ | ------------------------------------------------ |
| Modal        | Focus trap, Escape, accessible name              |
| Dropdown     | Keyboard navigation, expanded state              |
| Tabs         | Arrow keys, selected state, tab relationships    |
| Form         | Labels, validation messages, error announcements |
| Data table   | Proper table headers and relationships           |
| Accordion    | Button semantics, `aria-expanded`                |
| Toast        | Appropriate live announcements                   |
| Autocomplete | Keyboard navigation, active option announcements |

Example: accessible accordion.

```javascript
function Accordion() {
  const [open, setOpen] = React.useState(false);

  return (
    <section>
      <h3>
        <button
          aria-expanded={open}
          aria-controls="panel"
          onClick={() => setOpen(!open)}
        >
          Account Information
        </button>
      </h3>

      <div id="panel" hidden={!open}>
        Account details go here.
      </div>
    </section>
  );
}
```

## **4. How do you test accessibility?**

Some useful tools:

- **axe DevTools** – Detect accessibility violations.
- **Lighthouse** – Accessibility audits.
- **WAVE** – Identify accessibility issues.
- **NVDA** – Screen reader testing on Windows.
- **VoiceOver** – Screen reader testing on Apple devices.

Also perform manual testing:

1. Navigate the entire application using only a keyboard.
2. Test with a screen reader.
3. Check color contrast.
4. Verify visible focus indicators.
5. Test forms and error messages.
6. Test responsive layouts and browser zoom.

## **5. What is WCAG?**

**WCAG (Web Content Accessibility Guidelines)** provides internationally recognized accessibility standards.

It has four main principles: POUR.

| Principle      | Meaning                                   |
| -------------- | ----------------------------------------- |
| Perceivable    | Users can perceive the content            |
| Operable       | Users can operate the interface           |
| Understandable | Content and behavior are understandable   |
| Robust         | Content works with assistive technologies |

Common conformance levels:

- A – Basic accessibility requirements.
- AA – Common target for production applications.
- AAA – More stringent accessibility requirements.

## **6. Senior React interview questions**

1. What is the difference between `aria-label` and `aria-labelledby`?
2. What is the difference between semantic HTML and ARIA?
3. How do you implement keyboard navigation in a custom dropdown?
4. How do you manage focus when opening and closing a modal?
5. What is the difference between `aria-live="polite"` and `aria-live="assertive"`?
6. How do you make a React form accessible?
7. How do you handle accessibility in dynamically loaded content?
8. Why should we avoid using `div` elements for buttons?
9. How do you test accessibility in CI/CD?
10. What is the difference between WCAG A, AA, and AAA?

**Senior-level interview answer:**

"I follow accessibility from the component design stage. I prefer semantic HTML, provide accessible labels, ensure keyboard navigation, manage focus correctly, maintain sufficient color contrast, and use ARIA only when necessary. I also include automated accessibility checks using axe and Lighthouse, along with manual keyboard and screen-reader testing."

**Important:** Accessibility is not just adding ARIA attributes. It is making the complete user experience usable without depending on a mouse, vision, or a particular input method.

# **10 Senior React A11y Interview Questions and Answers**

## **1. What is the difference between **`aria-label`** and **`aria-labelledby`**?**

Both provide an accessible name for an element, but they get the name from different places.

`aria-label` provides the accessible name directly as a string.

```javascript
<button aria-label="Close dialog">
  <span>×</span>
</button>
```

A screen reader announces the button as "Close dialog".

`aria-labelledby` references another element's ID to obtain its accessible name.

```javascript
<h2 id="dialog-title">Delete Account</h2>

<div
  role="dialog"
  aria-labelledby="dialog-title"
>
  Are you sure you want to continue?
</div>
```

A screen reader uses the heading text as the dialog's accessible name.

| aria-label                       | aria-labelledby                         |
| -------------------------------- | --------------------------------------- |
| Provides a direct text label     | References existing text                |
| Does not require another element | Requires an element ID                  |
| Useful for icon-only buttons     | Useful when visible text already exists |

**Interview tip:** Prefer `aria-labelledby` when suitable visible text already exists. Avoid unnecessarily duplicating visible text with `aria-label`.

## **2. What is the difference between semantic HTML and ARIA?**

**Semantic HTML** uses elements that communicate their purpose and behavior.

Examples:

```html
<header>
  <nav>
    <main>
      <article>
        <button>
          <form></form>
        </button>
      </article>
    </main>
  </nav>
</header>
```

**ARIA** (Accessible Rich Internet Applications) adds accessibility information to elements, especially custom widgets.

Example:

```javascript
<div role="button" tabIndex={0} aria-label="Save changes">
  Save
</div>
```

However, this is less desirable than:

```javascript
<button type="button">Save</button>
```

| Semantic HTML                     | ARIA                                             |
| --------------------------------- | ------------------------------------------------ |
| Defines meaning and behavior      | Adds accessibility semantics                     |
| Provides native keyboard behavior | Does not automatically provide keyboard behavior |
| Preferred approach                | Used when native HTML is insufficient            |
| Examples: button, nav, main       | Examples: aria-label, aria-expanded              |

**Important rule:**

> No ARIA is better than bad ARIA. Prefer native semantic HTML whenever possible.

## **3. How do you implement keyboard navigation in a custom dropdown?**

A custom dropdown should support:

- Enter or Space: Open dropdown or select an option.
- Arrow Down: Move to the next option.
- Arrow Up: Move to the previous option.
- Escape: Close dropdown.
- Home: Move to the first option.
- End: Move to the last option.

Example using React:

```javascript
import { useState } from "react";

const options = ["React", "Angular", "Vue"];

function Dropdown() {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selected, setSelected] = useState("");

  function handleKeyDown(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);

      setActiveIndex((prev) => Math.min(prev + 1, options.length - 1));
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setOpen(true);

      setActiveIndex((prev) => Math.max(prev - 1, 0));
    }

    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();

      if (!open) {
        setOpen(true);
      } else {
        setSelected(options[activeIndex]);
        setOpen(false);
      }
    }

    if (e.key === "Escape") {
      setOpen(false);
    }

    if (e.key === "Home") {
      e.preventDefault();
      setActiveIndex(0);
    }

    if (e.key === "End") {
      e.preventDefault();
      setActiveIndex(options.length - 1);
    }
  }

  return (
    <div>
      <button
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="language-list"
        onKeyDown={handleKeyDown}
        onClick={() => setOpen((prev) => !prev)}
      >
        {selected || "Select language"}
      </button>

      {open && (
        <ul id="language-list" role="listbox" aria-label="Languages">
          {options.map((option, index) => (
            <li
              key={option}
              id={`option-${index}`}
              role="option"
              aria-selected={selected === option}
              onClick={() => {
                setSelected(option);
                setOpen(false);
              }}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
```

**Important:** This is an illustrative starting point, not a complete production dropdown. A production implementation must also manage focus or `aria-activedescendant`, option announcements, outside clicks, type-ahead search, and focus restoration.

For a real listbox, follow the WAI-ARIA listbox pattern. A native `<select>` is preferable when custom behavior is unnecessary.

## **4. How do you manage focus when opening and closing a modal?**

Focus management is important because keyboard and screen-reader users need to know where they are.

### **When opening a modal**

1. Save the currently focused element.
2. Open the modal.
3. Move focus to an appropriate element inside it.
4. Keep Tab and Shift+Tab navigation within the modal.
5. Make background content unavailable for interaction.

### **When closing a modal**

1. Close the modal.
2. Restore focus to the element that opened it, if it still exists.

Example:

```javascript
import { useEffect, useRef } from "react";

function Modal({ open, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (open) {
      closeButtonRef.current?.focus();
    }
  }, [open]);

  if (!open) return null;

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <h2 id="modal-title">Confirm Action</h2>

      <p>Are you sure?</p>

      <button ref={closeButtonRef} onClick={onClose}>
        Close
      </button>
    </div>
  );
}
```

This demonstrates initial focus only. A production modal also needs focus trapping, Escape handling, background inertness, and focus restoration. Prefer a tested accessible dialog primitive where possible.

**Senior-level point:** Focus management is not optional for modal dialogs. It is part of the component's accessibility contract.

## **5. What is the difference between **`aria-live="polite"`** and **`aria-live="assertive"`**?**

Both announce dynamic content changes to screen readers.

### `aria-live="polite"`

The announcement waits until the screen reader has an appropriate opportunity.

```javascript
<div aria-live="polite">
  {loading ? "Loading products..." : "Products loaded"}
</div>
```

Use cases:

- Search results updated.
- Product list refreshed.
- Background loading status.
- Non-urgent notifications.

### `aria-live="assertive"`

The announcement is given priority and may interrupt current speech.

```javascript
<div role="alert">Your session is about to expire.</div>
```

Use cases:

- Important urgent errors.
- Critical status messages requiring immediate attention.

| Polite                      | Assertive                          |
| --------------------------- | ---------------------------------- |
| Non-urgent                  | Urgent                             |
| Does not normally interrupt | May interrupt current announcement |
| Used for routine updates    | Used for critical messages         |

**Interview tip:** Don't use `assertive` for every notification. Excessive interruptions create a poor screen-reader experience.

## **6. How do you make a React form accessible?**

Important practices:

1. Associate every input with a label.
2. Provide clear validation messages.
3. Connect errors using `aria-describedby`.
4. Use `aria-invalid` for invalid fields.
5. Don't communicate errors using color alone.
6. Provide keyboard-accessible submission.
7. Announce important dynamic validation feedback.

Example:

```javascript
import { useState } from "react";

function EmailForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="email">Email address</label>

      <input
        id="email"
        type="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setError("");
        }}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "email-error" : undefined}
      />

      {error && <p id="email-error">{error}</p>}

      <button type="submit">Submit</button>
    </form>
  );
}
```

For complex forms, also consider:

- Focus the first invalid field after submission.
- Provide an error summary.
- Explain required fields.
- Preserve entered values after validation errors.
- Announce submission success or failure.

## **7. How do you handle accessibility in dynamically loaded content?**

Dynamic content can be difficult for screen-reader users because content changes without a page reload.

Examples:

- API search results.
- Infinite scrolling.
- Notifications.
- Lazy-loaded dashboard widgets.
- Loading and error states.

