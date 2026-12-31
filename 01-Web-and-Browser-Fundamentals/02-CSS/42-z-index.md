### **`z-index` in CSS**

The `z-index` property in CSS controls the stacking order of elements on the page along the **z-axis** (perpendicular to the screen). It determines which elements are in front and which are behind when they overlap.

### **Key Points about `z-index`:**

1. **Stacking Context**: `z-index` only works on elements that have a **positioning context** (i.e., elements that are positioned using `position: relative`, `position: absolute`, `position: fixed`, or `position: sticky`). If an element is not positioned, the `z-index` property will have no effect.
2. **Default Value**: By default, all elements have a `z-index` value of `auto` or `0`, which places them at the same level in the stacking order.
3. **Positive & Negative Values**: `z-index` can take both **positive** and **negative** values. Positive values place the element higher in the stack (closer to the user), and negative values place the element behind others.
4. **Integer Values**: `z-index` accepts integer values, and higher numbers place elements on top of elements with lower values.
5. **Stacking Order**: Elements with a higher `z-index` value will appear above elements with a lower `z-index` value, assuming both elements are positioned.

### **Syntax**

```css
.element {
  position: relative;  /* or absolute, fixed, sticky */
  z-index: <integer>;
}
```

### **Understanding the Stacking Context:**

Each **stacking context** is an independent layer in the stacking order. A new stacking context is created when an element is positioned and has a `z-index` value other than `auto`. The z-index only affects elements within the same stacking context. Elements inside a stacking context are arranged based on their `z-index`, but they don't interfere with elements outside of their stacking context.

### **Example**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>z-index Example</title>
  <style>
    /* Outer container */
    .container {
      position: relative;
      width: 500px;
      height: 300px;
      background-color: lightgray;
    }

    /* First box */
    .box1 {
      position: absolute;
      top: 50px;
      left: 50px;
      width: 100px;
      height: 100px;
      background-color: red;
      z-index: 2;  /* This box will be on top */
    }

    /* Second box */
    .box2 {
      position: absolute;
      top: 100px;
      left: 100px;
      width: 100px;
      height: 100px;
      background-color: blue;
      z-index: 1;  /* This box will be below box1 */
    }

    /* Third box */
    .box3 {
      position: absolute;
      top: 150px;
      left: 150px;
      width: 100px;
      height: 100px;
      background-color: green;
      z-index: 3;  /* This box will be on top of box1 */
    }
  </style>
</head>
<body>

<div class="container">
  <div class="box1"></div>
  <div class="box2"></div>
  <div class="box3"></div>
</div>

</body>
</html>
```

### **Explanation**

1. **Stacking Order**:
   - The `.box3` has the highest `z-index` value (`3`), so it will appear on top of both `.box1` and `.box2`.
   - `.box1` has a `z-index` of `2`, so it will appear above `.box2` (which has a `z-index` of `1`).

2. **Result**:
   - **Red Box** (`.box1`): Will appear below the green box but above the blue box.
   - **Blue Box** (`.box2`): Will appear at the bottom because its `z-index` is the smallest.
   - **Green Box** (`.box3`): Will appear on top of both red and blue boxes due to the highest `z-index`.

### **How the `z-index` Affects the Layout**

- `z-index` can control the stacking order of multiple overlapping elements, such as:
  - Modals
  - Dropdown menus
  - Tooltips
  - Images
  - Backgrounds and foregrounds

However, `z-index` **does not** work on elements that are not positioned (`position: static` is the default). For `z-index` to take effect, the element must have a position other than `static` (e.g., `relative`, `absolute`, `fixed`, or `sticky`).

### **Use Cases for `z-index`**

1. **Modal Overlays**: Often, when showing a modal or popup, you’ll use `z-index` to ensure the modal appears above the rest of the page content.

   ```css
   .modal {
     position: fixed;
     top: 0;
     left: 0;
     width: 100%;
     height: 100%;
     background-color: rgba(0, 0, 0, 0.5);
     z-index: 1000;  /* Make sure modal is on top */
   }
   ```

2. **Dropdowns**: Ensuring a dropdown menu appears above other content when clicked.

   ```css
   .dropdown-menu {
     position: absolute;
     z-index: 999;
   }
   ```

3. **Fixed Headers or Footers**: Making sure a fixed navigation bar appears above the content when scrolling.

   ```css
   .navbar {
     position: fixed;
     top: 0;
     left: 0;
     width: 100%;
     z-index: 10;  /* Keep navbar above page content */
   }
   ```

### **Important Notes**

- **Stacking Context**: When you change `z-index` on an element, it may create a new stacking context. This means the `z-index` will only affect elements inside that context, and elements outside that context (like other `div`s) will not be influenced by it.
- **Negative `z-index`**: You can use negative values for `z-index` to place an element behind other elements. But be careful because a `z-index` of `-1` could make an element inaccessible to users (i.e., it may be hidden behind other content).

### **Common Issues**

1. **z-index Doesn't Work**: Often, a problem with `z-index` is due to an element not being positioned. Always make sure you’re using a positioning context (e.g., `position: relative` or `absolute`).
2. **Stacking Context Confusion**: If elements don't behave as expected, check if there is a new stacking context created by parent elements. For example, `z-index` won’t affect elements inside an `iframe`.

### **Conclusion**

- **`z-index`** is a powerful tool for controlling the stacking order of elements on a webpage. By setting appropriate values for `z-index`, you can make sure that elements appear above or below others, and manage overlapping content effectively. Always ensure that the element has a positioning context for `z-index` to have any effect.

# **CSS z-index – Senior React Developer Interview Preparation**

The `z-index` property is an important CSS concept, especially when developing complex React applications containing modals, dropdowns, tooltips, sticky headers, sidebars and notification panels.

For senior developer interviews, the most important concept is **stacking context**. Increasing `z-index` does not always bring an element to the front because stacking contexts are independent.

## **1. Important concepts**

| Concept              | Explanation                                                             |
| -------------------- | ----------------------------------------------------------------------- |
| `z-index`            | Controls the stacking order of elements.                                |
| Stacking context     | An independent group of elements arranged along the z-axis.             |
| `position: relative` | Can establish a stacking context when paired with a non-auto `z-index`. |
| `position: absolute` | Can establish a stacking context when paired with a non-auto `z-index`. |
| `position: fixed`    | Creates a stacking context.                                             |
| `position: sticky`   | Creates a stacking context.                                             |
| `transform`          | A non-none transform creates a stacking context.                        |
| `opacity`            | An opacity value less than 1 creates a stacking context.                |
| `isolation: isolate` | Explicitly creates a new stacking context.                              |

**Important correction:** `z-index` does not always require positioning. It also works on flex and grid items, even when their position is `static`.

## **2. Understanding stacking context**

Consider this example:

```

.parent-one {
  position: relative;
  z-index: 1;
}

.child-one {
  position: absolute;
  z-index: 9999;
}

.parent-two {
  position: relative;
  z-index: 2;
}

.child-two {
  position: absolute;
  z-index: 1;
}

```

Even though `.child-one` has `z-index: 9999`, it cannot appear above `.child-two` if the two parent stacking contexts overlap and `.parent-two` is above `.parent-one`.

Why?

Because the child elements are first stacked within their respective parent stacking contexts.

## **Stacking context example**

**Parent one**

z-index: 1

Child one

z-index: 9999

**Parent two**

z-index: 2

Child two

z-index: 1

Illustrative stacking hierarchy; actual overlap depends on element positioning and geometry.

**Interview takeaway:** A child cannot escape its parent's stacking context simply by using a larger `z-index`.

## **3. 20 senior-level interview questions and answers**

### **Q1. What is z-index in CSS?**

`z-index` controls the stacking order of overlapping elements. Elements with higher stacking levels generally appear in front of elements with lower stacking levels within the same stacking context.

### **Q2. Does z-index work without position relative or absolute?**

Yes. It works on positioned elements and also on flex and grid items.

For example:

```

.flex-container {
  display: flex;
}

.flex-item {
  z-index: 5;
}

```

The flex item can use `z-index` without `position: relative`.

### **Q3. What is a stacking context?**

A stacking context is an independent group of elements whose stacking order is calculated internally. Its children are stacked within that context and cannot independently compete with elements outside it.

### **Q4. What properties create stacking contexts?**

Common examples include:

- Positioned elements with non-auto `z-index`.
- `position: fixed` and `position: sticky`.
- Flex or grid items with non-auto `z-index`.
- `opacity` less than 1.
- `transform` other than `none`.
- `filter` other than `none`.
- `isolation: isolate`.
- Certain uses of `will-change`.
- Elements with `contain: layout` or `contain: paint`.

### **Q5. Why does z-index sometimes not work even with a value of 9999?**

The element may be inside a lower stacking context. I would inspect its ancestors and check whether they create stacking contexts through properties such as `transform`, `opacity` or `z-index`.

### **Q6. What is the difference between z-index auto and z-index 0?**

`auto` does not create a stacking context merely because of the z-index property on a positioned element.

`z-index: 0` establishes a stacking context on a positioned element, flex item or grid item.

### **Q7. Can we use negative z-index?**

Yes. Negative values place elements behind other stacking levels within the relevant context. However, they can cause elements to become hidden behind backgrounds or difficult to interact with.

### **Q8. Does transform create a stacking context?**

Yes. Any non-none `transform` creates a stacking context.

```

.parent {
  transform: translateX(10px);
}

.child {
  position: absolute;
  z-index: 9999;
}

```

The child remains constrained by the parent's stacking context.

### **Q9. Does opacity create a stacking context?**

Yes. An element with `opacity` less than `1` creates a stacking context.

### **Q10. What is the difference between stacking context and stacking order?**

Stacking context is an independent layer hierarchy. Stacking order determines how elements within that hierarchy are visually arranged.

### **Q11. Does z-index work inside an iframe?**

An element's `z-index` works within its own document and stacking contexts. It cannot independently compete with elements in the parent document outside the iframe's rendered boundary.

### **Q12. How would you manage z-index in a large enterprise application?**

I would define centralized z-index design tokens instead of assigning arbitrary values across components.

```

:root {
  --z-base: 0;
  --z-dropdown: 100;
  --z-sticky-header: 200;
  --z-tooltip: 300;
  --z-overlay: 400;
  --z-modal: 500;
  --z-toast: 600;
}

```

This improves consistency and maintainability.

### **Q13. What is isolation: isolate?**

It creates a new stacking context without requiring positioning.

```

.card {
  isolation: isolate;
}

```

It is useful when we want to control layering inside a component without affecting surrounding stacking contexts.

### **Q14. What is the difference between z-index and DOM order?**

When elements are in the same stacking context and stacking level, painting order and DOM order can influence which element appears on top. `z-index` can explicitly control stacking for eligible elements.

### **Q15. Can z-index fix an element hidden behind an overflow-hidden parent?**

Not necessarily. `overflow: hidden` clips overflowing content. Increasing `z-index` does not remove that clipping. I would inspect the parent overflow behavior and consider moving the overlay outside the clipping container or using a portal.

### **Q16. What is the relationship between position fixed and z-index?**

A fixed-position element creates a stacking context. Its z-index controls its position within the relevant parent stacking hierarchy.

### **Q17. Does a CSS transform affect position fixed children?**

Yes. A transformed ancestor can become the containing block for fixed-position descendants, causing them to behave relative to that ancestor instead of the viewport.

### **Q18. What is the difference between z-index and elevation?**

`z-index` is a CSS stacking mechanism. Elevation is a design-system concept often used to describe visual depth through shadows and layering. They are related but not interchangeable.

### **Q19. How do you debug z-index issues?**

I use browser DevTools to inspect:

1. The element's computed z-index.
2. Its position and display type.
3. Ancestor stacking contexts.
4. Properties such as transform, opacity and isolation.
5. Overflow clipping.
6. DOM placement and portal usage.

### **Q20. How do you handle modal and dropdown layering in React?**

I define a consistent layering system and render overlays through React portals when necessary.

For example, dropdowns, tooltips and modals can be rendered into a dedicated overlay root outside problematic parent stacking contexts.

## **4. Eight practical CSS coding challenges**

### **Challenge 1: Make a modal appear above the page**

```

.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 500;
  background: rgb(0 0 0 / 50%);
}

.modal {
  position: relative;
  z-index: 501;
  width: min(600px, 100%);
  margin: 10vh auto;
  padding: 24px;
  background: white;
}

```

### **Challenge 2: Keep the header above page content**

```

.header {
  position: sticky;
  top: 0;
  z-index: 200;
  background: white;
}

```

### **Challenge 3: Display a dropdown above the card**

```

.dropdown-wrapper {
  position: relative;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 100;
}

```

### **Challenge 4: Create a tooltip above a button**

```

.tooltip-wrapper {
  position: relative;
}

.tooltip {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
  z-index: 300;
}

```

### **Challenge 5: Prevent child stacking issues**

```

.card {
  position: relative;
  z-index: 1;
  isolation: isolate;
}

.card-tooltip {
  position: absolute;
  z-index: 10;
}

```

### **Challenge 6: Create a layering system**

```

:root {
  --z-dropdown: 100;
  --z-header: 200;
  --z-tooltip: 300;
  --z-modal: 500;
  --z-toast: 600;
}

```

### **Challenge 7: Place an image overlay over a card**

```

.card {
  position: relative;
  isolation: isolate;
}

.card-image {
  width: 100%;
  display: block;
}

.card-overlay {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: rgb(0 0 0 / 40%);
}

.card-content {
  position: absolute;
  inset: auto 16px 16px;
  z-index: 2;
  color: white;
}

```

### **Challenge 8: Fix a dropdown clipped by overflow**

**Problem:** A dropdown is hidden because its parent has `overflow: hidden`.

**Solution:** If the design allows it, remove or change the clipping behavior. Otherwise, render the dropdown through a React portal into a suitable overlay root.

## **5. Seven real-world React scenario-based interview questions**

### **Scenario 1: Modal appears behind the dashboard header**

**Question:** You set `z-index: 9999` on a modal, but it still appears behind a dashboard header. How would you solve it?

<details><summary>Show Answer</summary>


I would inspect the modal's ancestor stacking contexts rather than increasing the z-index repeatedly. If the modal is inside a transformed or lower-level parent, I would render it using `createPortal` into a dedicated overlay root.


</details>

### **Scenario 2: Dropdown is hidden inside a scrollable container**

**Question:** A dropdown opens correctly but gets clipped inside a table with `overflow: auto`. How would you fix it?

<details><summary>Show Answer</summary>


I would first check the overflow and containing block behavior. If the dropdown needs to extend outside the table, I would use a portal or an overlay positioning solution rather than relying on a higher z-index.


</details>

### **Scenario 3: Tooltip appears behind another card**

**Question:** Your tooltip has `z-index: 9999`, but another card covers it. Why?

<details><summary>Show Answer</summary>


The tooltip may be constrained by its parent stacking context. I would inspect ancestor properties and consider rendering the tooltip in a shared overlay layer.


</details>

### **Scenario 4: Multiple modals and dropdowns overlap incorrectly**

**Question:** How would you standardize layering across an enterprise React application?

<details><summary>Show Answer</summary>


I would create centralized design tokens for dropdowns, sticky elements, tooltips, modals and notifications. I would also define overlay ownership and portal conventions so that every team follows the same layering architecture.


</details>

### **Scenario 5: A transformed parent breaks a fixed modal**

**Question:** A modal with `position: fixed` scrolls with its parent unexpectedly. What could be the cause?

<details><summary>Show Answer</summary>


A transformed ancestor may have established the containing block for the fixed element. I would inspect ancestor transforms and move the modal into a portal mounted outside that ancestor.


</details>

### **Scenario 6: A negative z-index makes content disappear**

**Question:** A decorative background with `z-index: -1` disappears behind the page. How would you fix it?

<details><summary>Show Answer</summary>


I would create a local stacking context using `isolation: isolate` on the component and position the decorative element within that context. I would also verify that it remains behind the content without becoming inaccessible or obscuring interactions.


</details>

### **Scenario 7: Production overlay issue**

**Question:** A payment confirmation modal works locally but appears behind a navigation panel in production. How would you investigate?

<details><summary>Show Answer</summary>


I would compare computed styles across environments, inspect stacking contexts, check CSS bundles and identify unexpected transforms or opacity rules. Then I would correct the layering at the shared overlay architecture level and add a regression test.


</details>

## **6. React implementation – Modal using Portal**

For a senior React interview, this is one of the most valuable practical examples.

```

import { createPortal } from "react-dom";

function Modal({ open, onClose, children }) {
  if (!open) return null;

  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        onClick={(event) => event.stopPropagation()}
      >
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.body
  );
}

export default Modal;

```

```

.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal, 500);
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgb(0 0 0 / 50%);
}

.modal {
  width: min(600px, 100%);
  max-height: calc(100dvh - 40px);
  overflow-y: auto;
  padding: 24px;
  border-radius: 12px;
  background: white;
}

```

**Why use a portal?**

- Escapes problematic ancestor stacking contexts.
- Avoids clipping from parent overflow containers.
- Provides centralized overlay management.
- Keeps modal implementation reusable.

For production, I would additionally implement focus trapping, focus restoration, Escape-key handling, accessible labeling and appropriate scroll locking.

## **7. Senior-level best practices**

| Problem                           | Recommended approach                   |
| --------------------------------- | -------------------------------------- |
| Too many arbitrary z-index values | Centralized design tokens              |
| Modal behind another component    | Portal and stacking-context inspection |
| Dropdown clipped by parent        | Portal or suitable overlay positioning |
| Tooltip hidden                    | Inspect ancestor stacking contexts     |
| Negative z-index problems         | Use local stacking contexts            |
| Complex application layering      | Dedicated overlay architecture         |
| Unexpected fixed positioning      | Inspect transformed ancestors          |

**Strong interview closing statement:**

"In large React applications, I don't solve every layering issue by increasing z-index values. I first understand the stacking-context hierarchy, identify the root cause and establish a predictable layering system. For overlays such as modals, dropdowns and tooltips, I prefer a centralized portal-based architecture with reusable z-index design tokens. This makes the UI more predictable, maintainable and scalable."
