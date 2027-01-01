# Solution 2: Vanilla JavaScript (DOM Tree Traversal)

### Solution 2: Vanilla JavaScript (DOM Tree Traversal)

If the interviewer asks for a zero-framework Vanilla JS implementation using DOM event delegation:

```html
<div id="tree-container">
  <ul class="tree">
    <li>
      <input type="checkbox" id="root" /> <label for="root">Select All</label>
      <ul>
        <li>
          <input type="checkbox" id="c1" /> <label for="c1">Electronics</label>
          <ul>
            <li><input type="checkbox" id="c1_1" /> <label for="c1_1">Phones</label></li>
            <li><input type="checkbox" id="c1_2" /> <label for="c1_2">Laptops</label></li>
          </ul>
        </li>
        <li>
          <input type="checkbox" id="c2" /> <label for="c2">Clothing</label>
          <ul>
            <li><input type="checkbox" id="c2_1" /> <label for="c2_1">Shirts</label></li>
            <li><input type="checkbox" id="c2_2" /> <label for="c2_2">Shoes</label></li>
          </ul>
        </li>
      </ul>
    </li>
  </ul>
</div>

<script>
const container = document.getElementById('tree-container');

container.addEventListener('change', (e) => {
  if (e.target.type !== 'checkbox') return;

  const currentCheckbox = e.target;
  const isChecked = currentCheckbox.checked;

  // 1. Cascade DOWN to all child checkboxes
  const parentLi = currentCheckbox.closest('li');
  const childCheckboxes = parentLi.querySelectorAll('ul input[type="checkbox"]');
  childCheckboxes.forEach((child) => {
    child.checked = isChecked;
    child.indeterminate = false;
  });

  // 2. Bubble UP to all parent checkboxes
  let parentUl = parentLi.parentElement.closest('ul');
  while (parentUl && parentUl.classList.contains('tree') === false) {
    const parentContainerLi = parentUl.closest('li');
    if (!parentContainerLi) break;

    const parentBox = parentContainerLi.querySelector(':scope > input[type="checkbox"]');
    const siblingBoxes = parentContainerLi.querySelectorAll(':scope > ul > li > input[type="checkbox"]');

    let checkedCount = 0;
    let hasIndeterminate = false;

    siblingBoxes.forEach((box) => {
      if (box.checked) checkedCount++;
      if (box.indeterminate) hasIndeterminate = true;
    });

    if (checkedCount === siblingBoxes.length) {
      parentBox.checked = true;
      parentBox.indeterminate = false;
    } else if (checkedCount === 0 && !hasIndeterminate) {
      parentBox.checked = false;
      parentBox.indeterminate = false;
    } else {
      parentBox.checked = false;
      parentBox.indeterminate = true;
    }

    parentUl = parentContainerLi.parentElement.closest('ul');
  }
});
</script>

```

---

### Sample Test Data

```typescript
const mockCategories: TreeNode[] = [
  {
    id: 'all',
    label: 'All Departments',
    children: [
      {
        id: 'electronics',
        label: 'Electronics',
        children: [
          { id: 'phones', label: 'Smartphones' },
          { id: 'laptops', label: 'Laptops' },
          { id: 'accessories', label: 'Accessories' },
        ],
      },
      {
        id: 'clothing',
        label: 'Clothing',
        children: [
          { id: 'men', label: "Men's Apparel" },
          { id: 'women', label: "Women's Apparel" },
        ],
      },
    ],
  },
];

```

---

### System Design / Interview Follow-Up Discussion Points

* **Handling $100{,}000+$ Nodes (Virtualization)**: Instead of recursive tree rendering, flatten the tree into a linear list with indentation levels (`depth: number`) and render with `@tanstack/react-virtual`.
* **State Normalization**: For $O(1)$ lookups and bottom-up traversal without deep recursion, store the tree normalized in memory:

```typescript
interface FlatTreeState {
  nodes: Record<string, { id: string; parentId: string | null; childrenIds: string[] }>;
  checkedIds: Set<string>;
}

```

* **Accessibility (a11y)**:
* Use ARIA tree view roles (`role="tree"`, `role="treeitem"`, `role="group"`).
* Use `aria-checked="mixed"` alongside DOM `indeterminate = true` for complete screen reader compliance.
