# **How do you make React components reusable?**

This is an important question for a Senior React Developer interview.

**Interview answer:**

"I create reusable React components by identifying common UI elements and business patterns that are used across multiple pages. I design components with configurable props, keep them independent of specific business logic, avoid hardcoding values, and follow a consistent component structure.

I also use composition, children props, custom hooks and configuration-driven rendering to improve reusability. I ensure components are properly tested, documented and follow consistent design standards."

Let's understand this with a real-world banking application.

## **1. Identify common UI elements**

Suppose you are developing a banking dashboard with these pages:

- Login page
- Account details
- Transaction history
- Fund transfer
- Loan application
- Investment portfolio

You will notice that many pages use similar UI elements.

[Avapay - Banking Dashboard by Ananto Nugroho Putra for Korsa  on Dribbble](https://images.openai.com/static-rsc-4/fSXDhZD6bp5bufl_H_J6xifxHp3dDwI3l9iTcnNJacCxnCOUvf_YwXK0oQPVnvdVS4r7pczDj0IkC-J4ysW4geWAR8McBhJ7GM0ncEG9DhpNZ_p3Gt-dE-91tvksPWyfQL4DbQdrCaDkCpH0lrNrRchNb6aEz0g0eSkYevbXIWk?purpose=inline)

**Button**

Login, Submit, Transfer, Download

[Bank Accounts — Column](https://images.openai.com/static-rsc-4/Qtbz4VL7jy5TRB8H0bYZH42X17KvTRuvCFGqOncub2GajuEkJ_LqstdP7wfnrcSambu0ojOiVGTb_dX7Hvl_GarFO4N3ahBGjmhABP3wccGdrVnqPNBZepQuuvsjFh_Co_aMyr7xSUJgP6N7a-fc2hEy_-eGFvxOdwIXyyMTqM0?purpose=inline)

**Input**

Username, Amount, Account number

[Banking Dashboard Design Audit by Sujon Hossain for Oripio on Dribbble](https://images.openai.com/static-rsc-4/_aAP5GZrsrXb_Zgzu6TmrE0a0gVvDIdy8dmQfCQbvQDLMVwSDXPgO-q_lfvW24WNcZW4CxqTwEO1eB7ctSq8kA2-5vAv5nQx49uMV0ZAHYx4zxVpL9HOhs5vRGRv73H7Uy8nb40e6EUE9a2mZC0_kGFHhAPxDYgCNTVvcf8vGV0?purpose=inline)

**Card**

Balance, Investments, Loans

[Finopia: Smart Financial Dashboard UI by Kyaw Thu on Dribbble](https://images.openai.com/static-rsc-4/Q3-NDZOlZkyGrlqggbj7PJpE9_sicQXQLmj_C-9rEV7-wMtAHDn0DvAmFzZnOjweA5rrZ-8BbsDuC7yelAO6jyC7aRPuMjsIU6mQ4dNtFiEwe-BoaMLCSoJCjniBHORHKh5V3QTu3BbuvLYxaDrTR7FekyWJ03ISNkLZ4W0q6_I?purpose=inline)

**Table**

Transactions, Account history

Instead of creating these components separately for every page, create them once and reuse them.

## **2. Make components configurable using props**

### **Example: Reusable Button**

Avoid creating separate components:

```javascript
LoginButton.jsx
SubmitButton.jsx
TransferButton.jsx
DownloadButton.jsx
```

Instead, create one reusable component.

**Button.jsx**

```javascript
function Button({
  label,
  variant = "primary",
  disabled = false,
  onClick
}) {
  return (
    <button
      className={`btn btn-${variant}`}
      disabled={disabled}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export default Button;
```

**Reuse it in different pages:**

```javascript
// Login page
<Button
  label="Login"
  onClick={handleLogin}
/>

// Fund transfer page
<Button
  label="Transfer"
  variant="primary"
  onClick={handleTransfer}
/>

// Download statement
<Button
  label="Download"
  variant="secondary"
  onClick={handleDownload}
/>
```

One component, multiple use cases.

## **3. Use children props for flexible components**

Sometimes a component needs to render different content.

Instead of hardcoding content, use the `children` prop.

**Card.jsx**

```javascript
function Card({ title, children }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <div className="card-content">
        {children}
      </div>
    </div>
  );
}

export default Card;
```

**Reuse it:**

```javascript
<Card title="Account Balance">
  <h2>₹5,00,000</h2>
</Card>

<Card title="Investment Portfolio">
  <h2>₹10,00,000</h2>
</Card>
```

The card layout remains the same, but the content changes.

## **4. Use composition instead of creating large components**

Suppose you have a transaction page.

Instead of writing everything inside one component, divide it into smaller reusable components.

**TransactionPage**

**DateFilter**

**SearchInput**

**TransactionTable**

**Pagination**

Example:

```javascript
function TransactionPage() {
  return (
    <>
      <DateFilter />
      <SearchInput />
      <TransactionTable />
      <Pagination />
    </>
  );
}
```

Each component has a separate responsibility and can be reused elsewhere.

## **5. Use configuration-driven components**

When the same UI structure needs different labels, fields or options, use JSON configuration.

Example:

```javascript
const formConfig = [
  {
    name: "accountNumber",
    label: "Account Number",
    type: "text",
    required: true
  },
  {
    name: "amount",
    label: "Transfer Amount",
    type: "number",
    required: true
  },
  {
    name: "remarks",
    label: "Remarks",
    type: "text",
    required: false
  }
];
```

Reusable form component:

```javascript
function DynamicForm({ fields }) {
  return (
    <form>
      {fields.map((field) => (
        <div key={field.name}>
          <label htmlFor={field.name}>
            {field.label}
          </label>

          <input
            id={field.name}
            name={field.name}
            type={field.type}
            required={field.required}
          />
        </div>
      ))}
    </form>
  );
}
```

Usage:

```javascript
<DynamicForm fields={formConfig} />
```

The same component can render different forms using different configurations.

Note: This is a rendering example; production forms also need controlled state, validation, submission handling and appropriate input types.

## **6. Separate business logic using custom hooks**

Suppose multiple pages need transaction data.

Instead of repeating API calls and state management in every component, create a custom hook.

**useTransactions.js**

```javascript
import { useEffect, useState } from "react";

export function useTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchTransactions() {
      try {
        const response = await fetch("/api/transactions");

        if (!response.ok) {
          throw new Error("Failed to load transactions");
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

  return { transactions, loading, error };
}
```

Reuse it:

```javascript
function TransactionPage() {
  const { transactions, loading, error } = useTransactions();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return <TransactionTable data={transactions} />;
}
```

Another component can also use the same hook if it needs the same data and behavior.

## **7. Follow a proper reusable component folder structure**

For a large React application, I would organize components like this:

```plaintext
src/
│
├── components/
│   ├── common/
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Dropdown/
│   │   ├── Modal/
│   │   └── Loader/
│   │
│   ├── layout/
│   │   ├── Header/
│   │   ├── Sidebar/
│   │   └── Footer/
│   │
│   └── data-display/
│       ├── Table/
│       └── Card/
│
├── features/
│   ├── transactions/
│   │   ├── TransactionPage.jsx
│   │   ├── TransactionTable.jsx
│   │   └── transactionService.js
│   │
│   ├── transfers/
│   │   ├── TransferPage.jsx
│   │   └── transferService.js
│   │
│   └── investments/
│
├── hooks/
├── services/
└── utils/
```

Common UI components are shared, while feature-specific components remain within their respective feature folders.

## **8. Important principles of reusable component design**

| Principle                 | Explanation                               |
| ------------------------- | ----------------------------------------- |
| Single responsibility     | Component should have a clear purpose     |
| Props-based configuration | Avoid hardcoded values                    |
| Composition               | Use children and component composition    |
| Separation of concerns    | Keep UI and business logic separate       |
| Reusability               | Build components for multiple use cases   |
| Consistency               | Follow shared design tokens and standards |
| Testability               | Test components independently             |
| Accessibility             | Support keyboard and screen readers       |
| Maintainability           | Changes should not break other features   |

## **9. Senior-level scenario-based interview question**

**Interviewer:** Your application has 20 pages. All pages use buttons, dropdowns, tables and input fields. However, each developer has implemented them differently. How would you solve this?

**Suggested answer:**

"I would first analyze the existing UI and identify common components. Then I would establish a shared component library or design system.

I would create reusable components such as Button, Input, Dropdown, Modal and Table with configurable props and consistent design tokens.

I would use Storybook to document the available variants and demonstrate their behavior. I would also establish common testing standards using React Testing Library and visual regression testing.

Finally, I would gradually migrate existing pages to the shared components, review usage through pull requests and ensure backward compatibility."

## **10. Check your understanding**

**1. Which approach makes a Button reusable for different pages?**

Hardcode different button components

Use configurable props

Copy-paste button code

Create a separate CSS file for every page

**2. Which React feature helps render flexible content inside a Card?**

useEffect

children

useRef

useMemo

**3. Where should reusable API and state logic live when multiple components need it?**

Repeated inside every component

Custom hooks or shared services

Inside CSS

Inside JSX comments

Submit answers

**My advice:** For senior React interviews, be able to demonstrate one reusable Button, Input, Dropdown, Modal, Table and Dynamic Form, including their props, validation, accessibility and unit tests. That is much stronger than simply defining component reusability.

# **Build a reusable React component library**

Let's build these six reusable components as if you were developing a production banking application:

1. `Button`
2. `Input`
3. `Dropdown`
4. `Modal`
5. `Table`
6. `DynamicForm`

For each component, we'll cover:

- Reusable props and component design.
- Validation and error handling.
- Accessibility.
- Unit tests using Vitest and React Testing Library.
- Real-world usage in a banking dashboard.

## **1. Project setup**

Create a React + Vite project:

```bash
npm create vite@latest banking-ui -- --template react
cd banking-ui
npm install
```

Install testing dependencies:

```bash
npm install -D vitest @testing-library/react \
@testing-library/jest-dom @testing-library/user-event \
jsdom @vitest/coverage-v8
```

Add a test script to `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "test": "vitest",
    "test:run": "vitest run",
    "test:coverage": "vitest run --coverage"
  }
}
```

Configure Vitest in `vite.config.js`:

```javascript
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.js",
    css: true
  }
});
```

Create `src/test/setup.js`:

```javascript
import "@testing-library/jest-dom/vitest";
```

## **2. Suggested folder structure**

```plaintext
src/
├── components/
│   ├── Button/
│   │   ├── Button.jsx
│   │   ├── Button.css
│   │   └── Button.test.jsx
│   ├── Input/
│   │   ├── Input.jsx
│   │   ├── Input.test.jsx
│   │   └── Input.css
│   ├── Dropdown/
│   │   ├── Dropdown.jsx
│   │   └── Dropdown.test.jsx
│   ├── Modal/
│   │   ├── Modal.jsx
│   │   └── Modal.test.jsx
│   ├── Table/
│   │   ├── Table.jsx
│   │   └── Table.test.jsx
│   └── DynamicForm/
│       ├── DynamicForm.jsx
│       └── DynamicForm.test.jsx
├── features/
│   └── fund-transfer/
│       └── FundTransferPage.jsx
├── test/
│   └── setup.js
├── App.jsx
└── main.jsx
```

# **Component 1: Reusable Button**

Foundation component

## **Requirements**

The button should support:

- Primary, secondary and danger variants.
- Small, medium and large sizes.
- Disabled state.
- Loading state.
- Click callback.
- Accessibility and keyboard interaction.

### **Button.jsx**

```javascript
import "./Button.css";

export default function Button({
  children,
  variant = "primary",
  size = "medium",
  disabled = false,
  loading = false,
  type = "button",
  onClick
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} btn-${size}`}
      disabled={disabled || loading}
      aria-busy={loading}
      onClick={onClick}
    >
      {loading ? "Processing..." : children}
    </button>
  );
}
```

### **Button.css**

```css
.btn {
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
}

.btn-primary {
  background: #2563eb;
  color: white;
}

.btn-secondary {
  background: #e5e7eb;
  color: #111827;
}

.btn-danger {
  background: #dc2626;
  color: white;
}

.btn-small {
  padding: 6px 12px;
}

.btn-medium {
  padding: 10px 20px;
}

.btn-large {
  padding: 14px 28px;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 2px;
}
```

### **Usage**

```javascript
<Button onClick={handleLogin}>
  Login
</Button>

<Button variant="danger" onClick={handleDelete}>
  Delete
</Button>

<Button loading>
  Transfer
</Button>

<Button disabled>
  Submit
</Button>
```

### **Button.test.jsx**

```javascript
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import Button from "./Button";

describe("Button component", () => {
  it("renders button text", () => {
    render(<Button>Login</Button>);

    expect(
      screen.getByRole("button", { name: "Login" })
    ).toBeInTheDocument();
  });

  it("calls onClick", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <Button onClick={handleClick}>Login</Button>
    );

    await user.click(screen.getByRole("button"));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("disables button when loading", () => {
    render(<Button loading>Transfer</Button>);

    expect(
      screen.getByRole("button")
    ).toBeDisabled();
  });

  it("supports different variants", () => {
    render(
      <Button variant="danger">Delete</Button>
    );

    expect(
      screen.getByRole("button")
    ).toHaveClass("btn-danger");
  });
});
```

**Senior-level consideration:** In a production design system, also support an icon slot, full-width mode, button ref forwarding and prevention of accidental form submissions. Avoid adding too many props without a real use case.

# **Component 2: Reusable Input**

Form foundation

## **Requirements**

- Label and placeholder.
- Text, email, password and number input types.
- Required validation.
- Error message.
- Disabled and read-only states.
- Accessible label and error association.

### **Input.jsx**

```javascript
import "./Input.css";

export default function Input({
  label,
  name,
  type = "text",
  value,
  placeholder,
  required = false,
  disabled = false,
  error,
  onChange
}) {
  const errorId = `${name}-error`;

  return (
    <div className="form-field">
      <label htmlFor={name}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={onChange}
      />

      {error && (
        <p id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
```

### **Usage**

```javascript
<Input
  label="Account Number"
  name="accountNumber"
  value={accountNumber}
  required
  onChange={(e) => setAccountNumber(e.target.value)}
/>

<Input
  label="Transfer Amount"
  name="amount"
  type="number"
  value={amount}
  error={amountError}
  onChange={(e) => setAmount(e.target.value)}
/>
```

### **Input.test.jsx**

```javascript
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { it, expect, vi } from "vitest";
import Input from "./Input";

it("renders input with label", () => {
  render(
    <Input label="Account Number" name="account" value="" />
  );

  expect(
    screen.getByLabelText("Account Number")
  ).toBeInTheDocument();
});

it("calls onChange when user types", async () => {
  const user = userEvent.setup();
  const handleChange = vi.fn();

  render(
    <Input
      label="Amount"
      name="amount"
      value=""
      onChange={handleChange}
    />
  );

  await user.type(screen.getByLabelText("Amount"), "5000");

  expect(handleChange).toHaveBeenCalled();
});

it("displays validation error", () => {
  render(
    <Input
      label="Amount"
      name="amount"
      value=""
      error="Amount is required"
    />
  );

  expect(
    screen.getByRole("alert")
  ).toHaveTextContent("Amount is required");

  expect(
    screen.getByLabelText("Amount")
  ).toHaveAttribute("aria-invalid", "true");
});
```

**Important:** The reusable Input displays validation errors. Business-specific validation rules should normally be handled by the form or validation layer.

# **Component 3: Reusable Dropdown**

## **Requirements**

- Dynamic options.
- Controlled selected value.
- Placeholder.
- Required validation.
- Disabled state.
- Accessible label.

### **Dropdown.jsx**

```javascript
export default function Dropdown({
  label,
  name,
  value,
  options = [],
  placeholder = "Select an option",
  required = false,
  disabled = false,
  error,
  onChange
}) {
  return (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>

      <select
        id={name}
        name={name}
        value={value}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        onChange={onChange}
      >
        <option value="">{placeholder}</option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && (
        <p id={`${name}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
```

### **Usage: Bank account dropdown**

```javascript
const accounts = [
  { value: "101", label: "Savings - XXXX1234" },
  { value: "102", label: "Current - XXXX5678" }
];

<Dropdown
  label="From Account"
  name="fromAccount"
  value={fromAccount}
  options={accounts}
  onChange={(e) => setFromAccount(e.target.value)}
/>
```

### **Dropdown.test.jsx**

```javascript
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { it, expect, vi } from "vitest";
import Dropdown from "./Dropdown";

it("renders dropdown options", () => {
  render(
    <Dropdown
      label="From Account"
      name="account"
      value=""
      options={[
        { value: "101", label: "Savings Account" }
      ]}
    />
  );

  expect(
    screen.getByRole("option", {
      name: "Savings Account"
    })
  ).toBeInTheDocument();
});

it("calls onChange when option changes", async () => {
  const user = userEvent.setup();
  const handleChange = vi.fn();

  render(
    <Dropdown
      label="From Account"
      name="account"
      value=""
      options={[
        { value: "101", label: "Savings Account" }
      ]}
      onChange={handleChange}
    />
  );

  await user.selectOptions(
    screen.getByLabelText("From Account"),
    "101"
  );

  expect(handleChange).toHaveBeenCalled();
});
```

**Senior-level consideration:** For dependent dropdowns, reset the child value when its parent changes. For example, changing the country should clear the previously selected state.

# **Component 4: Reusable Modal**

## **Requirements**

- Dynamic title and content.
- Open and close functionality.
- Close button.
- Confirm and cancel actions.
- Escape key support.
- Accessible dialog semantics.

For a production-quality modal, use a native HTML `<dialog>` element or a mature accessible dialog library. Here is a native dialog implementation.

### **Modal.jsx**

```javascript
import { useEffect, useRef } from "react";

export default function Modal({
  open,
  title,
  children,
  onClose,
  onConfirm
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-title"
      onClose={onClose}
    >
      <h2 id="modal-title">{title}</h2>

      <div>{children}</div>

      <button type="button" onClick={onClose}>
        Cancel
      </button>

      <button type="button" onClick={onConfirm}>
        Confirm
      </button>
    </dialog>
  );
}
```

### **Usage**

```javascript
const [open, setOpen] = useState(false);

<Modal
  open={open}
  title="Confirm Fund Transfer"
  onClose={() => setOpen(false)}
  onConfirm={handleTransfer}
>
  Are you sure you want to transfer ₹5,000?
</Modal>
```

### **Modal.test.jsx**

```javascript
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { it, expect, vi } from "vitest";
import Modal from "./Modal";

it("displays modal content when opened", () => {
  render(
    <Modal
      open
      title="Confirm Transfer"
      onClose={vi.fn()}
      onConfirm={vi.fn()}
    >
      Confirm ₹5000 transfer?
    </Modal>
  );

  expect(
    screen.getByRole("dialog")
  ).toBeInTheDocument();

  expect(
    screen.getByText("Confirm ₹5000 transfer?")
  ).toBeInTheDocument();
});

it("calls confirm callback", async () => {
  const user = userEvent.setup();
  const handleConfirm = vi.fn();

  render(
    <Modal
      open
      title="Confirm Transfer"
      onClose={vi.fn()}
      onConfirm={handleConfirm}
    />
  );

  await user.click(
    screen.getByRole("button", { name: "Confirm" })
  );

  expect(handleConfirm).toHaveBeenCalledTimes(1);
});
```

**Production note:** Add focus restoration, backdrop handling and an explicit focus-management strategy. Also prevent duplicate confirmation while a transfer is processing. The dialog's `onClose` callback should be handled carefully to avoid recursive state updates.

# **Component 5: Reusable Table**

## **Requirements**

- Dynamic column definitions.
- Dynamic rows.
- Custom cell rendering.
- Empty state.
- Accessible table structure.
- Optional sorting and pagination.

### **Table.jsx**

```javascript
export default function Table({
  columns,
  data,
  emptyMessage = "No records found"
}) {
  if (!data.length) {
    return <p role="status">{emptyMessage}</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column.key} scope="col">
              {column.label}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.map((row) => (
          <tr key={row.id}>
            {columns.map((column) => (
              <td key={column.key}>
                {column.render
                  ? column.render(row[column.key], row)
                  : row[column.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
```

### **Usage**

```javascript
const columns = [
  { key: "date", label: "Date" },
  { key: "description", label: "Description" },
  {
    key: "amount",
    label: "Amount",
    render: (value) => `₹${value.toLocaleString("en-IN")}`
  }
];

const transactions = [
  {
    id: 1,
    date: "26-12-2026",
    description: "Salary Credit",
    amount: 50000
  },
  {
    id: 2,
    date: "25-12-2026",
    description: "Electricity Bill",
    amount: -2000
  }
];

<Table columns={columns} data={transactions} />
```

### **Table.test.jsx**

```javascript
import { render, screen } from "@testing-library/react";
import { it, expect } from "vitest";
import Table from "./Table";

it("renders table headers and rows", () => {
  render(
    <Table
      columns={[
        { key: "description", label: "Description" }
      ]}
      data={[
        { id: 1, description: "Salary Credit" }
      ]}
    />
  );

  expect(
    screen.getByRole("columnheader", {
      name: "Description"
    })
  ).toBeInTheDocument();

  expect(
    screen.getByText("Salary Credit")
  ).toBeInTheDocument();
});

it("shows empty message", () => {
  render(
    <Table
      columns={[]}
      data={[]}
      emptyMessage="No transactions"
    />
  );

  expect(
    screen.getByRole("status")
  ).toHaveTextContent("No transactions");
});
```

**Senior-level consideration:** Sorting, pagination, filtering and server-side data fetching should be optional features or separate hooks, not responsibilities forced into every basic table.

# **Component 6: Reusable Dynamic Form**

Advanced component

This is particularly useful in banking applications because different forms often have similar structures but different fields.

For example:

- Login form.
- Fund transfer form.
- Loan application form.
- Customer registration form.
- Investment application form.

Instead of creating a separate form layout for every feature, we can generate fields from JSON configuration.

## **Step 1: Define form configuration**

`transferConfig.js`

```javascript
export const transferConfig = [
  {
    name: "fromAccount",
    label: "From Account",
    type: "select",
    required: true,
    options: [
      { value: "101", label: "Savings - 1234" },
      { value: "102", label: "Current - 5678" }
    ]
  },
  {
    name: "amount",
    label: "Transfer Amount",
    type: "number",
    required: true,
    min: 1,
    max: 100000
  },
  {
    name: "remarks",
    label: "Remarks",
    type: "text",
    required: false
  }
];
```

## **Step 2: Create DynamicForm component**

`DynamicForm.jsx`

```javascript
import { useState } from "react";

export default function DynamicForm({
  fields,
  onSubmit
}) {
  const initialValues = Object.fromEntries(
    fields.map((field) => [field.name, ""])
  );

  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (name, value) => {
    setValues((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const validate = () => {
    const newErrors = {};

    fields.forEach((field) => {
      const value = values[field.name];

      if (field.required && !String(value).trim()) {
        newErrors[field.name] =
          `${field.label} is required`;
      }

      if (
        field.type === "number" &&
        value !== "" &&
        Number(value) < (field.min ?? -Infinity)
      ) {
        newErrors[field.name] =
          `Minimum value is ${field.min}`;
      }

      if (
        field.type === "number" &&
        value !== "" &&
        Number(value) > (field.max ?? Infinity)
      ) {
        newErrors[field.name] =
          `Maximum value is ${field.max}`;
      }
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (validate()) {
      onSubmit(values);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {fields.map((field) => (
        <div key={field.name}>
          <label htmlFor={field.name}>
            {field.label}
            {field.required && (
              <span aria-hidden="true"> *</span>
            )}
          </label>

          {field.type === "select" ? (
            <select
              id={field.name}
              name={field.name}
              value={values[field.name]}
              required={field.required}
              aria-invalid={Boolean(errors[field.name])}
              aria-describedby={
                errors[field.name]
                  ? `${field.name}-error`
                  : undefined
              }
              onChange={(event) =>
                handleChange(field.name, event.target.value)
              }
            >
              <option value="">Select {field.label}</option>

              {field.options.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                >
                  {option.label}
                </option>
              ))}
            </select>
          ) : (
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              value={values[field.name]}
              required={field.required}
              min={field.min}
              max={field.max}
              aria-invalid={Boolean(errors[field.name])}
              aria-describedby={
                errors[field.name]
                  ? `${field.name}-error`
                  : undefined
              }
              onChange={(event) =>
                handleChange(field.name, event.target.value)
              }
            />
          )}

          {errors[field.name] && (
            <p id={`${field.name}-error`} role="alert">
              {errors[field.name]}
            </p>
          )}
        </div>
      ))}

      <button type="submit">Submit</button>
    </form>
  );
}
```

## **Step 3: Use DynamicForm**

```javascript
import DynamicForm from "./DynamicForm";
import { transferConfig } from "./transferConfig";

function FundTransferPage() {
  const handleTransfer = (formData) => {
    console.log("Transfer details:", formData);
  };

  return (
    <DynamicForm
      fields={transferConfig}
      onSubmit={handleTransfer}
    />
  );
}

export default FundTransferPage;
```

Now you can create another form simply by changing the configuration.

## **Step 4: Unit tests**

`DynamicForm.test.jsx`

```javascript
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import DynamicForm from "./DynamicForm";

const fields = [
  {
    name: "amount",
    label: "Amount",
    type: "number",
    required: true,
    min: 1,
    max: 100000
  }
];

describe("DynamicForm", () => {
  it("renders configured fields", () => {
    render(
      <DynamicForm fields={fields} onSubmit={vi.fn()} />
    );

    expect(
      screen.getByLabelText("Amount")
    ).toBeInTheDocument();
  });

  it("shows required validation error", async () => {
    const user = userEvent.setup();

    render(
      <DynamicForm fields={fields} onSubmit={vi.fn()} />
    );

    await user.click(
      screen.getByRole("button", { name: "Submit" })
    );

    expect(
      screen.getByRole("alert")
    ).toHaveTextContent("Amount is required");
  });

  it("submits valid form data", async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();

    render(
      <DynamicForm
        fields={fields}
        onSubmit={handleSubmit}
      />
    );

    await user.type(
      screen.getByLabelText("Amount"),
      "5000"
    );

    await user.click(
      screen.getByRole("button", { name: "Submit" })
    );

    expect(handleSubmit).toHaveBeenCalledWith({
      amount: "5000"
    });
  });

  it("rejects an amount below minimum", async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();

    render(
      <DynamicForm
        fields={fields}
        onSubmit={handleSubmit}
      />
    );

    await user.type(
      screen.getByLabelText("Amount"),
      "0"
    );

    await user.click(
      screen.getByRole("button", { name: "Submit" })
    );

    expect(
      screen.getByRole("alert")
    ).toHaveTextContent("Minimum value is 1");

    expect(handleSubmit).not.toHaveBeenCalled();
  });
});
```

**Production considerations:** This is a teaching implementation. A production dynamic form should also support email and pattern validation, cross-field rules, asynchronous validation, dependent fields, server-side errors, field arrays and schema versioning. For complex forms, consider React Hook Form with Zod rather than continually expanding a custom form engine.

# **7. How all six components work together**

Now let's combine the components into a single fund-transfer feature.

## **Fund Transfer**

Example UI preview

From AccountSavings - XXXX1234

To AccountCurrent - XXXX5678

Transfer Amount (₹)

Remarks

Transfer

Interactive UI illustration only; no bank API or actual money transfer is connected.

In your React project, the composition would look like:

```javascript
function FundTransferPage() {
  return (
    <div className="transfer-page">
      <h1>Fund Transfer</h1>

      <Dropdown
        label="From Account"
        options={accounts}
      />

      <Dropdown
        label="To Account"
        options={accounts}
      />

      <Input
        label="Transfer Amount"
        type="number"
      />

      <Input
        label="Remarks"
      />

      <Button onClick={handleTransfer}>
        Transfer
      </Button>

      <Modal
        title="Confirm Transfer"
        open={showModal}
      >
        Confirm your transaction?
      </Modal>
    </div>
  );
}
```

The parent owns the business state and orchestration. The children focus on reusable presentation and interaction.

# **8. Component testing checklist**

Use this checklist when developing any shared component.

| Component    | Important test cases                                 |
| ------------ | ---------------------------------------------------- |
| Button       | Rendering, click, disabled, loading, keyboard        |
| Input        | Typing, required, invalid value, error, disabled     |
| Dropdown     | Options, selection, empty value, disabled            |
| Modal        | Open, close, confirm, Escape, focus                  |
| Table        | Headers, rows, empty data, custom rendering          |
| Dynamic Form | Field rendering, required, invalid, valid submission |

For all six components, also check:

- Keyboard accessibility.
- Screen reader labels.
- Responsive layouts.
- CSS and design consistency.
- Visual regression.
- Edge cases and invalid props.
- Browser compatibility where required.

# **9. How to explain this architecture in a senior interview**

A strong answer would be:

"I usually build a shared component library for enterprise React applications. I identify common elements such as Button, Input, Dropdown, Modal, Table and Form, then create configurable components using props and composition.

I keep reusable UI components independent of business-specific API logic. I handle validation through a separate form or validation layer and maintain accessibility through semantic HTML, labels, ARIA attributes and keyboard support.

I write component unit tests using React Testing Library and Vitest. I use Storybook to document component variants and visual regression testing to maintain consistency with Figma designs.

For more complex forms and data tables, I use specialized libraries when appropriate rather than building every feature from scratch."

## **10. Suggested learning sequence**

**Implementation roadmap**

0/10 completed

Build reusable Button with variants and loading state

Build Input with validation and accessible errors

Build Dropdown with dependent options

Build Modal with focus management and keyboard support

Build Table with sorting and pagination

Build DynamicForm using JSON configuration

Write unit tests for all six components

Document components in Storybook

Add Playwright browser and visual regression tests

Integrate all components into a fund-transfer feature

**My recommendation:** Build these six components as a small design system first. Then integrate them into the banking dashboard. This will demonstrate reusable component architecture, React fundamentals, testing skills and senior-level design decisions in one practical project.

Let's build this as a **complete reusable React Component Library and Banking Fund Transfer project**.

We'll use a real-world banking application as our example, with React, Vite, TypeScript, reusable components, automated tests, Storybook and Playwright.

The objective is not just to create six components. We'll build them so they can be reused across Login, Fund Transfer, Transactions, Investments and other banking modules.

# **1. Technology stack**

| Technology            | Purpose                      |
| --------------------- | ---------------------------- |
| React + TypeScript    | Component development        |
| Vite                  | Development server and build |
| CSS Modules           | Component-level styling      |
| Vitest                | Unit test runner             |
| React Testing Library | Component testing            |
| MSW                   | API mocking                  |
| Storybook             | Component documentation      |
| Playwright            | Browser testing              |
| Chromatic             | Visual regression testing    |
| React Hook Form       | Dynamic form state           |
| Zod                   | Schema validation            |

# **2. Project architecture**

We'll follow a feature-based architecture with a shared component library.

```plaintext
banking-dashboard/
│
├── src/
│   ├── components/
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.module.css
│   │   │   ├── Button.test.tsx
│   │   │   └── Button.stories.tsx
│   │   │
│   │   ├── Input/
│   │   ├── Dropdown/
│   │   ├── Modal/
│   │   ├── Table/
│   │   └── DynamicForm/
│   │
│   ├── features/
│   │   └── fund-transfer/
│   │       ├── TransferPage.tsx
│   │       ├── TransferForm.tsx
│   │       ├── transferSchema.ts
│   │       ├── transferService.ts
│   │       └── transfer.types.ts
│   │
│   ├── hooks/
│   ├── services/
│   ├── utils/
│   ├── styles/
│   │   └── tokens.css
│   ├── App.tsx
│   └── main.tsx
│
├── e2e/
│   └── fund-transfer.spec.ts
│
├── .storybook/
├── vite.config.ts
├── playwright.config.ts
└── package.json
```

# **3. Install and configure the project**

Create the React project:

```bash
npm create vite@latest banking-dashboard -- --template react-ts

cd banking-dashboard

npm install
```

Install testing dependencies:

```bash
npm install -D vitest jsdom
npm install -D @testing-library/react
npm install -D @testing-library/user-event
npm install -D @testing-library/jest-dom
npm install -D @vitest/coverage-v8
```

Install form and validation dependencies:

```bash
npm install react-hook-form zod @hookform/resolvers
```

Install API mocking:

```bash
npm install -D msw
```

Install browser testing:

```bash
npm install -D @playwright/test
npx playwright install
```

Install Storybook:

```bash
npx storybook@latest init
```

# **4. Define reusable component requirements**

This is the component specification we'll follow.

**1. Button**

Primary, secondary, danger, outline, loading, disabled

Component 1

**2. Input**

Text, number, email, password, required, validation, error messages

Component 2

**3. Dropdown**

Options, searchable, disabled, dependent dropdowns

Component 3

**4. Modal**

Open, close, Escape, focus trap, focus restoration

Component 4

**5. Table**

Dynamic columns, sorting, pagination, empty state

Component 5

**6. Dynamic Form**

JSON configuration, validation, conditional fields, dependent fields

Component 6

# **5. Component 1 – Build reusable Button**

Let's implement the first component properly.

**Button props**

| Prop      | Type                                   | Purpose               |
| --------- | -------------------------------------- | --------------------- |
| children  | ReactNode                              | Button content        |
| variant   | primary / secondary / danger / outline | Appearance            |
| size      | small / medium / large                 | Button dimensions     |
| disabled  | boolean                                | Disable button        |
| loading   | boolean                                | Show processing state |
| type      | button / submit / reset                | HTML button type      |
| onClick   | function                               | Click handler         |
| fullWidth | boolean                                | Occupy full width     |

### **Button.tsx**

```typescript
import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.css";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "danger" | "outline";
  size?: "small" | "medium" | "large";
  loading?: boolean;
  fullWidth?: boolean;
};

export function Button({
  children,
  variant = "primary",
  size = "medium",
  loading = false,
  disabled = false,
  fullWidth = false,
  type = "button",
  className = "",
  ...props
}: ButtonProps) {
  const buttonClass = [
    styles.button,
    styles[variant],
    styles[size],
    fullWidth ? styles.fullWidth : "",
    className
  ].filter(Boolean).join(" ");

  return (
    <button
      {...props}
      type={type}
      className={buttonClass}
      disabled={disabled || loading}
      aria-busy={loading}
    >
      {loading && (
        <span className={styles.spinner} aria-hidden="true" />
      )}

      {loading ? "Processing..." : children}
    </button>
  );
}
```

### **Button.module.css**

```css
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid transparent;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;
}

.button:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 2px;
}

.small {
  padding: 8px 14px;
  font-size: 13px;
}

.medium {
  padding: 12px 20px;
  font-size: 14px;
}

.large {
  padding: 14px 24px;
  font-size: 16px;
}

.primary {
  background: #2563eb;
  color: white;
}

.primary:hover:not(:disabled) {
  background: #1d4ed8;
}

.secondary {
  background: #e5e7eb;
  color: #111827;
}

.danger {
  background: #dc2626;
  color: white;
}

.outline {
  background: transparent;
  color: #2563eb;
  border-color: #2563eb;
}

.button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.fullWidth {
  width: 100%;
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
```

### **Button.test.tsx**

```typescript
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { Button } from "./Button";

describe("Button component", () => {
  it("renders button text", () => {
    render(<Button>Transfer</Button>);

    expect(
      screen.getByRole("button", { name: "Transfer" })
    ).toBeInTheDocument();
  });

  it("calls click handler", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Button onClick={onClick}>
        Transfer
      </Button>
    );

    await user.click(
      screen.getByRole("button", { name: "Transfer" })
    );

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("disables the button", () => {
    render(<Button disabled>Transfer</Button>);

    expect(
      screen.getByRole("button")
    ).toBeDisabled();
  });

  it("shows loading state", () => {
    render(<Button loading>Transfer</Button>);

    expect(
      screen.getByRole("button", { name: "Processing..." })
    ).toBeDisabled();
  });

  it("supports different variants", () => {
    render(
      <Button variant="danger">Delete</Button>
    );

    expect(
      screen.getByRole("button", { name: "Delete" })
    ).toHaveClass("danger");
  });
});
```

The last test should use the actual generated CSS Module class, for example by importing the styles object, if you want to assert a CSS class. Alternatively, test the button's observable behavior and use a browser visual test for styling.

### **Button.stories.tsx**

```typescript
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"]
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: "Transfer Now",
    variant: "primary"
  }
};

export const Secondary: Story = {
  args: {
    children: "Cancel",
    variant: "secondary"
  }
};

export const Loading: Story = {
  args: {
    children: "Transfer Now",
    loading: true
  }
};

export const Disabled: Story = {
  args: {
    children: "Transfer Now",
    disabled: true
  }
};
```

# **6. How the six components work together**

Our final fund-transfer page will look like this:

**Banking Portal**

Secure session

# **Fund Transfer**

Transfer funds between your registered accounts.

From Account

Savings Account •••• 4521

To Account

Select beneficiary account

Transfer Amount

₹ 25,000

Remarks

Monthly transfer

Illustrative UI only

**Review Transfer**

**Confirmation modal (next step)**

Show beneficiary, amount, fees and final confirmation before submitting the transfer.

The component integration will follow this structure:

```plaintext
TransferPage
    |
    ├── DynamicForm
    |      |
    |      ├── Input
    |      ├── Dropdown
    |      └── Input
    |
    ├── Button
    |
    └── Modal
           |
           ├── Transfer Summary
           └── Button (Confirm)
```

# **7. Testing strategy for the finished project**

| Component    | Unit tests                         | Browser / visual tests          |
| ------------ | ---------------------------------- | ------------------------------- |
| Button       | Click, loading, disabled, variants | Hover, focus, screenshot        |
| Input        | Required, invalid, valid values    | Error styling, focus            |
| Dropdown     | Selection, dependent options       | Open, keyboard navigation       |
| Modal        | Open, close, Escape, focus         | Overlay, focus trap, screenshot |
| Table        | Sorting, pagination, empty state   | Column layout, responsive view  |
| Dynamic Form | Schema, conditional validation     | Complete form submission        |

For fund transfer, we'll also test:

- Invalid amount.
- Same account selected as source and destination.
- Insufficient balance.
- Missing beneficiary.
- Double-click on Transfer.
- API timeout.
- Failed transaction.
- Successful transaction.
- Confirmation modal.
- Unauthorized access.

**Important banking security requirement:** The frontend must not be trusted to enforce transfer limits or available balance. The backend must validate these rules before executing a transfer. We should also prevent duplicate submissions using an appropriate server-side idempotency mechanism.

# **8. Implementation roadmap**

We'll build this in the following order:

**Project progress**

# **0/11**

**Project setup and design tokens**

Vite, TypeScript, CSS conventions, Vitest setup

**Reusable Button**

Variants, loading, accessibility, Storybook, unit tests

**Reusable Input**

Validation, labels, helper text, accessible errors

**Reusable Dropdown**

Search, selection, dependent options

**Reusable Modal**

Focus management, keyboard handling, accessibility

**Reusable Table**

Dynamic columns, sorting and pagination

**Dynamic Form**

JSON configuration, conditional fields, Zod validation

**Unit tests for all components**

Coverage, edge cases and test utilities

**Storybook documentation**

Stories, controls and component examples

**Playwright and visual testing**

Browser interactions, responsive and screenshot tests

**Fund Transfer integration**

API integration, confirmation, errors and security

**Let's build it component by component, ensuring each component is production-quality before integrating it into the banking application.** The Button implementation above is our starting point; the next component to implement is the reusable Input with React Hook Form validation, accessible error messages and unit tests.
