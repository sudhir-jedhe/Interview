# **Accessibility Is More Than Compliance: 12 Senior React Interview Scenarios**

The central idea is that **semantic HTML creates a meaningful interface that humans, assistive technologies and browser automation can understand.**

Consider these two implementations:

Fragile implementation

```html
<div class="save" onclick="saveData()">Save Changes</div>
```

Problems:

- No native button role.
- No automatic keyboard activation.
- No built-in focus behavior.
- Automation may need fragile selectors.

Semantic implementation

```html
<button type="button">Save Changes</button>
```

Benefits:

- Native button role.
- Keyboard support.
- Focus behavior.
- Accessible name.
- Stable role-based automation.

A semantic button communicates its purpose without requiring developers to recreate browser behavior manually.

## **1. Why is semantic HTML better than using&#x20;**`div`**&#x20;and&#x20;**`span`**&#x20;everywhere?**

Consider a clickable card.

### **Non-semantic implementation**

```typescript
function SaveButton() {
  return (
    <div onClick={() => console.log("Saved")}>
      Save Changes
    </div>
  );
}
```

Problems:

- Screen readers may announce it as generic content.
- It isn't automatically keyboard accessible.
- It doesn't have native button behavior.
- Developers must recreate focus and keyboard interaction.

### **Semantic implementation**

```typescript
function SaveButton() {
  return (
    <button
      type="button"
      onClick={() => console.log("Saved")}
    >
      Save Changes
    </button>
  );
}
```

The browser provides:

- Button role.
- Keyboard activation using Enter and Space.
- Focusability.
- Native disabled behavior.
- Accessible name calculation.

**Senior interview answer:** I prefer semantic HTML because it provides accessibility behavior natively, reduces custom code and makes the interface easier to test and maintain.

## **2. What is the accessibility tree, and how does it help automation?**

The browser maintains an accessibility representation of the rendered interface.

It exposes information such as:

- Role.
- Accessible name.
- Accessible description.
- State.
- Relationships between elements.

For example:

```typescript
<button>Submit Application</button>
```

The accessibility representation includes:

```plaintext
Role: button
Name: Submit Application
```

Automation can locate the control using its meaning:

```typescript
await page
  .getByRole("button", {
    name: "Submit Application",
  })
  .click();
```

Instead of:

```typescript
await page.locator("div.container > div:nth-child(3)").click();
```

The first selector is more resilient to many CSS and DOM restructuring changes.

### **Why does this matter?**

Suppose a designer changes the button's class:

```css
.primary-button {
  background: blue;
}
```

to:

```css
.action-button {
  background: green;
}
```

A role-and-name selector can continue working, while a CSS-class selector may break.

**Important:** Accessible names must be meaningful and unique enough for the intended context. Semantic markup does not automatically make every automation test reliable.

## **3. How do you make a React form accessible?**

A common mistake is using placeholders instead of labels.

### **Problematic implementation**

```typescript
<input placeholder="Enter email" />
```

A placeholder is not a reliable replacement for a persistent label.

### **Better implementation**

```typescript
function StudentForm() {
  return (
    <form>
      <label htmlFor="email">
        Email address
      </label>

      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        required
      />

      <button type="submit">
        Add Student
      </button>
    </form>
  );
}
```

The label is programmatically associated with the input.

Clicking the label also focuses the input.

### **What if validation fails?**

```typescript
function EmailField() {
  const [error, setError] = useState("");

  return (
    <div>
      <label htmlFor="email">
        Email address
      </label>

      <input
        id="email"
        type="email"
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? "email-error" : undefined
        }
      />

      {error && (
        <p id="email-error">
          {error}
        </p>
      )}
    </div>
  );
}
```

Important attributes:

| Attribute          | Purpose                       |
| ------------------ | ----------------------------- |
| `htmlFor`          | Associates label with input   |
| `aria-invalid`     | Communicates invalid state    |
| `aria-describedby` | Associates help or error text |
| `required`         | Communicates required input   |

For dynamically appearing errors, consider announcing the message appropriately, and move focus to the invalid field or an error summary when that best supports the workflow.

**Senior-level point:** Accessible forms need labels, instructions, validation feedback, keyboard access and understandable error recovery.

## **4. How do you make a custom dropdown keyboard accessible?**

This is a common React interview scenario.

A native HTML select already provides keyboard interaction:

```typescript
<label htmlFor="course">Course</label>

<select id="course" name="course">
  <option value="">Select course</option>
  <option value="react">React</option>
  <option value="node">Node.js</option>
</select>
```

But developers sometimes build custom dropdowns using `div`.

```typescript
<div onClick={toggleDropdown}>
  Select course
</div>
```

This does not automatically provide the behavior of a select control.

### **What must a custom dropdown support?**

- Keyboard focus.
- Enter or Space to open.
- Arrow keys to navigate options.
- Enter to select.
- Escape to close.
- Correct accessible role and state.
- Focus management.
- Screen-reader announcements.

### **Prefer native controls when possible**

If a native select meets the product requirements, use it.

If you need a custom combobox, use the WAI-ARIA Authoring Practices as an implementation reference. A custom widget requires much more than adding `role="combobox"`.

Reference: [WAI-ARIA Combobox Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/?utm_source=chatgpt.com).

## **5. How do you make a modal accessible?**

A modal should not simply appear visually above the page.

It must also provide correct keyboard and assistive-technology behavior.

### **Example using native dialog**

```typescript
import { useRef } from "react";

function StudentDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  function openDialog() {
    dialogRef.current?.showModal();
  }

  return (
    <>
      <button onClick={openDialog}>
        Add Student
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="dialog-title"
      >
        <h2 id="dialog-title">
          Add Student
        </h2>

        <form method="dialog">
          <label htmlFor="student-name">
            Student name
          </label>

          <input id="student-name" />

          <button value="save">
            Save
          </button>

          <button value="cancel">
            Cancel
          </button>
        </form>
      </dialog>
    </>
  );
}
```

A native modal dialog provides useful browser behavior, including modal interaction and focus handling.

However, a production implementation still needs:

- Appropriate initial focus.
- Clear dialog title.
- Keyboard navigation.
- A clear closing mechanism.
- Focus restoration to the opener.
- Correct handling of submission and cancellation.
- Testing with assistive technologies.

If implementing a modal with a regular `div`, you must build and verify these behaviors yourself.

Reference: [WAI-ARIA Modal Dialog Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/?utm_source=chatgpt.com).

## **6. What is the difference between&#x20;**`aria-label`**,&#x20;**`aria-labelledby`**&#x20;and&#x20;**`aria-describedby`**?**

This is a frequent senior React interview question.

| Attribute          | Purpose                                     |
| ------------------ | ------------------------------------------- |
| `aria-label`       | Provides an accessible name directly        |
| `aria-labelledby`  | Uses another element as the accessible name |
| `aria-describedby` | Provides additional descriptive information |

### **Example: aria-label**

Useful when an icon-only button needs a name.

```typescript
<button aria-label="Delete student">
  <TrashIcon />
</button>
```

### **Example: aria-labelledby**

```typescript
<h2 id="student-heading">
  Student Details
</h2>

<section aria-labelledby="student-heading">
  Student information
</section>
```

### **Example: aria-describedby**

```typescript
<label htmlFor="password">
  Password
</label>

<input
  id="password"
  type="password"
  aria-describedby="password-help"
/>

<p id="password-help">
  Use at least 12 characters.
</p>
```

### **Important rule**

Don't add ARIA unnecessarily.

For example:

```typescript
<button role="button">
  Save
</button>
```

The explicit role is redundant because a native button already has that role.

Remember the principle:

**Use native HTML first. Add ARIA when native semantics need additional information.**

## **7. How do you make dynamically updated content accessible?**

Imagine a React application that saves a student asynchronously.

The user clicks Save, but nothing visually changes except a small status message.

A screen-reader user may not know that the operation completed.

### **Use an appropriate live region**

```typescript
function SaveStudent() {
  const [message, setMessage] = useState("");

  async function handleSave() {
    setMessage("Saving student...");

    try {
      await saveStudent();

      setMessage("Student saved successfully");
    } catch {
      setMessage("Unable to save student");
    }
  }

  return (
    <>
      <button onClick={handleSave}>
        Save Student
      </button>

      <p role="status">
        {message}
      </p>
    </>
  );
}
```

`role="status"` provides a polite live announcement for status information.

For urgent errors requiring immediate attention, `role="alert"` may be appropriate.

### **Common examples**

| Scenario                   | Possible semantic solution      |
| -------------------------- | ------------------------------- |
| Save successful            | `role="status"`                 |
| Important validation error | `role="alert"`                  |
| Loading state              | `aria-busy="true"`              |
| Search result count        | Polite live region              |
| Network connection lost    | Appropriate status announcement |

Don't make every UI change an alert. Excessive announcements can overwhelm assistive-technology users.

## **8. How do you make a custom button keyboard accessible?**

Native buttons support keyboard interaction automatically.

But suppose you build a clickable card:

```typescript
<div onClick={handleClick}>
  View Student
</div>
```

Adding only `tabIndex={0}` is not enough.

You would still need to implement:

- Button role.
- Enter activation.
- Space activation.
- Disabled state behavior.
- Focus styling.

The better solution is:

```typescript
<button
  type="button"
  onClick={handleClick}
>
  View Student
</button>
```

### **What about disabled buttons?**

Use the native disabled attribute:

```typescript
<button disabled={loading}>
  {loading ? "Saving..." : "Save"}
</button>
```

This communicates the disabled state and prevents normal activation.

If you use:

```typescript
<button aria-disabled="true">
  Save
</button>
```

the button is not automatically disabled. You must prevent activation and implement the intended focus behavior yourself.

**Interview answer:** I use native interactive elements whenever possible because they provide keyboard behavior, focusability and state semantics without custom JavaScript.

## **9. How do you test accessibility in a React application?**

I use several testing layers.

[axe DevTools® - Web Accessibility Testing – Get this Extension for 🦊 Firefox (en-US)](https://images.openai.com/static-rsc-4/UPZ69hiYxXUvU9Z2y-aIrVlH2tWX6eAgm_drI5PsYTp7p4A0Xp_m9HOOY1mSncAtCIxZcNpCjyFZHpkRvqCc7Ke6NG9Vx_o8_maMD8Rp0vlVzqzyGw0Z4y8oRy0Y9HRPSSKy2WU8pK60kHUrigWjTdXr38bgrRZqhUSDqxPWAjY?purpose=inline)

**axe-core**

Detects many common accessibility violations.

[axe-core information](https://www.deque.com/axe/?utm_source=chatgpt.com)

[Playwright — Features and Comparison | by leedohyung28 | Medium](https://images.openai.com/static-rsc-4/F5rN5e9g7czoZDE6rw_2bNOJnk2-jLtlCtHULvQ3hPE-NN5S9gNSPvtQqtqweZjcb8nl9eUCbSaiV3CW6MhXqq8LniQ-dB9xJNfO5eplsSFRN7-jsAjaZaHgGA-B4VUqoW41RbAKKy5CUDfwSs_a1ZyRP7NdzSjt8NfLbpZxe1w?purpose=inline)

**Playwright**

Tests accessible roles, names, keyboard interactions and complete journeys.

[Playwright documentation](https://playwright.dev/?utm_source=chatgpt.com)

[Storybook Logo & Brand Assets (SVG, PNG and vector) - Brandfetch](https://images.openai.com/static-rsc-4/V5uT5OfmmheRWdOEyrw-61KGnLSYTCuOhavRrJ7YfFu4lLnbiq84TVjoeEuANDiH3ZJhhBgSi0Zj0UO7dsUY4cRddsYMWQiqwyatEmeo9vqn5yc3tWYyly4CvWSsH998_Dn7HDzjZeaTd7t0e3dIc-h52KX4RXlf7kFlZ4gbOVo?purpose=inline)

**Storybook**

Helps isolate components and verify different interaction states.

[Storybook documentation](https://storybook.js.org/?utm_source=chatgpt.com)

### **Playwright role-based test**

```typescript
test("user can submit student form", async ({ page }) => {
  await page.goto("/students/new");

  await page.getByLabel("Student name").fill("Rahul");

  await page.getByLabel("Email address").fill("rahul@example.com");

  await page
    .getByRole("button", {
      name: "Save Student",
    })
    .click();

  await expect(page.getByRole("status")).toContainText(
    "Student saved successfully",
  );
});
```

Notice that we locate elements by their accessible meaning.

### **Automated accessibility scan**

Using `@axe-core/playwright`:

```typescript
import AxeBuilder from "@axe-core/playwright";

test("student page has no detected axe violations", async ({ page }) => {
  await page.goto("/students");

  const results = await new AxeBuilder({
    page,
  }).analyze();

  expect(results.violations).toEqual([]);
});
```

Install:

```bash
npm install -D @axe-core/playwright
```

Important: An automated scan cannot establish full accessibility. It cannot reliably judge every interaction, content description or screen-reader experience.

Also perform manual keyboard testing and representative screen-reader testing.

## **10. How do accessibility semantics make Playwright tests more reliable?**

Consider two approaches.

### **Fragile selector**

```typescript
await page.locator(".form-container > div:nth-child(2) > button").click();
```

This depends on DOM structure and CSS classes.

### **Semantic selector**

```typescript
await page
  .getByRole("button", {
    name: "Save Student",
  })
  .click();
```

This depends on the button's role and accessible name.

### **What if the accessible name changes?**

Suppose a developer changes:

```typescript
<button>Save Student</button>
```

to:

```typescript
<button>Submit Student</button>
```

The test fails.

That is actually useful: the user-facing intent has changed, so the test should be reviewed.

### **Testing priority**

Prefer:

1. `getByRole()`
2. `getByLabel()`
3. `getByPlaceholder()` when appropriate
4. `getByText()` for meaningful content
5. `data-testid` when semantic selectors are unsuitable

Avoid using implementation-specific CSS selectors for important user interactions.

**Senior-level insight:** Accessibility and testability often reinforce each other, but a passing role-based test does not prove that a component is fully accessible.

## **11. How do you make a large data table accessible?**

Consider a financial application with 50,000 transactions.

A developer might create a table using `div` elements.

That can make the relationships between column headers and cell values difficult for assistive technologies to understand.

### **Semantic table**

```typescript
<table>
  <caption>
    Student records
  </caption>

  <thead>
    <tr>
      <th scope="col">Student ID</th>
      <th scope="col">Name</th>
      <th scope="col">Course</th>
    </tr>
  </thead>

  <tbody>
    {students.map(student => (
      <tr key={student.id}>
        <td>{student.id}</td>
        <td>{student.name}</td>
        <td>{student.course}</td>
      </tr>
    ))}
  </tbody>
</table>
```

### **Accessibility considerations**

- Use `caption` to describe the table.
- Use `th` for column and row headers.
- Use `scope` appropriately.
- Provide accessible names for sorting buttons.
- Communicate the current sort direction.
- Ensure pagination controls are keyboard accessible.
- Preserve logical reading order.

### **What about virtualization?**

For 50,000 rows, rendering every row may be expensive.

Virtualization renders only the visible portion of the list.

But virtualization introduces accessibility considerations:

- Off-screen rows may not exist in the DOM.
- Keyboard navigation must work predictably.
- Screen readers must understand the available records.
- Focus must not disappear when rows are recycled.

Don't add ARIA roles to a native table without a reason. If you use a custom ARIA grid, you take responsibility for implementing its keyboard interaction model.

**Interview answer:** I prefer native table semantics for ordinary tabular data. For virtualized or interactive grids, I carefully design keyboard navigation, focus management and accessible row/column information.

## **12. How do you integrate accessibility into a CI/CD pipeline for 100 React features?**

Accessibility should not be a final manual checklist performed just before production.

It should be integrated into development and verification.

### **Recommended architecture**

```plaintext
Developer writes React component
             |
             v
      Semantic HTML review
             |
             v
       TypeScript + ESLint
             |
             v
       Component tests
             |
             v
       Accessibility scan
             |
             v
       Keyboard interaction tests
             |
             v
       Playwright E2E tests
             |
             v
       Manual screen-reader testing
             |
             v
        Deployment checks
             |
             v
          Production
```

### **Example folder structure**

```plaintext
src/
│
├── components/
│   ├── Button/
│   │   ├── Button.tsx
│   │   └── Button.test.tsx
│   │
│   ├── Modal/
│   │   ├── Modal.tsx
│   │   └── Modal.test.tsx
│   │
│   ├── Form/
│   │   ├── Form.tsx
│   │   └── Form.test.tsx
│   │
│   └── DataTable/
│       ├── DataTable.tsx
│       └── DataTable.test.tsx
│
├── pages/
│   ├── Students.tsx
│   └── Dashboard.tsx
│
└── tests/
    ├── accessibility/
    │   ├── students.spec.ts
    │   └── dashboard.spec.ts
    │
    └── journeys/
        ├── signup.spec.ts
        └── checkout.spec.ts
```

### **CI checks**

| Check                      | Purpose                                       |
| -------------------------- | --------------------------------------------- |
| ESLint accessibility rules | Catch common coding mistakes                  |
| React Testing Library      | Verify component behavior                     |
| axe-core                   | Detect automated accessibility violations     |
| Playwright                 | Test keyboard and user journeys               |
| Screen readers             | Verify actual assistive-technology experience |
| Manual review              | Evaluate issues automation cannot judge       |

### **Recommended standards**

Use the WCAG 2.2 AA success criteria as a target where applicable.

Key areas include:

- Perceivable: content can be presented in different ways.
- Operable: keyboard and other interaction methods work.
- Understandable: content and behavior are predictable.
- Robust: content works with browsers and assistive technologies.

Reference: [WCAG 2.2 official specification](https://www.w3.org/TR/WCAG22/?utm_source=chatgpt.com).

# **Important senior-level concepts**

## **Accessibility, SEO and AI automation: what's the actual relationship?**

The infographic connects these concepts, but they are not identical.

| Consumer       | How semantics help                                                         |
| -------------- | -------------------------------------------------------------------------- |
| Screen readers | Understand roles, names and states                                         |
| Keyboard users | Navigate and operate controls                                              |
| Playwright     | Locate elements by role and accessible name                                |
| Search engines | Understand document structure and content                                  |
| AI agents      | Some browser agents can use accessibility information to identify controls |

A qualification worth remembering:

- Search engines don't simply consume the accessibility tree as their SEO ranking mechanism.
- Not every AI agent uses the accessibility tree.
- Accessibility semantics don't guarantee that an automation agent will complete a task.
- Good semantic HTML still makes many tools more reliable because intent is explicit.

## **Ten accessibility mistakes senior developers should identify**

| Mistake                                  | Better approach                                |
| ---------------------------------------- | ---------------------------------------------- |
| Clickable `div`                          | Native `button`                                |
| Placeholder as label                     | Associated `label`                             |
| Icon-only button without name            | Accessible name                                |
| Missing image alternative                | Appropriate `alt` text                         |
| Color-only error indication              | Text and other visual cues                     |
| Custom dropdown without keyboard support | Native select or complete combobox pattern     |
| Modal without focus management           | Native dialog or complete modal implementation |
| Hidden focus indicator                   | Visible focus indicator                        |
| Dynamic errors not announced             | Appropriate live region                        |
| ARIA added everywhere                    | Native HTML first                              |

# **Practical senior React accessibility exercise**

Imagine a financial dashboard with:

- Login form.
- Sidebar navigation.
- Searchable transaction table.
- Filter dropdown.
- Transaction details modal.
- Edit investment form.
- Save confirmation.
- Error notifications.

Your task is to make the application accessible.

**Accessibility implementation checklist**

0/10 completed

Replace clickable div elements with semantic buttons and links.

Associate every form input with a label.

Give icon-only controls meaningful accessible names.

Implement keyboard navigation for custom widgets.

Implement modal focus management and focus restoration.

Make validation errors understandable and programmatically associated.

Announce asynchronous save status appropriately.

Use semantic table headers and captions.

Test the complete journey using role-based Playwright selectors.

Run automated accessibility checks and manual screen-reader tests.

Reset checklist

# **Final interview revision**

| Question                       | Core concept                          |
| ------------------------------ | ------------------------------------- |
| 1. Why semantic HTML?          | Native browser behavior               |
| 2. What is accessibility tree? | Roles, names and states               |
| 3. Accessible React forms?     | Labels and validation                 |
| 4. Accessible dropdown?        | Keyboard interaction                  |
| 5. Accessible modal?           | Focus management                      |
| 6. ARIA attributes?            | Accessible names and descriptions     |
| 7. Dynamic updates?            | Live regions                          |
| 8. Keyboard accessibility?     | Native controls and focus             |
| 9. Accessibility testing?      | axe + manual testing                  |
| 10. Stable automation?         | Role-based selectors                  |
| 11. Accessible data table?     | Table semantics                       |
| 12. CI/CD integration?         | Continuous accessibility verification |

**The most important principle:**

Accessibility is not something you add after developing a component.

It influences how you choose HTML elements, design interactions, manage state, write tests and structure your application.

**Build semantic interfaces first. Add ARIA only where needed. Test with real users and assistive technologies.**
