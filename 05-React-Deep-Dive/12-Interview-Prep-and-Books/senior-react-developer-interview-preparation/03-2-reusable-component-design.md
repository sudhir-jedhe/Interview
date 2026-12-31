# **2. Reusable Component Design**

## **2.1 How do you build reusable components without making them overly complex?**

I follow a simple principle:

**Build reusable components around stable, repeated UI behavior—not around every possible future requirement.**

Example: a reusable Button.

```javascript
function Button({
  children,
  variant = "primary",
  size = "medium",
  disabled = false,
  onClick,
  type = "button",
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} btn-${size}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
```

Usage:

```javascript
<Button variant="primary" onClick={save}>
  Save
</Button>

<Button variant="secondary">
  Cancel
</Button>
```

This component owns button presentation and standard button behavior. It does not need to understand business logic such as saving an order or submitting a payment.

### **Design principles**

- Single responsibility.
- Composition over excessive configuration.
- Sensible defaults.
- Accessibility built in.
- Controlled/uncontrolled behavior when appropriate.
- Explicit props and TypeScript types.
- Avoid excessive boolean props.

Bad design:

```javascript
<Button isPrimary isSecondary isLarge isSmall isRounded isSquare />
```

These flags can create contradictory combinations.

Prefer a clear API:

```javascript
<Button variant="primary" size="large" />
```

## **2.2 What factors do you consider when designing a flexible component API?**

I consider:

1. Purpose: what problem does the component solve?
2. API simplicity: are props easy to understand?
3. Composition: can consumers customize content?
4. Accessibility: keyboard, focus and screen-reader support.
5. State ownership: controlled versus uncontrolled.
6. Extensibility: can new variants be added without breaking existing usage?
7. Type safety: are invalid prop combinations prevented?
8. Backward compatibility: will changes break existing consumers?

### **Example: Modal component API**

```javascript
<Modal open={isOpen} onClose={handleClose} title="Delete transaction">
  <p>Are you sure you want to continue?</p>
</Modal>
```

A well-designed Modal should manage:

- Focus placement when opened.
- Focus restoration when closed.
- Escape-key behavior.
- Background interaction and focus management.
- Accessible labeling.
- Appropriate dialog semantics.

The consumer should supply content and business actions.

## **2.3 How do you decide whether a component should be shared or remain feature-specific?**

I look for repeated requirements, stable behavior and clear ownership.

| Shared component     | Feature-specific component |
| -------------------- | -------------------------- |
| Button               | InvestmentSummary          |
| Modal                | PortfolioAllocation        |
| Input                | TaxDeclarationForm         |
| DataTable primitives | TransactionHistory         |
| Dropdown             | BeneficiarySelector        |

### **Example**

Suppose three features need a table.

Instead of creating one highly configurable `UniversalTable` that understands transactions, employees and investments, create:

```plaintext
components/
  DataTable/
    DataTable.jsx
    DataTableHeader.jsx
    DataTableRow.jsx

features/
  transactions/
    TransactionTable.jsx

  investments/
    InvestmentTable.jsx

  employees/
    EmployeeTable.jsx
```

The shared layer handles generic table behavior. Each feature owns its domain-specific columns, formatting and actions.

**Senior-level answer:**

"I don't extract components simply because two files look similar. I look for stable shared behavior and a clear abstraction. I prefer a feature-specific component until a real reuse pattern emerges, because premature abstraction often creates complex APIs."

