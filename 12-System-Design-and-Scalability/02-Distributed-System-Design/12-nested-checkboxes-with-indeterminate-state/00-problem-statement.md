# Key Requirements & State Rules

Here is a complete, scalable solution for **Nested Checkboxes with Indeterminate State** (a common Google Frontend System Design / UI coding interview question).

---

### Key Requirements & State Rules

1. **Top-Down Cascading**: Checking/unchecking a parent node automatically sets the same checked state on **all descendants**.
2. **Bottom-Up Propagation**: A parent's state is derived from its children:

* **All children checked** $\rightarrow$ Parent is **checked** (`checked = true`, `indeterminate = false`).
* **No children checked** $\rightarrow$ Parent is **unchecked** (`checked = false`, `indeterminate = false`).
* **Some (but not all) children checked OR any child is indeterminate** $\rightarrow$ Parent is **indeterminate** (`checked = false`, `indeterminate = true`).

1. **DOM Quirk**: The `indeterminate` state in HTML cannot be set via an HTML attribute (like `<input indeterminate />`). It must be set programmatically via JavaScript property (`inputElement.indeterminate = true`).

---

