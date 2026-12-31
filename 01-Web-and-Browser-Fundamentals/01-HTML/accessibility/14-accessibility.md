# **Web Accessibility – Senior React Developer Interview Answers**

This is a common senior-level interview question. The interviewer wants to understand your knowledge of accessibility standards, practical React implementation, ARIA attributes, and screen-reader testing.

Since your actual hands-on accessibility experience has not been established, use the following as an interview answer template. Only claim tools and activities you have personally used.

## **1. Do you know anything about Web Accessibility?**

**Interview answer:**

Yes. Web Accessibility means designing and developing web applications that can be used by everyone, including people with visual, hearing, motor, and cognitive disabilities.

In React applications, I consider accessibility during component development rather than treating it as a separate activity.

Some important practices I follow or would implement are:

- Semantic HTML elements such as `header`, `nav`, `main`, `section` and `footer`.
- Proper labels for form fields.
- Keyboard navigation.
- Screen-reader compatibility.
- Appropriate ARIA attributes.
- Sufficient color contrast.
- Accessible error messages.
- Proper focus management for modals and dynamic forms.

**Real-world example:** In a banking application, a visually impaired customer should be able to navigate the login page, enter credentials, understand validation errors and submit the form using a screen reader.

## **2. Do you have any work experience in Web Accessibility?**

This answer should reflect your actual experience.

**If you have implemented accessibility features:**

Yes, I have worked on accessibility considerations while developing React components and forms.

I focus on semantic HTML, proper form labels, keyboard navigation, accessible buttons, focus management, ARIA attributes and screen-reader-friendly validation messages.

For reusable components such as Input, Dropdown, Modal and Button, I consider accessibility as part of component design.

I also include accessibility checks during development and testing to identify usability issues.

**If your experience is primarily theoretical or limited:**

I have good knowledge of Web Accessibility standards and their implementation in React applications. I understand how to build accessible forms, reusable components, keyboard navigation and screen-reader-friendly interfaces.

I am familiar with tools such as Lighthouse, axe DevTools and VoiceOver/NVDA. My practical exposure is still developing, but I understand the testing approach and accessibility requirements.

## **3. Are you aware of different Standards of Web Accessibility?**

Yes. The most important standard is **WCAG (Web Content Accessibility Guidelines)**.

### **WCAG principles – POUR**

[Sense, perception, sensory, eyesight, eye, vision, visual icon - Download on Iconfinder](https://images.openai.com/static-rsc-4/r1DvFjNTQKKkefkOf_pyCJsW51DpxEtpdzOgYNzvVbnhfJI_PNTT4wS9YgqMbmR82fEp3Dc4Mdmhm_OHWJ9X8DSy3Ly-g-vsdFt1eJWYj2-E2_JQ-eXOPvw9zhf3j1PLu5kLyOooHweDxlzylnvKBayfjX2OY36Qb8W_Cz9NNWk?purpose=inline)

**P – Perceivable**

Users must be able to perceive information.

Example: Image alternative text, captions, sufficient color contrast.

[Accessibility Statement — Super Lucky Elephant](https://images.openai.com/static-rsc-4/VelEwu6aXY9PaBQz-lGLlfAnd5dR5ZI9X0s1Z2H-zX_h2NMUMFSCTCa48lEd6S2MCNTrphPy9YP77b8HUgGt2OIp4cHI1O8aKwfac1RJLFCA_98cZgh3pxCPHG_KHQO3fuxmMpTofQ9pWc-dMhStHeIp84uKMWB-rrXUBOOadv8?purpose=inline)

**O – Operable**

Users must be able to operate the interface.

Example: Keyboard navigation, visible focus, accessible controls.

[plain language technical writer line icon vector illustration](https://images.openai.com/static-rsc-4/qumHUEVOGa5eo66XMCBPY7TAZ0f98Op-zfGXHLFCbsPxj6q1RwVEPmFr3DgNfi8y3TTELL5XaMgCGrbus_lFrCyLqb0qA2HLj9e0iJmwCLQywpL16wOraLGis-1qajjiA2toZ2edFvK5x_gobyDet5gbpjwIuxT4aiqOq1C3gNNq3UTy2yWrXzFXgUMpL671?purpose=inline)

**U – Understandable**

Content and interactions should be understandable.

Example: Clear instructions, consistent navigation, understandable errors.

[Electronic accessibility abstract concept vector illustration.](https://images.openai.com/static-rsc-4/ObZ2YTSW23TXXfMmKt3e04q6R10ghYj9xPWbVAsOEZTSutf7UcaXxe-XoPznySmyifNsq2JoKag8PH2sfozA8Fn8zzYNwlWlStuzXmWPFau6jTa8WmQxww9xXbH_aYFh3-UgSSqdG3I5HLALL0WpnIWwpwdVT7mCrW3sEp1X4Ulp1HZW6kbbexfAwgRvLfPm?purpose=inline)

**R – Robust**

Content should work with assistive technologies.

Example: Valid HTML and correct accessibility semantics.

### **Important accessibility standards**

| Standard    | Purpose                                     |
| ----------- | ------------------------------------------- |
| WCAG 2.1    | Accessibility guidelines                    |
| WCAG 2.2    | Newer accessibility requirements            |
| WAI-ARIA    | Provides accessibility semantics and states |
| Section 508 | US federal accessibility requirements       |
| EN 301 549  | European ICT accessibility standard         |
| ADA         | US disability rights legislation            |

WCAG conformance levels:

- **Level A:** Basic accessibility requirements.
- **Level AA:** Common target for many organizations.
- **Level AAA:** Highest level, with stricter requirements.

For most enterprise web applications, WCAG 2.2 AA is a useful target, subject to the applicable legal and contractual requirements.

## **4. Do you have experience using ARIA tags? Which ones have you used?**

ARIA stands for Accessible Rich Internet Applications.

It provides additional semantic information to assistive technologies when native HTML semantics are insufficient.

### **Important ARIA attributes used in React**

| ARIA attribute     | Purpose                                          | Example          |
| ------------------ | ------------------------------------------------ | ---------------- |
| `aria-label`       | Provides an accessible name                      | Icon-only button |
| `aria-labelledby`  | References an existing label                     | Modal title      |
| `aria-describedby` | Associates help or error text                    | Form validation  |
| `aria-expanded`    | Announces expanded/collapsed state               | Dropdown         |
| `aria-hidden`      | Hides decorative content from accessibility tree | Decorative icon  |
| `aria-live`        | Announces dynamic updates                        | API status       |
| `aria-invalid`     | Identifies invalid input                         | Form validation  |
| `aria-controls`    | Identifies controlled element                    | Accordion        |
| `aria-modal`       | Identifies a modal dialog                        | Dialog           |

### **Practical React examples**

**Example 1: Accessible login form**

```typescript
function LoginForm() {
  const [error, setError] = React.useState("");

  return (
    <form>
      <label htmlFor="username">
        Username
      </label>

      <input
        id="username"
        aria-describedby="username-error"
        aria-invalid={Boolean(error)}
      />

      {error && (
        <p id="username-error">
          {error}
        </p>
      )}

      <button type="submit">
        Login
      </button>
    </form>
  );
}
```

**Example 2: Accessible dropdown**

```typescript
function Dropdown() {
  const [open, setOpen] = React.useState(false);

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="account-options"
        onClick={() => setOpen(!open)}
      >
        Select Account
      </button>

      {open && (
        <ul id="account-options">
          <li>Savings Account</li>
          <li>Current Account</li>
        </ul>
      )}
    </div>
  );
}
```

This is a simplified disclosure example. A production dropdown or combobox needs an appropriate keyboard interaction pattern, focus behavior and selection semantics.

**Example 3: API loading announcement**

```typescript
function LoadingStatus({ loading }) {
  return (
    <div role="status" aria-live="polite">
      {loading ? "Loading transactions..." : ""}
    </div>
  );
}
```

**Important interview point:** Prefer native semantic HTML before adding ARIA. Incorrect ARIA can make accessibility worse rather than better.

## **5. Have you worked with any Screen Readers?**

Screen readers convert information from the accessibility tree into spoken or other accessible output.

Common screen readers:

[VoiceOver User Guide for Mac – Apple Support (AU)](https://images.openai.com/static-rsc-4/oc7T_GNnzqdbO9DR0ktG0SAQnhBWbXvMEhfgbGHfn6s1du7-wmY3G5uk3MGGOCxM6_CH90XZinXcfeg7sO9U0ZuoB9o6W3Xxf7gJ7L269iqwprSOCt6t57nDgO-sDlghEtYSnzTwiZ-cUc3wPBDS5ZK3TEm5SzQhQpbmu7VbQvI?purpose=inline)

**VoiceOver**

- Built into macOS and iOS.
- Commonly used for Safari accessibility testing.
- Useful for checking labels, headings, controls and focus.

[| James L. Warnken](https://images.openai.com/static-rsc-4/ZW1vf4e8f5ufYJv75X8wgAVutR1LkUf3_WrwDb16o4usGNPKetfHD6x-A-CtoG3K4iXDId-2X4N159-hXOQWRtdaP4iN-EtMv5Purp5TljFQVr8sy8Ns8XvDdtooL8TxtL3ltvQItQ1TEZtApOB5cvXhFTMZWeXHZax3sZyrii8?purpose=inline)

**NVDA**

- Free screen reader for Windows.
- Commonly tested with Firefox and Chrome.

[JAWS – Freedom Scientific eStore](https://images.openai.com/static-rsc-4/c_0xqxv0ax5TmXyz9QUuThfLHqfZnswjvadbzFdQQ0K2d6tPsTEm5Zs2NuIUKDIubExgKFt1Tp_PnJ313xXj73OgHfWyzZDMrQy8LaoS6nLpo4KNiTPPw27mC4UyhgVg7g5sPqFiQJK98yqmwRd578OelHyAuw5aNGgw22F9lW4?purpose=inline)

**JAWS**

- Commercial Windows screen reader.
- Used in enterprise accessibility testing.

[Google talkback Detailed Flat Circular Flat icon | Magnific (formerly Freepik)](https://images.openai.com/static-rsc-4/UfrUAF0p2ucxW7BrgcwNL1iGZMYnIXYWDh3-8n5tBjZGrX4KPqROdO3E6lvJrxKpY9H9JS9F6nYph8x3veg1gGlD1Ba-ifglAgAeamv7i5R6Zzmon9uejVLQsJhFZH-SImwYV9Xt6FA_PdjTpql4XFpS0rADNGFbUIZmjy9ATB4?purpose=inline)

**TalkBack**

- Built into Android.
- Used for mobile accessibility testing.

### **How would you test a login page using VoiceOver?**

1. Enable VoiceOver using `Command + F5` on macOS.
2. Open the login page.
3. Navigate through Username and Password fields.
4. Verify that labels are announced correctly.
5. Navigate to the Login button.
6. Submit invalid credentials.
7. Verify that validation errors are announced.
8. Check that keyboard focus remains in a logical position.

Expected announcements might be:

```plaintext
Username, edit text
Password, secure text field
Login, button
Invalid username or password
```

Actual announcements vary depending on the browser, operating system and screen-reader settings.

## **6. Which tools do you use for accessibility testing?**

| Tool                   | Purpose                                |
| ---------------------- | -------------------------------------- |
| Lighthouse             | Accessibility audits                   |
| axe DevTools           | Detects accessibility violations       |
| WAVE                   | Identifies accessibility issues        |
| NVDA                   | Windows screen-reader testing          |
| VoiceOver              | macOS/iOS screen-reader testing        |
| JAWS                   | Windows screen-reader testing          |
| eslint-plugin-jsx-a11y | Identifies accessibility issues in JSX |
| Playwright + axe-core  | Automated accessibility tests          |

Example React accessibility test:

```typescript
import { render } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import Login from "./Login";

expect.extend(toHaveNoViolations);

test("Login page should have no detectable accessibility violations", async () => {
  const { container } = render(<Login />);

  const results = await axe(container);

  expect(results).toHaveNoViolations();
});
```

Automated accessibility tools cannot detect every problem. Manual keyboard and screen-reader testing is also necessary.

## **7. Complete interview-ready answer**

Here is a natural answer combining all five questions:

Yes, I am familiar with Web Accessibility and its importance in developing inclusive web applications.

I understand the WCAG guidelines and the four principles: Perceivable, Operable, Understandable and Robust. I am also aware of WCAG conformance levels A, AA and AAA.

In React development, I consider accessibility while building reusable components such as Input, Button, Dropdown, Modal and Forms.

I use semantic HTML, proper labels, keyboard navigation, visible focus indicators and ARIA attributes such as aria-label, aria-labelledby, aria-describedby, aria-expanded, aria-invalid and aria-live wherever required.

Regarding screen readers, I am familiar with VoiceOver, NVDA and JAWS. I understand how to test form labels, headings, buttons, error messages and keyboard focus using these tools.

For accessibility analysis, I am familiar with Lighthouse, axe DevTools, WAVE and eslint-plugin-jsx-a11y. I would combine automated accessibility checks with manual keyboard and screen-reader testing.

My goal is to make sure that our React application is usable by people with different accessibility needs, not just users who interact with a mouse.

## **8. Senior-level follow-up questions to prepare**

1. What is the difference between WCAG and WAI-ARIA?
2. What is the difference between `aria-label` and `aria-labelledby`?
3. How do you make a React modal accessible?
4. How do you manage focus when opening and closing a modal?
5. How do you make a custom dropdown accessible?
6. What is the difference between `role="button"` and a native `<button>`?
7. How do you announce API errors to screen readers?
8. How do you test accessibility in CI/CD?
9. How do you make dynamic forms accessible?
10. How do you identify and fix keyboard accessibility issues?

**My suggestion:** Prepare one practical example involving a Login Form, one involving a Modal, and one involving a Dropdown. These three demonstrate most of the important accessibility concepts expected from a senior React developer.

# **Senior React Developer – Web Accessibility Interview Questions**

For each question, understand **where the accessibility problem occurs, how to fix it in React, and how to test it**. Use a banking dashboard as a practical example.

## **1. What is the difference between WCAG and WAI-ARIA?**

| WCAG                                                             | WAI-ARIA                                                                 |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Web Content Accessibility Guidelines                             | Web Accessibility Initiative – Accessible Rich Internet Applications     |
| Defines accessibility requirements and success criteria.         | Provides HTML attributes to communicate UI roles, states and properties. |
| Focuses on making websites accessible.                           | Helps assistive technologies understand interactive components.          |
| Examples: keyboard access, contrast, captions, focus visibility. | Examples: `aria-label`, `aria-expanded`, `aria-live`.                    |

**Real-world example:**

A banking login form must have:

- Proper labels for username and password.
- Keyboard navigation.
- Sufficient color contrast.
- Accessible validation messages.

WCAG defines the accessibility requirements. ARIA helps expose information such as validation state and error descriptions to screen readers.

**Interview answer:**

WCAG defines what accessibility requirements we need to meet, whereas WAI-ARIA provides attributes that help assistive technologies understand dynamic and custom UI components.

## **2. What is the difference between **`aria-label`** and **`aria-labelledby`**?**

Both provide an accessible name, but they work differently.

`aria-label`**:** Provides the accessible name directly as a string.

```javascript
<button aria-label="Close dialog">
  <span aria-hidden="true">×</span>
</button>
```

`aria-labelledby`**:** References another element whose text provides the accessible name.

```javascript
<h2 id="account-heading">Account Details</h2>

<section aria-labelledby="account-heading">
  <p>Account balance: ₹50,000</p>
</section>
```

| aria-label                       | aria-labelledby                          |
| -------------------------------- | ---------------------------------------- |
| Directly provides text.          | References existing text using an ID.    |
| Useful for icon-only buttons.    | Useful when visible text already exists. |
| Text is not necessarily visible. | Reuses visible text.                     |

**Interview tip:** Prefer `aria-labelledby` when an appropriate visible label already exists. Use `aria-label` when no suitable visible label is available.

## **3. How do you make a React modal accessible?**

A modal should support keyboard navigation, screen readers and proper focus management.

**Important requirements:**

1. Use `role="dialog"`.
2. Set `aria-modal="true"`.
3. Provide an accessible title using `aria-labelledby`.
4. Move focus inside when opened.
5. Keep keyboard focus inside the modal.
6. Support Escape to close, where appropriate.
7. Return focus to the element that opened it.
8. Prevent interaction with background content while modal is active.

**React example:**

```typescript
function AccountModal({ onClose }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <h2 id="modal-title">Account Details</h2>

      <p>View your account information.</p>

      <button onClick={onClose}>
        Close
      </button>
    </div>
  );
}
```

This demonstrates the semantic structure only. A production modal also needs focus trapping, focus restoration, background interaction management and appropriate keyboard handling.

**Testing:**

- Open modal using keyboard.
- Verify screen reader announces dialog and title.
- Press Tab and Shift+Tab.
- Verify focus stays within modal.
- Press Escape.
- Verify focus returns to the opening button.

## **4. How do you manage focus when opening and closing a modal?**

This is a very common senior React interview question.

I use `useRef` to store the opening element and the modal's initial focus target.

**Example:**

```typescript
import { useEffect, useRef } from "react";

function AccountModal({ onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-title"
    >
      <h2 id="account-title">Account Details</h2>

      <button
        ref={closeButtonRef}
        onClick={onClose}
      >
        Close
      </button>
    </div>
  );
}
```

The parent can preserve the trigger element:

```typescript
const triggerRef = useRef(null);
const [open, setOpen] = useState(false);

<button
  ref={triggerRef}
  onClick={() => setOpen(true)}
>
  Open Account Details
</button>

{open && (
  <AccountModal
    onClose={() => {
      setOpen(false);

      requestAnimationFrame(() => {
        triggerRef.current?.focus();
      });
    }}
  />
)}
```

**Important:** This example demonstrates initial focus and restoration, not a complete modal implementation. A production modal must also trap focus and make background content unavailable to keyboard and assistive technology users. A tested dialog library can handle these details.

## **5. How do you make a custom dropdown accessible?**

Suppose we have an account selection dropdown:

- Savings Account
- Current Account
- Fixed Deposit

A custom dropdown must support keyboard interaction and screen-reader announcements.

**Required features:**

| Feature         | Expected behavior                                 |
| --------------- | ------------------------------------------------- |
| Tab             | Move focus to dropdown                            |
| Enter / Space   | Open dropdown                                     |
| Arrow Down / Up | Navigate options                                  |
| Enter           | Select option                                     |
| Escape          | Close dropdown                                    |
| Screen reader   | Announce label, expanded state and selected value |

**Simple React example using a native select:**

```typescript
function AccountDropdown() {
  const [account, setAccount] = useState("");

  return (
    <div>
      <label htmlFor="account">
        Select Account
      </label>

      <select
        id="account"
        value={account}
        onChange={(e) => setAccount(e.target.value)}
      >
        <option value="">Choose account</option>
        <option value="savings">Savings Account</option>
        <option value="current">Current Account</option>
        <option value="fixed">Fixed Deposit</option>
      </select>
    </div>
  );
}
```

**Senior-level point:** Prefer native HTML `<select>` whenever possible. If business requirements demand a custom listbox or combobox, implement the correct ARIA pattern, keyboard navigation, focus management, selected state and active option behavior.

## **6. What is the difference between **`role="button"`** and a native **`<button>`**?**

| Native `<button>`                       | `role="button"`                                             |
| --------------------------------------- | ----------------------------------------------------------- |
| Built-in keyboard support.              | Does not automatically provide keyboard support.            |
| Focusable by default.                   | May need `tabIndex={0}`.                                    |
| Supports Enter and Space automatically. | Requires manual keyboard handling.                          |
| Built-in disabled behavior.             | Requires appropriate state handling, often `aria-disabled`. |
| Native browser semantics.               | Only adds accessibility role.                               |

**Incorrect approach:**

```javascript
<div role="button" onClick={handleSubmit}>
  Submit
</div>
```

**Better approach:**

```javascript
<button type="button" onClick={handleSubmit}>
  Submit
</button>
```

**Interview answer:**

I prefer native HTML buttons because they provide keyboard interaction, focus behavior and accessibility semantics automatically. I use `role="button"` only when working with a custom element where a native button cannot reasonably be used, and then I implement the missing keyboard and interaction behavior.

## **7. How do you announce API errors to screen readers?**

Consider a banking application where the user submits a fund transfer and the API returns an error.

A visual error alone may not be announced by a screen reader.

Use `role="alert"` for important, immediate errors.

**React example:**

```typescript
function TransferForm() {
  const [error, setError] = useState("");

  const handleTransfer = async () => {
    setError("");

    try {
      // API request
      throw new Error("Insufficient balance");
    } catch {
      setError(
        "Transfer failed. Insufficient balance."
      );
    }
  };

  return (
    <div>
      <button onClick={handleTransfer}>
        Transfer Money
      </button>

      {error && (
        <div role="alert">
          {error}
        </div>
      )}
    </div>
  );
}
```

**ARIA announcement options:**

| Attribute               | Usage                             |
| ----------------------- | --------------------------------- |
| `role="alert"`          | Important error messages          |
| `role="status"`         | Non-urgent status updates         |
| `aria-live="polite"`    | Announces updates when convenient |
| `aria-live="assertive"` | Announces urgent updates          |

**Testing:**

- Submit invalid information.
- Verify the error is announced.
- Check the error is understandable without relying on color.
- Verify the user can identify and correct the invalid field.

Avoid repeatedly announcing the same message or using assertive announcements for every minor update.

## **8. How do you test accessibility in CI/CD?**

I use a combination of automated tools and manual testing.

**Tools:**

| Tool                   | Purpose                                 |
| ---------------------- | --------------------------------------- |
| axe-core               | Automated accessibility checks          |
| jest-axe               | Accessibility checks in component tests |
| Lighthouse             | Accessibility audit                     |
| Playwright             | Browser-level keyboard and UI testing   |
| NVDA / VoiceOver       | Screen-reader testing                   |
| eslint-plugin-jsx-a11y | Static JSX accessibility checks         |

**React component test:**

```typescript
import { render } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";

expect.extend(toHaveNoViolations);

test("Account form has no accessibility violations", async () => {
  const { container } = render(<AccountForm />);

  const results = await axe(container);

  expect(results).toHaveNoViolations();
});
```

**Jenkins CI/CD pipeline example:**

```groovy
stage('Accessibility Checks') {
  steps {
    sh 'npm ci'
    sh 'npm run lint'
    sh 'npm run test'
    sh 'npm run test:a11y'
  }
}
```

**My CI/CD approach:**

1. Run JSX accessibility linting during pull requests.
2. Run unit and accessibility tests.
3. Run axe-core against important application pages.
4. Run Playwright keyboard interaction tests.
5. Perform manual screen-reader testing before release.
6. Track and fix serious accessibility violations before deployment.

**Senior-level point:** Automated accessibility testing cannot identify every issue. Manual keyboard and screen-reader testing is also necessary.

## **9. How do you make dynamic forms accessible?**

Consider a banking loan application where fields appear dynamically based on the loan type.

For example:

- Personal Loan → Monthly Salary.
- Home Loan → Property Value.
- Vehicle Loan → Vehicle Details.

**Important practices:**

1. Every input must have an associated label.
2. Use `aria-required` only when native `required` is not suitable.
3. Associate validation messages using `aria-describedby`.
4. Set `aria-invalid` when a field is invalid.
5. Announce dynamically added fields when necessary.
6. Manage focus after validation failures.
7. Group related fields using `fieldset` and `legend`.

**React example:**

```typescript
function LoanForm() {
  const [loanType, setLoanType] = useState("personal");
  const [error, setError] = useState("");

  return (
    <form>
      <label htmlFor="loanType">
        Loan Type
      </label>

      <select
        id="loanType"
        value={loanType}
        onChange={(e) => setLoanType(e.target.value)}
      >
        <option value="personal">Personal Loan</option>
        <option value="home">Home Loan</option>
        <option value="vehicle">Vehicle Loan</option>
      </select>

      {loanType === "personal" && (
        <div>
          <label htmlFor="salary">
            Monthly Salary
          </label>

          <input
            id="salary"
            type="number"
            aria-invalid={!!error}
            aria-describedby={
              error ? "salary-error" : undefined
            }
          />

          {error && (
            <p id="salary-error">
              {error}
            </p>
          )}
        </div>
      )}

      {loanType === "home" && (
        <div>
          <label htmlFor="property">
            Property Value
          </label>
          <input id="property" type="number" />
        </div>
      )}

      {loanType === "vehicle" && (
        <div>
          <label htmlFor="vehicle">
            Vehicle Details
          </label>
          <input id="vehicle" />
        </div>
      )}
    </form>
  );
}
```

For a production form, also implement validation announcement, error summary, focus movement to the first invalid field and preservation of entered values when fields change.

## **10. How do you identify and fix keyboard accessibility issues?**

I manually test the complete application without using a mouse.

**Keyboard testing checklist:**

| Key         | Expected behavior                       |
| ----------- | --------------------------------------- |
| Tab         | Move to next interactive element        |
| Shift + Tab | Move to previous element                |
| Enter       | Activate links and buttons              |
| Space       | Activate buttons and toggle controls    |
| Escape      | Close modal or popup                    |
| Arrow keys  | Navigate appropriate composite controls |

**Real-world example:**

Suppose a user cannot select an account from a custom dropdown using a keyboard.

**Problem:**

- Dropdown opens only on mouse click.
- Arrow keys do not work.
- Focus disappears after selecting an option.

**Fix:**

- Add proper keyboard event handling.
- Implement the correct combobox/listbox pattern.
- Maintain focus on the appropriate control.
- Expose selected and expanded states.
- Prefer native controls where practical.

**Testing tools:**

- Keyboard-only manual testing.
- VoiceOver on macOS.
- NVDA on Windows.
- axe DevTools.
- Playwright keyboard tests.

Example Playwright test:

```typescript
test("Login form supports keyboard navigation", async ({ page }) => {
  await page.goto("/login");

  await page.keyboard.press("Tab");

  await expect(
    page.getByLabel("Username")
  ).toBeFocused();

  await page.keyboard.press("Tab");

  await expect(
    page.getByLabel("Password")
  ).toBeFocused();
});
```

## **Final: Senior-level interview answer**

If the interviewer asks how you handle accessibility in a React application, you can explain it like this:

I follow WCAG guidelines when developing accessible React applications.

I primarily use semantic HTML elements, proper labels, keyboard navigation, accessible form validation and ARIA attributes wherever required.

For complex components like modals, dropdowns and dynamic forms, I ensure proper focus management, keyboard interaction and screen-reader announcements.

For testing, I use tools such as axe-core, Lighthouse, React Testing Library and Playwright. I also perform manual keyboard testing and screen-reader testing using VoiceOver or NVDA.

From a CI/CD perspective, I include accessibility linting and automated accessibility tests in the Jenkins pipeline so that accessibility issues can be identified early.

I consider accessibility part of development, code review and release validation rather than treating it as a separate activity.

## **Important topics to prepare for the next interview round**

1. WCAG 2.2 Level AA success criteria.
2. ARIA roles, states and properties.
3. Focus trap implementation in React.
4. Accessible custom combobox implementation.
5. Screen-reader testing using VoiceOver and NVDA.
6. axe-core integration with Playwright.
7. Accessibility issues in tables, charts and dynamic forms.

**My recommendation:** Practise implementing an accessible modal, custom dropdown and dynamic form in React. These three practical exercises cover many of the concepts interviewers test in a senior frontend round.

# **Senior React Developer – Advanced Accessibility Preparation**

These seven topics are important for a senior React interview. I'll use practical banking dashboard examples and cover implementation, testing and common mistakes.

## **1. WCAG 2.2 Level AA success criteria**

WCAG stands for Web Content Accessibility Guidelines. WCAG 2.2 adds criteria to earlier versions to improve accessibility, particularly for users with cognitive, visual and motor disabilities.

WCAG follows four principles: **POUR**.

| Principle      | Meaning                                        | React application example      |
| -------------- | ---------------------------------------------- | ------------------------------ |
| Perceivable    | Information must be perceivable.               | Labels, alt text, contrast     |
| Operable       | Users must operate the interface.              | Keyboard navigation            |
| Understandable | Content and behavior must be understandable.   | Clear validation messages      |
| Robust         | Content must work with assistive technologies. | Semantic HTML and correct ARIA |

### **Important WCAG 2.2 Level AA criteria**

| Success criterion                         | What it means                                                                                                                              | Practical example                          |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| 1.4.3 Contrast (Minimum)                  | Text contrast of at least 4.5:1 for normal text and 3:1 for large text.                                                                    | Readable dashboard labels                  |
| 1.4.10 Reflow                             | Content should work without two-dimensional scrolling at the specified viewport equivalent of 320 CSS pixels wide, except where necessary. | Responsive banking dashboard               |
| 1.4.11 Non-text Contrast                  | Important UI components and graphical objects need sufficient contrast, generally 3:1 against adjacent colors.                             | Input borders and chart controls           |
| 2.1.1 Keyboard                            | Functionality must be keyboard operable.                                                                                                   | Navigate forms using Tab                   |
| 2.1.2 No Keyboard Trap                    | Keyboard focus must not get trapped unintentionally.                                                                                       | Modal must have an exit                    |
| 2.4.7 Focus Visible                       | Keyboard focus must be visible.                                                                                                            | Visible focus outline                      |
| 2.4.11 Focus Not Obscured (Minimum)       | Focused components must not be entirely hidden by author-created content.                                                                  | Sticky header must not cover focused input |
| 2.5.7 Dragging Movements                  | Dragging functionality must have a single-pointer alternative.                                                                             | Provide buttons to reorder items           |
| 2.5.8 Target Size (Minimum)               | Pointer targets generally need to be at least 24 × 24 CSS pixels, subject to exceptions.                                                   | Buttons and icon controls                  |
| 3.2.6 Consistent Help                     | Repeated help mechanisms should appear consistently.                                                                                       | Help link in the same location             |
| 3.3.1 Error Identification                | Errors must be identified in text.                                                                                                         | "Invalid account number"                   |
| 3.3.3 Error Suggestion                    | Provide correction suggestions when known.                                                                                                 | "Enter a 10-digit account number"          |
| 3.3.7 Redundant Entry                     | Avoid requiring users to re-enter information already supplied in the same process, subject to exceptions.                                 | Don't ask for the same address twice       |
| 3.3.8 Accessible Authentication (Minimum) | Authentication must not require a cognitive function test unless an allowed exception applies.                                             | Password-manager and paste support         |

**Interview tip:** WCAG 2.2 AA is a common accessibility target, but the required conformance level depends on applicable law, contract and project requirements. Level AA includes the applicable Level A and AA criteria.

Official reference: [WCAG 2.2 Recommendation](https://www.w3.org/TR/WCAG22/?utm_source=chatgpt.com).

## **2. ARIA roles, states and properties**

ARIA helps assistive technologies understand custom UI components.

There are three important concepts:

| Type     | Meaning                                        | Examples                                            |
| -------- | ---------------------------------------------- | --------------------------------------------------- |
| Role     | What is this element?                          | `dialog`, `button`, `alert`, `tab`                  |
| State    | What is its current condition?                 | `aria-expanded`, `aria-checked`, `aria-selected`    |
| Property | What information or relationship does it have? | `aria-label`, `aria-labelledby`, `aria-describedby` |

### **Example: Custom expandable account menu**

```typescript
function AccountMenu() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
      <button
        aria-expanded={expanded}
        aria-controls="account-options"
        onClick={() => setExpanded(!expanded)}
      >
        Select Account
      </button>

      {expanded && (
        <ul id="account-options">
          <li>Savings Account</li>
          <li>Current Account</li>
        </ul>
      )}
    </div>
  );
}
```

Here:

- `button` is the native role.
- `aria-expanded` communicates whether the menu is expanded.
- `aria-controls` identifies the controlled element.

This example is an expandable disclosure, not a complete ARIA menu or combobox. Those patterns have additional keyboard requirements.

### **Frequently used ARIA attributes**

| Attribute          | Purpose                                            |
| ------------------ | -------------------------------------------------- |
| `aria-label`       | Provides an accessible name                        |
| `aria-labelledby`  | References an element providing the name           |
| `aria-describedby` | References additional descriptive information      |
| `aria-expanded`    | Communicates expanded/collapsed state              |
| `aria-hidden`      | Hides content from the accessibility tree          |
| `aria-live`        | Announces dynamic content changes                  |
| `aria-invalid`     | Indicates an invalid field                         |
| `aria-required`    | Communicates required state                        |
| `aria-selected`    | Communicates selected state                        |
| `aria-pressed`     | Communicates toggle-button state                   |
| `aria-current`     | Identifies the current item in a set or navigation |

**Senior-level rule:** Use native HTML semantics first. ARIA should enhance semantics, not replace functionality that HTML already provides.

Official reference: [WAI-ARIA specification](https://www.w3.org/TR/wai-aria-1.2/?utm_source=chatgpt.com).

## **3. Focus trap implementation in React**

### **Real-world scenario**

A user clicks "View Account Details".

A modal opens. The user should not accidentally navigate to background controls using Tab.

Focus must remain inside the modal until it closes.

[Modern Enterprise UI design — Part 2: Modal dialogs | by James Jacobs | Pulsar | Medium](https://images.openai.com/static-rsc-4/rbjG5Eqv_YP-Vu-AIG8jugbtGZTKFYdHo4TS3mFYntpCd6WFdHFiL7jcTxR7pbPotN5Ns4jAcb-AaJ12Act9rYIEaUuFxO_So8149vqqnepF6vo0L6MMG4QHNYHirOJLrn-KTDid0cC4fF-NKeE4R79ewg0g41dGr4hZTGqP_Yg?purpose=inline)

[medium.com](https://medium.com/pulsar/modern-enterprise-ui-design-part-2-modal-dialogs-2ccd3cc33c92?utm_source=chatgpt.com)

### **Expected behavior**

1. Save the element that opened the modal.
2. Open the modal.
3. Move focus to an appropriate element inside it.
4. Keep Tab navigation inside the modal.
5. Support Shift + Tab.
6. Support Escape when appropriate.
7. Restore focus to the opening element when closed.

### **React implementation**

```typescript
import { useEffect, useRef } from "react";

function AccessibleModal({ onClose }) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const modal = modalRef.current;
    if (!modal) return;

    const previousFocus = document.activeElement as HTMLElement;

    const getFocusableElements = () => {
      return modal.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
    };

    const focusable = getFocusableElements();

    focusable[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const elements = getFocusableElements();

      if (!elements.length) {
        event.preventDefault();
        modal.focus();
        return;
      }

      const first = elements[0];
      const last = elements[elements.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
      tabIndex={-1}
    >
      <h2 id="modal-heading">Account Details</h2>

      <button onClick={onClose}>
        Close
      </button>

      <input placeholder="Account name" />

      <button>Save</button>
    </div>
  );
}
```

Production consideration

 This is an interview-level demonstration, not a complete production focus trap. A production implementation must also handle dynamically disabled/hidden controls, focus outside the modal, background inertness, nested dialogs, scroll locking and cleanup during closing. Use a tested dialog primitive such as React Aria or Radix Dialog where possible.

## **4. Accessible custom combobox implementation**

### **Real-world scenario**

A banking application has thousands of customer accounts. Instead of showing a very long dropdown, we provide a searchable account selector.

A custom combobox should support:

- Typing to filter options.
- Arrow Down and Arrow Up to navigate.
- Enter to select.
- Escape to close.
- Screen-reader announcement of the label, current value and available options.
- Proper focus management.

### **React + TypeScript example**

This example uses the ARIA combobox pattern with DOM focus remaining on the input and `aria-activedescendant` identifying the active option.

```typescript
import { useId, useState } from "react";

const accounts = [
  "Savings Account",
  "Current Account",
  "Fixed Deposit",
  "Salary Account",
];

function AccountCombobox() {
  const id = useId();
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const filtered = accounts.filter((account) =>
    account.toLowerCase().includes(value.toLowerCase())
  );

  const activeId =
    open && activeIndex >= 0 && filtered[activeIndex]
      ? `${id}-option-${activeIndex}`
      : undefined;

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) =>
        Math.min(index + 1, filtered.length - 1)
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => Math.max(index - 1, 0));
    }

    if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      setValue(filtered[activeIndex]);
      setOpen(false);
      setActiveIndex(-1);
    }

    if (event.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
    }
  }

  return (
    <div>
      <label htmlFor={`${id}-input`}>
        Search account
      </label>

      <input
        id={`${id}-input`}
        role="combobox"
        value={value}
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={`${id}-listbox`}
        aria-activedescendant={activeId}
        onChange={(event) => {
          setValue(event.target.value);
          setOpen(true);
          setActiveIndex(-1);
        }}
        onKeyDown={handleKeyDown}
        onFocus={() => setOpen(true)}
      />

      {open && (
        <ul id={`${id}-listbox`} role="listbox">
          {filtered.map((account, index) => (
            <li
              key={account}
              id={`${id}-option-${index}`}
              role="option"
              aria-selected={value === account}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                setValue(account);
                setOpen(false);
                setActiveIndex(-1);
              }}
            >
              {account}
            </li>
          ))}

          {filtered.length === 0 && (
            <li role="presentation">
              No accounts found
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
```

**Important production improvements:**

- Add outside-click handling and correct blur behavior.
- Handle an empty filtered result without leaving an invalid active index.
- Ensure active options are scrolled into view.
- Support pointer and touch interaction.
- Announce result counts where useful.
- Implement the complete keyboard interaction expected by the chosen combobox pattern.
- Test with actual screen readers.

The example demonstrates a basic list-autocomplete pattern; it is not a substitute for testing against the complete [WAI-ARIA Authoring Practices combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/?utm_source=chatgpt.com).

### **Common interview follow-up**

**Why use **`aria-activedescendant`**?**

It allows DOM focus to remain on the input while informing assistive technologies which option is currently active. This is useful in searchable dropdowns.

## **5. Screen-reader testing using VoiceOver and NVDA**

Screen readers convert accessible information into speech or braille output.

[An Introduction to Apple’s VoiceOver | by Christina Roise | Medium](https://images.openai.com/static-rsc-4/xw3UMetmKa3jomS5kLr5yJ--6gtWUX9qp2KGKuIz8Yp7sDW1PMWEcioJWxVJygzgEF-9SekqsBYLwP4lEJz80GQYe5xPLRzj0FqPVLjgHiKSbQzJAbCHRDzl1t2MeljGy4jS2NYGkDJ8m0DsSYeqCkb-ztsczDuVt74plVdCYVg?purpose=inline)

**VoiceOver**

macOS and iOS

[How to Perform Checks With NVDA — freee Accessibility Guidelines Ver. 202603.0-CURRENT.20260327+7.0.0](https://images.openai.com/static-rsc-4/3OUWpcSqs_Wr9cxRO1v9cCbJ6jJmEfF_Xv6xUQXfVsG3xKcTB2afpl_jczBDX7LTML9mjSWiu3-577KsIS0GDJfUEsCHILTS9jTlPP-q5_opg-XMVTm6eU4baK7JpoA72JGrH38ui7XCb_hBhzTXkSSexQw0oPVZzPyCdxyH2CU?purpose=inline)

**NVDA**

Windows

### **A. VoiceOver testing on Mac**

1. Open System Settings.
2. Go to Accessibility → VoiceOver.
3. Enable VoiceOver, or use `Command + F5` on supported Mac keyboards.
4. Open your React application.
5. Navigate through the page.
6. Verify labels, roles, states and error announcements.

Useful commands:

| Shortcut                              | Action                                |
| ------------------------------------- | ------------------------------------- |
| Control + Option + Right Arrow        | Move to next item                     |
| Control + Option + Left Arrow         | Move to previous item                 |
| Control + Option + Space              | Interact or activate the focused item |
| Control + Option + Shift + Down Arrow | Interact with a group                 |

### **B. NVDA testing on Windows**

1. Install NVDA from its official website.
2. Open your React application in a supported browser.
3. Start NVDA.
4. Navigate using keyboard commands.
5. Verify that form controls, buttons, headings and dynamic messages are announced.

Useful commands:

| Shortcut            | Action                   |
| ------------------- | ------------------------ |
| Insert + Down Arrow | Read continuously        |
| H                   | Next heading             |
| B                   | Next button              |
| F                   | Next form field          |
| Tab                 | Next interactive element |
| Insert + Space      | Toggle browse/focus mode |

Official download: [NVDA screen reader](https://www.nvaccess.org/download/?utm_source=chatgpt.com).

### **C. Practical login-page testing**

| Test             | Expected result                                        |
| ---------------- | ------------------------------------------------------ |
| Username field   | Announces Username, edit field                         |
| Password field   | Announces Password, edit field                         |
| Login button     | Announces Login, button                                |
| Invalid password | Announces relevant error                               |
| Required field   | Announces required state                               |
| Loading          | Announces progress/status where appropriate            |
| Successful login | Announces or exposes the page transition appropriately |

**Senior-level interview answer:**

I test accessibility using both automated tools and real screen readers. On macOS, I use VoiceOver, and on Windows, I use NVDA. I verify that form labels, button names, headings, focus order, modal behavior and dynamic validation messages are announced correctly.

## **6. axe-core integration with Playwright**

This is an important practical interview topic because it demonstrates how accessibility testing can be automated.

### **Step 1: Install packages**

```bash
npm install -D @axe-core/playwright @playwright/test
```

### **Step 2: Write an accessibility test**

```typescript
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("Banking dashboard accessibility", async ({ page }) => {
  await page.goto("/dashboard");

  const accessibilityScan = await new AxeBuilder({
    page,
  }).analyze();

  expect(accessibilityScan.violations).toEqual([]);
});
```

### **Step 3: Test a login page**

```typescript
test("Login page should have no detected accessibility violations", async ({ page }) => {
  await page.goto("/login");

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  expect(results.violations).toEqual([]);
});
```

### **Step 4: Test dynamic states**

Don't test only the initial page. Test states such as:

- Modal opened.
- Dropdown expanded.
- Validation error displayed.
- Loading indicator displayed.
- Form submitted successfully.

For example:

```typescript
test("Transfer error state accessibility", async ({ page }) => {
  await page.goto("/transfer");

  await page.getByRole("button", {
    name: "Transfer Money",
  }).click();

  const results = await new AxeBuilder({ page }).analyze();

  expect(results.violations).toEqual([]);
});
```

### **Step 5: Add it to CI/CD**

```json
{
  "scripts": {
    "test:a11y": "playwright test tests/accessibility"
  }
}
```

Jenkins pipeline:

```groovy
stage('Accessibility Testing') {
  steps {
    sh 'npm ci'
    sh 'npx playwright install --with-deps chromium'
    sh 'npm run test:a11y'
  }
}
```

### **What should fail the pipeline?**

- Missing form labels.
- Invalid ARIA attributes.
- Certain color contrast failures.
- Missing accessible names.
- Invalid accessible relationships.

You should review findings rather than blindly treating every scanner result as a confirmed user-facing defect. Axe detects many common issues but cannot prove complete WCAG conformance.

**Interview answer:** I integrate axe-core with Playwright to run accessibility checks against important pages and interactive states. I execute these tests in the CI pipeline and investigate violations before merging or releasing code. I supplement automation with manual keyboard and screen-reader testing.

## **7. Accessibility issues in tables, charts and dynamic forms**

This is especially relevant to banking and financial applications.

### **A. Accessible tables**

**Common problems:**

- Missing column headers.
- Incorrect use of table elements.
- Screen readers cannot identify row and column relationships.
- Sortable columns don't announce sorting state.
- Pagination controls have unclear names.
- Large tables are difficult to navigate.

**React example:**

```typescript
function AccountTable() {
  return (
    <table>
      <caption>Customer Account Details</caption>

      <thead>
        <tr>
          <th scope="col">Account Number</th>
          <th scope="col">Account Type</th>
          <th scope="col">Balance</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <th scope="row">10001</th>
          <td>Savings</td>
          <td>₹50,000</td>
        </tr>
      </tbody>
    </table>
  );
}
```

**Important:** Use `scope="col"` for column headers and `scope="row"` for row headers. For complex tables with multiple levels of headers, use appropriate `id` and `headers` relationships.

For sortable columns:

```typescript
<button
  aria-label="Sort by balance"
  aria-describedby="sort-description"
>
  Balance
</button>

<span id="sort-description">
  Currently sorted in ascending order
</span>
```

For a production sortable table, expose the sort state on the relevant column header using `aria-sort="ascending"` or `aria-sort="descending"`.

### **B. Accessible charts**

**Common problems:**

- Chart information is communicated only through colors.
- Screen readers cannot understand the graph.
- Axis labels are missing.
- Tooltips are accessible only through mouse hover.
- Important financial information is not available in text.

[APIs | Unit](https://images.openai.com/static-rsc-4/lhMUXOn_RN9OUWyDELq6TH7Vltak7C7soOp89vewcIpRTA8ZnC55PjeHjjZyz1p4u6yNNBpFKpg_V9lpFKS4H4Hd0AKc9snlcpu--qerF87ptRl4fMow2dYLf5nsJKnLllkp6DSda1nGs7n8PNngXEJlZC4rK8ehRlPyiOim05o?purpose=inline)

[unit.co](https://www.unit.co/docs/api/accounts/deposit-accounts/apis/?utm_source=chatgpt.com)

<details><summary>Show Solution</summary>


1. Provide a descriptive chart title.
2. Provide axis labels and units.
3. Don't rely only on color to differentiate data.
4. Provide a text summary of important trends.
5. Provide the underlying data in an accessible table.
6. Make interactive chart controls keyboard accessible.

Example:

```typescript
function BalanceChart() {
  return (
    <section aria-labelledby="chart-title">
      <h2 id="chart-title">
        Monthly Account Balance
      </h2>

      <p>
        Your account balance increased from
        ₹30,000 in January to ₹50,000 in June.
      </p>

      <div role="img" aria-label="Line chart showing monthly account balance increasing from ₹30,000 in January to ₹50,000 in June.">
        {/* Render chart here */}
      </div>

      <table>
        <caption>Monthly account balance data</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Balance</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>January</td><td>₹30,000</td></tr>
          <tr><td>June</td><td>₹50,000</td></tr>
        </tbody>
      </table>
    </section>
  );
}
```

The chart's accessible name and text summary provide an overview, while the table makes the underlying data available in a structured format.

For complex interactive charts, use an accessible chart library or implement appropriate keyboard navigation and accessible data alternatives.


</details>

### **C. Accessible dynamic forms**

**Real-world scenario:** A loan application form displays different fields depending on the selected loan type.

Common problems:

- Newly added fields are not announced.
- Error messages are not associated with inputs.
- Required fields are not identified.
- Focus disappears after validation.
- Changing a selection removes previously entered information unexpectedly.

<details><summary>Show Solution</summary>


```typescript
function LoanAmountField() {
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  function validate() {
    if (!amount || Number(amount) <= 0) {
      setError("Enter a valid loan amount.");
      return;
    }

    setError("");
  }

  return (
    <div>
      <label htmlFor="loan-amount">
        Loan Amount
      </label>

      <input
        id="loan-amount"
        type="number"
        required
        value={amount}
        aria-invalid={!!error}
        aria-describedby={
          error ? "loan-error" : undefined
        }
        onChange={(event) => setAmount(event.target.value)}
      />

      {error && (
        <p id="loan-error">
          {error}
        </p>
      )}

      <button type="button" onClick={validate}>
        Validate
      </button>
    </div>
  );
}
```

For a full form, also implement:

- An error summary linked to invalid fields.
- Focus on the error summary or first invalid field after submission.
- Clear and understandable correction instructions.
- Preservation of entered values where possible.
- Appropriate announcements for newly displayed sections.


</details>

### **Summary: What to check for each component**

| Component    | Main accessibility concern                   | How to test                |
| ------------ | -------------------------------------------- | -------------------------- |
| Table        | Header relationships                         | NVDA / VoiceOver           |
| Chart        | Data available without visual interpretation | Screen reader and keyboard |
| Dynamic form | Labels, errors and focus                     | Keyboard and axe-core      |
| Modal        | Focus trap and restoration                   | Tab / Shift+Tab            |
| Dropdown     | Keyboard selection                           | Arrow keys / Enter         |
| API error    | Dynamic announcement                         | Screen reader              |
| Buttons      | Accessible name and keyboard behavior        | Keyboard and axe-core      |

## **Final senior-level interview preparation checklist**

**Your preparation progress**

# **0/10**

Explain WCAG 2.2 Level AA and POUR principles

Explain ARIA roles, states and properties

Implement a modal with focus trapping and restoration

Build a keyboard-accessible custom combobox

Test login and form validation with VoiceOver

Test interactive components with NVDA

Integrate axe-core with Playwright

Make tables and charts accessible

Handle dynamic form validation and focus

Add automated accessibility checks to Jenkins

**My recommendation:** For a senior React interview, be ready to explain not just ARIA attributes but also how you implemented focus management, tested real keyboard behavior, and prevented accessibility regressions through CI/CD.

The strongest practical exercise is to build a small banking dashboard containing an accessible modal, searchable account combobox, transaction table, chart and dynamic transfer form.
