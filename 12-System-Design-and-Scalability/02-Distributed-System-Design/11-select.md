# High-Level Architecture & API Design

Designing an enterprise-grade, accessible, and headless-first `Select` component requires balancing API ergonomics, accessibility (WAI-ARIA), keyboard navigation, positioning, virtualization for large lists, and asynchronous data fetching.

---

## 1. High-Level Architecture & API Design

To maximize flexibility, the component is structured using a **Compound Component** pattern with an underlying **State Machine / Reducer**. This decouples UI presentation from state logic and portal management.

### Declarative API (JSX Consumption)

```js
<Select
  value={selectedUser}
  onChange={setSelectedUser}
  placeholder="Select an engineer..."
  isMulti={false}
  isSearchable
>
  <Select.Trigger aria-label="Engineers">
    <Select.Value />
    <Select.ClearButton />
    <Select.Arrow />
  </Select.Trigger>

  <Select.Portal>
    <Select.Content position="popper" sideOffset={5}>
      <Select.SearchInput placeholder="Filter engineers..." />
      <Select.List>
        <Select.Group label="Frontend">
          <Select.Item value="dan" disabled>
            Dan Abramov
          </Select.Item>
          <Select.Item value="sophie">Sophie Alpert</Select.Item>
        </Select.Group>
        <Select.Empty>No engineers found.</Select.Empty>
      </Select.List>
    </Select.Content>
  </Select.Portal>
</Select>
```

---

## 2. Core State Management

The component operates as a deterministic finite-state machine (or reducer) handling open/close transitions, active descendant highlighting, search filtering, and selection.

```ts
type SelectValue = string | number;

interface OptionItem {
  value: SelectValue;
  label: string;
  disabled?: boolean;
  group?: string;
}

interface SelectState {
  isOpen: boolean;
  highlightedIndex: number; // Index of item focused via keyboard
  selectedValues: Set<SelectValue>;
  searchQuery: string;
}

type SelectAction =
  | { type: "OPEN" }
  | { type: "CLOSE" }
  | { type: "TOGGLE" }
  | { type: "SET_HIGHLIGHT"; index: number }
  | {
      type: "NAVIGATE";
      direction: "NEXT" | "PREV" | "FIRST" | "LAST";
      options: OptionItem[];
    }
  | { type: "SELECT_ITEM"; value: SelectValue; isMulti?: boolean }
  | { type: "CLEAR_SELECTION" }
  | { type: "SET_SEARCH"; query: string };
```

### Context & Custom Hook Pipeline

```js
           +---------------------------------------+
           |           <SelectProvider>            |
           |   (State, Reducer, Context Dispatch)  |
           +---------------------------------------+
                              |
        +---------------------+---------------------+
        |                                           |
+---------------+                           +-----------------+
|   useSelect   |                           |  useSelectNav   |
| (Value State) |                           | (Keyboard/ARIA) |
+---------------+                           +-----------------+
        |                                           |
+---------------+                           +-----------------+
| <Select.Item> |                           | <Select.Portal> |
+---------------+                           +-----------------+

```

---

## 3. Accessibility (A11y) & WAI-ARIA Specifications

The implementation strictly adheres to the **W3C WAI-ARIA 1.2 Combobox / Listbox Design Pattern**.

### ARIA Role & Property Mapping

| Element                | ARIA Attributes       | Purpose |
| ---------------------- | --------------------- | ------- |
| **Trigger (`button`)** | `role="combobox"`<br> |

<br>`aria-expanded="true/false"`<br>

<br>`aria-haspopup="listbox"`<br>

<br>`aria-controls="listbox-id"`<br>

<br>`aria-activedescendant="item-{highlightedIndex}"` | Informs screen readers about the expandable popup and currently highlighted item. |
| **Dropdown Container** | `role="listbox"`<br>

<br>`aria-multiselectable="true/false"`<br>

<br>`id="listbox-id"` | Declares the selectable option container. |
| **Option (`li` or `div`)** | `role="option"`<br>

<br>`id="item-{index}"`<br>

<br>`aria-selected="true/false"`<br>

<br>`aria-disabled="true/false"` | Identifies valid options and tracks active/selected states. |
| **Option Group** | `role="group"`<br>

<br>`aria-labelledby="group-label-id"` | Groups categorical items (e.g., countries, teams). |

### Keyboard Interaction Contract

- **`Space` / `Enter**` (on trigger): Opens the menu.
- **`ArrowDown` / `ArrowUp**`: Moves `highlightedIndex` to the next/previous non-disabled item. Wraps around (first $\leftrightarrow$ last) based on config.
- **`Home` / `End**`: Moves focus to first/last non-disabled option.
- **`Enter` / `Space**` (when open): Selects currently highlighted item. Closes dropdown if single-select.
- **`Escape`**: Closes dropdown and returns focus to `Select.Trigger`.
- **Type-ahead (Character keys)**: In non-searchable variants, typing buffers characters with a ~500ms debounce to cycle to the matching item label.

---

## 4. DOM Positioning & Rendering Lifecycle

### Floating Elements & Portals

Rendering the dropdown inside the local DOM hierarchy often causes clipping bugs due to parent `overflow: hidden` or stacking context issues (`z-index`).

- **React Portal:** Render `<Select.Content>` via `ReactDOM.createPortal(..., document.body)`.
- **Floating Anchor Engine (e.g., Floating UI):**
- **Middleware:**
- `flip()`: Reverses placement (e.g., `bottom-start` to `top-start`) when viewport boundary is reached.
- `shift()`: Shifts along cross-axis to prevent clipping.
- `size()`: Enforces dropdown max-height to match available viewport space.

- **Listener:** Attaches passive scroll/resize listeners while `isOpen === true`.

---

## 5. Performance: Virtualization & Asynchronous Data

### Virtual Scrolling for Large Lists ($10^4+$ items)

Rendering thousands of option DOM nodes causes severe layout thrashing and high initial render latency.

- **Windowing Integration:** Integrate `react-window` or `@tanstack/react-virtual`.
- **Height Calculation:** Dynamic or fixed row heights with overscan padding (e.g., 5 items above/below the viewport).
- **DOM-Synchronized ARIA:** Keep `aria-setsize` and `aria-posinset` attributes on virtualized options so screen readers announce accurate positions (e.g., _"Option 42 of 10,000"_):

```js
<div
  role="option"
  id={`select-item-${index}`}
  aria-posinset={index + 1}
  aria-setsize={totalCount}
  aria-selected={isSelected}
>
  {item.label}
</div>
```

### Async Search & Debounce Pipeline

1. Input changes update internal `searchQuery`.
2. Debounce invocation (e.g., 250ms–300ms) prevents network spam.
3. Use an `AbortController` signal to discard stale in-flight promises.
4. Render optimistic loading skeletons or spinners inside `<Select.List>`.

---

## 6. Form Integration & Native Synchronization

For integration with standard HTML forms and validation libraries (`React Hook Form`, `Formik`), render a hidden native `<select>` element:

```js
<select
  name={name}
  value={
    isMulti ? Array.from(selectedValues) : (Array.from(selectedValues)[0] ?? "")
  }
  multiple={isMulti}
  tabIndex={-1}
  aria-hidden="true"
  required={isRequired}
  style={{
    position: "absolute",
    border: 0,
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    wordWrap: "normal",
  }}
  onChange={() => {}}
>
  {options.map((opt) => (
    <option key={opt.value} value={opt.value}>
      {opt.label}
    </option>
  ))}
</select>
```

This guarantees:

1. Native HTML5 form validation (`required`, `checkValidity()`) operates out-of-the-box.
2. Standard `FormData` extraction works seamlessly in Server-Side Rendering (SSR) / Server Action flows.
