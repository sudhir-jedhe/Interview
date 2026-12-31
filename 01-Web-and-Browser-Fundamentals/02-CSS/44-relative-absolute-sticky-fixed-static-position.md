In CSS, the `position` property is used to specify how an element is positioned on the page. The values you can use for the `position` property are `static`, `relative`, `absolute`, `fixed`, and `sticky`. Each of these position values affects the layout and behavior of elements differently.

### **1. Static Position (`position: static`)**

- **Default behavior**: This is the default position for all elements if no `position` property is set.
- **How it works**: The element is positioned according to the normal flow of the document (the flow in which elements are placed top-to-bottom, left-to-right).
- **Important properties**:
  - You **cannot** use `top`, `right`, `bottom`, or `left` to move the element.
  - It **does not** respond to the `z-index` property.
  
  **Use case**: Typically used when you want the element to follow the regular document flow.

  ```css
  div {
    position: static;
  }
  ```

  **Example**:
  - A `<div>` element that is in the normal flow of the page, without any special positioning.

---

### **2. Relative Position (`position: relative`)**

- **How it works**: An element with `position: relative` is positioned relative to its normal position in the document flow. That is, it can be moved from its default position using the `top`, `right`, `bottom`, and `left` properties, but it **does not leave the document flow**. The space where the element originally was will still be occupied by it.
- **Important properties**:
  - You can use `top`, `right`, `bottom`, and `left` to adjust its position **relative to where it would normally be**.
  - It **does not** affect the positioning of other elements.
  
  **Use case**: Often used when you want to adjust an element's position without affecting other elements around it.

  ```css
  div {
    position: relative;
    top: 20px;
    left: 10px;
  }
  ```

  **Example**:
  - A `<div>` element that has been moved **down 20px** and **right 10px** from its original position, but the space it originally occupied is still preserved.

---

### **3. Absolute Position (`position: absolute`)**

- **How it works**: An element with `position: absolute` is positioned relative to the nearest **positioned ancestor** (i.e., an ancestor element that has a position other than `static`), or if none exists, it will be positioned relative to the **document body**.
  - It **removes itself from the normal document flow**, meaning it does not occupy space in the layout and does not affect the positioning of other elements.
  - The element is positioned using `top`, `right`, `bottom`, and `left` properties with respect to its closest positioned ancestor.
  
- **Important properties**:
  - The element is **removed from the normal flow**.
  - You can use `top`, `right`, `bottom`, and `left` to specify the exact position.

  **Use case**: Typically used for elements that need to be placed at specific positions on the page, like dropdowns, modals, or popups.

  ```css
  .container {
    position: relative; /* Positioned ancestor */
  }

  .popup {
    position: absolute;
    top: 50px;
    left: 100px;
  }
  ```

  **Example**:
  - The `.popup` element will be placed **50px from the top** and **100px from the left** of its closest positioned ancestor (`.container`).

---

### **4. Fixed Position (`position: fixed`)**

- **How it works**: An element with `position: fixed` is positioned relative to the **viewport** (the visible area of the browser window) and stays fixed in place even when the page is scrolled. The element is **removed from the normal document flow**.
  - It **does not move when the page is scrolled**.
  
- **Important properties**:
  - The element can be positioned using `top`, `right`, `bottom`, and `left` properties.
  - It remains in the same position on the screen even when the page is scrolled.

  **Use case**: Often used for elements like sticky headers, floating buttons, or navigation bars that should always stay in the same position on the screen.

  ```css
  .header {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    background-color: #333;
    color: white;
  }
  ```

  **Example**:
  - The `.header` will stay fixed at the **top of the viewport** and will not move even when the user scrolls the page.

---

### **5. Sticky Position (`position: sticky`)**

- **How it works**: An element with `position: sticky` is treated as `relative` until it reaches a certain point during scrolling, at which point it becomes **fixed** (sticky) relative to its nearest scrolling ancestor.
  - The element is **positioned relative** to its normal flow until the page is scrolled to a certain point. At that point, it becomes **fixed** until it reaches the bottom of its container.
  - `top`, `right`, `bottom`, or `left` can be used to specify when the element should become sticky.
  
- **Important properties**:
  - The element behaves like a **relative** element until it reaches the specified threshold (e.g., `top: 0`).
  - Once the threshold is reached, the element becomes **fixed** to the viewport.
  - It is still in the normal flow when it's not sticky.

  **Use case**: Often used for headers that stay visible as you scroll down the page, but only when they reach the top of the viewport.

  ```css
  .header {
    position: sticky;
    top: 0;
    background-color: #333;
    color: white;
  }
  ```

  **Example**:
  - The `.header` will be **sticky at the top of the page** when you scroll down, but only until its container (or parent element) reaches the top of the viewport.

---

### **Summary of Differences:**

| **Property** | **Description**                                                                                               | **Behavior**                                                                                         |
| ------------ | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| **static**   | Default positioning value. Elements are positioned according to the normal document flow.                     | No positioning applied, behaves normally.                                                            |
| **relative** | Positioned relative to its normal position. You can use `top`, `left`, `bottom`, `right` to move it.          | The element stays in the flow and still takes up space, but can be moved from its original position. |
| **absolute** | Positioned relative to its closest positioned ancestor or the document body.                                  | Removed from the document flow, no space is occupied. Positioned using `top`, `left`, etc.           |
| **fixed**    | Positioned relative to the viewport, stays in the same position even when the page is scrolled.               | Removed from the flow, stays fixed in place when scrolling. Positioned using `top`, `left`, etc.     |
| **sticky**   | Behaves like `relative` until a threshold is met (e.g., `top: 0`), then becomes `fixed` within its container. | Element is positioned relative until the specified scroll position, then stays fixed.                |

### **When to Use Each Positioning Type:**

- **`static`**: Default for most elements (doesn't require any special behavior).
- **`relative`**: When you want to adjust an element's position without removing it from the document flow.
- **`absolute`**: For elements that need to be positioned independently, often used for popups or modals.
- **`fixed`**: When you need an element to stay in a fixed position, like a sticky navbar or a floating button.
- **`sticky`**: When you want an element to scroll with the page, but then stay in place once it hits a certain position (like a sticky header).

Understanding these different positioning values is essential for creating flexible, responsive layouts and ensuring elements behave as expected in different contexts!

# **CSS Positioning – Senior React Developer Interview Preparation**

CSS `position` controls how an element participates in document layout and how its position is calculated.

The five main values are:

1. `static`
2. `relative`
3. `absolute`
4. `fixed`
5. `sticky`

For senior React interviews, focus not only on definitions but also on stacking contexts, containing blocks, scrolling behavior, dropdown positioning, modal overlays, and real-world component implementation.

## **1. Core concepts**

### **1. Static positioning**

Default position

- Elements follow normal document flow.
- `top`, `right`, `bottom`, and `left` do not reposition the element.
- `z-index` does not apply to a normally positioned static element.
- The element occupies its normal layout space.

```
.container {
  position: static;
}
```

**Real-world example:** Normal paragraphs, headings, and content sections.

### **2. Relative positioning**

Keeps original space

- Element remains in normal document flow.
- Can be visually moved using `top`, `right`, `bottom`, and `left`.
- Its original space remains reserved.
- Commonly used as the containing block for absolutely positioned children.
- Can establish a stacking context when `z-index` is not `auto`.

```
.card {
  position: relative;
  top: 10px;
  left: 20px;
}
```

**Real-world example:** A card containing an absolute-positioned badge or action icon.

### **3. Absolute positioning**

Removed from normal flow

- Element is removed from normal document flow.
- Positioned relative to its nearest ancestor that establishes an appropriate containing block, commonly an ancestor with `position: relative`, `absolute`, `fixed`, or `sticky`.
- If no suitable ancestor exists, it generally uses the initial containing block.
- Does not reserve its original layout space.

```
.card {
  position: relative;
}

.badge {
  position: absolute;
  top: 10px;
  right: 10px;
}
```

**Real-world example:** Notification badges, dropdown menus, tooltips, and icons inside input fields.

### **4. Fixed positioning**

Viewport-oriented positioning

- Usually positioned relative to the viewport.
- Removed from normal document flow.
- Remains in the same screen position while scrolling.
- Certain ancestor properties, such as `transform`, can establish a different containing block for fixed descendants.

```
.floating-button {
  position: fixed;
  right: 20px;
  bottom: 20px;
}
```

**Real-world example:** Floating support button, persistent action button, and fixed navigation.

### **5. Sticky positioning**

Scroll-dependent positioning

- Initially behaves like a relatively positioned element.
- Sticks when it reaches a specified inset, such as `top: 0`.
- Remains constrained by its containing scroll area and containing block.
- Requires a non-auto inset on the relevant axis.
- Can fail to behave as expected when ancestor overflow or container dimensions interfere.

```
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: white;
}
```

**Real-world example:** Sticky table headers, dashboard section navigation, and filter bars.

## **2. Visual comparison**

| Position | Normal flow? | Scroll behavior               | Common use                 |
| -------- | ------------ | ----------------------------- | -------------------------- |
| Static   | Yes          | Scrolls normally              | Standard content           |
| Relative | Yes          | Scrolls normally              | Parent positioning context |
| Absolute | No           | Scrolls with containing block | Badges, dropdowns          |
| Fixed    | No           | Usually stays viewport-fixed  | Floating buttons           |
| Sticky   | Yes          | Sticks at threshold           | Table headers              |

## **3. Important differences interviewers frequently test**

### **A. Relative vs absolute**

| Relative                                        | Absolute                                    |
| ----------------------------------------------- | ------------------------------------------- |
| Remains in normal flow                          | Removed from normal flow                    |
| Original space is preserved                     | Original space is not preserved             |
| Positioned relative to its normal position      | Positioned relative to its containing block |
| Often establishes containing block for children | Uses nearest suitable containing block      |

**Interview example:**

```
.parent {
  position: relative;
  width: 300px;
  height: 200px;
}

.child {
  position: absolute;
  top: 0;
  right: 0;
}
```

The child is positioned at the top-right corner of the parent.

### **B. Fixed vs sticky**

| Fixed                                          | Sticky                                |
| ---------------------------------------------- | ------------------------------------- |
| Usually positioned relative to viewport        | Sticks within its scroll container    |
| Removed from normal flow                       | Retains its normal-flow space         |
| Does not depend on reaching a scroll threshold | Requires a threshold such as `top: 0` |
| Can remain fixed throughout scrolling          | Constrained by its containing block   |

**Important correction:** Sticky does not simply become `position: fixed`. It remains a sticky-positioned element and follows its own scroll-container and containing-block constraints.

### **C. What is a containing block?**

A containing block is the reference area used to calculate the position and dimensions of an element.

For example:

```
.parent {
  position: relative;
  width: 400px;
  height: 300px;
}

.child {
  position: absolute;
  top: 20px;
  left: 30px;
}
```

The child uses the parent's padding box as its containing block for positioning offsets.

### **D. What is a stacking context?**

A stacking context determines how elements are layered along the z-axis.

Common stacking-context creators include:

- Positioned elements with a `z-index` other than `auto`.
- Elements with `position: fixed` or `sticky`.
- Elements with `opacity` less than `1`.
- Elements with `transform` other than `none`.
- Elements with certain `filter`, `isolation`, and `contain` values.

Example:

```
.modal {
  position: fixed;
  z-index: 1000;
}

.tooltip {
  position: absolute;
  z-index: 9999;
}
```

Even though the tooltip has a higher `z-index`, it may appear behind the modal if it belongs to a lower stacking context.

**Senior-level point:** Increasing `z-index` does not always solve layering problems. First inspect the stacking-context hierarchy.

## **4. Senior React developer interview questions and answers**

### **Q1. What is the difference between relative and absolute positioning?**

<details><summary>Show Answer</summary>


Relative positioning moves an element from its original position while preserving its layout space. Absolute positioning removes the element from normal flow and positions it relative to its containing block. In React applications, I commonly use relative positioning on a parent and absolute positioning for badges, icons, and dropdown elements.


</details>

### **Q2. Why do we use position relative on a parent?**

<details><summary>Show Answer</summary>


It establishes a containing block for absolutely positioned descendants. This allows me to position child elements relative to the component instead of the entire page.


</details>

### **Q3. Can we use z-index with position static?**

<details><summary>Show Answer</summary>


Generally, no. A normally positioned static element does not use `z-index` for ordinary stacking. However, flex and grid items can use `z-index` even when their position is static.


</details>

### **Q4. Why is my absolute element positioned relative to the body instead of its parent?**

<details><summary>Show Answer</summary>


The parent might not establish the child's containing block. I would check whether the parent has `position: relative` or another property that establishes a containing block, such as `transform`.


</details>

### **Q5. What is the difference between fixed and absolute positioning?**

<details><summary>Show Answer</summary>


Absolute positioning uses its containing block as the reference, whereas fixed positioning is generally relative to the viewport. Both are removed from normal document flow. However, certain ancestor properties can change the containing block of a fixed element.


</details>

### **Q6. Why is position sticky not working?**

<details><summary>Show Answer</summary>


I would check the following:

1. Whether `top`, `bottom`, or another relevant inset is specified.
2. Whether an ancestor's `overflow` creates an unexpected scroll container.
3. Whether the sticky element has enough space to move.
4. Whether its parent container is large enough.
5. Whether the sticky element is constrained by the container's boundaries.


</details>

### **Q7. Can sticky work inside a table?**

<details><summary>Show Answer</summary>


Yes. A common use case is a sticky table header.

```
.table-header th {
  position: sticky;
  top: 0;
  background: white;
  z-index: 2;
}
```

For complex tables, I would also test horizontal scrolling and overlapping header cells.


</details>

### **Q8. Does absolute positioning affect sibling elements?**

<details><summary>Show Answer</summary>


Yes, indirectly. The absolutely positioned element is removed from normal flow, so siblings behave as if it does not occupy its original layout space. This can cause overlap if the layout does not account for it.


</details>

### **Q9. Can we use position relative and z-index together?**

<details><summary>Show Answer</summary>


Yes. A positioned element with a non-auto `z-index` can establish a stacking context. I use this when controlling the layering of cards, menus, and overlays.


</details>

### **Q10. What happens if both left and right are specified?**

<details><summary>Show Answer</summary>


The browser resolves the horizontal positioning using the containing block, the element's width, and the applicable CSS direction rules. If the width is auto, the browser may stretch the element to satisfy both offsets.


</details>

### **Q11. Can a fixed element move when scrolling?**

<details><summary>Show Answer</summary>


Normally, it stays at the same viewport position. However, if an ancestor establishes a containing block for fixed descendants, for example through a transform, its behavior may be relative to that ancestor instead.


</details>

### **Q12. Why does z-index not work even when I set 999999?**

<details><summary>Show Answer</summary>


I would inspect the stacking contexts of the element and its ancestors. A child cannot escape the stacking order of its parent stacking context simply by increasing its own z-index.


</details>

### **Q13. How do you position a dropdown relative to an input field?**

<details><summary>Show Answer</summary>


I place the input and dropdown inside a relatively positioned wrapper and use absolute positioning for the dropdown. I also handle keyboard navigation, focus management, and outside-click behavior.


</details>

### **Q14. How do you implement a floating action button?**

<details><summary>Show Answer</summary>


I use fixed positioning with bottom and right offsets. I ensure it does not cover important content, remains keyboard accessible, and works correctly on smaller screens.


</details>

### **Q15. When would you choose sticky instead of fixed?**

<details><summary>Show Answer</summary>


I choose sticky when an element should participate in normal layout initially and remain visible after reaching a scroll threshold. For example, a filter bar should scroll naturally with the dashboard and then stick at the top while the user browses its content.


</details>

### **Q16. Can a sticky element have z-index?**

<details><summary>Show Answer</summary>


Yes. Sticky elements establish stacking contexts, and I can use `z-index` to control how they overlap other elements.


</details>

### **Q17. What is the impact of transform on fixed positioning?**

<details><summary>Show Answer</summary>


A transformed ancestor can establish a containing block for fixed-position descendants. As a result, the fixed child may no longer be positioned relative to the viewport. This is a common reason for unexpected behavior in modal and overlay implementations.


</details>

### **Q18. How would you implement a full-screen modal?**

<details><summary>Show Answer</summary>


I would generally use a fixed overlay covering the viewport, with a centered modal container. For production applications, I would also use a React portal to avoid unexpected clipping and stacking-context issues, along with focus trapping and accessible dialog semantics.


</details>

### **Q19. Can absolute positioning be used for responsive layouts?**

<details><summary>Show Answer</summary>


Yes, but I avoid using it for the primary page layout. I use Grid and Flexbox for structural layouts and absolute positioning for local overlays, icons, badges, and decorative elements.


</details>

### **Q20. How would you debug an element that overlaps another element unexpectedly?**

<details><summary>Show Answer</summary>


I inspect the element's computed position, containing block, dimensions, and stacking-context ancestors using browser DevTools. I then identify whether the issue is caused by positioning, overflow, z-index, or an ancestor transform.


</details>

## **5. Practical CSS coding challenges**

### **Challenge 1: Position a notification badge**

**Requirement:** Display a notification badge at the top-right corner of an icon.

```
.notification-wrapper {
  position: relative;
  display: inline-block;
}

.notification-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background: red;
  color: white;
  border-radius: 50%;
  padding: 4px 7px;
  font-size: 12px;
}
```

### **Challenge 2: Create a fixed header**

**Requirement:** Header should remain visible while scrolling.

```
.header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 60px;
  z-index: 1000;
}

.main-content {
  padding-top: 60px;
}
```

The content padding prevents the fixed header from covering the beginning of the page.

### **Challenge 3: Create a sticky table header**

```
.table-container {
  max-height: 400px;
  overflow-y: auto;
}

table thead th {
  position: sticky;
  top: 0;
  background: white;
  z-index: 2;
}
```

### **Challenge 4: Center a modal**

```
.modal-overlay {
  position: fixed;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgb(0 0 0 / 50%);
  z-index: 1000;
}

.modal-content {
  width: min(90%, 500px);
  padding: 24px;
  background: white;
  border-radius: 8px;
}
```

### **Challenge 5: Create a tooltip**

```
.tooltip-wrapper {
  position: relative;
  display: inline-block;
}

.tooltip {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  visibility: hidden;
  white-space: nowrap;
}

.tooltip-wrapper:hover .tooltip,
.tooltip-wrapper:focus-within .tooltip {
  visibility: visible;
}
```

### **Challenge 6: Create a floating action button**

```
.floating-action {
  position: fixed;
  right: 24px;
  bottom: 24px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  z-index: 100;
}
```

## **6. Real-world React scenarios**

### **Scenario 1: Financial dashboard notification badge**

**Question:** You need to display an unread notification count on a notification icon. How would you implement it?

<details><summary>Show Answer</summary>


I would create a reusable notification component. The wrapper would use relative positioning, and the badge would use absolute positioning. The count would come from React state or API data.

[Easy Alerts: Slack, Email, SMS - Real-time alerts in Slack, Email, SMS, and more. 120 templates | Shopify App Store](https://images.openai.com/static-rsc-4/KFT6cW9rXG-VOYDieTaOHN2mLHu4kaTVAyq9cyY-qyr_NJZThhzqqxjg2W8nspVi24e6kC4Eat3AKiYmQ3aCRTRLCiszn4CDLd71k3I7hrmY-vcUmFDNJHZ9yaNq-c3F_fV1RMOG2K0xLozX6y86nERwn8faXkdTxVh8v-xgsII?purpose=inline)


</details>

### **Scenario 2: Sticky filter bar in a financial application**

**Question:** A financial dashboard has multiple filters. The user should always see the filters while scrolling through transaction records. How would you implement it?

<details><summary>Show Answer</summary>


I would use sticky positioning with `top: 0` and an appropriate z-index. I would verify the ancestor overflow behavior and make sure the filter bar remains within its intended scroll container.

[Challenges with payments reconciliation](https://images.openai.com/static-rsc-4/-9uAZQ28-sgf4pES00S7gr1U80V3Yg7lV_Z9ga692KrPZUHc4Z_Yb1VdKKBpGCHMLxCfMJuIp_b0bly3kpic5vlgf31JFck74NM2ItuZM5ww0vLvCftuvjxTIE1rXqGcRex43ZcvGjuvrcAhVC-h56FnKhWRc8Pej_yTH_dVdIg?purpose=inline)


</details>

### **Scenario 3: Dropdown menu gets clipped**

**Question:** Your React dropdown is hidden behind a parent container with `overflow: hidden`. How would you solve it?

<details><summary>Show Answer</summary>


I would first inspect the containing block and overflow behavior. If the dropdown needs to extend beyond its parent, I would consider rendering it through a React portal. For more advanced dropdowns, I would use a positioning library that handles viewport boundaries, collision detection, and scrolling.


</details>

### **Scenario 4: Modal appears behind the header**

**Question:** You set `z-index: 99999` on your modal, but it still appears behind the header. What would you do?

<details><summary>Show Answer</summary>


I would inspect the stacking contexts of the modal and header. If the modal is trapped inside a lower stacking context, increasing its z-index will not solve the problem. I would consider rendering the modal through a portal attached to the document body.


</details>

### **Scenario 5: Fixed support button overlaps mobile content**

**Question:** Your fixed support button overlaps important content on smaller screens. How would you fix it?

<details><summary>Show Answer</summary>


I would use responsive offsets and account for mobile safe areas. I would also verify that the button does not cover important controls or keyboard-accessible content.


</details>

### **Scenario 6: Sticky sidebar in a long page**

**Question:** You need a sidebar to remain visible while the user scrolls through a long article or dashboard. What would you use?

<details><summary>Show Answer</summary>


I would use `position: sticky` with an appropriate top offset. I would ensure the parent has sufficient height and that no unexpected overflow ancestor interferes with the intended scroll behavior.


</details>

### **Scenario 7: Multiple overlays in an enterprise application**

**Question:** Your application has dropdowns, tooltips, modals, and notification panels. How would you manage their stacking order?

<details><summary>Show Answer</summary>


I would establish a centralized z-index scale using design tokens. I would also define an overlay architecture and use portals for overlays that must escape component-level stacking contexts.

```
:root {
  --z-dropdown: 100;
  --z-sticky: 200;
  --z-header: 300;
  --z-overlay: 900;
  --z-modal: 1000;
  --z-tooltip: 1100;
}
```

These values are a project convention, not browser-defined priorities.


</details>

## **7. React implementation: Reusable notification component**

**Notification.jsx**

```
import styles from "./Notification.module.css";

function Notification({ count = 0 }) {
  return (
    <button
      className={styles.notification}
      aria-label={`Notifications, ${count} unread`}
    >
      <span aria-hidden="true">🔔</span>

      {count > 0 && (
        <span className={styles.badge} aria-hidden="true">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </button>
  );
}

export default Notification;
```

**Notification.module.css**

```
.notification {
  position: relative;
  border: none;
  background: transparent;
  font-size: 24px;
  cursor: pointer;
}

.badge {
  position: absolute;
  top: -8px;
  right: -10px;
  min-width: 18px;
  padding: 2px 5px;
  border-radius: 12px;
  background: red;
  color: white;
  font-size: 11px;
  text-align: center;
}
```

**What this demonstrates:**

- Relative positioning on the parent.
- Absolute positioning on the badge.
- Reusable React component.
- Dynamic rendering based on props.
- Accessible notification labeling.

## **8. Common mistakes to avoid**

| Mistake                                               | Correct approach                                |
| ----------------------------------------------------- | ----------------------------------------------- |
| Using absolute positioning for the entire page layout | Prefer Grid or Flexbox                          |
| Assuming sticky always works                          | Check scroll containers and inset values        |
| Increasing z-index repeatedly                         | Inspect stacking contexts                       |
| Forgetting fixed header space                         | Add appropriate content offset                  |
| Using relative without understanding offsets          | Remember original layout space remains          |
| Assuming fixed always means viewport                  | Check transformed ancestors                     |
| Using sticky without background color                 | Add background to avoid content showing through |

## **9. Quick interview revision**

**Remember these five concepts**

**Static**

Normal flow

Default document positioning.

**Relative**

Original space retained

Moves relative to its normal position.

**Absolute**

Out of flow

Uses its containing block.

**Fixed**

Usually viewport-based

Stays in the same screen position while scrolling.

**Sticky**

Scroll threshold

Sticks within its scroll-container constraints.

**Senior-level interview closing statement:**

"In my React applications, I use CSS positioning based on the component's layout requirements. I prefer relative and absolute positioning for local component structures, sticky positioning for table headers and filter bars, and fixed positioning for persistent actions and modal overlays. I also pay attention to stacking contexts, containing blocks, overflow behavior, and responsive layouts to avoid unexpected UI issues in production."
