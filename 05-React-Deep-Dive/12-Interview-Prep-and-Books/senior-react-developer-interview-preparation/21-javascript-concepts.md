# **🟨 JavaScript Concepts**

## **1. What are Closures?**

A closure is created when a function remembers variables from its outer lexical scope, even after the outer function has finished executing.

### **Example**

```javascript
function counter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const increment = counter();

console.log(increment()); // 1
console.log(increment()); // 2
console.log(increment()); // 3
```

### **How does it work?**

1. `counter()` creates a local variable `count`.
2. It returns an inner function.
3. The outer function finishes executing.
4. The returned function still has access to `count`.

### **Real-world use cases**

- Data privacy.
- Function factories.
- Memoization.
- Debouncing and throttling.
- Event handlers.
- Maintaining private state.

**Interview answer:** A closure allows a function to retain access to its lexical environment even after its outer function has completed execution.

## **2. Explain Event Bubbling and Event Capturing.**

JavaScript event propagation has three phases:

## **Event propagation**

**1. Capturing phase**

Window → Document → Parent → Target

**2. Target phase**

Event reaches the target element

**3. Bubbling phase**

Target → Parent → Document → Window

### **Event Bubbling**

The event travels from the target element to its parent elements.

```html
<div id="parent">
  <button id="child">Click Me</button>
</div>
```

```javascript
document.getElementById("parent").addEventListener("click", () => {
  console.log("Parent clicked");
});

document.getElementById("child").addEventListener("click", () => {
  console.log("Child clicked");
});
```

Clicking the button outputs:

```plaintext
Child clicked
Parent clicked
```

### **Event Capturing**

The event travels from the outer elements toward the target.

```javascript
parent.addEventListener(
  "click",
  () => {
    console.log("Parent capturing");
  },
  true,
);

child.addEventListener("click", () => {
  console.log("Child clicked");
});
```

Output:

```plaintext
Parent capturing
Child clicked
```

The third argument `true` enables capturing. You can also use `{ capture: true }`.

## **3. How does event propagation work in JavaScript?**

Event propagation describes how an event travels through the DOM.

There are three phases:

1. Capturing.
2. Target.
3. Bubbling.

### **Example: Complete propagation**

```html
<div id="grandparent">
  <div id="parent">
    <button id="child">Click Me</button>
  </div>
</div>
```

```javascript
const grandparent = document.getElementById("grandparent");
const parent = document.getElementById("parent");
const child = document.getElementById("child");

grandparent.addEventListener(
  "click",
  () => console.log("Grandparent capturing"),
  true,
);

parent.addEventListener("click", () => console.log("Parent capturing"), true);

child.addEventListener("click", () => console.log("Child target"));

parent.addEventListener("click", () => console.log("Parent bubbling"));

grandparent.addEventListener("click", () =>
  console.log("Grandparent bubbling"),
);
```

Clicking the button produces:

```plaintext
Grandparent capturing
Parent capturing
Child target
Parent bubbling
Grandparent bubbling
```

### `stopPropagation()`** vs **`stopImmediatePropagation()`

**stopPropagation():**

Prevents the event from continuing to other elements in the propagation path.

```javascript
child.addEventListener("click", (event) => {
  event.stopPropagation();
});
```

**stopImmediatePropagation():**

Also prevents other listeners on the same element from executing.

```javascript
child.addEventListener("click", (event) => {
  event.stopImmediatePropagation();
});
```

### **What is Event Delegation?**

Event delegation means attaching one event listener to a parent instead of attaching listeners to multiple child elements.

```html
<ul id="menu">
  <li data-id="1">Home</li>
  <li data-id="2">About</li>
  <li data-id="3">Contact</li>
</ul>
```

```javascript
document.getElementById("menu").addEventListener("click", (event) => {
  const item = event.target.closest("li");

  if (!item || !event.currentTarget.contains(item)) {
    return;
  }

  console.log("Selected:", item.dataset.id);
});
```

**Benefits:**

- Fewer event listeners.
- Better memory efficiency for large lists.
- Works with dynamically added child elements.
- Simplifies event handling.

