# **CSS Rendering & Compositing — Senior Frontend Developer Deep Dive**

Your cheat sheet explains the main rendering pipeline well. There are a few important technical corrections that will make it more accurate for senior React and frontend interviews.

The central idea is:

**Browser performance is about minimizing unnecessary work and meeting the frame deadline—not simply moving everything to the GPU.**

A browser can render at 60 FPS and still feel slow because of input latency, long tasks, delayed content or inconsistent frame times.

## **1. Correct rendering pipeline**

Your pipeline is a useful conceptual model, but browsers don't necessarily execute every stage for every change.

**HTML + CSS + JavaScript**

**DOM + CSSOM**

Parse HTML and CSS

**Style calculation**

Resolve computed styles

**Layout**

Calculate geometry and positioning

**Paint**

Generate drawing instructions

**Rasterization**

Generate raster tiles/textures

**Compositing**

Combine layers into the final frame

**Display**

Present the frame on the screen

### **What each stage actually does**

| Stage         | Responsibility                            |
| ------------- | ----------------------------------------- |
| DOM           | Represents document structure             |
| CSSOM         | Represents parsed CSS rules               |
| Style         | Calculates styles for elements            |
| Layout        | Calculates element geometry               |
| Paint         | Produces drawing instructions             |
| Rasterization | Converts drawing instructions into pixels |
| Compositing   | Combines composited surfaces/layers       |
| Display       | Presents the frame                        |

Important distinction:

- Paint does not necessarily create a separate layer for every element.
- Rasterization is not the same as painting.
- Compositing does not mean the GPU performs all rendering.
- Browsers can reuse previous work and skip stages when possible.

## **2. What triggers Layout, Paint and Composite?**

Your table is directionally correct, but CSS properties don't have a universal, guaranteed rendering cost. The actual work depends on the browser, rendering context and property values.

| Property change     | Typical work                                                                   |
| ------------------- | ------------------------------------------------------------------------------ |
| `width`, `height`   | Layout, paint, composite                                                       |
| `margin`, `padding` | Layout, paint, composite                                                       |
| `top`, `left`       | Often layout and paint                                                         |
| `color`             | Paint, composite                                                               |
| `background-color`  | Paint, composite                                                               |
| `box-shadow`        | Paint, composite                                                               |
| `transform`         | Often composite only after preparation                                         |
| `opacity`           | Often composite only                                                           |
| `filter`            | Depends on filter and rendering context                                        |
| `visibility`        | May affect painting, hit testing or layout-related behavior depending on value |
| `pointer-events`    | Usually does not trigger layout or paint                                       |

### **Three important distinctions**

**A. Layout (Reflow)**

The browser recalculates geometry.

Example:

```css
.card {
  width: 300px;
  height: 200px;
}

.card:hover {
  width: 400px;
}
```

Changing the width can affect neighboring elements and their positions.

**B. Paint (Repaint)**

The browser needs to update visual drawing without necessarily changing geometry.

```css
.card:hover {
  background-color: blue;
}
```

The browser may repaint the card without recalculating the layout of surrounding elements.

**C. Composite**

The browser can update how already-rasterized content is combined.

```css
.card:hover {
  transform: translateX(20px);
  opacity: 0.8;
}
```

If the element has suitable compositing resources, the browser may update its transform or opacity without layout or paint.

**Interview trap:** `transform` and `opacity` are not guaranteed to be composite-only in every circumstance. The browser must still calculate styles, and some situations can require rasterization or repainting.

## **3. CSS animations — why transform and opacity are preferred**

Consider two ways to move an element.

### **Approach A: Animate&#x20;**`left`

```css
.box {
  position: absolute;
  left: 0;
  transition: left 300ms ease;
}

.box.active {
  left: 200px;
}
```

Changing `left` can trigger layout and paint.

### **Approach B: Animate&#x20;**`transform`

```css
.box {
  transform: translateX(0);
  transition: transform 300ms ease;
}

.box.active {
  transform: translateX(200px);
}
```

This can often be handled by the compositor without recalculating layout or repainting the element.

**Visual comparison**

Layout-based movement

**left: 200px**

Changes layout position

Transform-based movement

**translateX()**

Visually moves without changing normal layout position

### **A common mistake:&#x20;**`transition: all`

Avoid this when you know which properties need animation.

```css
/* Avoid */
.card {
  transition: all 300ms ease;
}

/* Prefer */
.card {
  transition:
    transform 300ms ease,
    opacity 300ms ease;
}
```

Why?

`all` can unintentionally animate expensive properties such as width, padding or box-shadow when another style changes.

### **What about&#x20;**`filter`**?**

Your cheat sheet groups `filter` with compositor-friendly properties. This needs qualification.

Some simple filters may be accelerated, but filters such as blur can require substantial rasterization, intermediate surfaces and GPU memory.

```css
.card {
  filter: blur(10px);
}
```

A large blurred element can be expensive even when the animation doesn't trigger layout.

**Practical rule:** Prefer transform and opacity for frequent animations. Profile filters and other effects rather than assuming they're free.

## **4. Layers and compositing**

A layer is a browser rendering concept, not simply a DOM element.

A browser may combine many DOM elements into one composited layer, or create separate composited layers when needed.

Typical reasons for layer promotion include:

- Certain 3D transforms.
- Animated opacity or transform.
- Video and canvas content.
- Certain filters and stacking contexts.
- Explicit `will-change` hints.

However:

- `position: fixed` doesn't guarantee a separate GPU layer.
- `position: sticky` doesn't guarantee a separate GPU layer.
- `transform` doesn't guarantee layer promotion.
- More layers are not automatically better.

### **Why too many layers can hurt**

Imagine a dashboard with 100 cards, each promoted to a large GPU layer.

Potential problems:

1. More graphics memory usage.
2. More texture uploads and management.
3. More compositing work.
4. Higher memory pressure.
5. Potentially worse performance on mobile devices.

For intuition, a 1920 × 1080 RGBA surface at 4 bytes per pixel requires approximately 7.9 MiB before accounting for tiling, buffering, extra surfaces and other overhead.

This is why indiscriminately adding `translateZ(0)` or `will-change: transform` to every card is a bad optimization.

## **5.&#x20;**`will-change`**&#x20;— correct usage**

`will-change` tells the browser that a property is likely to change.

It is a hint, not a command to create a GPU layer.

### **Incorrect approach**

```css
* {
  will-change: transform;
}
```

This can increase resource consumption across the page.

### **Better approach**

```css
.card {
  transition: transform 250ms ease;
}

.card:hover {
  transform: translateY(-4px);
}
```

For an animation that starts after a delay or interaction, you might use a temporary hint:

```css
.card {
  will-change: auto;
}

.card.is-about-to-animate {
  will-change: transform;
}

.card.is-animating {
  transform: translateY(-20px);
}
```

Remove the hint when it's no longer needed.

**Senior insight:** Start with the simplest animation. Only introduce `will-change` if profiling identifies a problem it can help solve.

## **6. Forced synchronous layout — a major performance problem**

This is one of the most important browser-rendering interview topics.

Suppose JavaScript changes a layout property and immediately reads layout information.

```javascript
const box = document.querySelector(".box");

box.style.width = "500px";

console.log(box.offsetWidth);
```

The browser may need to synchronously calculate layout before returning the updated `offsetWidth`.

This is called forced synchronous layout.

### **The bigger problem: Layout thrashing**

```javascript
const boxes = document.querySelectorAll(".box");

boxes.forEach((box) => {
  box.style.width = "500px";

  console.log(box.offsetWidth);
});
```

Repeatedly alternating DOM writes and layout reads can force the browser to recalculate layout repeatedly.

### **Better approach: Batch reads and writes**

```javascript
const boxes = [...document.querySelectorAll(".box")];

// Read phase
const widths = boxes.map((box) => box.offsetWidth);

// Write phase
boxes.forEach((box, index) => {
  box.style.width = `${widths[index] + 20}px`;
});
```

This reduces repeated layout synchronization.

### **Common layout-triggering reads**

- `offsetWidth`, `offsetHeight`
- `clientWidth`, `clientHeight`
- `scrollWidth`, `scrollHeight`
- `getBoundingClientRect()`
- Some computed-style reads

These reads don't always force layout. They can force it when previous changes have invalidated layout and the browser needs fresh geometry.

**Interview question:** Why is reading `getBoundingClientRect()` inside a loop potentially expensive?

Because if each iteration follows a DOM write that invalidates layout, the browser may synchronously recalculate layout repeatedly.

## **7. CSS containment — optimize large interfaces**

Two useful CSS capabilities are `contain` and `content-visibility`.

### `contain`

It tells the browser that certain rendering operations are contained within an element.

```css
.widget {
  contain: layout paint;
}
```

This can limit the scope of layout and paint work.

But containment changes layout and painting behavior. For example, paint containment clips overflowing content in relevant ways and can affect positioning and stacking behavior.

Don't apply it blindly to components that rely on overflow or external positioning.

### `content-visibility`

For long pages with many off-screen sections:

```css
.article-section {
  content-visibility: auto;
  contain-intrinsic-size: auto 500px;
}
```

This allows the browser to skip much of the rendering work for off-screen content until it approaches the viewport.

Benefits:

- Less initial rendering work.
- Faster initial page rendering for large documents.
- Reduced unnecessary work for off-screen content.

Important caveat: It doesn't mean the browser removes the DOM or that JavaScript and all other application work automatically stop.

### **When to use what?**

| Feature                    | Useful for                                          |
| -------------------------- | --------------------------------------------------- |
| `contain: layout`          | Isolating layout effects                            |
| `contain: paint`           | Limiting paint effects                              |
| `content-visibility: auto` | Large pages with off-screen content                 |
| `contain-intrinsic-size`   | Providing estimated size before content is rendered |

## **8. React rendering vs Browser rendering**

This is particularly important for senior React interviews.

**React rendering and browser rendering are two different processes.**

React has its own process:

```plaintext
State / Props Change
       |
       v
React Render Phase
       |
       v
Reconciliation
       |
       v
React Commit Phase
       |
       v
DOM Updates
       |
       v
Browser Rendering
       |
       v
Pixels on Screen
```

The browser may then perform style calculation, layout, paint, rasterization and compositing as needed.

### **Example: React component**

```javascript
function Dashboard() {
  const [expanded, setExpanded] = React.useState(false);

  return (
    <div>
      <button onClick={() => setExpanded((v) => !v)}>Toggle</button>

      <div className={expanded ? "expanded" : "collapsed"}>
        Dashboard content
      </div>
    </div>
  );
}
```

CSS:

```css
.collapsed {
  opacity: 0;
  transform: translateY(-10px);
  pointer-events: none;
}

.expanded {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
  transition:
    opacity 200ms ease,
    transform 200ms ease;
}
```

React updates the class. The browser handles the visual transition.

### **Important distinction**

| React performance             | Browser rendering performance |
| ----------------------------- | ----------------------------- |
| Unnecessary component renders | Unnecessary layout            |
| Expensive calculations        | Expensive painting            |
| Large reconciliation work     | Large rasterization work      |
| Excessive state updates       | Excessive compositing         |
| Expensive component trees     | Large rendering surfaces      |

A React application can have very few React renders but still suffer from expensive browser layout or paint.

Likewise, React can spend a long time rendering components even when the resulting DOM requires little browser work.

**Senior interview insight:** React DevTools Profiler and Chrome Performance Panel investigate different parts of the rendering pipeline. Use both when diagnosing complex performance issues.

## **9. Frame budget — 60 FPS vs 120 FPS**

A browser needs to produce frames within the display's refresh interval.

# **16.67 ms**

**60 Hz**

Approximately 60 frames per second

# **8.33 ms**

**120 Hz**

Approximately 120 frames per second

At 144 Hz, the interval is approximately 6.94 ms.

The important point is that this is the overall frame deadline, not an amount of time exclusively available to JavaScript.

If the browser misses a frame deadline, the user may notice:

- Stuttering.
- Dropped frames.
- Delayed animations.
- Unresponsive scrolling.
- Poor interaction responsiveness.

### **What causes frame drops?**

```plaintext
User Interaction
       |
       v
Long JavaScript Task
       |
       v
Browser Cannot Prepare Frame
       |
       v
Frame Deadline Missed
       |
       v
Visible Jank
```

A 100 ms synchronous JavaScript task can block the main thread long enough to miss multiple frame opportunities.

### **Important metrics**

| Metric     | What it measures                                   |
| ---------- | -------------------------------------------------- |
| FPS        | Frames rendered per second                         |
| Frame time | Time needed to produce a frame                     |
| Long tasks | Main-thread tasks exceeding 50 ms                  |
| INP        | Responsiveness to user interactions                |
| LCP        | Loading performance of the largest content element |
| CLS        | Unexpected visual layout shifts                    |

FPS alone isn't enough to evaluate web performance.

## **10. Chrome DevTools — how to investigate rendering problems**

These are the tools worth mastering.

[Performance features reference  |  Chrome DevTools  |  Chrome for Developers](https://images.openai.com/static-rsc-4/7qNPxgspff8cQ92IRY9hXS2xPgZ7qdIz4g_inTiC3iOBZsSoJ75ukM0jmaL5eqbPctnDZd1-sCPgbsLM3Q-3_lUtqIyI0bBegj8Q7So5YpeiFKZgV2_xrRLJL1w4FSgBB4nhif8HUY30kT2geDR7TSn_a3ZU5XHBoLx20l1molQ?purpose=inline)

**1. Performance Panel**

Inspect main-thread tasks, scripting, style recalculation, layout, paint and frames.

[페인트 복잡성 단순화 및 페인트 영역 줄이기  |  Articles  |  web.dev](https://images.openai.com/static-rsc-4/x4EBQugOjXHw1TGj_wDiQlosDWlmGrp7sBTpfTVOTx8OeT6y89JQoaGsgZ87Bx10wDd7e7uCD0VKR9nVy1BfOT5puhLRcibKZis9wuZKhnoBay9VFGme2jI089zh8r7Mh98oFijTngvYlnRBX4MwH1FF4K3OO3bw24s_O5H8uEU?purpose=inline)

**2. Paint Flashing**

Highlights areas that are being repainted.

[“层”面板：浏览您网站的各个层  |  Chrome DevTools  |  Chrome for Developers](https://images.openai.com/static-rsc-4/2vnF2-W7XMLZjwTp3X-AtqrOGagOZIBv6zZk8uMUIVEs0KJ9cnhvYKSFlSKkeN418y1WCff9fzytDHvhhBJXQvqKiUjBjaWupsTOT7W1AMevC9mxYBiLuM7AwijxOOyBWH1ZGayhFFRBojQxxDwG-Egom8olK9-2ViJwv-nB5HQ?purpose=inline)

**3. Layers Panel**

Inspect composited layers, reasons for promotion and memory estimates.

[Chrome Developer Tools: 4 Features You Need to Know - Shopify](https://images.openai.com/static-rsc-4/JkTPIiU_Zd6ZEFXAHeQKuyhREKCRaf2ns-IFsmI9UiXLzNcpYWhKGavYQ3_4bOm0RR1an5Jin20REU3tBm2XkOTwA0Lb8-Aqi2lXvQ5DE6wY8QTgrvPO9SN2QRCj7WtqJ5CiVSaYT6PGs4TLxAyYsxRBa892tR51c532X1qDW3k?purpose=inline)

**4. Performance Monitor**

Observe FPS, CPU usage, DOM nodes and layout activity.

### **How to profile a slow animation**

1. Open Chrome DevTools.
2. Open the Performance panel.
3. Start recording.
4. Perform the animation or interaction.
5. Stop recording.
6. Inspect the Main thread.
7. Look for repeated Layout, Recalculate Style and Paint operations.
8. Inspect long tasks and dropped frames.
9. Modify the CSS or JavaScript.
10. Record again and compare.

To enable Paint Flashing:

`DevTools → More tools → Rendering → Paint flashing`

Green highlights indicate areas that were repainted. It doesn't mean the green areas are necessarily slow; use it to investigate unexpected or excessive painting.

## **11. Senior-level optimization scenarios**

| Scenario                             | Investigation and solution                                                              |
| ------------------------------------ | --------------------------------------------------------------------------------------- |
| Animation stutters                   | Inspect frame timeline; replace layout-based animation with transform where appropriate |
| Scrolling is slow                    | Check long tasks, event handlers, large paint areas and excessive DOM                   |
| Modal animation causes jank          | Animate opacity and transform; inspect backdrop and blur costs                          |
| Dashboard has hundreds of cards      | Virtualization, containment and selective rendering                                     |
| Expensive hover effect               | Profile shadows and filters; simplify expensive effects                                 |
| Layout shifts during loading         | Reserve dimensions for images, widgets and dynamic content                              |
| React renders quickly but UI is slow | Investigate browser layout, paint, rasterization and compositing                        |
| GPU memory is high                   | Inspect unnecessary layers and large composited surfaces                                |
| Large page takes too long to render  | Consider `content-visibility`, lazy loading and reducing DOM complexity                 |
| Smooth on desktop but not mobile     | Test device CPU/GPU, memory pressure and viewport behavior                              |

### **Scenario: A dashboard contains 50,000 transactions**

A poor implementation:

```javascript
function TransactionList({ transactions }) {
  return (
    <div>
      {transactions.map((transaction) => (
        <div key={transaction.id}>{transaction.description}</div>
      ))}
    </div>
  );
}
```

Potential problems:

- Too many DOM nodes.
- Expensive style calculation.
- Large layout workload.
- Increased memory consumption.
- Slow scrolling and interaction.

A better architecture:

```plaintext
50,000 Transactions
        |
        v
Filtering / Sorting
        |
        v
Virtualization
        |
        v
Visible Rows + Overscan
        |
        v
Small DOM Subtree
        |
        v
Browser Rendering
```

Use a virtualization library such as TanStack Virtual or React Window.

The browser only needs to render the currently visible rows and a small buffer.

## **12. Common interview traps**

| Question                                                | Correct answer                                                       |
| ------------------------------------------------------- | -------------------------------------------------------------------- |
| Does every CSS change trigger layout?                   | No. Some changes only require paint or compositing.                  |
| Is transform always GPU accelerated?                    | No. Compositor eligibility depends on browser and rendering context. |
| Does opacity always create a new layer?                 | No.                                                                  |
| Does `will-change` guarantee a performance improvement? | No. It can increase memory usage.                                    |
| Is every DOM element a compositing layer?               | No.                                                                  |
| Is `position: fixed` always GPU accelerated?            | No.                                                                  |
| Does GPU rendering eliminate main-thread work?          | No.                                                                  |
| Is 60 FPS always sufficient?                            | It depends on the display, interaction and user experience.          |
| Does React.memo prevent browser repaint?                | No. It controls React rendering, not all browser rendering.          |
| Is layout thrashing caused only by React?               | No. It can occur in any JavaScript application.                      |
| Does content-visibility remove DOM nodes?               | No.                                                                  |
| Does using transform change normal document layout?     | No, it changes visual positioning rather than normal flow geometry.  |

## **13. Practical exercise: Identify the expensive CSS**

**Predict the browser work**

Select the most likely rendering work for each change.

**1. Changing width**

width: 300px → 500px

Layout + Paint

Paint

Often Composite

**2. Changing background**

background-color: red → blue

Layout + Paint

Paint

Often Composite

**3. Moving with transform**

transform: translateX(100px)

Layout + Paint

Paint

Often Composite

**4. Changing opacity**

opacity: 1 → 0.5

Layout + Paint

Paint

Often Composite

**5. Changing box-shadow**

box-shadow: none → large shadow

Layout + Paint

Paint

Often Composite

**6. Changing top**

top: 0 → 100px

Layout + Paint

Paint

Often Composite

Check answers

## **14. Recommended learning resources**

- [web.dev — Rendering Performance](https://web.dev/articles/rendering-performance?utm_source=chatgpt.com)
- [Chrome DevTools — Performance](https://developer.chrome.com/docs/devtools/performance?utm_source=chatgpt.com)
- [Chrome DevTools — Rendering](https://developer.chrome.com/docs/devtools/rendering?utm_source=chatgpt.com)
- [MDN — CSS Containment](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment?utm_source=chatgpt.com)
- [MDN — content-visibility](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/content-visibility?utm_source=chatgpt.com)
- [React — Render and Commit](https://react.dev/learn/render-and-commit?utm_source=chatgpt.com)

## **Final revision sheet**

# **CSS Rendering: Remember These**

| Stage         | Responsibility       |
| ------------- | -------------------- |
| DOM/CSSOM     | Structure and styles |
| Style         | Computed styles      |
| Layout        | Geometry             |
| Paint         | Drawing instructions |
| Rasterization | Pixels/textures      |
| Composite     | Combine surfaces     |
| Display       | Present frame        |

**Performance priorities:**

1. Avoid unnecessary layout.
2. Avoid layout thrashing.
3. Prefer transform and opacity for frequent animations.
4. Avoid unnecessary composited layers.
5. Use `will-change` sparingly.
6. Use containment where appropriate.
7. Profile before optimizing.
8. Separate React rendering problems from browser rendering problems.

**The senior frontend mindset:** Don't blindly optimize CSS properties. Understand which browser work is happening, measure the bottleneck, make the smallest useful change, and verify the improvement under realistic conditions.
