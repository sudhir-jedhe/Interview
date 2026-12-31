# Key ARIA Roles Every Frontend Architect Should Know

> Rule #1: Use native HTML first (`button`, `input`, `nav`, `table`, etc.). Only use ARIA roles when native semantics are unavailable. Incorrect ARIA usage can reduce accessibility rather than improve it.

---

## Landmark Roles

These help screen-reader users navigate the page quickly.

| Role            | Purpose           |
| --------------- | ----------------- |
| `banner`        | Site header       |
| `navigation`    | Navigation menu   |
| `main`          | Main content area |
| `complementary` | Sidebar content   |
| `contentinfo`   | Footer            |
| `search`        | Search region     |

Example:

```html
<main role="main">...</main>
```

These roles improve page structure and assistive technology navigation.

---

## Interactive Widget Roles

### Button

```html
<div role="button" tabindex="0">Save</div>
```

Prefer:

```html
<button>Save</button>
```

---

### Dialog

```html
<div role="dialog" aria-modal="true"></div>
```

Used for:

```text
Modal
Popup
Drawer
```

---

### Tab System

```html
role="tablist" role="tab" role="tabpanel"
```

---

### Menu System

```html
role="menu" role="menuitem"
```

---

### Tree View

```html
role="tree" role="treeitem"
```

Often used in file explorers and navigation trees. ARIA is commonly needed for complex widgets such as comboboxes and tree views.

---

## Form Roles

### Combobox

```html
role="combobox"
```

### Listbox

```html
role="listbox"
```

### Option

```html
role="option"
```

Useful for custom dropdowns and autocomplete controls.

---

## Status & Live Region Roles

### Status

```html
<div role="status"></div>
```

For non-critical updates.

Example:

```text
Profile Saved Successfully
```

---

### Alert

```html
<div role="alert"></div>
```

For urgent updates.

Example:

```text
Payment Failed
Session Expired
```

Live-region roles are intended to announce dynamic content changes to assistive technologies.

---

