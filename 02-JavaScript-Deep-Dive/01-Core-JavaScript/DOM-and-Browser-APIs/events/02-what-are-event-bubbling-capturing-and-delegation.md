# **What are Event Bubbling, Capturing, and Delegation in JavaScript?**

These are important JavaScript DOM concepts frequently asked in Senior React Developer interviews.

When a user clicks an element, the browser triggers an event. That event travels through the DOM in different phases.

The three important concepts are:

1. **Event Capturing:** Event travels from the parent element towards the target element.
2. **Event Bubbling:** Event travels from the target element towards its parent elements.
3. **Event Delegation:** Attach one event listener to a parent element to handle events from multiple child elements.

## **1. What is Event Bubbling?**

Event bubbling means when an event occurs on a child element, the event propagates upward through its parent elements.

### **Example**

```html
<div id="parent">
  Parent
  <button id="child">Click Me</button>
</div>
```

```javascript
document.getElementById("parent")
  .addEventListener("click", () => {
    console.log("Parent clicked");
  });

document.getElementById("child")
  .addEventListener("click", () => {
    console.log("Child clicked");
  });
```

**Output when clicking the button:**

```plaintext
Child clicked
Parent clicked
```

**Why?**

1. User clicks the button.
2. Button's click event handler executes.
3. Event bubbles up to the parent.
4. Parent's click event handler executes.

**Event bubbling flow**

**Parent DIV**

Event bubbles upward

**Child BUTTON**

Event target

### **How to stop event bubbling?**

Use `event.stopPropagation()`.

```javascript
document.getElementById("child")
  .addEventListener("click", (event) => {
    event.stopPropagation();
    console.log("Child clicked");
  });
```

Output:

```plaintext
Child clicked
```

The event will not continue bubbling to the parent.

**Real-world scenario:** You have a clickable product card containing an Add to Cart button. Clicking Add to Cart should not also trigger navigation to the product details page.

```javascript
function ProductCard() {
  return (
    <div onClick={() => console.log("Navigate to product")}>
      <h3>Mobile Phone</h3>

      <button onClick={(event) => {
        event.stopPropagation();
        console.log("Added to cart");
      }}>
        Add to Cart
      </button>
    </div>
  );
}
```

## **2. What is Event Capturing?**

Event capturing is the opposite direction of event bubbling.

The event travels from the outermost ancestor towards the target element.

### **Example**

```html
<div id="parent">
  Parent
  <button id="child">Click Me</button>
</div>
```

```javascript
document.getElementById("parent")
  .addEventListener("click", () => {
    console.log("Parent clicked");
  }, true);

document.getElementById("child")
  .addEventListener("click", () => {
    console.log("Child clicked");
  }, true);
```

<details><summary>Show Output</summary>


```plaintext
Parent clicked
Child clicked
```

Why?

1. User clicks the button.
2. Event starts propagating from the document through the parent.
3. Parent event handler executes.
4. Event reaches the child.
5. Child event handler executes.

The third argument `true` enables capturing.

You can also write:

```javascript
element.addEventListener("click", handler, {
  capture: true
});
```

**Event capturing flow**

**Parent DIV**

Event travels downward

**Child BUTTON**

Event target


</details>

## **3. What is the Event Propagation Cycle?**

An event generally travels through three phases:

1. Capturing phase
2. Target phase
3. Bubbling phase

[Programming Blog & Tutorials - Unwired Learning](https://images.openai.com/static-rsc-4/8zASC6GzuYihDsMil3ssTlN7f0yblXLJkzi9EuKoQJQ2JvFWdcXG9nxn5A5P9-e8LDGQ7Yz-2LYjv_3xBtzjx1Gxrqy82fhYd2DJtaH1C74Xx-Ce0grtNy7zFRToyfi65JDqfkGMec9ySJmRduvIapKPv0ulEvC0-GuoJhwB920?purpose=inline)

[unwiredlearning.com](https://unwiredlearning.com/blog/javascript-event-bubbling-and-capturing?utm_source=chatgpt.com)

### **Example demonstrating all three phases**

```html
<div id="parent">
  <button id="child">Click Me</button>
</div>
```

```javascript
const parent = document.getElementById("parent");
const child = document.getElementById("child");

// Capturing phase
parent.addEventListener("click", () => {
  console.log("Parent Capturing");
}, true);

// Target phase
child.addEventListener("click", () => {
  console.log("Child Target");
});

// Bubbling phase
parent.addEventListener("click", () => {
  console.log("Parent Bubbling");
});
```

<details><summary>Show Output</summary>


```plaintext
Parent Capturing
Child Target
Parent Bubbling
```

This demonstrates the event's journey from the parent to the child and back to the parent.


</details>

## **4. What is Event Delegation?**

Event delegation is a technique where we attach a single event listener to a parent element instead of attaching separate listeners to every child element.

It works because most DOM events bubble.

### **Problem without event delegation**

Suppose you have 100 buttons.

```javascript
document.querySelectorAll(".item").forEach(button => {
  button.addEventListener("click", () => {
    console.log("Button clicked");
  });
});
```

Here, we attach 100 event listeners.

### **Solution using event delegation**

```html
<div id="container">
  <button class="item">Item 1</button>
  <button class="item">Item 2</button>
  <button class="item">Item 3</button>
</div>
```

```javascript
document.getElementById("container")
  .addEventListener("click", (event) => {

    if (event.target.matches(".item")) {
      console.log(event.target.textContent);
    }

  });
```

Now we have only one event listener on the parent.

When a user clicks any child button:

1. Click event occurs on the button.
2. Event bubbles to the parent.
3. Parent's event listener executes.
4. `event.target` identifies the clicked element.
5. We handle the appropriate action.

### **Real-world scenario**

Imagine an e-commerce application displaying 1,000 products.

Instead of attaching an individual click listener to every product, we can attach one listener to the product list container.

Benefits:

- Fewer event listeners.
- Useful for dynamically added elements.
- Centralized event handling.
- Easier event management.

**Important:** Event delegation is not always automatically faster; measure when optimizing large interfaces.

## **5. Difference between Bubbling, Capturing, and Delegation**

| Feature     | Bubbling                      | Capturing                 | Delegation                   |
| ----------- | ----------------------------- | ------------------------- | ---------------------------- |
| Direction   | Child to parent               | Parent to child           | Usually uses bubbling        |
| Purpose     | Event propagation             | Event propagation         | Handle multiple child events |
| How enabled | Default for most click events | `capture: true`           | Parent listener              |
| Common use  | Parent-child event handling   | Intercepting events early | Dynamic lists and tables     |

## **6. Important React interview connection**

React also supports event propagation through its event system.

### **React event bubbling**

```javascript
function App() {
  return (
    <div onClick={() => console.log("Parent clicked")}>
      <button onClick={() => console.log("Child clicked")}>
        Click Me
      </button>
    </div>
  );
}
```

Output:

```plaintext
Child clicked
Parent clicked
```

### **React event capturing**

React provides `onClickCapture`.

```javascript
function App() {
  return (
    <div onClickCapture={() => console.log("Parent Capture")}
         onClick={() => console.log("Parent Bubble")}>

      <button onClick={() => console.log("Child Click")}>
        Click Me
      </button>

    </div>
  );
}
```

Output:

```plaintext
Parent Capture
Child Click
Parent Bubble
```

### **Stop propagation in React**

```javascript
function App() {
  return (
    <div onClick={() => console.log("Parent clicked")}>
      <button
        onClick={(event) => {
          event.stopPropagation();
          console.log("Child clicked");
        }}
      >
        Click Me
      </button>
    </div>
  );
}
```

Output:

```plaintext
Child clicked
```

**Senior React interview point:**

React uses event delegation internally for many supported events. In modern React, most events are delegated to the React root container rather than attaching a separate native listener to every DOM element.

## **7. Senior JavaScript interview questions**

**Test your understanding**

**1. What is the default propagation direction for a click event?**

element.addEventListener('click', handler);

Capturing

Bubbling

Neither

**2. Which method stops event propagation?**

event.???();

preventDefault()

stopPropagation()

stopImmediatePropagation()

**3. What is the main purpose of event delegation?**

parent.addEventListener('click', handler);

Attach listeners to every child

Handle child events through one parent listener

Stop all click events

**4. Which property identifies the element where the event originated?**

event.???

event.currentTarget

event.target

event.parent

**5. Which React event prop is used for capturing?**

\<div onClickCapture={handler}>

onClick

onCapture

onClickCapture

Submit answers

## **8. Interview-ready answer**

"Event bubbling means an event propagates from the target element towards its parent elements. Event capturing is the opposite, where the event travels from the outer parent towards the target element. Event delegation is a technique where we attach a single event listener to a parent element and handle events from multiple child elements using event bubbling.

In React applications, I use event propagation concepts when handling nested clickable components, preventing unwanted parent clicks using stopPropagation, and managing events efficiently in dynamic lists."

**Remember these three points:**

- Bubbling: Child → Parent.
- Capturing: Parent → Child.
- Delegation: One Parent Listener → Multiple Children.

What is event delegation and why does it matter?

# **What is Event Delegation in JavaScript and why does it matter?**

**Event delegation** is a JavaScript technique where we attach a single event listener to a parent element instead of attaching separate event listeners to every child element.

It works because of **event bubbling**: when an event occurs on a child element, it bubbles up through its parent elements.

## **1. Why do we need event delegation?**

Imagine you have an e-commerce application displaying 1,000 products, and each product has an Add to Cart button.

One approach is to attach an event listener to every button.

**Without event delegation:**

```javascript
const buttons = document.querySelectorAll(".add-to-cart");

buttons.forEach(button => {
  button.addEventListener("click", function () {
    console.log("Product added to cart");
  });
});
```

Problems:

- Creates many event listeners.
- Requires extra handling when dynamically adding new buttons.
- Makes event handling harder to manage in large lists.

## **2. How does event delegation work?**

Instead of attaching listeners to individual buttons, attach one listener to their common parent.

**With event delegation:**

```html
<div id="product-list">
  <button class="add-to-cart">Product 1</button>
  <button class="add-to-cart">Product 2</button>
  <button class="add-to-cart">Product 3</button>
</div>
```

```javascript
const productList = document.getElementById("product-list");

productList.addEventListener("click", function (event) {
  if (event.target.matches(".add-to-cart")) {
    console.log("Product added to cart");
  }
});
```

**How it works:**

1. User clicks Product 2.
2. Click event occurs on the button.
3. Event bubbles up to `product-list`.
4. Parent event listener receives the event.
5. `event.target.matches()` identifies the clicked button.
6. Appropriate action executes.

[🚀 Struggling with Event Listeners on Dynamic Lists? Try Event Delegation! | by SAITEJA KOMIRISHETTY | Medium](https://images.openai.com/static-rsc-4/b12zr34meEh5vXjnQczjq1c5Y8t8Dah5_e_GmDs7yRmLaCkVT2G-ZYOTJ_6re2gkI-UCLUkJLLgEeZsGxBTSxnqCTVN_j4sU_yYL7nPXGvU3lFPfE0JV3NI5oygXGzNq-MrPm0iOgsSxU6YoLv3QM-hlSDv5gwBOkSGIu7PZsPA?purpose=inline)

[medium.com](https://medium.com/%40komirishettysaiteja/struggling-with-event-listeners-on-dynamic-lists-try-event-delegation-463bfd07330c?utm_source=chatgpt.com)

## **3. Real-world example: Dynamic elements**

One major advantage of event delegation is that it works with dynamically added elements.

```javascript
const list = document.getElementById("product-list");

// One parent event listener
list.addEventListener("click", function (event) {
  const button = event.target.closest(".add-to-cart");

  if (!button || !list.contains(button)) return;

  console.log("Added product:", button.dataset.productId);
});

// Dynamically add a product
const newButton = document.createElement("button");

newButton.className = "add-to-cart";
newButton.dataset.productId = "101";
newButton.textContent = "Add to Cart";

list.appendChild(newButton);
```

Even though the button was added after the event listener was registered, clicking it works.

**Why?** The parent already has an event listener, and the new button's click event bubbles up to it.

## **4. Important: event.target vs event.currentTarget**

These two properties are frequently asked in interviews.

| Property              | Meaning                                                   |
| --------------------- | --------------------------------------------------------- |
| `event.target`        | Element where the event originally occurred               |
| `event.currentTarget` | Element on which the current event listener is registered |

Example:

```javascript
document.getElementById("product-list")
  .addEventListener("click", function (event) {
    console.log(event.target);
    console.log(event.currentTarget);
  });
```

If the user clicks a button:

- `event.target` → Button
- `event.currentTarget` → `product-list` div

**Interview tip:** Use `event.target.closest()` when the user might click an icon or span inside a button.

## **5. Event delegation in React**

React supports event bubbling, so you can use event delegation at the component level.

```javascript
function ProductList() {
  const products = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Mobile" },
    { id: 3, name: "Tablet" }
  ];

  function handleClick(event) {
    const button = event.target.closest("button[data-id]");

    if (!button || !event.currentTarget.contains(button)) {
      return;
    }

    console.log("Selected product:", button.dataset.id);
  }

  return (
    <div onClick={handleClick}>
      {products.map(product => (
        <button key={product.id} data-id={product.id}>
          {product.name}
        </button>
      ))}
    </div>
  );
}
```

**Important React interview point:**

React uses a delegated event system for most supported events, attaching event handling at the React root rather than independently attaching native listeners to every DOM element.

However, React's event system and manually implementing parent-level delegation are not exactly the same thing.

## **6. Advantages and disadvantages**

| Advantages                  | Disadvantages                                |
| --------------------------- | -------------------------------------------- |
| Fewer event listeners       | Requires event target checking               |
| Works with dynamic elements | Not suitable for every event                 |
| Centralized event handling  | Can make complex handlers harder to maintain |
| Reduces listener management | Requires understanding event bubbling        |

Note: Events such as `focus` and `blur` do not bubble natively, although bubbling alternatives such as `focusin` and `focusout` exist.

## **7. Interview-ready answer**

"Event delegation is a technique where we attach one event listener to a parent element instead of attaching separate listeners to multiple child elements. It works using event bubbling. When a child triggers an event, the event bubbles to the parent, where we identify the actual target using event.target or closest(). It improves event management, reduces the number of listeners we need to maintain, and supports dynamically created elements."

## **8. Test your interview knowledge**

**1. What JavaScript concept makes event delegation possible?**

Event capturing

Event bubbling

Closures

Hoisting

Incorrect — Event bubbling allows child events to reach the parent listener.

**2. In event delegation, what does event.target represent?**

Parent listener element

Original event source

Window object

Document only

Correct — event.target is the original element where the event occurred.

**3. What happens when a new button is dynamically added inside a parent with an existing delegated listener?**

A new listener must always be registered

The existing parent listener can handle its event

The button cannot trigger events

The page must reload

Correct — The new button's event bubbles to the existing parent listener.

**4. Which method helps identify a matching ancestor when clicking a nested icon inside a button?**

matchesAll()

closest()

queryParent()

getAncestor()

Incorrect — closest() finds the nearest matching element, including the element itself.

**Score: 2/4**

Try again
