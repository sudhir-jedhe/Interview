***what is reflow & repaint in the browser? And how they affect performance (DOM, CSSOM, Render tree).md***

**Reflow** (also known as *Layout*) and **Repaint** are two distinct stages in the browser’s rendering pipeline that occur whenever the structure, geometry, or visual styles of a webpage change.

---

### The Rendering Pipeline Context

To understand reflow and repaint, look at how the browser translates code to pixels on screen:

```
HTML  ──▶  DOM Tree
                    ╲
                     ├──▶  Render Tree  ──▶  Reflow (Layout)  ──▶  Repaint (Paint)  ──▶  Composite
                    ╱
CSS   ──▶  CSSOM Tree

```

* **DOM (Document Object Model):** The parsed tree structure of HTML elements.
* **CSSOM (CSS Object Model):** The parsed tree of style rules applied to those elements.
* **Render Tree:** The combination of DOM and CSSOM. It contains only visibly rendered elements (elements with `display: none` are omitted; `visibility: hidden` is included).
* **Reflow (Layout):** The browser calculates the exact geometry—width, height, and coordinates—of every node in the render tree.
* **Repaint (Paint):** The browser fills in pixels for colors, borders, shadows, text, and images onto visual layers.
* **Composite:** The browser draws different painted layers onto the screen in the correct stacking order (Z-index, transforms).

---

### Reflow vs. Repaint

| Feature          | Reflow (Layout)                                                                                                                                                                 | Repaint (Paint)                                                                  |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| **What it does** | Recalculates element dimensions and positions on the page                                                                                                                       | Redraws pixels without changing geometric dimensions                             |
| **Cost**         | **Very High** (CPU-heavy; changes can trigger cascading reflows across parents/siblings)                                                                                        | **Moderate** (GPU/CPU-bound; skips the layout calculation phase)                 |
| **Triggers**     | Resizing the window, changing font size, modifying `width`/`height`/`margin`/`padding`/`top`, adding/removing DOM nodes, reading layout metrics (`offsetWidth`, `clientHeight`) | Changing `color`, `background-color`, `visibility`, `box-shadow`, `border-color` |
| **Cascade**      | **Always causes a repaint** immediately afterward                                                                                                                               | Does **not** trigger a reflow                                                    |

---

### How They Affect Performance

1. **Cascading Recalculations:** Reflowing a single element near the top of the DOM tree often forces the browser to recalculate the positions of its children, siblings, and parent containers.
2. **Layout Thrashing (Forced Synchronous Layout):** Reading geometric properties (e.g., `element.offsetHeight`) right after writing styles forces the browser to immediately flush queued layout tasks and run a reflow synchronously instead of waiting for the next animation frame.
3. **Dropped Frames & Jitter:** Browsers target **60 frames per second** (a 16.6ms budget per frame). Repeated reflows during scrolling or animations eat up this budget, causing noticeable UI stutter (jank).

---

### Interactive Pipeline Visualizer

---

### How to Minimize Reflows and Repaints

* **Use `transform` and `opacity` for animations:** These bypass both Reflow and Paint by running directly on the GPU in the **Compositing** stage.
* **Batch DOM modifications:** Use `DocumentFragment` or modify elements off-screen before appending them to the active DOM.
* **Avoid layout thrashing:** Separate DOM read operations (e.g., `getBoundingClientRect()`, `scrollTop`) from DOM write operations (e.g., `element.style.width = ...`).
* **Use `will-change` sparingly:** Informs the browser to promote an element to its own rendering layer ahead of time.
* **Hide before large updates:** Setting an element to `display: none` triggers 1 reflow, lets you make multiple sub-tree updates, and unhiding triggers 1 reflow—rather than triggering reflows on each individual change.

******************************************

# **Reflow and Repaint in the Browser — React Performance**

Your notes are largely correct. This is an important topic for Senior React Developer interviews because React rendering and browser rendering are two different processes.

**The key difference:**

* **Reflow (Layout):** The browser recalculates the size and position of elements.
* **Repaint (Paint):** The browser redraws the visual appearance of elements.
* **Composite:** The browser combines rendered layers to display the final frame.

## **1. Understand the browser rendering pipeline**

When a browser receives HTML, CSS, and JavaScript, it processes them to display pixels.

**HTML**

Parsed into DOM

**CSS**

Parsed into CSSOM

**Render Tree**

DOM + computed styles for rendered content

**Layout (Reflow)**

Calculate sizes and positions

**Paint (Repaint)**

Draw text, colors, borders, shadows

**Composite**

Combine layers and display the frame

### **What are DOM, CSSOM and Render Tree?**

| Concept     | Meaning                                                              |
| ----------- | -------------------------------------------------------------------- |
| DOM         | Tree representation of HTML elements                                 |
| CSSOM       | Parsed CSS rules and style information                               |
| Render Tree | Visual representation built using DOM and applicable computed styles |
| Layout      | Calculates geometry                                                  |
| Paint       | Produces drawing instructions                                        |
| Composite   | Combines layers for display                                          |

Important details:

* `display: none` elements aren't included in the render tree.
* `visibility: hidden` elements generally participate in layout but aren't visibly painted.
* The browser doesn't necessarily rebuild the entire render tree for every change.

## **2. What is Reflow (Layout)?**

Reflow happens when the browser needs to recalculate the geometry of elements.

Example:

```javascript
const box = document.getElementById("box");

box.style.width = "500px";
box.style.height = "300px";
```

The browser may need to calculate:

* New width and height.
* Element position.
* Child element positions.
* Whether surrounding elements need to move.

[Frontend Byte #2 — What’s the Difference Between Reflow and Repaint? | by Sanjeevani Bhandari | Dec, 2025 | Medium](https://images.openai.com/static-rsc-4/1odk6WzaEAmWlLCfSUtSt2Jb5tYtebjvK0oEYXmk9-ZCtYLrl7eDjSSl5MDvQYQY5A0am7Bur6FBTZUuB_xuBL2HAYzuZwS2A17YJiuaN6zF81tDkE1RKGVhyVOneEyKC6sUf_C70mBhESS8bDmy2A_LeE9EBXvClWzPYKJoTKk?purpose=inline)

[medium.com](https://medium.com/%40sanjeevanibhandari3/frontend-byte-2-whats-the-difference-between-reflow-and-repaint-98c7a6a56755?utm_source=chatgpt.com)

Common triggers:

* Changing width or height.
* Changing margin or padding.
* Changing font size.
* Adding or removing DOM elements.
* Changing the display property.
* Resizing the browser window.

**Why expensive?** A layout change can affect other elements, so the browser may need to recalculate a larger part of the layout tree.

## **3. What is Repaint (Paint)?**

Repaint happens when an element's visual appearance changes without requiring a geometry recalculation.

Example:

```javascript
const box = document.getElementById("box");

box.style.backgroundColor = "blue";
box.style.color = "white";
```

The browser needs to redraw the affected visual content, but the element's dimensions and position haven't changed.

[Day 2: Reflow and Repaint | Deep Frontend](https://images.openai.com/static-rsc-4/GUP_udRGzAToVpDEutH7-U2cPkEqH9Y4ehjNKX4Y2bOt6L7GGKVhOBU6Q423dMxIBS7OJLLtBYZLJ0xFWuBaNZMTSP-a8gnxWjX-PzRQdUR45_EpS2Z1JBBoHQdxrUOoFgIdi3YVQHTD-3U0gicDSRQ26hy1dVeb7wV0hM7ozrQ?purpose=inline)

[deepfrontend.com](https://www.deepfrontend.com/blog/frontend-system-design/day-2-reflow-repaint?utm_source=chatgpt.com)

Common triggers:

* `color`
* `background-color`
* `box-shadow`
* `border-color`
* `visibility`

A repaint is generally less expensive than a layout recalculation, although the actual cost depends on the area and complexity being painted.

## **4. Reflow vs Repaint vs Composite**

| Property change    | Typical browser work                |
| ------------------ | ----------------------------------- |
| `width`            | Layout + Paint + Composite          |
| `height`           | Layout + Paint + Composite          |
| `margin`           | Layout + Paint + Composite          |
| `padding`          | Layout + Paint + Composite          |
| `background-color` | Paint + Composite                   |
| `color`            | Paint + Composite                   |
| `box-shadow`       | Paint + Composite                   |
| `transform`        | Often Composite only, if composited |
| `opacity`          | Often Composite only, if composited |

These are typical outcomes, not absolute guarantees. Browser optimizations, element properties and rendering context can change the work required.

**Important correction:** `transform` and `opacity` don't automatically guarantee GPU-only rendering. They can often be handled by the compositor when the element has an appropriate composited layer.

## **5. What is Layout Thrashing?**

Layout thrashing happens when JavaScript repeatedly alternates between:

1. Writing styles or changing the DOM.
2. Reading layout information.
3. Writing more styles.
4. Reading layout information again.

This can force the browser to perform synchronous layout calculations repeatedly.

### **Bad example**

```javascript
const boxes = document.querySelectorAll(".box");

boxes.forEach(box => {
  box.style.width = "200px";

  // Forces the browser to provide up-to-date layout
  console.log(box.offsetHeight);
});
```

Repeated read/write operations can cause unnecessary layout calculations.

### **Better approach: Batch reads and writes**

```javascript
const boxes = document.querySelectorAll(".box");

// First: read all measurements
const heights = Array.from(boxes, box => box.offsetHeight);

// Then: write styles
boxes.forEach((box, index) => {
  box.style.width = `${heights[index] * 2}px`;
});
```

This separates layout reads from writes and reduces forced synchronous layouts.

## **6. Why does this matter in React?**

React has its own rendering process, but the browser still has to calculate layout, paint and composite after React commits DOM changes.

For example:

```javascript
function Box() {
  const [width, setWidth] = useState(200);

  return (
    <div>
      <div style={{ width, height: 100 }}>
        Content
      </div>

      <button onClick={() => setWidth(w => w + 50)}>
        Increase Width
      </button>
    </div>
  );
}
```

When the button is clicked:

1. React schedules a state update.
2. React re-renders the component.
3. React commits the changed width to the DOM.
4. The browser recalculates layout.
5. The browser paints and composites the updated content.

**Senior interview point:** React optimization and browser rendering optimization are related but different.

* `React.memo` can reduce unnecessary component rendering.
* Reducing DOM updates can reduce browser rendering work.
* CSS transforms can avoid layout recalculation for many animations.

## **7. How to optimize animations?**

Consider two approaches.

Less efficient

**Animate left**

```css
.box {
  transition: left 0.3s;
}
```

Changing position through layout properties can trigger layout and paint.

Often better

**Animate transform**

```css
.box {
  transition: transform 0.3s;
}
```

Can often be handled by compositing without layout.

Example:

```css
.box {
  transition: transform 300ms ease;
}

.box:hover {
  transform: translateX(100px);
}
```

Other optimization techniques:

* Batch DOM reads and writes.
* Avoid unnecessary DOM manipulation.
* Use CSS animations for suitable visual effects.
* Use `will-change` sparingly; excessive layer promotion consumes memory.
* Avoid animating layout properties when transform or opacity can achieve the same effect.
* Use `requestAnimationFrame` for JavaScript-driven visual updates.

## **8. How does this affect Core Web Vitals?**

| Metric | Relationship                                                                            |
| ------ | --------------------------------------------------------------------------------------- |
| LCP    | Expensive rendering can delay the largest content from appearing.                       |
| INP    | Expensive JavaScript and rendering after interactions can increase interaction latency. |
| CLS    | Unexpected layout shifts can increase cumulative layout shift.                          |

For example, changing the height of a banner after the page loads can push transaction content down, contributing to CLS.

## **9. How do you identify reflow and repaint problems?**

Useful browser tools:

[Éviter les mises en page volumineuses et complexes et le thrashing de mise en page  |  web.dev](https://images.openai.com/static-rsc-4/2TDcQBrCN5X91SNsjy-sj9Okl0_lQovsD-ZsP6TtkLN76QTuN90aiM3o7mfVLmJrDEisknXuCRPfoDxQ4wr1PIXBSONDzVzDZwln_cTsGvqfKgspY90Quip-4ZNB42lDmkLvfpjuamhrp374aG_R_hOgU6olmZ-c6lS3NTN7XII?purpose=inline)

**Chrome DevTools Performance**\
Record interactions and inspect Layout, Recalculate Style, Paint and Composite activity.

[Creating websites with prefers-reduced-data | Polypane](https://images.openai.com/static-rsc-4/QYa_WEshDiOUsKiXRudMWSfXz8slv-uWad8iciBrmnDOybkgv6OVARHo8Gf1Cc8IIswRpCSM-hhZPmvhyHQiuhdUQzZP8_F6Nhvis25N2kNHdUnx5qyhuzLQg3Tf9r1O8C5QIMNNuXske3x9M5EOZkw_fZ_Uak8kHJmultDJlds?purpose=inline)

**Paint Flashing**\
Highlights areas that the browser repaints.

[Frontend Handbook | React / React hooks](https://images.openai.com/static-rsc-4/G10MZA_QkjQ5EycLy_ti1yjA5amsA3XygxB9U2GcY87Jr-VyAyVI0duP0MCj2TFc2xSQBiU2Q29I3xLDbV9An7gCPGwG9lxgwy9OA0IxETjaXcuX-yVeXzHAk41otvPwlqvWsQHB8PL0kUkQpxRs1hVAMPm1gfdvwn5rHqXxLtE?purpose=inline)

**React DevTools Profiler**\
Identifies React component rendering costs, rather than browser paint costs.

## **10. Senior React interview questions**

**Interview practice**

8/8 answered

**Q1. Does every React re-render cause browser reflow?**

No. A React component can render without changing the DOM. Even a DOM change doesn't necessarily cause layout.

**Q2. Which is generally more expensive: reflow or repaint?**

Layout is generally more expensive because it can require recalculating geometry across affected elements.

**Q3. Why is transform preferred for animations?**

It changes visual position without changing normal document layout and can often be handled by the compositor.

**Q4. What is layout thrashing?**

Repeated alternating DOM writes and layout reads that force synchronous layout calculations.

**Q5. Does display:none trigger layout?**

Yes. Changing display affects layout because the element is removed from or added to the layout tree.

**Q6. Does visibility:hidden trigger layout?**

The element generally retains its layout space, unlike display:none.

**Q7. Does React.memo prevent browser repaint?**

No. React.memo can skip a component render when props are unchanged, but browser repaint can happen for reasons unrelated to React rendering.

**Q8. How would you investigate a slow animation?**

Use Chrome DevTools Performance, inspect layout and paint activity, identify expensive JavaScript and test transform/opacity-based alternatives.

Reset answers

## **Interview-ready answer**

"Reflow, also called layout, occurs when the browser recalculates the dimensions and positions of elements. Repaint occurs when the browser redraws their visual appearance without necessarily recalculating layout. The browser processes DOM and CSSOM information to build the render tree, then performs layout, paint and compositing. Excessive layout and paint operations can cause performance problems such as dropped frames and slow interactions. We optimize this by batching DOM reads and writes, avoiding layout thrashing, and preferring transform and opacity for animations where appropriate."

**Remember:** React controls component rendering and DOM updates; the browser controls layout, paint and compositing. Understanding both is essential for senior-level frontend performance interviews.
