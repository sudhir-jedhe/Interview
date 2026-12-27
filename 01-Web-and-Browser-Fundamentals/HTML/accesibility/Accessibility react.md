# **Accessibility in HTML and React.js**

## **1. What is Accessibility?**

Accessibility (A11y) means designing and developing web applications so that **everyone can use them**, including people with visual, hearing, motor or cognitive disabilities.

For example, a banking application should be usable by:

- A visually impaired person using a screen reader.
- A person who cannot use a mouse and relies on a keyboard.
- A person with color blindness.
- A person who needs larger text or better contrast.

**Interview definition:**

Accessibility means making web applications perceivable, operable, understandable and robust for all users, regardless of their abilities.

These are the four WCAG principles (POUR).

## **2. Four principles of accessibility (POUR)**

| Principle      | Meaning                            | Example                            |
| -------------- | ---------------------------------- | ---------------------------------- |
| Perceivable    | Users can perceive the information | Image alt text, captions, contrast |
| Operable       | Users can operate the application  | Keyboard navigation, visible focus |
| Understandable | Application is easy to understand  | Clear labels and error messages    |
| Robust         | Works with assistive technologies  | Semantic HTML and correct ARIA     |

## **3. How do you implement accessibility in React?**

### **1. Use Semantic HTML**

Avoid using `<div>` for everything.

```javascript
function Dashboard() {
  return (
    <>
      <header>
        <nav aria-label="Main navigation">
          <a href="/dashboard">Dashboard</a>
          <a href="/accounts">Accounts</a>
        </nav>
      </header>

      <main>
        <h1>Banking Dashboard</h1>
      </main>
    </>
  );
}
```

**Benefit:** Screen readers can understand the page structure.

### **2. Add Alt Text to Images**

```javascript
<img
  src="/profile.png"
  alt="User profile"
/>
```

For decorative images:

```javascript
<img src="/background.png" alt="" />
```

**Benefit:** Screen readers can communicate meaningful image descriptions.

### **3. Keyboard Navigation**

Users should be able to operate the application without a mouse.

Important keyboard keys:

- Tab – Move to the next interactive element.
- Shift + Tab – Move backward.
- Enter – Activate links and buttons.
- Space – Activate buttons and checkboxes.
- Escape – Close dialogs and menus when appropriate.

Use native buttons:

```javascript
function SaveButton() {
  return (
    <button type="button" onClick={saveData}>
      Save
    </button>
  );
}
```

Avoid:

```javascript
<div onClick={saveData}>
  Save
</div>
```

A `div` does not automatically provide button keyboard behavior.

### **4. Proper Form Labels**

Bad example:

```javascript
<input placeholder="Enter Email" />
```

Better example:

```javascript
<label htmlFor="email">
  Email Address
</label>

<input
  id="email"
  type="email"
  name="email"
/>
```

**Benefit:** Screen readers can identify the input's purpose.

### **5. ARIA Attributes**

ARIA stands for Accessible Rich Internet Applications.

It provides additional accessibility information when native HTML semantics are insufficient.

Example:

```javascript
<button
  aria-label="Close dialog"
  onClick={closeDialog}
>
  X
</button>
```

Other commonly used ARIA attributes:

| Attribute          | Purpose                                           |
| ------------------ | ------------------------------------------------- |
| `aria-label`       | Provides an accessible name                       |
| `aria-labelledby`  | References an element that labels another element |
| `aria-describedby` | References descriptive information                |
| `aria-expanded`    | Indicates expanded or collapsed state             |
| `aria-hidden`      | Hides content from assistive technologies         |
| `aria-live`        | Announces dynamic content updates                 |
| `aria-invalid`     | Indicates invalid input                           |

Important: Prefer native HTML elements first. Don't add ARIA attributes unnecessarily.

### **6. Color Contrast**

Text should have sufficient contrast against its background.

Example:

**Good contrast**

Account Balance: ₹50,000

**Poor contrast**

Account Balance: ₹50,000

WCAG AA generally requires:

- Normal text: contrast ratio at least 4.5:1.
- Large text: contrast ratio at least 3:1.

Never communicate important information using color alone.

### **7. Accessible Error Messages**

```javascript
function EmailField({ error }) {
  return (
    <div>
      <label htmlFor="email">Email</label>

      <input
        id="email"
        type="email"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "email-error" : undefined}
      />

      {error && (
        <p id="email-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
```

**Benefit:** Users can identify what went wrong and how to fix it.

## **4. How do you test accessibility?**

As a Senior React Developer, I would use a combination of automated and manual testing.

| Tool                   | Purpose                                       |
| ---------------------- | --------------------------------------------- |
| Lighthouse             | Accessibility audits                          |
| axe DevTools           | Detect accessibility violations               |
| eslint-plugin-jsx-a11y | Catch accessibility issues during development |
| WAVE                   | Identify accessibility issues                 |
| NVDA                   | Screen reader testing on Windows              |
| VoiceOver              | Screen reader testing on Apple devices        |
| Keyboard testing       | Verify mouse-free navigation                  |

**Practical testing checklist:**

- Can I navigate the entire application using only a keyboard?
- Are all buttons and links accessible?
- Do all form fields have labels?
- Do images have appropriate alt text?
- Is the keyboard focus visible?
- Are color contrast ratios sufficient?
- Are error messages accessible?
- Do dialogs manage focus correctly?
- Does the application work with screen readers?

## **5. Real-world banking dashboard example**

Imagine you are developing a banking dashboard with:

- Login form.
- Account balance.
- Transaction table.
- Search and filter.
- Transfer money modal.

| Component         | Accessibility implementation           |
| ----------------- | -------------------------------------- |
| Login             | Labels, input types, accessible errors |
| Dashboard         | Semantic HTML, heading hierarchy       |
| Account balance   | Readable text, not color alone         |
| Transaction table | Proper table headers                   |
| Search            | Accessible label                       |
| Transfer modal    | Focus management, Escape handling      |
| Buttons           | Native button elements                 |
| Notifications     | Appropriate live announcements         |

## **6. Senior React Developer interview answer**

Accessibility is an important part of frontend development. It ensures that our application can be used by everyone, including people with visual, hearing, motor or cognitive disabilities.

In my React applications, I follow WCAG guidelines and focus on four principles: Perceivable, Operable, Understandable and Robust.

I use semantic HTML elements, proper form labels, image alt text, keyboard navigation, visible focus indicators, appropriate ARIA attributes and sufficient color contrast.

For testing, I use Lighthouse, axe DevTools and eslint-plugin-jsx-a11y. I also perform manual keyboard and screen reader testing.

For example, in a banking application, I ensure that users can navigate transaction tables, fill transfer forms and interact with confirmation dialogs without depending on a mouse.

My goal is to make accessibility part of component development rather than treating it as a final testing activity.

## **7. Important senior-level interview questions**

1. What is the difference between WCAG and WAI-ARIA?
2. What is the difference between `aria-label` and `aria-labelledby`?
3. How do you make a React modal accessible?
4. How do you manage keyboard focus in a modal?
5. What is a screen reader, and how does it interact with React?
6. How do you make a dropdown accessible?
7. What is the difference between `role="button"` and a native `<button>`?
8. How do you announce API loading and error messages to screen readers?
9. How do you test accessibility in a CI/CD pipeline?
10. How do you make a dynamic React form WCAG compliant?

**My recommendation:** For a Senior React Developer interview, pay particular attention to accessible Modal, Dropdown, Dynamic Form, Data Table and keyboard navigation. These are common practical areas where interviewers can assess whether you understand accessibility beyond definitions.

# **Senior React Developer – Accessibility Interview Questions**

These 10 questions test whether you can implement accessibility in real React applications, not just explain its definition.

A good approach is to understand **WCAG guidelines, semantic HTML, ARIA, keyboard interaction, focus management and accessibility testing**.

## **1. What is the difference between WCAG and WAI-ARIA?**

**WCAG** stands for Web Content Accessibility Guidelines.

**WAI-ARIA** stands for Web Accessibility Initiative – Accessible Rich Internet Applications.

| WCAG                                                 | WAI-ARIA                                            |
| ---------------------------------------------------- | --------------------------------------------------- |
| Defines accessibility guidelines                     | Provides attributes to improve accessibility        |
| Explains what makes a website accessible             | Adds semantics and state information to UI elements |
| Focuses on accessibility outcomes                    | Helps assistive technologies understand custom UI   |
| Includes principles, guidelines and success criteria | Includes roles, states and properties               |
| Used to evaluate accessibility compliance            | Used when native HTML semantics are insufficient    |

**Example: WCAG requirements**

- Users should be able to navigate using a keyboard.
- Text should have sufficient color contrast.
- Images should have appropriate text alternatives.
- Forms should provide understandable labels and errors.

**Example: WAI-ARIA in React**

```javascript
function SearchButton() {
  return (
    <button aria-label="Search transactions">
      <SearchIcon />
    </button>
  );
}
```

Here, `aria-label` provides an accessible name for the button.

**Interview answer:**

WCAG defines the accessibility standards that applications should follow, whereas WAI-ARIA provides attributes that help assistive technologies understand interactive components. I use WCAG as the accessibility benchmark and ARIA when native HTML semantics alone are insufficient.

Important: ARIA does not automatically make an application WCAG compliant. Native semantic HTML should be preferred whenever possible.

## **2. What is the difference between&#x20;**`aria-label`**&#x20;and&#x20;**`aria-labelledby`**?**

Both provide an accessible name, but the way they provide it is different.

**aria-label:** Directly provides the accessible name as a string.

```javascript
<button aria-label="Close dialog">
  X
</button>
```

**aria-labelledby:** Uses the text of another HTML element as the accessible name.

```javascript
function AccountBalance() {
  return (
    <section aria-labelledby="balance-title">
      <h2 id="balance-title">
        Account Balance
      </h2>

      <p>₹1,50,000</p>
    </section>
  );
}
```

| aria-label                             | aria-labelledby                         |
| -------------------------------------- | --------------------------------------- |
| Provides a text label directly         | References an existing element          |
| Does not require another element       | Requires an element ID reference        |
| Useful for icon-only buttons           | Useful when visible text already exists |
| Can create duplicate labels if misused | Reuses existing visible text            |

**Real-world example:**

For a close icon, use `aria-label`.

For a dialog with a visible heading, use `aria-labelledby`.

## **3. How do you make a React modal accessible?**

A modal should be accessible to keyboard users and screen reader users.

Important requirements:

1. Use `role="dialog"`.
2. Set `aria-modal="true"`.
3. Provide an accessible title using `aria-labelledby`.
4. Move focus inside when opened.
5. Keep keyboard focus inside while open.
6. Support Escape to close, when appropriate.
7. Return focus to the triggering element when closed.
8. Make background content unavailable to interaction while the modal is open.

**React example:**

```javascript
import { useEffect, useRef } from "react";

function TransferModal({ onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="transfer-title"
    >
      <h2 id="transfer-title">
        Transfer Money
      </h2>

      <button
        ref={closeButtonRef}
        onClick={onClose}
      >
        Close
      </button>

      <p>Enter transfer details.</p>
    </div>
  );
}
```

This is a basic illustration, not a complete production modal. A production implementation also needs focus trapping, background inertness, Escape handling and focus restoration. A well-tested accessible dialog library is often preferable.

## **4. How do you manage keyboard focus in a modal?**

Focus management is one of the most important parts of modal accessibility.

Consider a banking application where a user clicks **Transfer Money**. A modal opens with account details and a Submit button.

I follow this process:

**When opening the modal:**

- Store the currently focused element (usually the button that opened it).
- Move focus to an appropriate element inside the modal.
- Keep Tab and Shift + Tab navigation inside the modal.

**When closing the modal:**

- Close the modal.
- Return focus to the original triggering element.

### **Example using React**

```javascript
import { useEffect, useRef } from "react";

function TransferDialog({ onClose }) {
  const closeRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    previousFocusRef.current = document.activeElement;

    closeRef.current?.focus();

    return () => {
      previousFocusRef.current?.focus();
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
    >
      <h2 id="dialog-title">Transfer Money</h2>

      <button ref={closeRef} onClick={onClose}>
        Close
      </button>
    </div>
  );
}
```

This demonstrates initial focus and focus restoration. A production modal must also implement focus trapping, background inertness and Escape handling.

**Interview answer:**

I use `useRef` to manage DOM focus and `useEffect` to handle focus when the modal opens and closes. I also ensure that keyboard navigation remains inside the modal and that focus returns to the triggering element after closing.

## **5. What is a screen reader, and how does it interact with React?**

A screen reader is assistive technology that reads or communicates website content to visually impaired users.

Examples:

- NVDA – Windows.
- JAWS – Windows.
- VoiceOver – macOS and iOS.
- TalkBack – Android.

### **How does it interact with React?**

The flow is:

**React components**

JSX and component rendering

**Browser DOM**

HTML elements and ARIA attributes

**Accessibility tree**

Roles, names, states and relationships

**Screen reader**

Communicates information to the user

Example:

```javascript
function LoginForm() {
  return (
    <form>
      <label htmlFor="username">
        Username
      </label>

      <input id="username" type="text" />

      <button type="submit">
        Login
      </button>
    </form>
  );
}
```

A screen reader can identify:

- Username as a labeled input.
- Login as a button.
- Form as a form landmark.

**Important:** React itself does not provide screen-reader support automatically. The browser exposes the accessibility information based on the rendered HTML and ARIA semantics.

## **6. How do you make a dropdown accessible?**

First, identify the type of dropdown.

- If users select from a simple list of options, use native `<select>`.
- If you need a custom searchable dropdown, implement the appropriate ARIA combobox pattern.
- If the dropdown contains application actions, use a menu button pattern instead.

### **Example: Native dropdown in React**

```javascript
function AccountDropdown() {
  return (
    <div>
      <label htmlFor="account">
        Select Account
      </label>

      <select id="account" name="account">
        <option value="">Select an account</option>
        <option value="savings">Savings Account</option>
        <option value="current">Current Account</option>
      </select>
    </div>
  );
}
```

The native `<select>` already supports keyboard interaction and screen readers.

### **For a custom dropdown, consider:**

1. Appropriate role and accessible name.
2. Keyboard navigation using Arrow Up and Arrow Down.
3. Enter or Space to select an option.
4. Escape to close.
5. Correct focus behavior.
6. `aria-expanded` to communicate open/closed state.
7. `aria-controls` to associate the trigger with the options.
8. Proper selected-state communication.

Example of a custom dropdown trigger:

```javascript
<button
  type="button"
  aria-expanded={isOpen}
  aria-controls="account-options"
  onClick={() => setIsOpen(!isOpen)}
>
  Select Account
</button>
```

**Interview answer:**

I prefer native HTML select elements whenever possible because they provide built-in accessibility. For custom dropdowns, I follow the WAI-ARIA design pattern and implement keyboard navigation, focus management, selected states and appropriate ARIA attributes.

## **7. What is the difference between&#x20;**`role="button"`**&#x20;and a native&#x20;**`<button>`**?**

A native button automatically provides keyboard behavior, focusability, accessibility semantics and built-in browser functionality.

A `div` with `role="button"` only communicates button semantics to assistive technologies. It does not automatically behave like a real button.

### **Native button**

```javascript
<button onClick={handleSave}>
  Save
</button>
```

### **Custom button using a div**

```javascript
<div
  role="button"
  tabIndex={0}
  onClick={handleSave}
  onKeyDown={(event) => {
    if (
      event.key === "Enter" ||
      event.key === " "
    ) {
      event.preventDefault();
      handleSave();
    }
  }}
>
  Save
</div>
```

| Native button               | `div role="button"`              |
| --------------------------- | -------------------------------- |
| Native button semantics     | ARIA button semantics            |
| Keyboard support built in   | Must implement keyboard support  |
| Focusable by default        | Needs `tabIndex`                 |
| Disabled behavior available | Must implement disabled behavior |
| Preferred approach          | Use only when necessary          |

**Senior-level answer:** I always prefer native HTML elements. ARIA should enhance semantics, not replace functionality that HTML already provides.

## **8. How do you announce API loading and error messages to screen readers?**

In React applications, API responses update the UI dynamically.

However, screen readers may not automatically announce every dynamic update.

We can use ARIA live regions.

### **Example: Loading and error handling**

```javascript
import { useEffect, useState } from "react";

function TransactionList() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTransactions() {
      try {
        const response = await fetch("/api/transactions");

        if (!response.ok) {
          throw new Error("Unable to load transactions");
        }

        const data = await response.json();
        setTransactions(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTransactions();
  }, []);

  if (loading) {
    return (
      <p role="status">
        Loading transactions...
      </p>
    );
  }

  if (error) {
    return (
      <p role="alert">
        {error}
      </p>
    );
  }

  return (
    <ul>
      {transactions.map((item) => (
        <li key={item.id}>
          {item.description}
        </li>
      ))}
    </ul>
  );
}
```

### **Important ARIA attributes**

| Attribute               | Purpose                                      |
| ----------------------- | -------------------------------------------- |
| `role="status"`         | Announces non-urgent status updates          |
| `role="alert"`          | Announces important, urgent messages         |
| `aria-live="polite"`    | Announces updates when the user is not busy  |
| `aria-live="assertive"` | Announces updates immediately; use sparingly |
| `aria-busy="true"`      | Indicates a region is being updated          |

**Real-world banking example:**

- Loading: "Loading account transactions."
- Success: "Transactions loaded successfully."
- Error: "Unable to load transactions. Please try again."

Do not use assertive announcements for every loading or success message because excessive announcements can disrupt users.

## **9. How do you test accessibility in a CI/CD pipeline?**

I use a combination of static analysis, automated accessibility testing and manual testing.

### **Example CI/CD workflow**

**Developer pushes code**

GitHub / Bitbucket

**ESLint accessibility checks**

eslint-plugin-jsx-a11y

**Component and integration tests**

Jest / Vitest + React Testing Library

**Browser accessibility tests**

Playwright + axe-core

**Build and deployment**

After configured quality gates pass

### **Example: Playwright + axe-core**

Install:

```bash
npm install -D @axe-core/playwright
```

Test:

```typescript
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("Banking dashboard accessibility", async ({ page }) => {
  await page.goto("/dashboard");

  const results = await new AxeBuilder({ page }).analyze();

  expect(results.violations).toEqual([]);
});
```

This detects many automated accessibility violations.

### **What do I test manually?**

- Keyboard-only navigation.
- Focus visibility.
- Modal focus trapping.
- Screen reader announcements.
- Dropdown behavior.
- Zoom and text resizing.
- Real user workflows.

**Important interview point:** Automated tools cannot detect every accessibility issue. Manual testing with keyboard and screen readers is also necessary.

## **10. How do you make a dynamic React form WCAG compliant?**

Imagine a banking application with a dynamic money transfer form.

Fields:

- Account type.
- Account number.
- Beneficiary name.
- Transfer amount.
- IFSC code.

Some fields appear conditionally based on account type.

I focus on these areas:

| Requirement        | Implementation                                 |
| ------------------ | ---------------------------------------------- |
| Labels             | Use `<label>` and `htmlFor`                    |
| Required fields    | Use `required` and communicate required status |
| Validation         | Show clear field-level errors                  |
| Error association  | Use `aria-describedby`                         |
| Invalid state      | Use `aria-invalid`                             |
| Keyboard access    | All controls accessible by keyboard            |
| Conditional fields | Announce important dynamic changes             |
| Grouping           | Use `<fieldset>` and `<legend>`                |
| Submission         | Provide clear success and failure messages     |

### **Practical React example**

```javascript
import { useState } from "react";

function TransferForm() {
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!amount || Number(amount) <= 0) {
      setError("Enter a valid transfer amount");
      return;
    }

    setError("");
    alert("Transfer submitted successfully");
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Transfer Money</h2>

      <label htmlFor="amount">
        Transfer Amount *
      </label>

      <input
        id="amount"
        type="number"
        value={amount}
        onChange={(event) => {
          setAmount(event.target.value);
          setError("");
        }}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? "amount-error" : undefined
        }
      />

      {error && (
        <p id="amount-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit">
        Submit Transfer
      </button>
    </form>
  );
}
```

For a production form, I would additionally:

- Validate on the client and server.
- Preserve entered values when validation fails.
- Focus the first invalid field or an accessible error summary.
- Provide clear correction instructions.
- Ensure dynamic fields are announced when necessary.
- Avoid relying only on color to indicate errors.
- Test the form using keyboard and screen readers.

**Interview answer:**

I build accessible forms using semantic HTML, proper labels, fieldsets, validation messages and ARIA attributes where needed. I associate error messages with their respective fields using `aria-describedby` and communicate invalid states using `aria-invalid`. I also ensure keyboard accessibility and screen reader support for dynamically rendered fields.

## **Quick revision – All 10 questions**

| Question                 | Key concept to remember                 |
| ------------------------ | --------------------------------------- |
| WCAG vs WAI-ARIA         | Guidelines vs accessibility attributes  |
| aria-label vs labelledby | Direct label vs referenced label        |
| Accessible modal         | Dialog role, name, focus, keyboard      |
| Modal focus              | Initial focus, trap, restore            |
| Screen reader            | Accessibility tree                      |
| Accessible dropdown      | Native select or ARIA pattern           |
| Role button vs button    | Semantics vs native behavior            |
| API announcements        | Live regions                            |
| CI/CD accessibility      | ESLint + axe + Playwright               |
| Dynamic forms            | Labels + validation + error association |

## **Senior-level practical exercise**

Try this interview scenario:

**You are developing a reusable React component library for a banking application. Your team has created Button, Input, Dropdown, Modal and Dynamic Form components. The QA team reports that visually everything works, but users cannot operate some components using a keyboard or screen reader.**

How would you investigate and fix the issue?

Think about:

1. Component-level accessibility standards.
2. Keyboard interactions.
3. Focus management.
4. ARIA attributes.
5. Automated testing.
6. Reusable accessibility patterns.

This is a good senior-level scenario because it tests whether you can establish accessibility standards across an entire React component library, rather than fixing individual screens.
