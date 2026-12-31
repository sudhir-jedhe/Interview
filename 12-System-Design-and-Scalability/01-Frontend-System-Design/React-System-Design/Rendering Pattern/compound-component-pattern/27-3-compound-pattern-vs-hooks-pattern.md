# 3. Compound Pattern vs Hooks Pattern

Two of the biggest patterns in modern React.

They solve **different problems**, not competing problems.

Interviewers often ask this to test understanding.

---

## Hooks Pattern

Hooks encapsulate:

✅ State

✅ Effects

✅ Refs

✅ Business logic

✅ Data fetching

✅ Custom behavior

Used for:

- Reusable logic
- Encapsulating side effects
- Extracting complex behavior

Example:

```jsx
function useTabs(defaultTab) {
  const [tab, setTab] = useState(defaultTab);

  return { tab, setTab };
}
```

Consumer:

```jsx
const { tab, setTab } = useTabs("home");
```

---

## Compound Component Pattern

Encapsulates:

✅ UI structure

✅ Shared state via Context

✅ Layout composition

✅ Rendering rules

✅ Accessibility

Used for:

- UI libraries
- Composable design systems
- Shared JSX

Example:

```jsx
<Tabs>
  <Tabs.List>
    <Tabs.Tab />
  </Tabs.List>

  <Tabs.Panels>
    <Tabs.Panel />
  </Tabs.Panels>
</Tabs>
```

---

## Detailed Comparison

| Feature              | Compound Component | Custom Hook        |
| -------------------- | ------------------ | ------------------ |
| Solves UI Structure  | ✅                 | ❌                 |
| Shares State         | ✅ (Context)       | ✅ (function args) |
| Composable JSX       | ✅                 | ❌                 |
| Accessibility        | ✅ Centralized     | ⚠️ Manual          |
| Reuse Logic          | Limited            | Ideal              |
| Reuse UI Structure   | Ideal              | ❌                 |
| Nesting              | ✅                 | ❌                 |
| Layout flexibility   | ✅                 | ❌                 |
| Testability          | ✅                 | ✅                 |
| Modern React usage   | ✅                 | ✅                 |
| Enterprise UI system | ✅                 | Complementary      |
| Learning curve       | Medium             | Easy               |

---

## Analogy

### Hooks

Like giving a chef **new cooking techniques**.

Techniques are reused across recipes.

But the recipe (dish structure) is still custom.

### Compound Components

Like giving customers a **complete dish structure** with slots (e.g., choose sauce, choose pasta).

Structure + behavior come together.

---

## Which Should You Use?

Use **Hooks** for:

- Data fetching
- State logic
- Side effects
- Refs and DOM utilities
- Encapsulating side effects

Use **Compound Components** for:

- Modals
- Dropdowns
- Menus
- Tabs
- Popovers
- Accordions
- Wizards

Use **both together** in real apps.

---

## Real-World Example — Hooks Inside Compound Components

Modern libraries combine both:

- Compound structure for UI
- Hooks for behavior

Example: Radix UI:

```jsx
<Dialog.Root>
  <Dialog.Trigger />
  <Dialog.Content>...</Dialog.Content>
</Dialog.Root>
```

Internally:

- `useDialog()` for state
- `useFocusTrap()` for focus
- `useKeyboardShortcuts()`
- `usePortal()`

Compound → Structure

Hooks → Behavior

Both together = best React architecture.

---

## Where Hooks Alone Fail

Trying to build a compound component only with hooks becomes:

- Verbose
- Hard to compose
- Difficult to enforce structure
- Poor developer experience
- Terrible accessibility handling

Compound components solve this.

---

## Where Compound Alone Fails

Compound alone cannot:

- Fetch data
- Handle async logic
- Manage global state

Hooks are needed for logic reuse.

---

## Modern Rule of Thumb

- Hooks → Reuse logic
- Compound → Reuse UI structure
- Provider → Reuse global state
- HOC → Reuse rendering wrappers

They complement each other.

---

