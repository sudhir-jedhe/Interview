For a **Senior React / JavaScript interview (10+ years)**, DOM questions are very common.

# Top DOM Interview Questions

***

# 1. What is DOM?

<details><summary>Show Answer</summary>


DOM stands for:

```text
Document Object Model
```

Browser converts HTML into a tree-like structure.

HTML:

DOM Tree:

```text
Document
  |
 html
  |
 body
  |
 h1
```

DOM allows JavaScript to:

```text
✅ Read HTML
✅ Modify HTML
✅ Add Elements
✅ Remove Elements
✅ Handle Events
```

***


</details>

# 2. Difference Between HTML and DOM?

### HTML

Static markup.

### DOM

```javascript
document.querySelector("h1")
```

Live representation of HTML.

***

# 3. How to Select Elements?

### By ID

```javascript
document.getElementById("title");
```

***

### By Class

```javascript
document.getElementsByClassName(
  "card"
);
```

***

### Query Selector

```javascript
document.querySelector(".card");
```

***

### Multiple Elements

```javascript
document.querySelectorAll(".card");
```

***

# 4. Difference

```javascript
querySelector()
```

Returns:

```text
First Match
```

***

```javascript
querySelectorAll()
```

Returns:

```text
NodeList
```

***

# 5. Create Element

```javascript
const div =
  document.createElement("div");

div.textContent =
  "Hello";

document.body.appendChild(div);
```

***

# 6. Remove Element

```javascript
const element =
  document.getElementById(
    "box"
  );

element.remove();
```

***

# 7. innerHTML vs innerText vs textContent

### innerHTML

```javascript
element.innerHTML =
  "<h1>Hello</h1>";
```

Parses HTML.

***

### innerText

```javascript
element.innerText =
  "<h1>Hello</h1>";
```

Output:

```text
<h1>Hello</h1>
```

Respects CSS and hidden elements.

***

### textContent

```javascript
element.textContent =
  "<h1>Hello</h1>";
```

Faster.

Returns all text.

***

# Interview Question

Which is fastest?

```text
textContent ✅
```

***

# 8. Event Bubbling

```javascript
parent.addEventListener(
  "click",
  () =>
    console.log("parent")
);

child.addEventListener(
  "click",
  () =>
    console.log("child")
);
```

Output:

```text
child
parent
```

Event travels upward.

***

# 9. Stop Event Bubbling

```javascript
button.addEventListener(
  "click",
  event => {

    event.stopPropagation();

  }
);
```

***

# 10. Event Capturing

```javascript
parent.addEventListener(
  "click",
  handler,
  true
);
```

Output:

```text
parent
child
```

Direction:

```text
Top → Bottom
```

***

# 11. Event Delegation

### Most Asked Interview Question

Instead of:

```javascript
100 buttons
100 listeners
```

Use:

```javascript
1 listener
```

```javascript
list.addEventListener(
  "click",
  event => {

    if (
      event.target.tagName ===
      "LI"
    ) {
      console.log(
        event.target.innerText
      );
    }

  }
);
```

Benefits:

```text
✅ Better Performance
✅ Less Memory
✅ Dynamic Elements
```

***

# 12. Difference Between Event Bubbling and Capturing

### Bubbling

```text
Child → Parent
```

### Capturing

```text
Parent → Child
```

***

# 13. How Does React Handle Events?

React uses:

```text
Synthetic Events
```

Example:

```jsx
<button
  onClick={handleClick}
>
  Click
</button>
```

React doesn't attach listener to every node.

Uses:

```text
Event Delegation
```

behind the scenes.

***

# 14. Reflow vs Repaint

### Repaint

```text
Color Change
```

```javascript
div.style.color =
  "red";
```

Visual update only.

***

### Reflow

```text
Layout Change
```

```javascript
div.style.width =
  "500px";
```

Browser recalculates layout.

Expensive.

***

# 15. What Causes Reflow?

```text
width
height
margin
padding
position
font-size
```

changes.

***

# 16. Difference Between

```javascript
event.target
```

and

```javascript
event.currentTarget
```

### target

Actual clicked element.

### currentTarget

Element where listener attached.

```text
Click LI

target = LI

currentTarget = UL
```

***

# 17. Document Fragment

### Interview Favourite

```javascript
const fragment =
  document.createDocumentFragment();

for(let i=0;i<1000;i++){

  const li =
    document.createElement("li");

  fragment.appendChild(li);
}

list.appendChild(fragment);
```

Benefits:

```text
✅ Fewer Reflows
✅ Better Performance
```

***

# 18. What is Virtual DOM?

### Browser DOM

```text
Real DOM
```

Updating:

```text
Expensive
```

***

### React DOM

```text
Virtual DOM
```

Process:

```text
State Change
    ↓
Virtual DOM
    ↓
Diffing
    ↓
Update Only Changed Nodes
```

***

# 19. Difference Between Virtual DOM and Real DOM

| Real DOM           | Virtual DOM      |
| ------------------ | ---------------- |
| Slow               | Fast             |
| Direct Update      | Diffing          |
| Browser Controlled | React Controlled |
| Reflow Expensive   | Optimized        |

***

# 20. Most Common Senior React DOM Questions

### Explain Event Delegation

### Explain Event Bubbling

### Explain Reflow and Repaint

### Explain Virtual DOM

### Difference Between

```javascript
innerHTML
innerText
textContent
```

### Explain

```javascript
event.target
event.currentTarget
```

### How React Handles DOM Updates?

```text
Virtual DOM
Diffing
Reconciliation
```

# Senior React Interview Answer

> The DOM is a tree representation of an HTML document that allows JavaScript to dynamically manipulate elements, attributes, styles, and events. Important interview topics include DOM traversal, event bubbling and capturing, event delegation, reflow versus repaint, document fragments, and the differences between the Real DOM and React's Virtual DOM. React improves DOM performance through reconciliation and selective updates rather than direct DOM manipulation.

# Difference Between Reflow and Repaint

This is one of the **most frequently asked JavaScript/React browser performance interview questions**.

***

# Browser Rendering Pipeline

```text
HTML
 ↓
DOM Tree
 ↓
CSSOM Tree
 ↓
Render Tree
 ↓
Layout (Reflow)
 ↓
Paint (Repaint)
 ↓
Composite
```

***

# 1. Reflow (Layout)

### Definition

Reflow occurs when the browser must **recalculate the layout and position** of elements.

The browser needs to determine:

```text
Width
Height
Position
Margins
Padding
```

***

## Example

```javascript
div.style.width = "500px";
```

Browser:

```text
Width Changed
      ↓
Recalculate Layout
      ↓
Repaint
```

***

## Properties That Cause Reflow

```javascript
width
height
padding
margin
border
font-size
display
position
top
left
right
bottom
```

Example:

```javascript
element.style.height =
  "300px";
```

Triggers:

```text
Reflow ✅
Repaint ✅
```

***

# 2. Repaint

### Definition

Repaint occurs when only the **appearance** changes.

No layout calculation required.

```text
Color
Background
Visibility
Outline
```

changes.

***

## Example

```javascript
div.style.color = "red";
```

Browser:

```text
Change color
      ↓
Paint again
```

No layout recalculation.

***

## Properties That Cause Repaint

```javascript
color
background-color
visibility
outline
```

Example:

```javascript
element.style.backgroundColor =
  "blue";
```

Triggers:

```text
Reflow ❌
Repaint ✅
```

***

# Visual Example

## Repaint

```javascript
div.style.color = "red";
```

Before:

```text
Hello
```

After:

```text
Hello (red)
```

Position unchanged.

***

## Reflow

```javascript
div.style.width = "500px";
```

Before:

```text
[Box]
```

After:

```text
[         Wider Box         ]
```

Layout changed.

***

# Which is More Expensive?

```text
Reflow > Repaint
```

Because:

```text
Reflow
 ↓
Layout Calculation
 ↓
Paint

Repaint
 ↓
Paint Only
```

***

# React Interview Scenario

## Bad Example

```javascript
for(let i=0;i<1000;i++){

  element.style.width =
    `${i}px`;
}
```

Problem:

```text
1000 Reflows
```

Very expensive.

***

## Better

```javascript
element.style.cssText =
  "width:500px;height:300px";
```

Single layout update.

***

# Avoiding Reflow

## Use CSS Transforms

Instead of:

```javascript
element.style.left =
  "100px";
```

Use:

```javascript
element.style.transform =
  "translateX(100px)";
```

Benefits:

```text
Fewer Layout Calculations
Better Performance
GPU Optimisation
```

***

# React Example

### Bad

```jsx
setState({
  width: width + 1
});
```

repeated rapidly during:

```text
scroll
mousemove
resize
```

can cause many reflows.

***

### Better

Use:

```text
Throttling
Debouncing
requestAnimationFrame
```

***

# Interview Comparison

| Feature              | Reflow | Repaint |
| -------------------- | ------ | ------- |
| Layout Recalculation | ✅      | ❌       |
| Position Changed     | ✅      | ❌       |
| Width/Height Changed | ✅      | ❌       |
| Colour Changed       | ❌      | ✅       |
| More Expensive       | ✅      | ❌       |
| Triggers Paint       | ✅      | ✅       |

***

# Common Interview Questions

### What causes Reflow?

```text
Width
Height
Margin
Padding
Position
Font Size
Display Changes
```

***

### What causes Repaint?

```text
Color
Background
Visibility
Outline
```

***

### Which is more expensive?

✅ **Reflow**

Because:

```text
Layout Calculation
+
Paint
```

***

### Does Reflow cause Repaint?

✅ Yes

```text
Reflow
 ↓
Repaint
```

***

### Does Repaint cause Reflow?

❌ No

```text
Color Change
 ↓
Paint Only
```

***

# Senior React Interview Answer

> **Reflow (Layout)** happens when the browser recalculates the size, position, or geometry of elements due to changes such as width, height, margin, padding, or positioning. **Repaint** happens when only visual styles such as colour or background change without affecting layout. Reflow is more expensive because it triggers layout calculations and then repainting, whereas repaint only updates the visual appearance. In React applications, minimising unnecessary reflows through batching updates, throttling high-frequency events, and using CSS transforms can significantly improve rendering performance.

# 1. How Does React Handle DOM Events?

This is a **very common Senior React interview question**.

## Traditional DOM Event Handling

```javascript
const button =
  document.getElementById("btn");

button.addEventListener(
  "click",
  () => {
    console.log("Clicked");
  }
);
```

Every DOM element gets its own event listener.

***

## React Event Handling

```jsx
function App() {

  const handleClick = () => {
    console.log("Clicked");
  };

  return (
    <button onClick={handleClick}>
      Click
    </button>
  );
}
```

React does not attach listeners to every element individually.

***

# React Uses Event Delegation

Instead of:

```text
100 Buttons
↓
100 Event Listeners
```

React uses:

```text
1 Listener
↓
Root Container
```

Then React determines:

```text
Which Component Triggered Event
```

This improves:

```text
✅ Memory Usage
✅ Performance
✅ Event Management
```

***

# Synthetic Events

React wraps native browser events inside:

```text
SyntheticEvent
```

Example:

```jsx
function handleClick(event) {

  console.log(event);

}
```

React gives:

```javascript
SyntheticEvent
```

Benefits:

```text
✅ Cross Browser Compatibility
✅ Same API Everywhere
✅ Consistent Behavior
```

***

# Event Bubbling in React

```jsx
<div
  onClick={() =>
    console.log("Parent")
  }
>
  <button
    onClick={() =>
      console.log("Child")
    }
  >
    Click
  </button>
</div>
```

Output:

```text
Child
Parent
```

React follows:

```text
Event Bubbling
```

***

# Stop Propagation

```jsx
function handleClick(e) {

  e.stopPropagation();

}
```

***

# React Event Lifecycle

```text
Click
 ↓
Browser Event
 ↓
Synthetic Event
 ↓
React Event System
 ↓
Component Handler
```

***

# 2. Optimising Reflow & Repaint in React

First understand:

***

## Reflow (Layout)

Browser recalculates:

```text
Width
Height
Position
Layout
```

Expensive.

***

## Repaint

Visual update only.

```text
Color
Background
Border Color
```

Cheaper.

***

# Optimisation Techniques

***

## 1. Use CSS Transform Instead of Top/Left

### Bad

```javascript
element.style.left =
  "100px";
```

Triggers:

```text
Reflow + Repaint
```

***

### Good

```javascript
element.style.transform =
  "translateX(100px)";
```

Triggers:

```text
Repaint Only
```

GPU Optimised.

***

# 2. Batch State Updates

### Bad

```jsx
setWidth(100);
setHeight(200);
setColor("red");
```

Multiple renders.

***

### Better

```jsx
setState({
  width: 100,
  height: 200,
  color: "red"
});
```

Single render.

***

# 3. Avoid Excessive Re-renders

### Bad

```jsx
function Parent() {

  const handleClick =
    () => {};

  return (
    <Child
      onClick={handleClick}
    />
  );
}
```

New function every render.

***

### Better

```jsx
const handleClick =
  useCallback(() => {

  }, []);
```

***

# 4. Use React.memo

### Prevent Unnecessary DOM Updates

```jsx
const Child =
  React.memo(
    function Child() {

      return <div />;
    }
  );
```

If props don't change:

```text
No Re-render
```

***

# 5. Debounce Expensive Updates

### Bad

```jsx
<input
  onChange={e =>
    search(
      e.target.value
    )
  }
/>
```

100 keystrokes:

```text
100 API Calls
```

***

### Better

```jsx
const debouncedSearch =
  debounce(
    search,
    500
  );
```

***

# 6. Throttle Scroll Events

### Bad

```javascript
window.addEventListener(
  "scroll",
  handleScroll
);
```

Thousands of executions.

***

### Better

```javascript
const throttledScroll =
  throttle(
    handleScroll,
    500
  );
```

***

# 7. Virtualise Large Lists

### Bad

```jsx
10,000 rows
```

All rendered.

***

### Better

```jsx
react-window
react-virtualized
```

Only visible rows rendered.

```text
10,000 Data
↓
20 DOM Nodes
```

Huge performance gain.

***

# 8. Minimise Layout Reads

### Bad

```javascript
for(let i=0;i<100;i++){

  element.offsetWidth;

  element.style.width =
    `${i}px`;
}
```

Causes:

```text
Layout Thrashing
```

***

### Better

```javascript
const width =
  element.offsetWidth;

for(let i=0;i<100;i++){

  element.style.width =
    `${width + i}px`;
}
```

Read once.

***

# 9. Use Document Fragments

Vanilla JS example:

```javascript
const fragment =
  document.createDocumentFragment();

for(let i=0;i<1000;i++){

  const li =
    document.createElement("li");

  fragment.appendChild(li);
}

list.appendChild(fragment);
```

Reduces:

```text
Reflow Count
```

***

# Senior React Interview Answer

> React handles DOM events using a Synthetic Event system and event delegation. Instead of registering listeners on every DOM node, React attaches a small number of listeners at the root and dispatches events internally. This provides better performance and cross-browser consistency. To optimise reflow and repaint in React, minimise unnecessary renders with `React.memo`, `useCallback`, and `useMemo`, use debouncing and throttling for high-frequency events, prefer CSS transforms over layout-changing properties, virtualise large lists, and batch state updates. Reflow is more expensive than repaint because it requires layout recalculation before painting.

**********************

# `dom.md`** – DOM Interview Preparation for Senior React / JavaScript**

Your notes cover the right interview topics, especially DOM manipulation, event propagation, browser rendering, React's event system, and performance optimisation.

However, a few statements need correction to make these notes technically accurate for a senior-level interview.

The most important corrections are:

1. `innerText` and `textContent` are not interchangeable; `innerText` is layout-aware.
2. `DocumentFragment` does not guarantee fewer reflows or a measurable performance improvement in every browser.
3. React does not always use exactly one event listener on the root. Its event delegation strategy depends on the event and React version.
4. The Virtual DOM is not inherently faster than the real DOM.
5. `React.memo`, `useCallback`, and `useMemo` primarily optimise React rendering work; they do not directly prevent browser reflows.
6. CSS transforms often avoid layout recalculation, but they do not guarantee GPU acceleration or zero painting.
7. Multiple React state updates are automatically batched in modern React in many situations; the original notes' claim that three state updates necessarily cause three renders is incorrect.

Let's organise the concepts.

## **1. What is the DOM?**

DOM stands for **Document Object Model**.

It is a programming interface that represents an HTML or XML document as a tree of objects called nodes.

HTML:

```html
<!DOCTYPE html>
<html>
  <body>
    <h1>Hello World</h1>
    <p>Welcome</p>
  </body>
</html>
```

Simplified DOM tree:

```plaintext
Document
   |
   HTML
   |
   BODY
   |
   +---------+
   |         |
  H1         P
   |         |
Text      Text
```

JavaScript can use the DOM to:

- Read and modify elements.
- Change attributes and styles.
- Create and remove elements.
- Register event listeners.
- Navigate the document tree.

Example:

```javascript
const heading = document.querySelector("h1");

heading.textContent = "Welcome to React";

heading.style.color = "blue";
```

**Interview answer:** The DOM is a tree-like object representation of a document that allows JavaScript to access and manipulate the document's structure, content, styles, and events.

## **2. HTML vs DOM**

| HTML                            | DOM                                   |
| ------------------------------- | ------------------------------------- |
| Markup language                 | Programming interface                 |
| Describes document structure    | Represents document as objects        |
| Usually written in an HTML file | Created and maintained by the browser |
| Static source markup            | Can be dynamically modified           |

For example:

```html
<h1 id="title">Hello</h1>
```

JavaScript accesses its DOM representation:

```javascript
const title = document.getElementById("title");

title.textContent = "Updated";
```

The original HTML source file does not automatically change when JavaScript modifies the DOM.

## **3. DOM selection methods**

| Method                     | Returns             | Description                 |
| -------------------------- | ------------------- | --------------------------- |
| `getElementById()`         | Element or `null`   | Selects by ID               |
| `getElementsByClassName()` | Live HTMLCollection | Selects by class            |
| `getElementsByTagName()`   | Live HTMLCollection | Selects by tag              |
| `querySelector()`          | Element or `null`   | First matching CSS selector |
| `querySelectorAll()`       | Static NodeList     | All matching CSS selectors  |

Example:

```javascript
const element = document.getElementById("title");

const cards = document.getElementsByClassName("card");

const firstCard = document.querySelector(".card");

const allCards = document.querySelectorAll(".card");
```

### **Important interview question: Live vs static collections**

```javascript
const liveCollection =
  document.getElementsByClassName("item");

const staticCollection =
  document.querySelectorAll(".item");
```

If a new element with class `item` is added:

- `liveCollection` automatically reflects the change.
- `staticCollection` does not change; you must query again.

This is a commonly missed senior-level distinction.

## **4. Create, append and remove DOM elements**

```javascript
const div = document.createElement("div");

div.textContent = "Hello World";

div.className = "container";

document.body.appendChild(div);
```

Remove:

```javascript
const element = document.getElementById("box");

element?.remove();
```

Other useful methods:

```javascript
parent.append(child);
parent.prepend(child);
parent.replaceChildren(child);
parent.insertBefore(newElement, existingElement);
```

## **5. **`innerHTML`** vs **`innerText`** vs **`textContent`

This is an important interview topic.

| Property      | Parses HTML?                      | Includes hidden text?                                      | Layout-aware? |
| ------------- | --------------------------------- | ---------------------------------------------------------- | ------------- |
| `innerHTML`   | Yes                               | HTML markup dependent                                      | No            |
| `innerText`   | No, treats assigned value as text | Generally excludes non-rendered text                       | Yes           |
| `textContent` | No, treats assigned value as text | Yes, includes descendant text regardless of CSS visibility | No            |

Example:

```javascript
const element = document.createElement("div");

element.innerHTML = "<h1>Hello</h1>";
```

Creates an actual heading element.

```javascript
element.textContent = "<h1>Hello</h1>";
```

Creates a text node containing the literal characters.

### **Security interview question**

Why should you avoid inserting untrusted data using `innerHTML`?

Because it can introduce Cross-Site Scripting (XSS) vulnerabilities.

Unsafe:

```javascript
element.innerHTML = userInput;
```

Safer when displaying plain text:

```javascript
element.textContent = userInput;
```

In React, avoid rendering untrusted HTML with `dangerouslySetInnerHTML` unless it has been properly sanitised.

## **6. Event bubbling**

Event bubbling means an event propagates from the target element upward through its ancestors.

```html
<div id="parent">
  <button id="child">Click</button>
</div>
```

```javascript
const parent = document.getElementById("parent");
const child = document.getElementById("child");

parent.addEventListener("click", () => {
  console.log("Parent");
});

child.addEventListener("click", () => {
  console.log("Child");
});
```

Output:

```plaintext
Child
Parent
```

Propagation:

```plaintext
Button
  ↓
Parent DIV
  ↓
Body
  ↓
HTML
  ↓
Document
```

## **7. Event capturing**

Capturing is the phase where an event travels from the top of the DOM tree toward the target.

```javascript
parent.addEventListener(
  "click",
  () => console.log("Parent"),
  true
);

child.addEventListener(
  "click",
  () => console.log("Child"),
  true
);
```

Output:

```plaintext
Parent
Child
```

The third argument `true` enables capture mode. You can also use an options object:

```javascript
parent.addEventListener("click", handler, {
  capture: true
});
```

## **8. Event propagation methods**

| Method                       | Purpose                                                                            |
| ---------------------------- | ---------------------------------------------------------------------------------- |
| `stopPropagation()`          | Stops further propagation through the event path                                   |
| `stopImmediatePropagation()` | Stops propagation and prevents remaining listeners on the same target from running |
| `preventDefault()`           | Prevents the browser's default action, if the event is cancelable                  |

Example:

```javascript
button.addEventListener("click", event => {
  event.stopPropagation();
});
```

Important distinction:

`preventDefault()` does not stop bubbling.

For example, it can prevent a form submission without stopping the event from reaching parent elements.

## **9. Event delegation**

Event delegation means attaching an event listener to a parent element instead of attaching separate listeners to every child.

Example:

```html
<ul id="list">
  <li>React</li>
  <li>JavaScript</li>
  <li>TypeScript</li>
</ul>
```

```javascript
const list = document.getElementById("list");

list.addEventListener("click", event => {
  const item = event.target.closest("li");

  if (item && list.contains(item)) {
    console.log(item.textContent);
  }
});
```

### **Why use event delegation?**

- Fewer event listeners to manage.
- Works for dynamically added child elements.
- Simplifies event handling for large lists.
- Can reduce listener-management overhead.

**Real-world scenario:** Imagine a table containing 1,000 rows, each with an Edit button. Instead of attaching 1,000 listeners, attach one listener to the table and identify the clicked button using `event.target`.

Important: Event delegation relies on event propagation. It is not suitable for every event because some events do not bubble normally.

## **10. **`event.target`** vs **`event.currentTarget`

| `event.target`                              | `event.currentTarget`                         |
| ------------------------------------------- | --------------------------------------------- |
| Element that originally triggered the event | Element whose listener is currently executing |
| Can be a nested child                       | Is the listener's element                     |
| May differ from listener element            | Identifies the listener element               |

Example:

```html
<ul id="parent">
  <li id="child">
    <button>Click</button>
  </li>
</ul>
```

```javascript
document.getElementById("parent").addEventListener(
  "click",
  event => {
    console.log("Target:", event.target);
    console.log("Current:", event.currentTarget);
  }
);
```

If the button is clicked:

```plaintext
target        = BUTTON
currentTarget = UL
```

This distinction is particularly important when implementing event delegation.

## **11. DocumentFragment**

A `DocumentFragment` is a lightweight container for DOM nodes. It allows you to build a group of elements before inserting them into the document.

```javascript
const fragment = document.createDocumentFragment();

for (let i = 0; i < 1000; i++) {
  const li = document.createElement("li");

  li.textContent = `Item ${i}`;

  fragment.appendChild(li);
}

document.querySelector("ul").appendChild(fragment);
```

When the fragment is appended, its children are moved into the DOM. The fragment itself is not inserted.

**Important correction:** A DocumentFragment does not guarantee fewer reflows or faster execution in every browser. Its main benefit is convenient detached DOM construction and a single insertion operation.

In React applications, normally let React manage DOM creation instead of manually creating fragments and appending nodes.

# **12. Browser rendering pipeline**

This is one of the most important topics for senior React interviews.

## **Simplified browser rendering pipeline**

**1**

**HTML parsing**

Build the DOM tree.

**2**

**CSS parsing**

Build the CSSOM tree.

**3**

**Render tree**

Determine which elements participate in rendering and their styles.

**4**

**Layout**

Calculate element geometry and positions.

**5**

**Paint**

Draw visual content into paint records.

**6**

**Composite**

Combine layers to produce the displayed frame.

The pipeline is simplified: browsers can skip stages, reuse existing calculations, and perform compositing independently depending on the type of change.

## **13. Reflow vs repaint vs composite**

### **Reflow (Layout)**

Reflow is the recalculation of element geometry and layout.

Examples:

```javascript
element.style.width = "500px";
element.style.height = "300px";
element.style.display = "none";
```

These changes can require layout recalculation.

### **Repaint**

Repaint happens when visual appearance changes without requiring layout recalculation.

Examples:

```javascript
element.style.color = "red";

element.style.backgroundColor = "blue";

element.style.outlineColor = "green";
```

### **Composite**

Compositing combines layers to display the final frame.

Some changes, such as certain transforms and opacity animations, can be handled primarily by the compositor without repeating layout and paint.

Example:

```javascript
element.style.transform = "translateX(100px)";
element.style.opacity = "0.5";
```

These are typical outcomes, not absolute guarantees. Browser rendering decisions depend on the element, styles, layers and implementation.

### **Comparison**

| Operation               | Layout  | Paint           | Composite |
| ----------------------- | ------- | --------------- | --------- |
| Change width            | Usually | Usually         | Usually   |
| Change height           | Usually | Usually         | Usually   |
| Change text content     | Usually | Usually         | Usually   |
| Change background color | No      | Usually         | Usually   |
| Change opacity          | No      | Often avoidable | Yes       |
| Change transform        | No      | Often avoidable | Yes       |

**Interview correction:** It is more accurate to say that layout work is often more expensive than paint-only work, rather than claiming that reflow is always more expensive in every situation.

## **14. What is layout thrashing?**

Layout thrashing occurs when JavaScript repeatedly alternates between DOM writes and layout-dependent reads, forcing the browser to synchronously calculate layout multiple times.

Bad example:

```javascript
for (let i = 0; i < 100; i++) {
  element.style.width = `${i}px`;

  const width = element.offsetWidth;

  console.log(width);
}
```

The `offsetWidth` read may force the browser to calculate pending layout changes.

Better:

```javascript
const widths = [];

for (let i = 0; i < 100; i++) {
  widths.push(i);
}

for (const width of widths) {
  element.style.width = `${width}px`;
}

const finalWidth = element.offsetWidth;

console.log(finalWidth);
```

The second version groups writes before the read, reducing repeated forced layouts.

### **Common layout-triggering reads**

- `offsetWidth`
- `offsetHeight`
- `clientWidth`
- `clientHeight`
- `getBoundingClientRect()`
- Certain computed style reads

These reads do not always force layout; they can do so when there are pending style or layout changes.

# **15. How does React handle DOM events?**

React provides a **SyntheticEvent** interface around browser events.

Example:

```javascript
function App() {
  const handleClick = event => {
    console.log(event.type);
    console.log(event.target);
    console.log(event.currentTarget);
  };

  return (
    <button onClick={handleClick}>
      Click Me
    </button>
  );
}
```

React event handlers use camelCase:

```javascript
<button onClick={handleClick}>Click</button>
```

Native DOM:

```javascript
button.addEventListener("click", handleClick);
```

### **What is SyntheticEvent?**

It is React's event wrapper that provides a consistent event interface.

It exposes familiar properties and methods such as:

- `event.target`
- `event.currentTarget`
- `event.preventDefault()`
- `event.stopPropagation()`

### **Does React use event delegation?**

Yes, for many supported events.

React generally registers event listeners at the React root container and dispatches events through its event system rather than attaching a separate native listener for every JSX event handler.

Important senior-level details:

- React 17 changed the common delegation target from `document` to the React root container.
- Not every event is handled identically; some events require special treatment.
- Multiple React roots can have separate event systems.
- Portals have special propagation behavior: React events from a portal propagate according to the React component tree, not simply the DOM tree.

### **Does React pool SyntheticEvents?**

No. Since React 17, SyntheticEvent pooling has been removed for the modern web event system.

Older React interview material may mention `event.persist()`. That is generally unnecessary in modern React DOM.

# **16. What is the Virtual DOM?**

The Virtual DOM is a conceptual representation of the UI that React uses to determine what changes need to be applied to the host environment.

Example:

```javascript
function App() {
  const [count, setCount] = React.useState(0);

  return (
    <div>
      <h1>Counter</h1>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

When the state changes:

```plaintext
State Update
     ↓
React Render Phase
     ↓
New Element Tree
     ↓
Reconciliation
     ↓
Determine Required Changes
     ↓
Commit Phase
     ↓
Update DOM
```

### **Important: Virtual DOM is not automatically faster than real DOM**

The Virtual DOM is useful because React can declaratively calculate and coordinate UI changes.

However, it has its own computational overhead. Direct DOM manipulation can sometimes be faster for a very specific operation.

The real advantage is predictable UI updates, declarative programming, and efficient reconciliation—not that a virtual representation is inherently faster than the browser DOM.

## **17. React render vs commit phase**

This is a useful senior-level distinction.

| Render phase                    | Commit phase                                     |
| ------------------------------- | ------------------------------------------------ |
| React calls component functions | React applies necessary host changes             |
| Calculates the next UI          | Updates DOM where needed                         |
| Reconciliation happens          | DOM mutations and relevant effects are scheduled |
| Should be pure                  | Performs side effects related to committing      |

In React, rendering a component does not necessarily mean the DOM will change.

For example:

```javascript
function User({ name }) {
  console.log("Component rendered");

  return <h1>{name}</h1>;
}
```

The component can render again with the same `name` value. React may determine that no DOM update is required.

## **18. How to optimise DOM performance in React**

### **1. Use CSS transforms for animations**

Instead of changing layout properties repeatedly:

```css
.box {
  position: relative;
  left: 100px;
}
```

Prefer transforms for movement animations:

```css
.box {
  transform: translateX(100px);
}
```

Transforms can avoid layout recalculation and may allow compositor-based animations.

### **2. Batch React state updates**

Original notes suggest that multiple `setState` calls necessarily cause multiple renders. This is incorrect in modern React.

React 18+ supports automatic batching in modern React roots.

```javascript
function App() {
  const [width, setWidth] = React.useState(100);
  const [height, setHeight] = React.useState(200);
  const [color, setColor] = React.useState("red");

  function handleClick() {
    setWidth(300);
    setHeight(400);
    setColor("blue");
  }

  return (
    <button onClick={handleClick}>
      Update
    </button>
  );
}
```

These updates are generally batched into one render.

However, React rendering and browser layout are separate processes. One React render does not guarantee only one browser layout or paint.

### **3. Use React.memo**

`React.memo` can prevent unnecessary child component rendering when its props have not changed according to its comparison.

```javascript
const Child = React.memo(function Child({ name }) {
  console.log("Child rendered");

  return <h1>{name}</h1>;
});
```

If the parent renders again but `name` is unchanged, React can skip rendering `Child`.

### **4. Use useCallback**

```javascript
function Parent() {
  const [count, setCount] = React.useState(0);

  const handleClick = React.useCallback(() => {
    console.log("Clicked");
  }, []);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>

      <Child onClick={handleClick} />
    </>
  );
}
```

`useCallback` preserves a function reference between renders while its dependencies remain unchanged.

It is useful when function identity matters, such as when passing callbacks to memoized children.

### **5. Use useMemo**

```javascript
const filteredProducts = React.useMemo(() => {
  return products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );
}, [products, search]);
```

This can avoid repeating expensive calculations when dependencies haven't changed.

**Remember:** `useMemo` and `useCallback` do not directly prevent browser reflow or repaint. They optimise React-side computation and rendering behavior.

### **6. Debounce search input**

```javascript
function Search() {
  const [search, setSearch] = React.useState("");

  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (search.trim()) {
        console.log("API call:", search);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <input
      value={search}
      onChange={event => setSearch(event.target.value)}
      placeholder="Search products"
    />
  );
}
```

The API request is delayed until the user stops typing for 500 milliseconds.

For real API calls, also consider `AbortController` or request sequencing to prevent stale responses from replacing newer results.

### **7. Throttle scroll and resize events**

For high-frequency browser events:

```javascript
React.useEffect(() => {
  let animationFrameId = null;

  function handleScroll() {
    if (animationFrameId !== null) return;

    animationFrameId = requestAnimationFrame(() => {
      console.log(window.scrollY);
      animationFrameId = null;
    });
  }

  window.addEventListener("scroll", handleScroll, {
    passive: true
  });

  return () => {
    window.removeEventListener("scroll", handleScroll);

    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
    }
  };
}, []);
```

`requestAnimationFrame` schedules work before a browser repaint. It is useful for visual updates that should follow the display refresh cycle.

For non-visual work, conventional throttling may be more appropriate.

### **8. Virtualise large lists**

Imagine rendering 10,000 product records.

Bad:

```javascript
function ProductList({ products }) {
  return (
    <div>
      {products.map(product => (
        <div key={product.id}>
          {product.name}
        </div>
      ))}
    </div>
  );
}
```

Every product creates a DOM element.

Better: use list virtualisation libraries such as `react-window` or other current virtualisation solutions.

```plaintext
10,000 Records
      ↓
Virtualisation
      ↓
Only Visible Rows + Overscan
      ↓
Fewer DOM Nodes
```

This reduces DOM size and rendering work.

### **9. Avoid unnecessary DOM reads and writes**

Use this approach:

```plaintext
Read DOM measurements
        ↓
Calculate changes
        ↓
Apply DOM updates
```

Avoid alternating between layout reads and style writes in loops.

### **10. Use React refs for imperative DOM access**

Sometimes direct DOM access is necessary.

Example: focusing an input.

```javascript
function SearchInput() {
  const inputRef = React.useRef(null);

  React.useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return <input ref={inputRef} />;
}
```

Other real-world use cases:

- Managing focus.
- Integrating third-party libraries.
- Measuring element dimensions.
- Controlling video or audio elements.
- Managing scroll position.

Prefer React's declarative rendering for normal UI updates.

## **19. Real-world senior interview scenarios**

These are especially useful for a 10+ years React developer interview.

### **Scenario 1: A page renders 10,000 table rows and becomes slow. How would you optimise it?**

<details><summary>Show Answer</summary>


1. Implement virtual scrolling.
2. Render only visible rows plus overscan.
3. Use stable keys.
4. Avoid unnecessary child renders.
5. Memoise expensive calculations where useful.
6. Profile using React DevTools Profiler and browser Performance tools.


</details>

### **Scenario 2: A user types quickly in a search field and the API is called for every character. How would you fix it?**

<details><summary>Show Answer</summary>


- Implement debounce.
- Cancel previous pending requests using `AbortController`.
- Handle loading and error states.
- Prevent stale responses from overwriting newer search results.


</details>

### **Scenario 3: A modal is inside a parent with an onClick handler. Clicking the modal closes the parent. How would you fix it?**

```javascript
function Parent() {
  return (
    <div onClick={() => console.log("Parent clicked")}>
      <div
        className="modal"
        onClick={event => event.stopPropagation()}
      >
        Modal content
      </div>
    </div>
  );
}
```

Alternatively, render the modal using a React portal and handle propagation appropriately.

### **Scenario 4: A component renders repeatedly when scrolling. How would you investigate?**

<details><summary>Show Answer</summary>


1. Use React DevTools Profiler.
2. Check state updates and parent renders.
3. Check unstable object and function props.
4. Use `React.memo` where beneficial.
5. Use `useCallback` and `useMemo` only where they address measured problems.
6. Throttle or schedule visual work using `requestAnimationFrame`.
7. Inspect layout and paint activity in browser DevTools.


</details>

### **Scenario 5: An animation causes layout performance problems. How would you improve it?**

<details><summary>Show Answer</summary>


- Prefer `transform` and `opacity` animations.
- Avoid repeatedly animating `width`, `height`, `top`, and `left`.
- Use CSS transitions or animations where appropriate.
- Use `requestAnimationFrame` for JavaScript-driven visual updates.
- Check the browser's Performance panel to identify expensive layout, paint, and compositing work.


</details>

## **20. Frequently asked senior interview questions**

| Question                               | Key point to remember                                            |
| -------------------------------------- | ---------------------------------------------------------------- |
| What is DOM?                           | Object representation of a document                              |
| What is event bubbling?                | Target to ancestors                                              |
| What is event capturing?               | Ancestors to target                                              |
| What is event delegation?              | Parent handles descendant events                                 |
| `target` vs `currentTarget`?           | Originating element vs listener element                          |
| `stopPropagation` vs `preventDefault`? | Stops propagation vs prevents default action                     |
| Live vs static NodeList?               | Live collections update automatically; static NodeLists do not   |
| `innerHTML` vs `textContent`?          | HTML parsing vs plain text                                       |
| What is SyntheticEvent?                | React event abstraction                                          |
| Does React use event delegation?       | Yes, for many supported events                                   |
| What is reconciliation?                | Comparing previous and next UI descriptions to determine updates |
| What is the commit phase?              | Applying necessary changes to the host environment               |
| What is reflow?                        | Layout recalculation                                             |
| What is repaint?                       | Repainting visual appearance                                     |
| What is layout thrashing?              | Repeated forced layout calculations                              |
| What is DocumentFragment?              | Detached container for DOM nodes                                 |
| What is virtualisation?                | Rendering only a visible portion of a large collection           |
| What is `requestAnimationFrame`?       | Schedules work before a browser repaint                          |

## **21. Quick revision: DOM vs React**

| Concept                 | Traditional JavaScript       | React                           |
| ----------------------- | ---------------------------- | ------------------------------- |
| Element creation        | `document.createElement()`   | JSX                             |
| Event handling          | `addEventListener()`         | `onClick`, `onChange`           |
| DOM updates             | Direct DOM manipulation      | React reconciliation and commit |
| State management        | Manually managed             | `useState`, `useReducer`        |
| DOM reference           | `querySelector()`            | `useRef()`                      |
| Conditional rendering   | Manually add/remove elements | Conditional JSX                 |
| List rendering          | Loops and DOM insertion      | `map()`                         |
| Event handling system   | Native browser events        | React SyntheticEvent system     |
| Large list optimisation | Manual virtualisation        | Virtualisation libraries        |

## **22. Final senior-level interview answer**

> The DOM is the browser's object-based representation of an HTML document. JavaScript can manipulate it directly using DOM APIs and event listeners. Important concepts include event bubbling, capturing, delegation, DOM traversal, and the browser rendering pipeline.
>
> In React, we generally avoid manually manipulating the DOM. React uses declarative rendering, reconciliation, and a commit phase to apply necessary updates. Its SyntheticEvent system provides a consistent event interface and uses event delegation for many supported events.
>
> For performance, I focus on reducing unnecessary React renders, virtualising large lists, batching state updates, avoiding layout thrashing, and preferring transform and opacity animations when appropriate. I use browser Performance tools and React Profiler to identify the actual bottleneck instead of assuming every performance issue is caused by the DOM.

## **23. Self-assessment checklist**

**DOM interview preparation**

0/18 completed

DOM tree and HTML vs DOM

DOM selection and live vs static collections

innerHTML vs innerText vs textContent

Event bubbling and capturing

Event delegation

target vs currentTarget

stopPropagation vs preventDefault

DocumentFragment

Browser rendering pipeline

Reflow vs repaint vs compositing

Layout thrashing

React SyntheticEvent and event delegation

Virtual DOM and reconciliation

React render vs commit phase

React.memo, useCallback and useMemo

requestAnimationFrame

Debounce and throttle

Virtualising large lists

Reset checklist

**My recommendation for interview preparation:** Pay particular attention to event delegation, layout thrashing, browser rendering, React reconciliation, SyntheticEvents, and the difference between React renders and actual DOM updates. These topics help demonstrate senior-level understanding beyond basic DOM API definitions.
