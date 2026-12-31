***CustomScrollbarComponent.md***

Customizing the scrollbar style in React involves using CSS to modify the default appearance of the scrollbar. You can use CSS to style the scrollbar for webkit-based browsers (Chrome, Safari, Edge, etc.). The scrollbar can be customized by selecting pseudo-elements such as `::-webkit-scrollbar`, `::-webkit-scrollbar-thumb`, `::-webkit-scrollbar-track`, and others.

Here's a step-by-step guide on how to customize the scrollbar in a React component:

### Step 1: Create a React Component

You can apply custom styles to your scrollbar by adding the relevant CSS styles to a component. Here's a simple React component structure:

```jsx
import React from "react";
import "./CustomScrollbar.css"; // External CSS file to style the scrollbar

const CustomScrollbarComponent = () => {
  return (
    <div className="scroll-container">
      <p>Some content...</p>
      {/* Add lots of content to make the scrollbars appear */}
      <div style={{ height: "1000px" }}>More content goes here...</div>
    </div>
  );
};

export default CustomScrollbarComponent;
```

### Step 2: Add Custom Scrollbar CSS

Now, create a `CustomScrollbar.css` file and add the styles for customizing the scrollbar.

```css
/* Scroll container style */
.scroll-container {
  width: 300px;
  height: 200px;
  overflow: auto; /* Make the content scrollable */
  padding: 10px;
  border: 1px solid #ccc;
}

/* Customizing the scrollbar */
.scroll-container::-webkit-scrollbar {
  width: 12px; /* Set the width of the scrollbar */
  height: 12px; /* Set the height of the scrollbar */
}

/* Customizing the scrollbar track */
.scroll-container::-webkit-scrollbar-track {
  background-color: #f1f1f1; /* Light background color */
  border-radius: 10px;
}

/* Customizing the scrollbar thumb (the draggable part) */
.scroll-container::-webkit-scrollbar-thumb {
  background-color: #888; /* Darker color */
  border-radius: 10px; /* Rounded corners */
}

/* When hovering over the scrollbar thumb */
.scroll-container::-webkit-scrollbar-thumb:hover {
  background-color: #555; /* Darker color when hovered */
}

/* For horizontal scrollbar */
.scroll-container::-webkit-scrollbar-horizontal {
  height: 10px;
}

/* For vertical scrollbar */
.scroll-container::-webkit-scrollbar-vertical {
  width: 10px;
}
```

### Step 3: Apply the Styles to the Component

The `CustomScrollbar.css` file is already linked to your component, so the styles will automatically be applied to the `scroll-container` div.

### Step 4: Final Result

When you render the component, the scrollbars should have a custom look, with specific width, color, and hover effects based on the CSS properties you set.

### Example Breakdown

- **`::-webkit-scrollbar`**: Targets the entire scrollbar (both vertical and horizontal).
- **`::-webkit-scrollbar-track`**: Styles the track (the part the thumb moves along).
- **`::-webkit-scrollbar-thumb`**: Styles the thumb (the draggable part of the scrollbar).
- **`::-webkit-scrollbar-thumb:hover`**: Styles the thumb when hovered, providing a visual cue that the scrollbar is interactive.
- **`::-webkit-scrollbar-vertical` & `::-webkit-scrollbar-horizontal`**: Optionally, these pseudo-elements target the vertical and horizontal scrollbars specifically.

### Notes

- **Cross-browser compatibility**: This method only works in WebKit-based browsers like Chrome, Safari, and newer versions of Edge. Firefox uses a different approach, but you can still apply custom styles to it using `scrollbar-width` and `scrollbar-color`.
- **Non-WebKit browsers**: Custom scrollbar styles are not supported in older versions of Internet Explorer and some other browsers, so it's important to check compatibility for your target audience.

### Example for Firefox

If you want to target Firefox as well, you can add the following:

```css
/* For Firefox */
.scroll-container {
  scrollbar-width: thin; /* Options: auto, thin, or none */
  scrollbar-color: #888 #f1f1f1; /* thumb color and track color */
}
```

This will style the scrollbar similarly in Firefox.

With these steps, you can customize the scrollbar in your React components to enhance the user experience with tailored visual styles.

# **Custom Scrollbar Component in React — technical review**

Your implementation is a good starting point. **Scrollbar customization is primarily a CSS responsibility, not a React responsibility.** React only provides the scrollable container; CSS controls its appearance.

There are a few corrections worth making for a senior React interview:

1. `::-webkit-scrollbar-vertical` and `::-webkit-scrollbar-horizontal` are not the standard pseudo-elements to target. Use `:vertical` and `:horizontal` pseudo-classes with `::-webkit-scrollbar`.
2. Chrome, Safari, and Edge support the WebKit scrollbar pseudo-elements, but Firefox uses `scrollbar-width` and `scrollbar-color`.
3. Modern CSS also provides standardized scrollbar properties, although they offer less styling control.
4. Avoid `scrollbar-width: none` for ordinary content because it can make scrolling difficult to discover.

## **1. Corrected React implementation**

**CustomScrollbarComponent.jsx**

```javascript
import React from "react";
import "./CustomScrollbar.css";

function CustomScrollbarComponent() {
  return (
    <div
      className="scroll-container"
      role="region"
      aria-label="Scrollable content"
      tabIndex={0}
    >
      {Array.from({ length: 30 }, (_, index) => (
        <p key={index}>
          Scrollable content item {index + 1}
        </p>
      ))}
    </div>
  );
}

export default CustomScrollbarComponent;
```

`tabIndex={0}` makes the region keyboard-focusable, allowing keyboard users to scroll it.

## **2. Improved cross-browser CSS**

**CustomScrollbar.css**

```css
.scroll-container {
  width: 300px;
  height: 200px;

  overflow: auto;
  padding: 10px;

  border: 1px solid #ccc;
  border-radius: 8px;

  /* Firefox and browsers supporting standard properties */
  scrollbar-width: thin;
  scrollbar-color: #888 #f1f1f1;

  /* Avoid layout shifting when scrollbar appears */
  scrollbar-gutter: stable;
}

/* Chrome, Edge, Safari */
.scroll-container::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

.scroll-container::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

.scroll-container::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 10px;
  border: 2px solid #f1f1f1;
}

.scroll-container::-webkit-scrollbar-thumb:hover {
  background: #555;
}

/* Horizontal scrollbar */
.scroll-container::-webkit-scrollbar:horizontal {
  height: 10px;
}

/* Vertical scrollbar */
.scroll-container::-webkit-scrollbar:vertical {
  width: 10px;
}
```

**Important:** When supported browsers receive non-default `scrollbar-width` or `scrollbar-color`, those standardized properties can override styling through `::-webkit-scrollbar` pseudo-elements. If you need detailed Chromium/WebKit styling, avoid setting those standardized properties to non-default values in the same rule.

## **3. Important CSS scrollbar selectors**

`::-webkit-scrollbar`

Controls the overall scrollbar dimensions.

`::-webkit-scrollbar-track`

Controls the track behind the draggable thumb.

`::-webkit-scrollbar-thumb`

Controls the draggable part of the scrollbar.

| Property                    | Browser support / purpose                 |
| --------------------------- | ----------------------------------------- |
| `scrollbar-width`           | Standard property; `auto`, `thin`, `none` |
| `scrollbar-color`           | Standard property; thumb and track colors |
| `::-webkit-scrollbar`       | Chromium and WebKit scrollbar styling     |
| `::-webkit-scrollbar-thumb` | Draggable thumb                           |
| `::-webkit-scrollbar-track` | Scrollbar track                           |
| `scrollbar-gutter`          | Reserves space for scrollbars             |

## **4. Senior-level interview questions**

Here are 10 practical questions based on this implementation.

1. What is the difference between `overflow: auto`, `scroll`, and `hidden`?
2. Why does `::-webkit-scrollbar` not work in Firefox?
3. How would you create a custom scrollbar for a large data table?
4. How would you implement infinite scrolling using a scrollbar?
5. How would you prevent layout shifts when a scrollbar appears?
6. What is the difference between `scrollbar-width: none` and `overflow: hidden`?
7. How would you synchronize two scrollable containers?
8. How would you implement a custom scrollbar using React state and `onScroll`?
9. How would you make a custom scrollbar accessible for keyboard and screen-reader users?
10. How would you optimize scroll event handling in a component rendering thousands of records?

## **5. Important senior-level distinction**

There are two different implementation approaches:

| Native scrollbar styling                        | Fully custom scrollbar                                     |
| ----------------------------------------------- | ---------------------------------------------------------- |
| CSS pseudo-elements and standard CSS properties | React state, event handlers and custom elements            |
| Browser manages scrolling                       | Developer manages thumb positioning and interactions       |
| Better native accessibility                     | Requires careful keyboard and accessibility implementation |
| Less JavaScript                                 | More implementation complexity                             |
| Recommended for most applications               | Useful for specialized UI requirements                     |

**Interview takeaway:** Prefer styling the native scrollbar unless the design genuinely requires custom behavior. Native scrolling provides browser-managed performance, accessibility, touch support, and keyboard interaction.

# **Custom Scrollbar in React: 10 senior-level interview answers**

These questions cover CSS overflow behavior, browser compatibility, scroll synchronization, accessibility, infinite scrolling, and performance optimization.

## **1. What is the difference between&#x20;**`overflow: auto`**,&#x20;**`scroll`**, and&#x20;**`hidden`**?**

All three control how content behaves when it exceeds its container.

| Property           | Behavior                               | Scrollbar                                                          |
| ------------------ | -------------------------------------- | ------------------------------------------------------------------ |
| `overflow: auto`   | Shows scrolling when content overflows | Appears when needed                                                |
| `overflow: scroll` | Enables scrolling even if content fits | Usually always shown or reserves scrollbar space                   |
| `overflow: hidden` | Clips overflowing content              | No visible scrollbar; programmatic scrolling may still be possible |

**Example:**

```css
.container-auto {
  overflow: auto;
}

.container-scroll {
  overflow: scroll;
}

.container-hidden {
  overflow: hidden;
}
```

**Real-world scenarios:**

- `auto`: Product listing, dashboard table, chat history.
- `scroll`: A fixed-size panel where a scrollbar should always be available.
- `hidden`: Image cropping, decorative containers, controlled carousels.

**Interview answer:** `auto` scrolls only when necessary, `scroll` enables scrolling regardless of overflow, and `hidden` clips content without displaying scrollbars.

## **2. Why does&#x20;**`::-webkit-scrollbar`**&#x20;not work in Firefox?**

`::-webkit-scrollbar` is a non-standard, WebKit-originated scrollbar styling pseudo-element family. Firefox uses standard scrollbar properties instead.

Use both approaches:

```css
.scroll-container {
  overflow: auto;

  /* Firefox */
  scrollbar-width: thin;
  scrollbar-color: #888 #f1f1f1;
}

/* Chromium and Safari */
.scroll-container::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

.scroll-container::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.scroll-container::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 8px;
}
```

Important distinction:

- `scrollbar-width` controls scrollbar thickness.
- `scrollbar-color` controls thumb and track colors.
- `::-webkit-scrollbar` provides more detailed styling in supporting browsers.

**Interview answer:** Firefox implements standardized scrollbar styling, while `::-webkit-scrollbar` is a browser-specific pseudo-element. Cross-browser solutions should use standard properties with WebKit-specific enhancements.

## **3. How would you create a custom scrollbar for a large data table?**

For a large table, I would prefer the browser's native scrollbar with custom CSS rather than building a completely custom scrolling mechanism.

**Example:**

```javascript
function DataTable({ records }) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          {records.map((record) => (
            <tr key={record.id}>
              <td>{record.id}</td>
              <td>{record.name}</td>
              <td>{record.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

```css
.table-scroll {
  height: 400px;
  overflow: auto;
  scrollbar-width: thin;
  scrollbar-color: #888 #eee;
}

.table-scroll thead {
  position: sticky;
  top: 0;
  z-index: 2;
  background: white;
}

.table-scroll th,
.table-scroll td {
  padding: 12px;
  white-space: nowrap;
}

.table-scroll::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

.table-scroll::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 8px;
}
```

**Senior-level optimization:**

If the table contains tens of thousands of rows:

1. Use row virtualization.
2. Render only visible rows and a small overscan range.
3. Keep the table header sticky.
4. Avoid unnecessary component re-renders.
5. Consider server-side pagination or filtering.

Libraries such as TanStack Virtual can help with virtualization.

**Interview answer:** I would use native scrolling, CSS scrollbar styling, sticky headers, and row virtualization for large datasets. I would avoid rendering thousands of DOM rows simultaneously.

## **4. How would you implement infinite scrolling using a scrollbar?**

I would use the `IntersectionObserver` API rather than continuously calculating scroll position with `onScroll`.

The observer detects when a sentinel element near the bottom of the list becomes visible.

**React example:**

```javascript
import { useEffect, useRef, useState } from "react";

function InfiniteList() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const observerRef = useRef(null);

  useEffect(() => {
    if (loading || !hasMore) return;

    const controller = new AbortController();

    async function loadItems() {
      setLoading(true);

      try {
        const response = await fetch(
          `/api/items?page=${page}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch items");
        }

        const data = await response.json();

        setItems((prev) => [...prev, ...data.items]);
        setHasMore(data.hasMore);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadItems();

    return () => controller.abort();
  }, [page]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !loading && hasMore) {
          setPage((prev) => prev + 1);
        }
      },
      { rootMargin: "200px" }
    );

    const target = observerRef.current;

    if (target) observer.observe(target);

    return () => observer.disconnect();
  }, [loading, hasMore]);

  return (
    <div>
      {items.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}

      {hasMore && <div ref={observerRef}>Loading more...</div>}
      {loading && <p>Fetching records...</p>}
    </div>
  );
}
```

**How it works:**

1. Initially fetch page 1.
2. Display the returned records.
3. Observe the bottom sentinel.
4. When the sentinel approaches the viewport, request the next page.
5. Append the new records.
6. Stop fetching when `hasMore` becomes false.

**Important production considerations:**

- Prevent duplicate page requests.
- Handle failed requests and provide a retry button.
- Reset pagination when filters change.
- Prevent duplicate records.
- Handle stale responses when the query changes.
- Avoid relying on an unstable observer callback.

For production applications, TanStack Query's `useInfiniteQuery` is a strong option.

**Interview answer:** I prefer IntersectionObserver because it avoids continuously processing scroll events and provides an efficient way to detect when more data should load.

## **5. How would you prevent layout shifts when a scrollbar appears?**

When a scrollbar appears, it can reduce the available content width and cause layout shifts.

Use:

```css
.scroll-container {
  overflow-y: auto;
  scrollbar-gutter: stable;
}
```

This reserves space for the scrollbar gutter even when scrolling is not currently necessary.

For both sides:

```css
.scroll-container {
  scrollbar-gutter: stable both-edges;
}
```

**Alternative:**

```css
.scroll-container {
  overflow-y: scroll;
}
```

This can reserve scrollbar space on platforms with traditional scrollbars, but overlay-scrollbar platforms may not reserve space.

**Real-world scenario:** A dashboard displays a short list initially. After an API request, hundreds of rows appear. Reserving scrollbar space helps prevent surrounding content from shifting horizontally.

**Interview answer:** I use `scrollbar-gutter: stable` to reserve scrollbar space and reduce layout shifts when content starts overflowing.

## **6. What is the difference between&#x20;**`scrollbar-width: none`**&#x20;and&#x20;**`overflow: hidden`**?**

These properties solve different problems.

| `scrollbar-width: none`                        | `overflow: hidden`                                         |
| ---------------------------------------------- | ---------------------------------------------------------- |
| Hides the scrollbar                            | Clips overflowing content                                  |
| Keeps the element scrollable                   | Prevents ordinary user scrolling                           |
| Content can still be scrolled programmatically | Programmatic scrolling can still be possible in some cases |
| Standard scrollbar styling property            | Overflow behavior property                                 |

**Example:**

```css
/* Hide scrollbar but retain scrolling */
.scroll-container {
  overflow: auto;
  scrollbar-width: none;
}

.scroll-container::-webkit-scrollbar {
  display: none;
}
```

Compare:

```css
/* Hide overflowing content */
.scroll-container {
  overflow: hidden;
}
```

**Real-world scenario:** A horizontally scrolling carousel might hide its scrollbar while still allowing scrolling through touch gestures or buttons. `overflow: hidden` instead clips content and changes how users can interact with it.

**Accessibility warning:** Hiding a scrollbar can make scrolling less discoverable. Keep alternative scrolling methods available.

**Interview answer:** `scrollbar-width: none` hides the scrollbar without disabling scrolling, whereas `overflow: hidden` clips content and removes normal user scrolling access.

## **7. How would you synchronize two scrollable containers?**

For example, imagine an application with two panels:

- Left panel: original data.
- Right panel: comparison data.

When the user scrolls one panel, the other should scroll to the corresponding position.

**React implementation:**

```javascript
import { useRef } from "react";

function SynchronizedScroll() {
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  const activeRef = useRef(null);
  const frameRef = useRef(null);

  const syncScroll = (source, target) => {
    if (activeRef.current === target) return;

    activeRef.current = source;

    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
    }

    frameRef.current = requestAnimationFrame(() => {
      const sourceElement = source.current;
      const targetElement = target.current;

      if (!sourceElement || !targetElement) return;

      const sourceMax =
        sourceElement.scrollHeight - sourceElement.clientHeight;

      const targetMax =
        targetElement.scrollHeight - targetElement.clientHeight;

      const progress =
        sourceMax > 0
          ? sourceElement.scrollTop / sourceMax
          : 0;

      targetElement.scrollTop = progress * targetMax;

      activeRef.current = null;
      frameRef.current = null;
    });
  };

  return (
    <div className="panels">
      <div
        ref={leftRef}
        className="panel"
        onScroll={() => syncScroll(leftRef, rightRef)}
      >
        Left panel content...
      </div>

      <div
        ref={rightRef}
        className="panel"
        onScroll={() => syncScroll(rightRef, leftRef)}
      >
        Right panel content...
      </div>
    </div>
  );
}
```

```css
.panels {
  display: flex;
  gap: 16px;
}

.panel {
  height: 300px;
  width: 50%;
  overflow-y: auto;
}
```

**How it works:**

1. User scrolls the left panel.
2. Calculate its scroll progress as a percentage.
3. Apply the same percentage to the right panel.
4. Use `requestAnimationFrame` to schedule synchronization.
5. Prevent unnecessary feedback loops.

**Why use proportional synchronization?**

Suppose the left panel has 1,000 pixels of scrollable content and the right panel has 2,000 pixels. Copying `scrollTop` directly would not synchronize their relative positions.

Instead:

\\[ progress = \frac{scrollTop}{scrollHeight-clientHeight} \\]

Then:

\\[ targetScrollTop = progress \times targetMaxScroll \\]

**Interview answer:** I use refs to access both scroll containers, synchronize their relative scroll progress, and use `requestAnimationFrame` to avoid unnecessary work during scrolling.

## **8. How would you implement a custom scrollbar using React state and&#x20;**`onScroll`**?**

The idea is to keep the actual content container scrollable but hide its native scrollbar. React tracks the scroll position and updates a custom thumb.

**React implementation:**

```javascript
import { useRef, useState } from "react";

function CustomScrollbar() {
  const containerRef = useRef(null);

  const [scrollInfo, setScrollInfo] = useState({
    scrollTop: 0,
    scrollHeight: 0,
    clientHeight: 0,
  });

  const handleScroll = () => {
    const element = containerRef.current;

    if (!element) return;

    setScrollInfo({
      scrollTop: element.scrollTop,
      scrollHeight: element.scrollHeight,
      clientHeight: element.clientHeight,
    });
  };

  const {
    scrollTop,
    scrollHeight,
    clientHeight,
  } = scrollInfo;

  const maxScroll = Math.max(0, scrollHeight - clientHeight);

  const thumbHeight =
    scrollHeight > 0
      ? Math.max(20, (clientHeight / scrollHeight) * clientHeight)
      : clientHeight;

  const thumbPosition =
    maxScroll > 0
      ? (scrollTop / maxScroll) * (clientHeight - thumbHeight)
      : 0;

  return (
    <div className="scroll-wrapper">
      <div
        ref={containerRef}
        className="content"
        onScroll={handleScroll}
      >
        {Array.from({ length: 100 }, (_, index) => (
          <div className="item" key={index}>
            Record {index + 1}
          </div>
        ))}
      </div>

      <div className="custom-track" aria-hidden="true">
        <div
          className="custom-thumb"
          style={{
            height: `${thumbHeight}px`,
            transform: `translateY(${thumbPosition}px)`,
          }}
        />
      </div>
    </div>
  );
}
```

**CSS:**

```css
.scroll-wrapper {
  position: relative;
  height: 300px;
  display: flex;
}

.content {
  flex: 1;
  overflow-y: auto;
  scrollbar-width: none;
}

.content::-webkit-scrollbar {
  display: none;
}

.item {
  padding: 12px;
  border-bottom: 1px solid #ddd;
}

.custom-track {
  width: 8px;
  background: #eee;
  position: relative;
}

.custom-thumb {
  position: absolute;
  width: 8px;
  top: 0;
  left: 0;
  background: #888;
  border-radius: 8px;
}
```

**How it works:**

1. `onScroll` detects changes in the content's scroll position.
2. React stores the scroll metrics.
3. Calculate the thumb height based on the visible content ratio.
4. Calculate thumb position based on the current scroll position.
5. Update the thumb using CSS transforms.

This example demonstrates a visual scrollbar indicator. A fully interactive custom scrollbar also needs pointer dragging, track clicking, keyboard interaction, resizing support, and accessibility semantics.

**Interview answer:** I use `onScroll` to track the scroll position and calculate the thumb's size and position. For production, I would also handle pointer interaction, keyboard accessibility, and resize events.

## **9. How would you make a custom scrollbar accessible for keyboard and screen-reader users?**

A custom scrollbar must support more than mouse dragging.

I would first consider keeping the native scrollbar because browsers already provide keyboard and accessibility behavior.

If a fully custom scrollbar is necessary, it should support:

| Requirement         | Implementation                 |
| ------------------- | ------------------------------ |
| Keyboard focus      | `tabIndex={0}`                 |
| Screen-reader role  | `role="scrollbar"`             |
| Accessible name     | `aria-label`                   |
| Controlled element  | `aria-controls`                |
| Current position    | `aria-valuenow`                |
| Minimum position    | `aria-valuemin`                |
| Maximum position    | `aria-valuemax`                |
| Keyboard navigation | Arrow, Page Up/Down, Home, End |

**Example:**

```javascript
function AccessibleScrollbar({ containerRef, scrollTop, maxScroll }) {
  const handleKeyDown = (event) => {
    const element = containerRef.current;
    if (!element) return;

    switch (event.key) {
      case "ArrowDown":
        element.scrollTop += 40;
        break;

      case "ArrowUp":
        element.scrollTop -= 40;
        break;

      case "PageDown":
        element.scrollTop += element.clientHeight;
        break;

      case "PageUp":
        element.scrollTop -= element.clientHeight;
        break;

      case "Home":
        element.scrollTop = 0;
        break;

      case "End":
        element.scrollTop = maxScroll;
        break;

      default:
        return;
    }

    event.preventDefault();
  };

  return (
    <div
      role="scrollbar"
      tabIndex={0}
      aria-label="Content scrollbar"
      aria-controls="scroll-content"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={maxScroll}
      aria-valuenow={Math.min(scrollTop, maxScroll)}
      onKeyDown={handleKeyDown}
    >
      Scroll controls
    </div>
  );
}
```

The content container should also have a meaningful accessible structure:

```javascript
<div
  id="scroll-content"
  tabIndex={0}
  role="region"
  aria-label="Records"
>
  {/* Scrollable content */}
</div>
```

**Additional considerations:**

- Provide a visible focus indicator.
- Ensure sufficient contrast.
- Support pointer and touch interactions.
- Keep the scroll position synchronized with the accessibility value.
- Don't use `aria-hidden` on the actual scrollable content.
- Avoid announcing every tiny scroll movement unnecessarily.

**Interview answer:** I would prefer native scrolling for accessibility. If implementing a custom scrollbar, I would provide keyboard controls, appropriate ARIA attributes, focus indicators, and screen-reader support.

## **10. How would you optimize scroll event handling in a component rendering thousands of records?**

This is an important performance question for senior React developers.

A scroll event can fire frequently. Updating React state on every event may cause unnecessary rendering.

I would use the following techniques.

### **A. Use&#x20;**`requestAnimationFrame`

Schedule scroll-related UI updates at most once per animation frame.

```javascript
import { useEffect, useRef, useState } from "react";

function ScrollComponent() {
  const containerRef = useRef(null);
  const frameRef = useRef(null);

  const [scrollTop, setScrollTop] = useState(0);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const handleScroll = () => {
      if (frameRef.current !== null) return;

      frameRef.current = requestAnimationFrame(() => {
        setScrollTop(element.scrollTop);
        frameRef.current = null;
      });
    };

    element.addEventListener("scroll", handleScroll);

    return () => {
      element.removeEventListener("scroll", handleScroll);

      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <div>
      <p>Scroll position: {scrollTop}</p>

      <div ref={containerRef} className="scroll-container">
        {/* Large content */}
      </div>
    </div>
  );
}
```

### **B. Use virtualization**

Instead of rendering 10,000 records, render only the visible records.

**Without virtualization**

DOM row 1

DOM row 2

DOM row 3

DOM row 4

DOM row 5

DOM row 6

DOM row 7

DOM row 8

Illustrative rows from a much larger rendered list.

**With virtualization**

Top spacer

Visible row 1

Visible row 2

Visible row 3

Visible row 4

Bottom spacer

Only visible rows and a small overscan region are mounted.

Libraries:

- TanStack Virtual — flexible virtualization.
- react-window — lightweight list and grid virtualization.

### **C. Avoid unnecessary state updates**

Don't store values in React state if they don't affect the UI.

Use refs for values that do not need to trigger rendering:

```javascript
const previousScrollTop = useRef(0);

const handleScroll = (event) => {
  previousScrollTop.current = event.currentTarget.scrollTop;
};
```

### **D. Use CSS transforms**

For moving visual elements, prefer transforms instead of repeatedly changing layout properties such as `top`, `left`, or `height`, where appropriate.

```css
.custom-thumb {
  transform: translateY(100px);
}
```

### **E. Avoid expensive calculations**

Don't filter, sort, or transform thousands of records on every scroll event.

Instead:

- Memoize expensive calculations where appropriate.
- Keep scroll-related state localized.
- Use stable component props.
- Avoid unnecessary Context updates.
- Use virtualization to reduce DOM work.

### **F. Use IntersectionObserver for visibility detection**

If you only need to know whether an element is visible, use `IntersectionObserver` instead of continuously checking scroll position.

**Interview answer:** I would optimize scroll performance using `requestAnimationFrame`, virtualization, refs for non-rendering values, localized state, and IntersectionObserver where appropriate.

## **Final senior React interview revision**

| #   | Question                     | Main concept                          |
| --- | ---------------------------- | ------------------------------------- |
| 1   | Overflow properties          | CSS overflow behavior                 |
| 2   | WebKit vs Firefox            | Browser compatibility                 |
| 3   | Large data table             | Sticky headers and virtualization     |
| 4   | Infinite scrolling           | IntersectionObserver                  |
| 5   | Layout shifts                | `scrollbar-gutter: stable`            |
| 6   | Hidden scrollbar vs overflow | Visibility vs scrolling behavior      |
| 7   | Synchronize containers       | Refs and proportional scroll position |
| 8   | Custom React scrollbar       | State and `onScroll`                  |
| 9   | Accessibility                | ARIA and keyboard support             |
| 10  | Scroll performance           | RAF and virtualization                |

**Important senior-level point:** A custom scrollbar is primarily a UI enhancement. Whenever possible, preserve native scrolling and accessibility rather than rebuilding browser functionality unnecessarily.
