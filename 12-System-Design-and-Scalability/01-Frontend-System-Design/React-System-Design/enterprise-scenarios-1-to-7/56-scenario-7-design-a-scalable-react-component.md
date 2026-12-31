# **Scenario 7: Design a Scalable React Component Architecture**

Core senior React design topic

This scenario tests whether you can design a component library that can be reused across multiple enterprise applications.

## **7.1 Business requirements**

Suppose an organization has 10 development teams working on:

- Banking portal.
- Insurance portal.
- Wealth-management portal.
- Admin portal.
- Employee portal.

All applications need reusable components:

- Buttons.
- Inputs.
- Tables.
- Modals.
- Dropdowns.
- Date pickers.
- Charts.
- Notifications.

The goal is to avoid each team building the same component independently.

## **7.2 Component architecture layers**

**Application Components**

PortfolioDashboard · TransactionPage · CustomerProfile

**Composite Components**

SearchableTable · FilterPanel · AccountSummary

**Primitive UI Components**

Button · Input · Select · Modal · Tooltip

**Design Tokens**

Colors · Typography · Spacing · Breakpoints

## **7.3 Component folder structure**

```text
packages/ui-components/
│
├── src/
│   ├── Button/
│   │   ├── Button.jsx
│   │   ├── Button.css
│   │   ├── Button.test.jsx
│   │   └── index.js
│   │
│   ├── Input/
│   ├── Select/
│   ├── Modal/
│   ├── Table/
│   ├── Dropdown/
│   └── DatePicker/
│
├── tokens/
│   ├── colors.js
│   ├── spacing.js
│   └── typography.js
│
├── themes/
│   ├── light.js
│   └── dark.js
│
└── index.js
```

## **7.4 Component design principles**

### **A. Single Responsibility**

Each component should have a clear responsibility.

Bad design:

```js
function UserDashboard() {
  // Fetches API
  // Handles authentication
  // Calculates business logic
  // Renders tables
  // Manages filters
  // Handles modals
  // Exports CSV
}
```

Better design:

```jsx
function UserDashboard() {
  return (
    <DashboardLayout>
      <AccountSummary />
      <TransactionFilters />
      <TransactionTable />
    </DashboardLayout>
  );
}
```

### **B. Composition over inheritance**

Use composition to build flexible components.

```jsx
function Card({ title, children, actions }) {
  return (
    <section className="card">
      <header className="card__header">
        <h2>{title}</h2>
        {actions}
      </header>

      <div className="card__body">
        {children}
      </div>
    </section>
  );
}
```

Usage:

```html
<Card
  title="Portfolio Summary"
  actions={<button>View Details</button>}
>
  <p>Total portfolio value: ₹5,00,000</p>
</Card>
```

### **C. Controlled and uncontrolled components**

Controlled component:

```jsx
function SearchInput() {
  const [search, setSearch] = useState("");

  return (
    <input
      value={search}
      onChange={event => setSearch(event.target.value)}
    />
  );
}
```

The parent or component state controls the input value.

Uncontrolled component:

```jsx
function SearchInput() {
  const inputRef = useRef(null);

  function handleSearch() {
    console.log(inputRef.current.value);
  }

  return (
    <>
      <input ref={inputRef} />
      <button onClick={handleSearch}>Search</button>
    </>
  );
}
```

The DOM maintains the value, and React reads it when needed.

### **D. Reusable custom hooks**

```js
function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  const toggle = () => setValue(previous => !previous);

  return [value, toggle];
}
```

Usage:

```jsx
function ModalExample() {
  const [isOpen, toggle] = useToggle();

  return (
    <>
      <button onClick={toggle}>Open / Close</button>

      {isOpen && <div>Modal Content</div>}
    </>
  );
}
```

## **7.5 Component API design**

A reusable component should have a predictable, consistent API.

Example:

```jsx
<Button
  variant="primary"
  size="medium"
  disabled={false}
  loading={false}
  onClick={handleSubmit}
>
  Submit
</Button>
```

Consider:

- Sensible defaults.
- Explicit props.
- Accessibility.
- Keyboard interactions.
- Loading and disabled states.
- Error states.
- Responsive behavior.
- Theme support.
- TypeScript types.
- Backward compatibility.

## **7.6 Component testing**

A reusable component should be tested independently.

```jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./Button";

test("calls onClick when clicked", async () => {
  const user = userEvent.setup();
  const handleClick = vi.fn();

  render(
    <Button onClick={handleClick}>
      Submit
    </Button>
  );

  await user.click(
    screen.getByRole("button", { name: "Submit" })
  );

  expect(handleClick).toHaveBeenCalledTimes(1);
});
```

This example uses Vitest and React Testing Library.

### **Interview questions**

1. How do you design reusable React components?
2. What is the difference between a component library and a design system?
3. How do you avoid prop drilling?
4. When would you use composition?
5. How do you manage component variants?
6. How do you ensure backward compatibility?
7. How do you handle accessibility?
8. How would you distribute components across multiple applications?

**Senior-level insight:** Reusability is not the same as making one component handle every possible requirement. Prefer small, composable components with clear contracts over components containing dozens of unrelated props.

