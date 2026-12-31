# **How do you prevent expensive reflows and repaints?**

In frontend development, **reflow and repaint** are browser rendering operations that happen when the DOM or CSS changes.

They can affect application performance, especially in large React applications with complex layouts, tables, dashboards, and animations.

## **1. What is reflow?**

**Reflow (Layout)** happens when the browser recalculates the size and position of elements on the page.

For example:

```javascript
const box = document.getElementById("box");

box.style.width = "500px";
```

If changing the width affects the layout, the browser may need to recalculate the positions of other elements.

Other operations that can trigger reflow include:

- Changing width or height.
- Changing margin or padding.
- Adding or removing DOM elements.
- Changing font size.
- Changing an element's position.
- Changing content that affects layout.

[How Browsers Turn Web Requests Into Pixels on Your Screen | HackerNoon](https://images.openai.com/static-rsc-4/8Be_F9Ve4nnltXYx_peEwpCSdgu0zlBUDSES8AyWMeTgkNaP5GB1vdDyfPJW1SLI9FkGkmrfvIic_f4bbPidXkJRgo_lzbxkxY5l88i8CuPos1Wu8V-TTclLnj5ktLhbxKQtGXNZ9afCsK0Sr95vclsqRhijfg6qWBp4ldG4gUQ?purpose=inline)

[hackernoon.com](https://hackernoon.com/how-browsers-turn-web-requests-into-pixels-on-your-screen?utm_source=chatgpt.com)

## **2. What is repaint?**

**Repaint** happens when the browser redraws the visual appearance of an element without necessarily recalculating its layout.

For example:

```javascript
const box = document.getElementById("box");

box.style.backgroundColor = "red";
```

This changes the visual appearance but does not normally change the element's dimensions or position.

Other repaint examples:

- Changing background color.
- Changing text color.
- Changing border color.
- Changing visibility.

[Frontend Byte #2 — What’s the Difference Between Reflow and Repaint? | by Sanjeevani Bhandari | Dec, 2025 | Medium](https://images.openai.com/static-rsc-4/1odk6WzaEAmWlLCfSUtSt2Jb5tYtebjvK0oEYXmk9-ZCtYLrl7eDjSSl5MDvQYQY5A0am7Bur6FBTZUuB_xuBL2HAYzuZwS2A17YJiuaN6zF81tDkE1RKGVhyVOneEyKC6sUf_C70mBhESS8bDmy2A_LeE9EBXvClWzPYKJoTKk?purpose=inline)

[medium.com](https://medium.com/%40sanjeevanibhandari3/frontend-byte-2-whats-the-difference-between-reflow-and-repaint-98c7a6a56755?utm_source=chatgpt.com)

## **3. Difference between reflow and repaint**

| Reflow                       | Repaint                             |
| ---------------------------- | ----------------------------------- |
| Recalculates layout          | Redraws visual appearance           |
| Calculates size and position | Updates pixels                      |
| Usually more expensive       | Usually less expensive              |
| Can trigger repaint          | Does not necessarily trigger reflow |

**Important:** A reflow generally causes repainting of affected areas, but a repaint does not necessarily cause reflow.

## **4. How do you prevent expensive reflows and repaints?**

Here are practical techniques commonly used in production applications.

### **1. Avoid repeated DOM manipulation**

Bad approach:

```javascript
const list = document.getElementById("list");

for (let i = 0; i < 100; i++) {
  const item = document.createElement("div");
  item.textContent = `Item ${i}`;

  list.appendChild(item);
}
```

Better approach: Build elements using a `DocumentFragment` and append once.

```javascript
const list = document.getElementById("list");
const fragment = document.createDocumentFragment();

for (let i = 0; i < 100; i++) {
  const item = document.createElement("div");
  item.textContent = `Item ${i}`;

  fragment.appendChild(item);
}

list.appendChild(fragment);
```

This reduces repeated DOM insertion operations and can reduce layout work.

### **2. Avoid layout thrashing**

Layout thrashing happens when you repeatedly mix DOM writes and layout reads.

Bad approach:

```javascript
const boxes = document.querySelectorAll(".box");

boxes.forEach(box => {
  box.style.width = "200px";

  console.log(box.offsetHeight);
});
```

Here:

- The browser receives a style write.
- Reading `offsetHeight` may force synchronous layout.
- This repeats for every element.

Better approach:

```javascript
const boxes = document.querySelectorAll(".box");

// Read first
const heights = [...boxes].map(box => box.offsetHeight);

// Write afterward
boxes.forEach(box => {
  box.style.width = "200px";
});
```

**Interview point:** Batch DOM reads together and DOM writes together to avoid repeated forced layouts.

### **3. Use transform instead of top, left, width and height for animations**

Bad approach:

```css
.box {
  position: relative;
  transition: left 0.3s;
}

.box:hover {
  left: 100px;
}
```

Better approach:

```css
.box {
  transition: transform 0.3s;
}

.box:hover {
  transform: translateX(100px);
}
```

`transform` and `opacity` can often be animated on the compositor without triggering layout or paint on every frame.

[Native or Not? The Untapped Power of Web Apps | Viget](https://images.openai.com/static-rsc-4/_jC26Wmow1rPwMi5ZeZ5EWsUy_P3iR2wtqZ52arOUeDVdmLKdYG9r0XQgV1pgH9U94zWQ_PRhWuQHT5LEzBTplivALl5oR9t6VOpUC7NAh_QhkraIQUsrYVGquYC6hUaujZf49C3ttoyb8LkgPU6oeoqWdaEgknw5T9pCxZpTto?purpose=inline)

[viget.com](https://www.viget.com/articles/native-or-not-the-untapped-power-of-web-apps?utm_source=chatgpt.com)

### **4. Use CSS containment**

CSS containment tells the browser that certain changes inside an element are isolated from the rest of the page.

```css
.card {
  contain: layout paint;
}
```

This can reduce the amount of layout and paint work needed for changes inside the card.

Use containment carefully because it can affect positioning and painting behavior.

### **5. Use DocumentFragment or batch updates**

When inserting multiple DOM elements, prepare them first and append them together rather than repeatedly modifying the live DOM.

This is especially useful for large lists or dynamically generated content.

### **6. Avoid unnecessary React re-renders**

React itself does not directly trigger browser reflow every time a component renders. However, unnecessary DOM updates can lead to additional browser rendering work.

Example:

```javascript
const ProductCard = React.memo(function ProductCard({ product }) {
  return (
    <div className="product-card">
      {product.name}
    </div>
  );
});
```

Other techniques:

- Use `React.memo` when it prevents meaningful unnecessary renders.
- Use `useMemo` for expensive calculations.
- Use `useCallback` when stable function references matter.
- Keep state close to the components that need it.
- Use list virtualization for large datasets.

### **7. Use content-visibility for large pages**

```css
.product-section {
  content-visibility: auto;
  contain-intrinsic-size: auto 500px;
}
```

This allows the browser to skip rendering work for off-screen content until needed.

It is useful for long product lists, dashboards and content-heavy pages.

## **5. Real-world React scenario**

**Scenario:** You are developing a wealth-management dashboard that displays 5,000 investment records.

Users report that scrolling and filtering are slow.

How would you optimize it?

| Problem                     | Solution                               |
| --------------------------- | -------------------------------------- |
| Rendering thousands of rows | Use virtualization                     |
| Unnecessary React renders   | React.memo and proper state management |
| Expensive filtering         | useMemo or server-side filtering       |
| Layout recalculation        | Avoid frequent DOM changes             |
| Slow animations             | Use transform and opacity              |
| Off-screen content          | content-visibility                     |
| Large DOM updates           | Batch updates                          |

## **6. How do you identify reflow and repaint problems?**

Use Chrome DevTools:

[Core Web Vitals: How to optimize “Interaction to Next Paint” (INP) | Envato Tuts+](https://images.openai.com/static-rsc-4/4jVwtOQwO8QLLHE0t1Ic0n_Pqhzw30IT9XxDJ4-8bgpTugbvF3iSr4vvXS_ZnUUdOEgnD6oxMHEg_6L3vDSTeRmFVpD6R8UYoTZxAi_ODVw0z9zvy42WeFKf77d3bgU0819Eu7abdCBSBE3Xn0BhVgXlnBPVqdG-QnpcMwKS-iI?purpose=inline)

[페인트 복잡성 단순화 및 페인트 영역 줄이기  |  Articles  |  web.dev](https://images.openai.com/static-rsc-4/x4EBQugOjXHw1TGj_wDiQlosDWlmGrp7sBTpfTVOTx8OeT6y89JQoaGsgZ87Bx10wDd7e7uCD0VKR9nVy1BfOT5puhLRcibKZis9wuZKhnoBay9VFGme2jI089zh8r7Mh98oFijTngvYlnRBX4MwH1FF4K3OO3bw24s_O5H8uEU?purpose=inline)

[Profile Site Speed With The DevTools Performance Tab | DebugBear](https://images.openai.com/static-rsc-4/XwOOrP2YQFCT2ljpp3fjuHi4Bh1UXA-PGSZPOdk3lfC0Gko5OD7uFYgM307bCId3x25SJvxOtzwDldyNdWQe31D4KG2HIHEvYqkmM1CpOAj9W6vyaaHPyU0O3o9Fx-5WVJ5kmg6cwdL7u9J0xU-LB1urcFmwn7KDQmqTIQ_8Xd4?purpose=inline)

9

1. Open Chrome DevTools.
2. Go to the **Performance** tab.
3. Record the interaction causing slowness.
4. Look for Layout, Recalculate Style and Paint activities.
5. Check for forced reflow warnings.
6. Use Rendering → Paint flashing to identify frequently repainted areas.

## **7. Interview-ready answer**

"I prevent expensive reflows and repaints by minimizing unnecessary DOM updates, batching DOM reads and writes, and avoiding layout thrashing. For animations, I prefer transform and opacity instead of properties like top, left, width and height. I also use CSS containment and content-visibility where appropriate. In React applications, I optimize unnecessary component renders, use virtualization for large lists, and profile performance using Chrome DevTools."

## **8. Quick interview questions**

**1. Which CSS properties are generally better for smooth animations?**

width and height

top and left

transform and opacity

margin and padding

Incorrect — Transform and opacity can often be handled by the compositor without repeated layout or paint.

**2. What causes layout thrashing?**

Repeated DOM reads and writes mixed together

Using React.memo

Using CSS variables

Using opacity

Correct — Mixing layout reads and DOM writes can force repeated synchronous layouts.

**3. Does every React re-render cause browser reflow?**

Yes, always

No, not necessarily

Correct — A React render does not necessarily result in DOM changes or browser layout recalculation.

**4. Which tool helps identify layout and paint performance issues?**

React Router

Chrome DevTools Performance

ESLint

npm

Correct — Chrome DevTools Performance helps inspect layout, style recalculation, paint and forced reflows.

**Score: 3/4**

Try again
