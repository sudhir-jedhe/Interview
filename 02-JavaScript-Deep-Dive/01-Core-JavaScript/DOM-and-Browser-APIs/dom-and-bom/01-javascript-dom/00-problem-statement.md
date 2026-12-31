# **JavaScript DOM – 30 Interview Questions with Detailed Explanations and Code**

The **Document Object Model (DOM)** is a fundamental JavaScript interview topic. It covers how JavaScript interacts with HTML elements, modifies content and styles, handles events, and traverses the document tree.

Let's go through all 30 questions with examples, differences, practical use cases, and interview points.

# **1. What is the DOM, and how does it relate to HTML?**

DOM stands for **Document Object Model**.

It is a programming interface that represents an HTML document as a tree of objects (nodes).

The browser parses HTML and creates the DOM tree. JavaScript can access and modify this tree dynamically.

### **Example HTML**

```html
<!DOCTYPE html>
<html>
  <body>
    <div id="container">
      <h1>Hello World</h1>
      <p>Welcome to JavaScript</p>
    </div>
  </body>
</html>
```

### **DOM tree**

Document

html

body

div#container

**h1**

Hello World

**p**

Welcome to JavaScript

### **Access DOM using JavaScript**

```javascript
const heading = document.querySelector("h1");

heading.textContent = "Hello JavaScript";
```

**HTML vs DOM**

| HTML                       | DOM                            |
| -------------------------- | ------------------------------ |
| Markup language            | Programming interface          |
| Defines document structure | Represents document as objects |
| Written in HTML file       | Created by browser             |
| Static source              | Can be dynamically modified    |

**Interview point:** HTML is the source markup; the DOM is the browser's object representation of the document. The DOM can change without changing the original HTML file.

# **2. How can you access elements in the DOM using JavaScript?**

JavaScript provides several methods to select DOM elements.

### **1. getElementById()**

```javascript
const element = document.getElementById("username");
```

### **2. getElementsByClassName()**

```javascript
const elements = document.getElementsByClassName("user");
```

### **3. getElementsByTagName()**

```javascript
const paragraphs = document.getElementsByTagName("p");
```

### **4. querySelector()**

```javascript
const element = document.querySelector(".user");
```

### **5. querySelectorAll()**

```javascript
const elements = document.querySelectorAll(".user");
```

### **6. Access through DOM relationships**

```javascript
const parent = element.parentElement;
const children = element.children;
const firstChild = element.firstElementChild;
```

### **Practical example**

```html
<div id="app">
  <p class="message">First</p>
  <p class="message">Second</p>
</div>
```

```javascript
const app = document.getElementById("app");

const messages = app.querySelectorAll(".message");

messages.forEach((message) => {
  console.log(message.textContent);
});
```

# **3. Differences between getElementById, getElementsByClassName, and getElementsByTagName**

| Feature           | getElementById    | getElementsByClassName | getElementsByTagName |
| ----------------- | ----------------- | ---------------------- | -------------------- |
| Selects by        | ID                | Class                  | Tag                  |
| Return type       | Element or null   | HTMLCollection         | HTMLCollection       |
| Multiple elements | No                | Yes                    | Yes                  |
| Live collection   | No                | Yes                    | Yes                  |
| Performance       | Usually very fast | Usually very fast      | Usually very fast    |

### **Example**

```html
<div id="root">Root</div>

<p class="item">One</p>
<p class="item">Two</p>

<span>Text</span>
<span>Another</span>
```

```javascript
const root = document.getElementById("root");

const items = document.getElementsByClassName("item");

const spans = document.getElementsByTagName("span");

console.log(root);
console.log(items.length); // 2
console.log(spans.length); // 2
```

### **Important: HTMLCollection is live**

```javascript
const items = document.getElementsByClassName("item");

console.log(items.length); // 2

const newItem = document.createElement("p");
newItem.className = "item";

document.body.appendChild(newItem);

console.log(items.length); // 3
```

The collection automatically reflects changes to the DOM.

**Interview point:** `getElementsByClassName()` and `getElementsByTagName()` return live HTMLCollections. `querySelectorAll()` returns a static NodeList.

# **4. Purpose of querySelector() and difference from querySelectorAll()**

Both methods allow you to select elements using CSS selectors.

### **querySelector()**

Returns the first matching element.

```javascript
const element = document.querySelector(".card");
```

### **querySelectorAll()**

Returns all matching elements in a static NodeList.

```javascript
const elements = document.querySelectorAll(".card");
```

### **Example**

```html
<div class="card">Card 1</div>
<div class="card">Card 2</div>
<div class="card">Card 3</div>
```

```javascript
const firstCard = document.querySelector(".card");

const allCards = document.querySelectorAll(".card");

console.log(firstCard.textContent); // Card 1

allCards.forEach((card) => {
  console.log(card.textContent);
});
```

### **CSS selectors supported**

```javascript
document.querySelector("#app");
document.querySelector(".card");
document.querySelector("div");
document.querySelector("input[type='email']");
document.querySelector("ul > li");
document.querySelector("button:hover");
```

### **Important difference**

```javascript
const cards = document.querySelectorAll(".card");

const newCard = document.createElement("div");
newCard.className = "card";

document.body.appendChild(newCard);

console.log(cards.length); // Original count
```

`querySelectorAll()` does not automatically update when the DOM changes.

# **5. Explain event bubbling and how it impacts event handling in the DOM.**

Event bubbling means an event starts at the target element and propagates upward through its ancestors.

### **Example HTML**

```html
<div id="parent">
  <button id="child">Click Me</button>
</div>
```

### **JavaScript**

```javascript
document
  .getElementById("parent")
  .addEventListener("click", () => console.log("Parent clicked"));

document
  .getElementById("child")
  .addEventListener("click", () => console.log("Child clicked"));
```

When the button is clicked:

```plaintext
Child clicked
Parent clicked
```

### **Event propagation phases**

1. **Capturing phase**

   Event travels from document ancestors toward the target.

2. **Target phase**

   Event reaches the actual target element.

3. **Bubbling phase**

   Event travels from the target back up through its ancestors.

### **Capturing example**

```javascript
parent.addEventListener("click", () => console.log("Parent capturing"), true);

child.addEventListener("click", () => console.log("Child clicked"));
```

Output:

```plaintext
Parent capturing
Child clicked
```

The third argument `true` enables capture. The modern equivalent is:

```javascript
{
  capture: true;
}
```

**Interview point:** Most commonly used DOM events bubble, but not all events do. For example, `focus` and `blur` do not bubble; `focusin` and `focusout` do.

# **6. How do you stop event propagation in the DOM?**

Use `event.stopPropagation()` to prevent an event from continuing through the propagation path.

### **Example**

```html
<div id="parent">
  <button id="child">Click</button>
</div>
```

```javascript
parent.addEventListener("click", () => {
  console.log("Parent clicked");
});

child.addEventListener("click", (event) => {
  event.stopPropagation();

  console.log("Child clicked");
});
```

Output:

```plaintext
Child clicked
```

The parent listener does not execute for this event.

### **Difference between stopPropagation and stopImmediatePropagation**

**stopPropagation()**

Stops propagation to other elements but does not stop other listeners on the same element.

**stopImmediatePropagation()**

Stops propagation and prevents subsequent listeners on the same element from running.

### **Example**

```javascript
child.addEventListener("click", (event) => {
  console.log("Listener 1");

  event.stopImmediatePropagation();
});

child.addEventListener("click", () => {
  console.log("Listener 2");
});
```

Output:

```plaintext
Listener 1
```

### **What about preventDefault()?**

`preventDefault()` prevents the browser's default action, not event propagation.

```javascript
document.querySelector("a").addEventListener("click", (event) => {
  event.preventDefault();

  console.log("Navigation prevented");
});
```

| Method                   | Purpose                                                   |
| ------------------------ | --------------------------------------------------------- |
| stopPropagation          | Stops propagation                                         |
| stopImmediatePropagation | Stops propagation and later listeners on the same element |
| preventDefault           | Prevents default browser behavior                         |

# **7. What is event delegation, and why is it useful?**

Event delegation is a technique where you attach one event listener to a parent element instead of attaching separate listeners to every child.

It works because of event bubbling.

### **Without event delegation**

```javascript
document.querySelectorAll(".item").forEach((item) => {
  item.addEventListener("click", () => {
    console.log(item.textContent);
  });
});
```

If new elements are added later, they won't automatically have listeners.

### **With event delegation**

```html
<ul id="list">
  <li>Apple</li>
  <li>Banana</li>
  <li>Orange</li>
</ul>
```

```javascript
const list = document.getElementById("list");

list.addEventListener("click", (event) => {
  const item = event.target.closest("li");

  if (!item || !list.contains(item)) {
    return;
  }

  console.log(item.textContent);
});
```

### **Dynamically added element**

```javascript
const newItem = document.createElement("li");

newItem.textContent = "Mango";

list.appendChild(newItem);
```

The new item automatically works with the existing parent listener.

### **Advantages**

1. Fewer event listeners.
2. Better management of dynamic elements.
3. Less repeated code.
4. Easier cleanup.
5. Useful for large lists and tables.

**Real-world example:** An e-commerce product table with hundreds of rows can use one parent click handler to handle edit, delete, and view actions.

# **8. How can you dynamically create HTML elements using JavaScript?**

Use `document.createElement()` to create an element dynamically.

### **Example**

```javascript
const heading = document.createElement("h2");

heading.textContent = "Welcome to JavaScript";

heading.className = "title";

document.body.appendChild(heading);
```

### **Create nested elements**

```javascript
const container = document.createElement("div");
const heading = document.createElement("h2");
const paragraph = document.createElement("p");

heading.textContent = "User Profile";
paragraph.textContent = "Welcome, John!";

container.append(heading, paragraph);

document.body.appendChild(container);
```

### **Add attributes**

```javascript
const button = document.createElement("button");

button.textContent = "Submit";
button.setAttribute("type", "button");
button.id = "submitBtn";

button.addEventListener("click", () => {
  console.log("Submitted");
});

document.body.appendChild(button);
```

**Interview point:** Prefer `createElement()` and `textContent` when inserting untrusted text. Avoid building HTML strings with untrusted input and assigning them to `innerHTML`, because that can introduce XSS vulnerabilities.

# **9. Differences between textContent and innerHTML**

Both properties allow you to read or update an element's content.

### **textContent**

Gets or sets text content. HTML markup is treated as plain text.

```html
<div id="container"></div>
```

```javascript
const container = document.getElementById("container");

container.textContent = "<h1>Hello</h1>";
```

Output displayed:

```plaintext
<h1>Hello</h1>
```

It does not create an actual heading element.

### **innerHTML**

Gets or sets HTML markup.

```javascript
container.innerHTML = "<h1>Hello</h1>";
```

The browser creates an actual `h1` element.

### **Comparison**

| Feature                         | textContent  | innerHTML      |
| ------------------------------- | ------------ | -------------- |
| Returns                         | Text content | HTML markup    |
| Sets HTML elements              | No           | Yes            |
| Parses HTML                     | No           | Yes            |
| XSS risk with untrusted input   | Much safer   | Dangerous      |
| Includes hidden descendant text | Yes          | Returns markup |

**Interview point:** Use `textContent` for text. Use `innerHTML` only when HTML insertion is genuinely required and the content is trusted or properly sanitized.

# **10. How do you modify CSS properties of an element using JavaScript?**

You can use the `style` property to modify inline CSS.

### **Example**

```html
<div id="box">Hello</div>
```

```javascript
const box = document.getElementById("box");

box.style.backgroundColor = "blue";
box.style.color = "white";
box.style.fontSize = "20px";
box.style.padding = "20px";
```

Notice that CSS property names written in kebab-case become camelCase in JavaScript.

| CSS              | JavaScript      |
| ---------------- | --------------- |
| background-color | backgroundColor |
| font-size        | fontSize        |
| margin-top       | marginTop       |
| border-radius    | borderRadius    |
| z-index          | zIndex          |

### **Using setProperty()**

```javascript
box.style.setProperty("background-color", "green");
box.style.setProperty("font-size", "24px");
```

### **Using CSS classes (recommended for larger styling changes)**

```css
.active {
  background-color: green;
  color: white;
}
```

```javascript
box.classList.add("active");
```

**Interview point:** Use CSS classes for reusable styling and `style` for dynamic inline values.

# **11. Purpose of setAttribute() and getAttribute()**

These methods allow you to set and retrieve HTML attributes.

### **setAttribute()**

```javascript
const input = document.querySelector("input");

input.setAttribute("placeholder", "Enter username");
input.setAttribute("type", "text");
input.setAttribute("maxlength", "20");
```

### **getAttribute()**

```javascript
const placeholder = input.getAttribute("placeholder");

console.log(placeholder);
```

### **hasAttribute()**

Checks whether an attribute exists.

```javascript
console.log(input.hasAttribute("required"));
```

### **removeAttribute()**

```javascript
input.removeAttribute("disabled");
```

### **Property vs attribute**

```html
<input id="name" value="John" />
```

```javascript
const input = document.getElementById("name");

console.log(input.getAttribute("value")); // "John"
console.log(input.value); // Current value

input.value = "David";

console.log(input.getAttribute("value")); // "John"
console.log(input.value); // "David"
```

The HTML attribute represents the initial/default value, while the DOM property reflects the current live value.

**Interview point:** For current form input values, use `.value`. Use `getAttribute()` when you specifically need the HTML attribute.

# **12. Difference between appendChild() and insertBefore()**

Both methods add elements to the DOM.

### **appendChild()**

Adds a node as the last child of a parent.

```javascript
const parent = document.getElementById("parent");

const newElement = document.createElement("p");

newElement.textContent = "New paragraph";

parent.appendChild(newElement);
```

### **insertBefore()**

Inserts a node before a specified reference child.

```javascript
const parent = document.getElementById("parent");

const newElement = document.createElement("p");

newElement.textContent = "Inserted paragraph";

const referenceNode = parent.children[1];

parent.insertBefore(newElement, referenceNode);
```

### **Comparison**

| appendChild             | insertBefore                  |
| ----------------------- | ----------------------------- |
| Adds at the end         | Adds before a reference node  |
| Takes one required node | Takes node and reference node |
| Returns inserted node   | Returns inserted node         |
| Can move existing nodes | Can move existing nodes       |

### **Modern alternative: append()**

```javascript
parent.append("Hello", newElement);
```

`append()` can accept multiple nodes and strings, while `appendChild()` accepts one Node.

# **13. How do you remove elements from the DOM?**

You can use `remove()` or `removeChild()`.

