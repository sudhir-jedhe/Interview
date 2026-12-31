### **Solution 5: Infinite scrolling**

For infinite scrolling:

- Provide a keyboard-accessible Load More button as an alternative.
- Don't move focus automatically when new records arrive.
- Announce when additional results become available.
- Preserve the user's current position.

**Senior-level point:** Accessibility must be considered during asynchronous state transitions, not just initial rendering.

## **8. Why should we avoid using **`div`** elements for buttons?**

A `div` is a generic container. It does not have native button behavior.

Bad:

```javascript
<div onClick={handleClick}>Save</div>
```

Problems:

- Not keyboard accessible by default.
- No native button role.
- No built-in Enter/Space behavior.
- No native disabled behavior.
- Screen readers may not identify it as a button.

Good:

```javascript
<button type="button" onClick={handleClick}>
  Save
</button>
```

Native buttons provide:

- Keyboard support.
- Accessible semantics.
- Focus behavior.
- Disabled state.
- Consistent browser behavior.

If a custom element absolutely must behave like a button, you must implement its role, focusability, keyboard interactions, and disabled behavior correctly. Usually, a native button is simpler and safer.

## **9. How do you test accessibility in CI/CD?**

I use a combination of automated and manual testing.

### **Automated testing**

| Tool                          | Purpose                              |
| ----------------------------- | ------------------------------------ |
| axe-core                      | Detect accessibility violations      |
| jest-axe                      | Accessibility testing in Jest        |
| Lighthouse                    | Accessibility audits                 |
| Playwright                    | Browser-based accessibility tests    |
| Storybook accessibility addon | Component-level accessibility checks |

Example using Jest and jest-axe:

```javascript
import { render } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";

expect.extend(toHaveNoViolations);

test("form has no accessibility violations", async () => {
  const { container } = render(<EmailForm />);

  const results = await axe(container);

  expect(results).toHaveNoViolations();
});
```

### **CI/CD pipeline**

```plaintext

Developer commits code
        |
        v
Lint and unit tests
        |
        v
Component accessibility tests
        |
        v
Integration / E2E tests
        |
        v
Accessibility audit
        |
        v
Build and deployment

```

### **Manual testing**

Automated tools cannot detect every accessibility problem.

I also test:

- Keyboard-only navigation.
- Screen readers.
- Zoom and reflow.
- Color contrast.
- Focus order.
- Modal and dropdown behavior.

**Senior-level point:** Automated accessibility testing catches many common violations, but it does not prove WCAG conformance.

## **10. What is the difference between WCAG A, AA, and AAA?**

WCAG stands for **Web Content Accessibility Guidelines**.

It defines three conformance levels.

| Level | Description                                   |
| ----- | --------------------------------------------- |
| A     | Basic accessibility requirements              |
| AA    | More comprehensive accessibility requirements |
| AAA   | Highest and most stringent requirements       |

### **Level A**

Addresses fundamental accessibility problems.

Examples:

- Text alternatives for meaningful images.
- Keyboard accessibility.
- Basic content structure.

### **Level AA**

Addresses broader usability requirements.

Examples:

- Minimum text contrast ratio of 4.5:1 for normal text.
- Visible focus requirements.
- Text resizing and reflow requirements.

### **Level AAA**

Provides more demanding accessibility requirements.

Examples:

- Higher contrast requirements.
- More extensive reading and navigation support.
- Additional accessibility enhancements.

For contrast:

| Level | Normal text | Large text |
| ----- | ----------- | ---------- |
| AA    | 4.5:1       | 3:1        |
| AAA   | 7:1         | 4.5:1      |

Large text generally means at least 18pt regular or 14pt bold.

**Interview tip:** WCAG 2.2 AA is a common target for modern web applications, although the applicable legal requirements depend on the organization and jurisdiction.

# **Senior-level revision: 10 important takeaways**

| Topic             | Key point                                |
| ----------------- | ---------------------------------------- |
| Accessible naming | `aria-label` vs `aria-labelledby`        |
| HTML              | Semantic HTML first                      |
| Dropdown          | Keyboard navigation and focus management |
| Modal             | Trap focus and restore focus             |
| Live regions      | Polite vs assertive                      |
| Forms             | Labels, errors, descriptions             |
| Dynamic content   | Announce meaningful updates              |
| Buttons           | Prefer native button elements            |
| CI/CD             | axe + automated and manual testing       |
| WCAG              | A, AA, AAA                               |

## **Additional scenario-based interview questions**

1. A React dropdown works with a mouse but not a keyboard. How would you debug it?
2. A screen reader doesn't announce API search results. What could be wrong?
3. A modal opens, but keyboard focus remains on the background page. How would you fix it?
4. A form shows validation errors in red, but screen-reader users don't know which fields are invalid. How would you improve it?
5. An infinite-scroll dashboard loads 100 new records. How would you announce the update without disrupting the user's reading position?

**My recommendation for senior interviews:** Focus especially on keyboard navigation, modal focus management, accessible forms, ARIA live regions, and automated accessibility testing. These topics commonly reveal whether someone understands accessibility beyond simply adding ARIA attributes.

# **5 Senior React Accessibility Scenario-Based Questions**

These scenarios test practical accessibility debugging, React implementation, keyboard interactions, and screen-reader behavior.

## **1. A React dropdown works with a mouse but not a keyboard. How would you debug it?**

**Problem:** Users can click dropdown options, but cannot navigate or select options using a keyboard.

### **Step 1: Identify the root cause**

Check whether:

- The dropdown trigger is a native `<button>`.
- Options are keyboard accessible.
- `tabIndex` is configured correctly.
- Arrow keys are handled.
- Focus is managed correctly.
- `aria-expanded` reflects the dropdown state.
- The selected option is announced.

### **Step 2: Implement keyboard support**

For a custom listbox:

| Key             | Expected behavior    |
| --------------- | -------------------- |
| Enter / Space   | Open or select       |
| Arrow Down      | Next option          |
| Arrow Up        | Previous option      |
| Home            | First option         |
| End             | Last option          |
| Escape          | Close dropdown       |
| Type characters | Find matching option |

### **Step 3: Example implementation**

This example uses the `aria-activedescendant` pattern: DOM focus remains on the listbox while the active option changes.

```javascript
import { useRef, useState } from "react";

const options = ["React", "Angular", "Vue"];

function AccessibleDropdown() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState("");
  const listRef = useRef(null);

  function handleKeyDown(e) {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setOpen(true);
        setActive((i) => Math.min(i + 1, options.length - 1));
        break;

      case "ArrowUp":
        e.preventDefault();
        setOpen(true);
        setActive((i) => Math.max(i - 1, 0));
        break;

      case "Home":
        e.preventDefault();
        setActive(0);
        break;

      case "End":
        e.preventDefault();
        setActive(options.length - 1);
        break;

      case "Enter":
      case " ":
        e.preventDefault();

        if (!open) {
          setOpen(true);
        } else {
          setSelected(options[active]);
          setOpen(false);
        }
        break;

      case "Escape":
        setOpen(false);
        break;
    }
  }

  return (
    <div>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {selected || "Select framework"}
      </button>

      {open && (
        <ul
          ref={listRef}
          role="listbox"
          aria-label="Framework"
          tabIndex={0}
          aria-activedescendant={`option-${active}`}
          onKeyDown={handleKeyDown}
        >
          {options.map((option, index) => (
            <li
              id={`option-${index}`}
              key={option}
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

For production, this example needs additional focus handling when opening, returning focus when closing, type-ahead search, and appropriate option scrolling. It also needs a clear distinction between the selected and active option.

### **Senior-level debugging checklist**

- Test using Tab, Enter, Space, and arrow keys.
- Inspect the accessibility tree.
- Check whether focus is actually moving.
- Verify ARIA roles and states.
- Test with NVDA or VoiceOver.

**Interview answer:** "I first identify whether the problem is semantic markup, keyboard event handling, or focus management. Then I implement the appropriate ARIA interaction pattern and test using keyboard-only navigation and screen readers."

## **2. A screen reader doesn't announce API search results. What could be wrong?**

**Problem:** A search API returns results, and React updates the UI, but screen-reader users don't know that results have arrived.

### **Possible causes**

1. No live region exists.
2. Live region is created only after the update.
3. The live region content doesn't actually change.
4. Updates happen too frequently.
5. The wrong ARIA role is used.
6. The result count is not announced.
7. Focus is moved unexpectedly.

### **Solution**

Create a persistent live region and update its content when the API response arrives.

```javascript
import { useState } from "react";

function SearchResults() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function search(query) {
    setLoading(true);
    setStatus("Searching...");

    try {
      const response = await fetch(
        `/api/products?q=${encodeURIComponent(query)}`,
      );

      if (!response.ok) {
        throw new Error("Search failed");
      }

      const data = await response.json();

      setResults(data);
      setStatus(`${data.length} results found.`);
    } catch {
      setStatus("Unable to load search results.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <label htmlFor="search">Search products</label>

      <input id="search" onChange={(e) => search(e.target.value)} />

      <div role="status" aria-live="polite">
        {status}
      </div>

      {loading && <p>Loading...</p>}

      <ul>
        {results.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </section>
  );
}
```

For production, debounce API requests to avoid excessive calls and announcements.

**Important:** Keep the live region mounted even when its text is empty. Also, don't announce every keystroke or every intermediate result.

### **Senior-level consideration**

For an autocomplete, announcing the result count is only part of the solution. You also need:

- Arrow-key navigation through suggestions.
- `aria-expanded` on the input.
- `aria-controls` referencing the suggestion list.
- `aria-activedescendant` referencing the active suggestion.
- Enter to select.
- Escape to dismiss.

**Interview answer:** "I use a persistent `aria-live='polite'` region to announce meaningful API status changes, including result counts and errors. I avoid moving focus unnecessarily."

## **3. A modal opens, but keyboard focus remains on the background page. How would you fix it?**

**Problem:** The modal appears visually, but keyboard focus remains behind it.

This creates an accessibility problem because users may interact with background content while the dialog is open.

### **Expected behavior**

When opening:

1. Save the previously focused element.
2. Move focus into the modal.
3. Keep focus inside the modal.
4. Make background content inert.

When closing:

1. Remove the modal.
2. Restore focus to the original trigger.

### **React implementation**

```javascript
import { useEffect, useRef } from "react";

function Modal({ open, onClose }) {
  const closeRef = useRef(null);
  const previousFocus = useRef(null);

  useEffect(() => {
    if (!open) return;

    previousFocus.current = document.activeElement;

    closeRef.current?.focus();

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);

      if (previousFocus.current?.isConnected) {
        previousFocus.current.focus();
      }
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="dialog-title">
      <h2 id="dialog-title">Confirm action</h2>

      <p>Are you sure?</p>

      <button ref={closeRef} onClick={onClose}>
        Close
      </button>
    </div>
  );
}
```

This is a starting point, not a complete modal implementation.

A production modal must also:

- Trap Tab and Shift+Tab within the dialog.
- Make background content inert.
- Handle nested dialogs if supported.
- Restore focus correctly.
- Handle cases where the original trigger no longer exists.

A tested dialog component or library is usually preferable.

**Interview answer:** "I manage focus lifecycle using refs. I save the previous active element, move focus into the dialog, trap focus, make background content inert, and restore focus when the dialog closes."

## **4. A form shows validation errors in red, but screen-reader users don't know which fields are invalid. How would you improve it?**

**Problem:** Visual users can identify errors, but screen-reader users cannot.

### **Problems**

- Errors are communicated using color alone.
- Inputs don't have `aria-invalid`.
- Error messages aren't associated with inputs.
- Validation feedback isn't announced.
- Focus doesn't move appropriately after failed submission.

### **Solution**

Use `aria-invalid`, `aria-describedby`, and meaningful error messages.

```javascript
import { useState } from "react";

function RegistrationForm() {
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

      {error && <p id="email-error">Error: {error}</p>}

      <button type="submit">Register</button>
    </form>
  );
}
```

### **Additional improvements**

| Requirement               | Implementation                             |
| ------------------------- | ------------------------------------------ |
| Identify invalid field    | `aria-invalid="true"`                      |
| Associate error           | `aria-describedby`                         |
| Explain the issue         | Clear text message                         |
| Indicate required field   | `required`                                 |
| Announce form errors      | Error summary or appropriate live region   |
| Help users correct errors | Focus first invalid field after submission |

For a form with multiple errors, display an error summary containing links to the invalid fields.

**Interview answer:** "I never depend on color alone. I associate error messages with their fields using `aria-describedby`, set `aria-invalid`, provide clear instructions, and manage focus after failed submission."

## **5. An infinite-scroll dashboard loads 100 new records. How would you announce the update without disrupting the user's reading position?**

**Problem:** The dashboard loads more records automatically, but screen-reader users don't know that new records have been added.

Another problem is moving focus unexpectedly, which can interrupt the user's current reading position.

### **Recommended approach**

1. Keep the user's current focus unchanged.
2. Append records without replacing existing records.
3. Announce the number of newly loaded records.
4. Provide a keyboard-accessible Load More button.
5. Avoid announcing every individual record.
6. Handle loading and error states.

### **React implementation**

```javascript
import { useState } from "react";

function TransactionList() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function loadMore() {
    if (loading) return;

    setLoading(true);
    setStatus("Loading more transactions.");

    try {
      const response = await fetch("/api/transactions");

      if (!response.ok) {
        throw new Error("Failed to load");
      }

      const newRecords = await response.json();

      setTransactions((prev) => [...prev, ...newRecords]);

      setStatus(`${newRecords.length} additional transactions loaded.`);
    } catch {
      setStatus("Unable to load more transactions.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section aria-labelledby="transactions-title">
      <h2 id="transactions-title">Transactions</h2>

      <div role="status" aria-live="polite">
        {status}
      </div>

      <ul>
        {transactions.map((item) => (
          <li key={item.id}>{item.description}</li>
        ))}
      </ul>

      <button type="button" onClick={loadMore} disabled={loading}>
        {loading ? "Loading..." : "Load More"}
      </button>
    </section>
  );
}
```

### **Why provide a Load More button?**

An `IntersectionObserver` can automatically trigger infinite scrolling, but it should not be the only way to load more records.

A button provides an explicit keyboard-accessible alternative.

### **Senior-level considerations**

For a dashboard containing thousands of transactions:

- Preserve stable React keys.
- Avoid replacing the entire list.
- Use virtualization carefully because virtualized content may not be available to screen readers when it is outside the rendered window.
- Don't move focus when records are appended.
- Announce a concise summary rather than 100 individual records.
- Prevent duplicate requests.
- Handle API failures and retry behavior.

**Interview answer:** "I keep focus stable, append records, and use a polite live region to announce how many records were loaded. I also provide a Load More button so users aren't dependent on automatic scrolling."

# **Final senior-level comparison**

| Scenario        | Main accessibility concept           |
| --------------- | ------------------------------------ |
| Dropdown        | Keyboard interaction and focus       |
| API search      | Live regions                         |
| Modal           | Focus trap and restoration           |
| Form validation | Accessible error association         |
| Infinite scroll | Non-disruptive dynamic announcements |

## **Common mistakes to avoid in interviews**

1. Adding ARIA attributes without implementing keyboard behavior.
2. Using `aria-live="assertive"` for every update.
3. Assuming `aria-modal="true"` automatically traps focus.
4. Using red color as the only error indicator.
5. Moving focus every time asynchronous content loads.
6. Assuming Lighthouse or axe guarantees full accessibility.

**One important senior-level principle:** Accessibility should be built into reusable components such as `Dropdown`, `Modal`, `FormField`, `Autocomplete`, and `DataTable`, rather than implemented separately on every page.
