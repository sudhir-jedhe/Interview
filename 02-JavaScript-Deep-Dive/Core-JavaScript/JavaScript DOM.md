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

### **Method 1: remove()**

```javascript
const element = document.getElementById("box");

element.remove();
```

### **Method 2: removeChild()**

```javascript
const parent = document.getElementById("parent");

const child = document.getElementById("child");

parent.removeChild(child);
```

### **Remove all children**

```javascript
const container = document.getElementById("container");

container.replaceChildren();
```

Another approach:

```javascript
container.innerHTML = "";
```

However, `replaceChildren()` is preferable when you simply want to clear children without parsing HTML.

**Interview point:** `remove()` removes the element itself. `removeChild()` removes a specific child through its parent.

# **14. Purpose of parentNode property**

`parentNode` returns the parent node of an element.

### **Example**

```html
<div id="parent">
  <p id="child">Hello</p>
</div>
```

```javascript
const child = document.getElementById("child");

const parent = child.parentNode;

console.log(parent.id); // parent
```

### **parentElement vs parentNode**

```javascript
console.log(child.parentNode);
console.log(child.parentElement);
```

- `parentNode` returns the parent node, which may be an element, document, or document fragment.
- `parentElement` returns the parent only if it is an Element; otherwise, it returns `null`.

### **Practical example: Find a card's parent**

```html
<div class="card">
  <h2>Product</h2>
  <button class="delete">Delete</button>
</div>
```

```javascript
document.querySelector(".delete").addEventListener("click", (event) => {
  const card = event.target.closest(".card");

  card.remove();
});
```

`closest()` is often more convenient than repeatedly using `parentNode`.

# **15. Explain how to clone an element in the DOM**

Use `cloneNode()`.

It accepts a Boolean argument:

- `true`: Deep clone (element and descendants).
- `false`: Shallow clone (element only). This is the default.

### **Example HTML**

```html
<div id="original">
  <h2>Hello</h2>
  <p>Welcome</p>
</div>
```

### **Shallow clone**

```javascript
const original = document.getElementById("original");

const clone = original.cloneNode(false);

document.body.appendChild(clone);
```

The new element has no cloned child elements.

### **Deep clone**

```javascript
const original = document.getElementById("original");

const clone = original.cloneNode(true);

document.body.appendChild(clone);
```

The heading and paragraph are cloned too.

### **Important considerations**

1. Event listeners registered using `addEventListener()` are not copied.
2. DOM properties and descendant structure are copied in a deep clone.
3. Cloned elements may duplicate IDs, which should be corrected.
4. Some form-control state has special cloning behavior.

### **Example: Avoid duplicate IDs**

```javascript
const clone = original.cloneNode(true);

clone.id = "original-copy";

document.body.appendChild(clone);
```

# **16. How do you check if an element exists in the DOM?**

Use `getElementById()` or `querySelector()` and check whether the result is `null`.

### **Example**

```javascript
const element = document.querySelector("#username");

if (element) {
  console.log("Element exists");
} else {
  console.log("Element does not exist");
}
```

### **Using getElementById()**

```javascript
const element = document.getElementById("username");

if (element !== null) {
  console.log("Found");
}
```

### **Check if an element is connected to the document**

```javascript
if (element?.isConnected) {
  console.log("Connected to the document");
}
```

**Difference:**

- Checking `element !== null` tells you whether the selection found an element.
- `element.isConnected` tells you whether that node is currently connected to a document.

# **17. Purpose of classList property**

`classList` provides methods to manipulate an element's CSS classes.

### **Example**

```html
<div id="box" class="container"></div>
```

```javascript
const box = document.getElementById("box");

box.classList.add("active");

console.log(box.classList.contains("active")); // true
```

### **Available methods**

```javascript
box.classList.add("active");
box.classList.remove("active");
box.classList.toggle("active");
box.classList.contains("active");
box.classList.replace("active", "disabled");
```

### **Multiple classes**

```javascript
box.classList.add("active", "visible", "highlight");
```

**Interview point:** `classList` is a convenient DOMTokenList interface. It is generally safer and easier than manipulating the entire `className` string.

# **18. How do you add and remove classes from an element?**

### **HTML**

```html
<div id="box">Hello</div>
```

### **CSS**

```css
.active {
  background-color: green;
  color: white;
}

.hidden {
  display: none;
}
```

### **JavaScript**

```javascript
const box = document.getElementById("box");

// Add class
box.classList.add("active");

// Remove class
box.classList.remove("active");

// Add multiple classes
box.classList.add("active", "hidden");
```

### **Using className**

```javascript
box.className = "active visible";
```

Be careful: assigning `className` replaces all existing classes.

# **19. Differences between classList.add(), remove(), and toggle()**

| Method   | Purpose                             |
| -------- | ----------------------------------- |
| add()    | Adds a class                        |
| remove() | Removes a class                     |
| toggle() | Adds if missing, removes if present |

### **add()**

```javascript
box.classList.add("active");
```

### **remove()**

```javascript
box.classList.remove("active");
```

### **toggle()**

```javascript
box.classList.toggle("active");
```

### **toggle with force**

This is particularly useful.

```javascript
box.classList.toggle("active", true);
```

Always adds the class.

```javascript
box.classList.toggle("active", false);
```

Always removes the class.

### **Practical example: Theme toggle**

```javascript
const button = document.querySelector("#themeButton");

button.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
```

```css
.dark-mode {
  background: #222;
  color: white;
}
```

# **20. How can you traverse the DOM tree using JavaScript?**

DOM traversal means navigating between parent, child, and sibling nodes.

Consider:

```html
<div id="parent">
  <p id="first">First</p>
  <p id="second">Second</p>
  <p id="third">Third</p>
</div>
```

### **Parent traversal**

```javascript
const second = document.getElementById("second");

console.log(second.parentNode);
console.log(second.parentElement);
```

### **Child traversal**

```javascript
const parent = document.getElementById("parent");

console.log(parent.children);
console.log(parent.firstElementChild);
console.log(parent.lastElementChild);
```

### **Sibling traversal**

```javascript
const second = document.getElementById("second");

console.log(second.previousElementSibling);
console.log(second.nextElementSibling);
```

### **Node vs Element properties**

| Node-based property | Element-based property |
| ------------------- | ---------------------- |
| childNodes          | children               |
| firstChild          | firstElementChild      |
| lastChild           | lastElementChild       |
| nextSibling         | nextElementSibling     |
| previousSibling     | previousElementSibling |

### **Important difference**

`childNodes` includes text nodes, comments, and elements.

`children` includes only element nodes.

```javascript
console.log(parent.childNodes);
console.log(parent.children);
```

Whitespace between HTML tags can appear as text nodes in `childNodes`.

# **21. What are data attributes (data-\*), and how can you use them?**

Data attributes allow you to store custom data directly on HTML elements.

They start with `data-`.

### **HTML**

```html
<button id="deleteButton" data-user-id="101" data-action="delete">
  Delete User
</button>
```

### **Access using dataset**

```javascript
const button = document.getElementById("deleteButton");

console.log(button.dataset.userId); // "101"
console.log(button.dataset.action); // "delete"
```

Notice that `data-user-id` becomes `dataset.userId` (camelCase).

### **Update data attributes**

```javascript
button.dataset.userId = "202";

button.dataset.action = "edit";
```

### **Practical example: Event delegation**

```html
<div id="users">
  <button data-user-id="101">Delete User 101</button>
  <button data-user-id="102">Delete User 102</button>
</div>
```

```javascript
document.getElementById("users").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-user-id]");

  if (!button) return;

  const userId = button.dataset.userId;

  console.log("Delete user:", userId);
});
```

**Important:** Dataset values are strings. Convert them when necessary.

```javascript
const age = Number(element.dataset.age);
```

Do not store sensitive information in data attributes because they are visible to users in the browser.

# **22. Purpose of the style property in DOM manipulation**

The `style` property provides access to an element's inline CSS declarations.

### **Example**

```html
<div id="box">Hello</div>
```

```javascript
const box = document.getElementById("box");

box.style.color = "red";
box.style.backgroundColor = "yellow";
box.style.padding = "20px";
box.style.width = "200px";
```

### **Get inline styles**

```javascript
console.log(box.style.color);
console.log(box.style.backgroundColor);
```

### **Important: style vs computed style**

Suppose CSS is defined externally:

```css
#box {
  color: blue;
  font-size: 20px;
}
```

```javascript
console.log(box.style.color);
```

This may return an empty string because the color was not set inline.

To get the actual computed style:

```javascript
const styles = window.getComputedStyle(box);

console.log(styles.color);
console.log(styles.fontSize);
```

### **Comparison**

| style                                          | getComputedStyle                                 |
| ---------------------------------------------- | ------------------------------------------------ |
| Reads inline styles                            | Reads computed styles                            |
| Can modify inline styles                       | Read-only                                        |
| Does not include external styles unless inline | Includes styles from stylesheets and inheritance |

**Interview point:** Use `getComputedStyle()` to inspect the final computed CSS value.

# **23. How can you retrieve the dimensions of an element?**

JavaScript provides several APIs for measuring element dimensions.

### **HTML**

```html
<div id="box">Content</div>
```

### **1. offsetWidth and offsetHeight**

Include:

- Content
- Padding
- Border

Exclude margins.

```javascript
const box = document.getElementById("box");

console.log(box.offsetWidth);
console.log(box.offsetHeight);
```

### **2. clientWidth and clientHeight**

Include:

- Content
- Padding

Exclude borders and margins. They also account for the relevant scrollbar space.

```javascript
console.log(box.clientWidth);
console.log(box.clientHeight);
```

### **3. getBoundingClientRect()**

Returns an object containing the element's dimensions and position relative to the viewport.

```javascript
const rect = box.getBoundingClientRect();

console.log(rect.width);
console.log(rect.height);
console.log(rect.top);
console.log(rect.left);
console.log(rect.right);
console.log(rect.bottom);
```

### **Comparison**

| Property                      | Includes padding | Includes border | Includes margin |
| ----------------------------- | ---------------- | --------------- | --------------- |
| offsetWidth                   | Yes              | Yes             | No              |
| clientWidth                   | Yes              | No              | No              |
| getBoundingClientRect().width | Yes              | Yes             | No              |

Note that `getBoundingClientRect()` can return fractional values and reflects CSS transforms, whereas `offsetWidth` and `clientWidth` are integer layout measurements.

# **24. Purpose of offset properties**

Offset properties provide information about an element's dimensions and position.

### **offsetWidth**

Returns the element's width, including padding and borders.

```javascript
console.log(element.offsetWidth);
```

### **offsetHeight**

Returns the element's height, including padding and borders.

```javascript
console.log(element.offsetHeight);
```

### **offsetLeft**

Returns the element's left position relative to its `offsetParent`.

```javascript
console.log(element.offsetLeft);
```

### **offsetTop**

Returns the element's top position relative to its `offsetParent`.

```javascript
console.log(element.offsetTop);
```

### **Example**

```html
<div class="parent">
  <div id="child">Child</div>
</div>
```

```css
.parent {
  position: relative;
  padding: 20px;
}

#child {
  position: absolute;
  top: 50px;
  left: 30px;
}
```

```javascript
const child = document.getElementById("child");

console.log(child.offsetTop);
console.log(child.offsetLeft);
```

### **Difference between offsetParent and parentElement**

- `parentElement` returns the immediate parent element.
- `offsetParent` returns the element used as the positioning reference for offset measurements, which is often the nearest positioned ancestor.

**Interview point:** Use `getBoundingClientRect()` for viewport-relative positioning, such as positioning tooltips and popovers.

# **25. How do you handle form manipulation in the DOM using JavaScript?**

JavaScript allows you to read form values, validate inputs, handle submissions, and update form controls.

### **HTML**

```html
<form id="loginForm">
  <input type="text" id="username" placeholder="Username" required />

  <input type="password" id="password" placeholder="Password" required />

  <button type="submit">Login</button>
</form>

<p id="message"></p>
```

### **JavaScript**

```javascript
const form = document.getElementById("loginForm");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const username = document.getElementById("username").value;

  const password = document.getElementById("password").value;

  if (!username || !password) {
    document.getElementById("message").textContent =
      "Please fill in all fields";

    return;
  }

  document.getElementById("message").textContent =
    "Form submitted successfully";
});
```

### **Access all form values using FormData**

```javascript
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);

  const username = formData.get("username");
  const email = formData.get("email");

  console.log(username, email);
});
```

For `FormData` to retrieve values, the inputs need corresponding `name` attributes.

### **Useful form properties**

```javascript
input.value;
input.checked;
input.disabled;
input.required;
input.validity;
input.validationMessage;
```

### **Built-in validation**

```javascript
const input = document.querySelector("#email");

if (!input.checkValidity()) {
  console.log(input.validationMessage);
}
```

### **Reset form**

```javascript
form.reset();
```

### **Interview points**

- Use `preventDefault()` when you want to handle submission with JavaScript instead of normal browser navigation.
- Use `FormData` for collecting form fields.
- Client-side validation improves user experience, but server-side validation is still necessary.
- Avoid logging or exposing passwords and other sensitive form values.

# **26. Differences between innerText, textContent, and innerHTML**

These are commonly asked DOM interview questions.

### **Example HTML**

```html
<div id="container">
  Hello
  <span style="display:none">Hidden Text</span>
  <strong>World</strong>
</div>
```

### **1. textContent**

Returns the text content of the element and its descendants, including text in hidden elements.

```javascript
console.log(container.textContent);
```

It does not return HTML tags.

### **2. innerText**

Returns rendered text, generally respecting CSS visibility and layout.

```javascript
console.log(container.innerText);
```

The hidden span's text is generally excluded.

### **3. innerHTML**

Returns the HTML markup inside the element.

```javascript
console.log(container.innerHTML);
```

Example output:

```html
Hello
<span style="display:none">Hidden Text</span>
<strong>World</strong>
```

### **Comparison**

| Feature                                   | innerText       | textContent     | innerHTML          |
| ----------------------------------------- | --------------- | --------------- | ------------------ |
| Returns text                              | Yes             | Yes             | No, returns markup |
| Includes hidden text                      | Generally no    | Yes             | Yes, in markup     |
| Parses HTML when setting                  | No              | No              | Yes                |
| Considers CSS rendering                   | Yes             | No              | No                 |
| Can cause XSS when setting untrusted HTML | No HTML parsing | No HTML parsing | Yes                |

### **Practical recommendation**

```javascript
element.textContent = userInput;
```

Prefer this for displaying user-provided text.

Use `innerHTML` only when you genuinely need to insert HTML and have properly trusted or sanitized the content.

# **27. How do you detect if an element is hidden or visible in the DOM?**

There are multiple ways, depending on what you mean by visible.

### **1. Check display property**

```javascript
const element = document.getElementById("box");

const display = getComputedStyle(element).display;

if (display === "none") {
  console.log("Hidden");
}
```

### **2. Check visibility property**

```javascript
const visibility = getComputedStyle(element).visibility;

if (visibility === "hidden") {
  console.log("Hidden");
}
```

### **3. Check opacity**

```javascript
const opacity = getComputedStyle(element).opacity;

if (Number(opacity) === 0) {
  console.log("Fully transparent");
}
```

### **4. Check dimensions**

```javascript
const rect = element.getBoundingClientRect();

if (rect.width === 0 || rect.height === 0) {
  console.log("No visible dimensions");
}
```

This is not a complete visibility test. An element may have dimensions but still be covered by another element or outside the viewport.

### **5. Check whether element is in the viewport**

```javascript
function isInViewport(element) {
  const rect = element.getBoundingClientRect();

  return (
    rect.top < window.innerHeight &&
    rect.bottom > 0 &&
    rect.left < window.innerWidth &&
    rect.right > 0
  );
}
```

### **Comparison**

| Property           | Behavior                                               |
| ------------------ | ------------------------------------------------------ |
| display: none      | Removed from layout                                    |
| visibility: hidden | Occupies layout space but is invisible                 |
| opacity: 0         | Transparent but still occupies layout space            |
| hidden attribute   | Element is hidden by browser styling unless overridden |

**Senior interview point:** There is no single property that perfectly determines whether an element is visually perceivable. Choose the check based on whether you mean CSS visibility, viewport intersection, or actual visual exposure.

# **28. Differences between client and offset properties**

This question commonly refers to `clientWidth`, `clientHeight`, `clientTop`, `clientLeft` versus `offsetWidth`, `offsetHeight`, `offsetTop`, and `offsetLeft`.

### **Client properties**

- `clientWidth`: Content + padding, excluding border and vertical scrollbar.
- `clientHeight`: Content + padding, excluding border and horizontal scrollbar.
- `clientTop`: Top border width.
- `clientLeft`: Left border width (may also account for a left-side scrollbar in certain layouts).

### **Offset properties**

- `offsetWidth`: Content + padding + border + scrollbar.
- `offsetHeight`: Content + padding + border + scrollbar.
- `offsetTop`: Top position relative to offsetParent.
- `offsetLeft`: Left position relative to offsetParent.

### **Visual example**

**Element box model**

**Margin (excluded from both)**

**Border**

**Padding**

**Content**

clientWidth: content + paddingoffsetWidth: client area + border

### **Example**

```javascript
const element = document.getElementById("box");

console.log("Client width:", element.clientWidth);
console.log("Offset width:", element.offsetWidth);

console.log("Client height:", element.clientHeight);
console.log("Offset height:", element.offsetHeight);
```

### **Quick comparison**

| Property        | Client                 | Offset                                 |
| --------------- | ---------------------- | -------------------------------------- |
| Width           | Content + padding      | Content + padding + border + scrollbar |
| Height          | Content + padding      | Content + padding + border + scrollbar |
| Position        | No position properties | Relative to offsetParent               |
| Border included | No                     | Yes                                    |

# **29. How can you handle scroll events in the DOM using JavaScript?**

Use `addEventListener("scroll", callback)`.

### **Example: Detect page scrolling**

```javascript
window.addEventListener("scroll", () => {
  console.log(window.scrollY);
});
```

### **Example: Show back-to-top button**

```html
<button id="topButton" hidden>Back to Top</button>
```

```javascript
const button = document.getElementById("topButton");

window.addEventListener("scroll", () => {
  button.hidden = window.scrollY < 300;
});

button.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
```

### **Example: Detect whether an element is scrolled to the bottom**

```javascript
const container = document.getElementById("container");

container.addEventListener("scroll", () => {
  const isAtBottom =
    container.scrollTop + container.clientHeight >= container.scrollHeight - 1;

  if (isAtBottom) {
    console.log("Reached bottom");
  }
});
```

### **Important scroll properties**

| Property     | Meaning                         |
| ------------ | ------------------------------- |
| scrollTop    | Vertical scroll position        |
| scrollLeft   | Horizontal scroll position      |
| scrollHeight | Total scrollable content height |
| scrollWidth  | Total scrollable content width  |
| clientHeight | Visible inner height            |
| clientWidth  | Visible inner width             |

### **Performance consideration: Throttling**

Scroll events can fire very frequently. Expensive work inside a scroll handler can cause performance problems.

```javascript
let ticking = false;

window.addEventListener(
  "scroll",
  () => {
    if (ticking) return;

    ticking = true;

    requestAnimationFrame(() => {
      console.log(window.scrollY);

      ticking = false;
    });
  },
  { passive: true },
);
```

### **When should you use IntersectionObserver?**

For infinite scrolling, lazy loading images, and detecting when elements enter the viewport, `IntersectionObserver` is often preferable to manually checking scroll positions.

```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      console.log("Element visible");
    }
  });
});

observer.observe(document.querySelector("#target"));
```

# **30. Differences between createDocumentFragment() and createElement()**

Both are used to create DOM content, but their purposes differ.

### **createElement()**

Creates an individual DOM element.

```javascript
const div = document.createElement("div");

div.textContent = "Hello";

document.body.appendChild(div);
```

### **createDocumentFragment()**

Creates a lightweight container that is not part of the document tree.

You can add multiple nodes to it and then append the fragment to the DOM.

```javascript
const fragment = document.createDocumentFragment();

for (let i = 1; i <= 5; i++) {
  const li = document.createElement("li");

  li.textContent = `Item ${i}`;

  fragment.appendChild(li);
}

document.getElementById("list").appendChild(fragment);
```

### **Example HTML**

```html
<ul id="list"></ul>
```

### **How it works**

DocumentFragment

**li**

Item 1

**li**

Item 2

**li**

Item 3

Append fragment

**ul#list**

Contains the three li elements

When the fragment is appended, its children are moved into the target DOM element. The fragment itself does not become a child of the target.

### **Comparison**

| Feature              | createElement                | createDocumentFragment         |
| -------------------- | ---------------------------- | ------------------------------ |
| Creates              | Individual element           | Temporary container            |
| Becomes DOM element  | Yes, when inserted           | No                             |
| Can contain children | Yes                          | Yes                            |
| Useful for           | Creating individual elements | Building groups of nodes       |
| Appending            | Inserts element              | Moves its children into target |

### **Performance consideration**

DocumentFragment can make batch DOM construction easier and reduce intermediate DOM updates. However, it is not automatically faster in every browser or scenario. Measure performance before optimizing.

# **Final revision: DOM methods cheat sheet**

| #   | Method / Property          | Purpose                         |
| --- | -------------------------- | ------------------------------- |
| 1   | `getElementById()`         | Select by ID                    |
| 2   | `getElementsByClassName()` | Select by class                 |
| 3   | `getElementsByTagName()`   | Select by tag                   |
| 4   | `querySelector()`          | First matching element          |
| 5   | `querySelectorAll()`       | All matching elements           |
| 6   | `addEventListener()`       | Attach event listener           |
| 7   | `stopPropagation()`        | Stop event propagation          |
| 8   | `createElement()`          | Create element                  |
| 9   | `textContent`              | Get/set text                    |
| 10  | `innerHTML`                | Get/set HTML                    |
| 11  | `style`                    | Modify inline CSS               |
| 12  | `setAttribute()`           | Set attribute                   |
| 13  | `getAttribute()`           | Read attribute                  |
| 14  | `appendChild()`            | Append child                    |
| 15  | `insertBefore()`           | Insert before reference         |
| 16  | `remove()`                 | Remove element                  |
| 17  | `parentNode`               | Access parent node              |
| 18  | `cloneNode()`              | Clone node                      |
| 19  | `classList`                | Manage classes                  |
| 20  | `dataset`                  | Access data attributes          |
| 21  | `getBoundingClientRect()`  | Get position and dimensions     |
| 22  | `getComputedStyle()`       | Get computed CSS                |
| 23  | `closest()`                | Find nearest matching ancestor  |
| 24  | `contains()`               | Check DOM containment           |
| 25  | `createDocumentFragment()` | Create temporary node container |

## **Important senior-level practical exercises**

These are useful follow-up coding exercises based on the 30 concepts:

1. Implement event delegation for a dynamic table with Edit and Delete buttons.
2. Build a reusable modal using DOM manipulation, Escape handling, and event cleanup.
3. Implement infinite scrolling using `IntersectionObserver`.
4. Create a dropdown with outside-click detection.
5. Build a DOM-based accordion with keyboard accessibility.
6. Implement a drag-and-drop list.
7. Create a dynamic form from a JSON schema.
8. Implement a scroll progress indicator.
9. Build a tooltip that uses `getBoundingClientRect()`.
10. Implement a searchable list with dynamic element creation and removal.

**One important React interview connection:** React uses its own rendering and reconciliation process to manage DOM updates. In React applications, prefer state, props, refs, and React event handlers over directly modifying DOM nodes. Use direct DOM access when necessary, such as measuring dimensions, managing focus, integrating third-party libraries, or using browser APIs.

# **10 JavaScript DOM Machine-Coding Exercises with Solutions**

These exercises use **vanilla JavaScript**, without React or external libraries. Each solution demonstrates DOM manipulation, event handling, cleanup, accessibility, and practical edge cases.

The examples are independent. You can place each HTML snippet in a page and its JavaScript in a separate `<script>` or JS file.

## **1. Implement event delegation for a dynamic table with Edit and Delete buttons**

**Concepts:** Event bubbling, `closest()`, `data-*` attributes, event delegation.

Event delegation means attaching one event listener to a parent instead of adding listeners to every child element.

This is especially useful when table rows are dynamically added.

### **HTML**

```html
<table border="1" id="userTable">
  <thead>
    <tr>
      <th>ID</th>
      <th>Name</th>
      <th>Action</th>
    </tr>
  </thead>

  <tbody>
    <tr data-id="1">
      <td>1</td>
      <td>John</td>
      <td>
        <button data-action="edit">Edit</button>
        <button data-action="delete">Delete</button>
      </td>
    </tr>

    <tr data-id="2">
      <td>2</td>
      <td>David</td>
      <td>
        <button data-action="edit">Edit</button>
        <button data-action="delete">Delete</button>
      </td>
    </tr>
  </tbody>
</table>
```

### **JavaScript**

```javascript
const table = document.querySelector("#userTable");

table.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");

  if (!button || !table.contains(button)) {
    return;
  }

  const row = button.closest("tr");
  const userId = row.dataset.id;
  const action = button.dataset.action;

  if (action === "edit") {
    const nameCell = row.children[1];
    const currentName = nameCell.textContent;

    const newName = prompt("Enter new name:", currentName);

    if (newName !== null && newName.trim()) {
      nameCell.textContent = newName.trim();
    }
  }

  if (action === "delete") {
    const confirmed = confirm("Delete this user?");

    if (confirmed) {
      row.remove();
    }
  }
});
```

### **Dynamically adding a row**

```javascript
function addUser(id, name) {
  const tbody = table.querySelector("tbody");

  const row = document.createElement("tr");
  row.dataset.id = id;

  const idCell = document.createElement("td");
  idCell.textContent = id;

  const nameCell = document.createElement("td");
  nameCell.textContent = name;

  const actionCell = document.createElement("td");

  const editButton = document.createElement("button");
  editButton.textContent = "Edit";
  editButton.dataset.action = "edit";

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.dataset.action = "delete";

  actionCell.append(editButton, deleteButton);
  row.append(idCell, nameCell, actionCell);

  tbody.appendChild(row);
}

addUser(3, "Michael");
```

The new row automatically works with the original event listener.

**Interview points:**

- Event delegation reduces the number of event listeners.
- It works for dynamically added elements.
- `event.target` identifies the originating element.
- `closest()` finds the relevant button or row.
- Always validate that the event originated inside the intended parent.

## **2. Build a reusable modal using DOM manipulation, Escape handling, and event cleanup**

**Concepts:** `createElement`, `append`, event listeners, keyboard accessibility, cleanup.

We will create a modal dynamically using JavaScript.

### **JavaScript**

```javascript
function createModal() {
  let overlay = null;
  let previouslyFocused = null;
  let handleKeyDown = null;
  let handleOverlayClick = null;

  function close() {
    if (!overlay) return;

    overlay.removeEventListener("click", handleOverlayClick);
    document.removeEventListener("keydown", handleKeyDown);

    overlay.remove();
    overlay = null;

    previouslyFocused?.focus();
  }

  function open({ title, message }) {
    if (overlay) return;

    previouslyFocused = document.activeElement;

    overlay = document.createElement("div");
    overlay.className = "modal-overlay";

    const dialog = document.createElement("div");
    dialog.className = "modal";
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-labelledby", "modal-title");

    const heading = document.createElement("h2");
    heading.id = "modal-title";
    heading.textContent = title;

    const content = document.createElement("p");
    content.textContent = message;

    const closeButton = document.createElement("button");
    closeButton.textContent = "Close";
    closeButton.type = "button";
    closeButton.addEventListener("click", close);

    dialog.append(heading, content, closeButton);
    overlay.appendChild(dialog);

    handleOverlayClick = (event) => {
      if (event.target === overlay) {
        close();
      }
    };

    handleKeyDown = (event) => {
      if (event.key === "Escape") {
        close();
      }
    };

    overlay.addEventListener("click", handleOverlayClick);
    document.addEventListener("keydown", handleKeyDown);

    document.body.appendChild(overlay);

    closeButton.focus();
  }

  return { open, close };
}

const modal = createModal();

document.querySelector("#openModal").addEventListener("click", () => {
  modal.open({
    title: "Welcome",
    message: "This is a reusable DOM modal.",
  });
});
```

### **HTML**

```html
<button id="openModal">Open Modal</button>
```

### **CSS**

```css
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgb(0 0 0 / 50%);
  display: grid;
  place-items: center;
  z-index: 1000;
}

.modal {
  background: white;
  padding: 24px;
  border-radius: 8px;
  width: min(400px, 90%);
}
```

**Important production improvement:** This example restores focus and supports Escape, but it does not implement a complete focus trap. A production modal should also:

- Keep Tab and Shift+Tab inside the dialog.
- Make background content unavailable to keyboard and assistive technology.
- Handle nested dialogs if supported.
- Consider using the native `<dialog>` element.

**Interview points:** Explain why event listeners must be removed when the modal closes, why focus restoration matters, and how repeated opening is prevented from creating duplicate modals.

## **3. Implement infinite scrolling using&#x20;**`IntersectionObserver`

**Concepts:** IntersectionObserver, lazy loading, pagination, API requests, request cleanup.

Instead of listening to every scroll event, we observe a sentinel element near the bottom of the list.

### **HTML**

```html
<div id="list"></div>
<div id="sentinel"></div>
<p id="status" aria-live="polite"></p>
```

### **JavaScript**

```javascript
const list = document.querySelector("#list");
const sentinel = document.querySelector("#sentinel");
const status = document.querySelector("#status");

let page = 1;
let loading = false;
let hasMore = true;
let controller = null;

async function loadItems() {
  if (loading || !hasMore) return;

  loading = true;
  status.textContent = "Loading...";

  controller = new AbortController();

  try {
    const response = await fetch(`/api/products?page=${page}&limit=10`, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error("Failed to load products");
    }

    const data = await response.json();

    const fragment = document.createDocumentFragment();

    data.items.forEach((item) => {
      const element = document.createElement("div");
      element.className = "product";
      element.textContent = item.name;

      fragment.appendChild(element);
    });

    list.appendChild(fragment);

    page += 1;
    hasMore = data.hasMore;

    status.textContent = hasMore ? "" : "No more products";
  } catch (error) {
    if (error.name !== "AbortError") {
      status.textContent = "Could not load products.";
      console.error(error);
    }
  } finally {
    loading = false;
  }
}

const observer = new IntersectionObserver(
  (entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      loadItems();
    }
  },
  {
    root: null,
    rootMargin: "200px",
    threshold: 0,
  },
);

observer.observe(sentinel);

loadItems();

// Call this when the page/component is disposed.
function cleanupInfiniteScroll() {
  observer.disconnect();
  controller?.abort();
}
```

### **How it works**

1. Browser observes the sentinel.
2. Sentinel approaches the viewport.
3. IntersectionObserver invokes its callback.
4. API request fetches the next page.
5. New elements are appended.
6. Observer detects the sentinel again as the list grows.

**Important edge cases:**

- Prevent duplicate requests with `loading`.
- Stop loading when `hasMore` becomes false.
- Handle failed requests so the user can retry.
- Abort requests when the page is disposed.
- If the API returns fewer records than expected, use the API's actual pagination metadata.

For a React component, disconnect the observer and abort any outstanding request in the effect cleanup.

## **4. Create a dropdown with outside-click detection**

**Concepts:** `contains()`, `closest()`, `pointerdown`, Escape handling.

### **HTML**

```html
<div class="dropdown" id="dropdown">
  <button id="dropdownButton" aria-expanded="false">Select options</button>

  <ul id="dropdownMenu" hidden>
    <li><button type="button">Option 1</button></li>
    <li><button type="button">Option 2</button></li>
    <li><button type="button">Option 3</button></li>
  </ul>
</div>
```

### **JavaScript**

```javascript
const dropdown = document.querySelector("#dropdown");
const button = document.querySelector("#dropdownButton");
const menu = document.querySelector("#dropdownMenu");

function openDropdown() {
  menu.hidden = false;
  button.setAttribute("aria-expanded", "true");
}

function closeDropdown() {
  menu.hidden = true;
  button.setAttribute("aria-expanded", "false");
}

button.addEventListener("click", () => {
  if (menu.hidden) {
    openDropdown();
  } else {
    closeDropdown();
  }
});

function handleOutsideClick(event) {
  if (!dropdown.contains(event.target)) {
    closeDropdown();
  }
}

function handleEscape(event) {
  if (event.key === "Escape" && !menu.hidden) {
    closeDropdown();
    button.focus();
  }
}

document.addEventListener("pointerdown", handleOutsideClick);
document.addEventListener("keydown", handleEscape);

// Cleanup when dropdown is no longer needed.
function cleanupDropdown() {
  document.removeEventListener("pointerdown", handleOutsideClick);
  document.removeEventListener("keydown", handleEscape);
}
```

**Why use&#x20;**`pointerdown`**&#x20;instead of&#x20;**`click`**?**

`pointerdown` detects mouse, touch, and pen input earlier in the interaction. It is useful for outside-click handling.

**Interview edge cases:**

- Clicking inside the menu must not close it.
- Escape should close it.
- Focus should be restored to the trigger.
- Support keyboard navigation between menu items if building a true ARIA menu. For a simple list of choices, native buttons or a native `<select>` may be more appropriate.

## **5. Build a DOM-based accordion with keyboard accessibility**

**Concepts:** `button`, `aria-expanded`, `hidden`, keyboard interaction.

Using actual buttons provides built-in keyboard support: Tab, Enter, and Space.

### **HTML**

```html
<div id="accordion">
  <section class="accordion-item">
    <h3>
      <button
        class="accordion-trigger"
        aria-expanded="false"
        aria-controls="panel-1"
        id="trigger-1"
      >
        What is JavaScript?
      </button>
    </h3>

    <div id="panel-1" role="region" aria-labelledby="trigger-1" hidden>
      JavaScript is a programming language.
    </div>
  </section>

  <section class="accordion-item">
    <h3>
      <button
        class="accordion-trigger"
        aria-expanded="false"
        aria-controls="panel-2"
        id="trigger-2"
      >
        What is the DOM?
      </button>
    </h3>

    <div id="panel-2" role="region" aria-labelledby="trigger-2" hidden>
      DOM represents a document as a tree of objects.
    </div>
  </section>
</div>
```

### **JavaScript**

```javascript
const accordion = document.querySelector("#accordion");

accordion.addEventListener("click", (event) => {
  const trigger = event.target.closest(".accordion-trigger");

  if (!trigger || !accordion.contains(trigger)) return;

  const panelId = trigger.getAttribute("aria-controls");
  const panel = document.getElementById(panelId);

  const isExpanded = trigger.getAttribute("aria-expanded") === "true";

  // Close other panels: single-open accordion.
  accordion.querySelectorAll(".accordion-trigger").forEach((button) => {
    const otherPanel = document.getElementById(
      button.getAttribute("aria-controls"),
    );

    button.setAttribute("aria-expanded", "false");
    otherPanel.hidden = true;
  });

  // Toggle the selected panel.
  if (!isExpanded) {
    trigger.setAttribute("aria-expanded", "true");
    panel.hidden = false;
  }
});
```

### **Optional keyboard navigation between headers**

```javascript
accordion.addEventListener("keydown", (event) => {
  const triggers = [...accordion.querySelectorAll(".accordion-trigger")];

  const currentIndex = triggers.indexOf(event.target);

  if (currentIndex === -1) return;

  let nextIndex = currentIndex;

  if (event.key === "ArrowDown") {
    nextIndex = (currentIndex + 1) % triggers.length;
  } else if (event.key === "ArrowUp") {
    nextIndex = (currentIndex - 1 + triggers.length) % triggers.length;
  } else if (event.key === "Home") {
    nextIndex = 0;
  } else if (event.key === "End") {
    nextIndex = triggers.length - 1;
  } else {
    return;
  }

  event.preventDefault();
  triggers[nextIndex].focus();
});
```

**Interview points:**

- `aria-expanded` communicates the current state.
- `aria-controls` associates a trigger with its panel.
- `hidden` removes the closed panel from normal display and accessibility exposure.
- Event delegation allows dynamically added accordion sections to work.

## **6. Implement a drag-and-drop list**

**Concepts:** HTML Drag and Drop API, `dragstart`, `dragover`, `drop`, DOM insertion.

### **HTML**

```html
<ul id="taskList">
  <li draggable="true" data-id="1">Learn JavaScript</li>
  <li draggable="true" data-id="2">Learn React</li>
  <li draggable="true" data-id="3">Learn Node.js</li>
  <li draggable="true" data-id="4">Build a project</li>
</ul>
```

### **CSS**

```css
#taskList {
  width: 300px;
  padding: 0;
  list-style: none;
}

#taskList li {
  padding: 12px;
  margin: 8px 0;
  border: 1px solid #aaa;
  cursor: grab;
}

#taskList li.dragging {
  opacity: 0.4;
}

#taskList li.drag-over {
  border-top: 3px solid blue;
}
```

### **JavaScript**

```javascript
const taskList = document.querySelector("#taskList");

let draggedItem = null;

taskList.addEventListener("dragstart", (event) => {
  const item = event.target.closest("li[draggable='true']");

  if (!item) return;

  draggedItem = item;

  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", item.dataset.id);

  item.classList.add("dragging");
});

taskList.addEventListener("dragover", (event) => {
  event.preventDefault();

  const target = event.target.closest("li[draggable='true']");

  taskList.querySelectorAll(".drag-over").forEach((item) => {
    item.classList.remove("drag-over");
  });

  if (target && target !== draggedItem) {
    target.classList.add("drag-over");
  }
});

taskList.addEventListener("drop", (event) => {
  event.preventDefault();

  const target = event.target.closest("li[draggable='true']");

  if (!draggedItem || !target || target === draggedItem) {
    return;
  }

  const rect = target.getBoundingClientRect();
  const insertAfter = event.clientY > rect.top + rect.height / 2;

  if (insertAfter) {
    target.after(draggedItem);
  } else {
    target.before(draggedItem);
  }

  target.classList.remove("drag-over");
});

taskList.addEventListener("dragend", () => {
  draggedItem?.classList.remove("dragging");

  taskList.querySelectorAll(".drag-over").forEach((item) => {
    item.classList.remove("drag-over");
  });

  draggedItem = null;
});
```

### **How it works**

1. `dragstart` identifies the dragged element.
2. `dragover` allows dropping by calling `preventDefault()`.
3. `drop` calculates whether the dragged element belongs before or after the target.
4. `before()` or `after()` changes the DOM order.
5. `dragend` resets the visual state.

**Senior-level improvement:** HTML drag-and-drop is not sufficient for keyboard-only or many touch interactions. Provide accessible Move Up and Move Down buttons, and maintain the item order in application data rather than treating DOM order as the only source of truth.

## **7. Create a dynamic form from a JSON schema**

**Concepts:** JSON configuration, dynamic element creation, validation, `FormData`.

We will generate inputs based on a schema instead of manually writing each field.

### **JavaScript**

```javascript
const schema = [
  {
    name: "username",
    label: "Username",
    type: "text",
    required: true,
    minLength: 3,
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    required: true,
  },
  {
    name: "age",
    label: "Age",
    type: "number",
    required: true,
    min: 13,
    max: 100,
  },
  {
    name: "country",
    label: "Country",
    type: "select",
    required: true,
    options: ["India", "USA", "UK"],
  },
];

function createForm(schema) {
  const form = document.createElement("form");

  schema.forEach((field) => {
    const wrapper = document.createElement("div");

    const label = document.createElement("label");
    label.textContent = field.label;
    label.htmlFor = field.name;

    let input;

    if (field.type === "select") {
      input = document.createElement("select");

      const placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = "Select an option";
      input.appendChild(placeholder);

      field.options.forEach((optionValue) => {
        const option = document.createElement("option");
        option.value = optionValue;
        option.textContent = optionValue;
        input.appendChild(option);
      });
    } else {
      input = document.createElement("input");
      input.type = field.type;
    }

    input.id = field.name;
    input.name = field.name;
    input.required = Boolean(field.required);

    if (field.min !== undefined) {
      input.min = field.min;
    }

    if (field.max !== undefined) {
      input.max = field.max;
    }

    if (field.minLength !== undefined) {
      input.minLength = field.minLength;
    }

    wrapper.append(label, input);
    form.appendChild(wrapper);
  });

  const submitButton = document.createElement("button");
  submitButton.type = "submit";
  submitButton.textContent = "Submit";

  form.appendChild(submitButton);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const values = Object.fromEntries(formData.entries());

    console.log("Form values:", values);
  });

  return form;
}

const form = createForm(schema);
document.body.appendChild(form);
```

### **Example generated data**

```javascript
{
  username: "Sudhir",
  email: "user@example.com",
  age: "25",
  country: "India"
}
```

Note: HTML form values are usually strings, including number inputs. Convert and validate values on the server or in your application layer.

**Senior-level improvements:**

- Support checkbox, radio, textarea, date, and file inputs.
- Add conditional fields.
- Add custom validation rules.
- Support nested schemas.
- Display field-level error messages.
- Use a schema validation library for complex forms.
- Never use arbitrary schema-provided HTML or JavaScript execution.

## **8. Implement a scroll progress indicator**

**Concepts:** Scroll events, document dimensions, `requestAnimationFrame`, CSS width.

The progress bar indicates how far the user has scrolled through the document.

### **HTML**

```html
<div id="progressContainer">
  <div id="progressBar"></div>
</div>
```

### **CSS**

```css
#progressContainer {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 5px;
  z-index: 1000;
  background: #ddd;
}

#progressBar {
  width: 0%;
  height: 100%;
  background: #2563eb;
}
```

### **JavaScript**

```javascript
const progressBar = document.querySelector("#progressBar");

let animationFrameId = null;

function updateProgress() {
  const scrollTop = window.scrollY;

  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress =
    scrollableHeight > 0 ? (scrollTop / scrollableHeight) * 100 : 0;

  progressBar.style.width = `${progress}%`;
}

function handleScroll() {
  if (animationFrameId !== null) return;

  animationFrameId = requestAnimationFrame(() => {
    updateProgress();
    animationFrameId = null;
  });
}

window.addEventListener("scroll", handleScroll, {
  passive: true,
});

window.addEventListener("resize", updateProgress);

updateProgress();

function cleanupProgress() {
  window.removeEventListener("scroll", handleScroll);
  window.removeEventListener("resize", updateProgress);

  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }
}
```

### **Formula**

\\[ \text{Progress} = \frac{\text{ScrollTop}} {\text{ScrollHeight} - \text{ViewportHeight}} \times 100 \\]

**Why use&#x20;**`requestAnimationFrame`**?**

Scroll events can fire frequently. `requestAnimationFrame` limits DOM updates to the browser's rendering cycle.

## **9. Build a tooltip that uses&#x20;**`getBoundingClientRect()`

**Concepts:** Element positioning, viewport coordinates, mouse events, resize and scroll handling.

`getBoundingClientRect()` returns an element's position and dimensions relative to the viewport.

### **HTML**

```html
<button id="tooltipButton">Hover over me</button>

<div id="tooltip" role="tooltip" hidden>This is a helpful tooltip.</div>
```

### **CSS**

```css
#tooltip {
  position: fixed;
  background: #222;
  color: white;
  padding: 8px 12px;
  border-radius: 5px;
  font-size: 13px;
  z-index: 1000;
  pointer-events: none;
}
```

### **JavaScript**

```javascript
const target = document.querySelector("#tooltipButton");
const tooltip = document.querySelector("#tooltip");

function positionTooltip() {
  const rect = target.getBoundingClientRect();

  tooltip.hidden = false;

  const tooltipRect = tooltip.getBoundingClientRect();

  let top = rect.top - tooltipRect.height - 8;
  let left = rect.left + (rect.width - tooltipRect.width) / 2;

  // If there isn't room above, position below.
  if (top < 0) {
    top = rect.bottom + 8;
  }

  // Keep tooltip inside horizontal viewport boundaries.
  left = Math.max(8, Math.min(left, window.innerWidth - tooltipRect.width - 8));

  tooltip.style.top = `${top}px`;
  tooltip.style.left = `${left}px`;
}

function showTooltip() {
  positionTooltip();
}

function hideTooltip() {
  tooltip.hidden = true;
}

target.addEventListener("mouseenter", showTooltip);
target.addEventListener("mouseleave", hideTooltip);

target.addEventListener("focus", showTooltip);
target.addEventListener("blur", hideTooltip);

window.addEventListener("resize", positionTooltip);
window.addEventListener("scroll", positionTooltip, true);

function cleanupTooltip() {
  target.removeEventListener("mouseenter", showTooltip);
  target.removeEventListener("mouseleave", hideTooltip);

  target.removeEventListener("focus", showTooltip);
  target.removeEventListener("blur", hideTooltip);

  window.removeEventListener("resize", positionTooltip);
  window.removeEventListener("scroll", positionTooltip, true);
}
```

### **How&#x20;**`getBoundingClientRect()`**&#x20;works**

For example:

```javascript
const rect = target.getBoundingClientRect();

console.log(rect.top);
console.log(rect.left);
console.log(rect.width);
console.log(rect.height);
console.log(rect.bottom);
console.log(rect.right);
```

Important distinction:

- `getBoundingClientRect()` gives viewport-relative coordinates.
- `offsetTop` gives an element's offset relative to its `offsetParent`.
- `position: fixed` uses viewport-relative positioning, making it convenient here.

**Senior-level improvements:**

- Recalculate when the page scrolls or resizes.
- Support tooltips that flip above/below.
- Support keyboard focus.
- Add a delay if needed.
- Consider using Floating UI for production positioning requirements.
- Avoid showing essential information only through a tooltip.

## **10. Implement a searchable list with dynamic element creation and removal**

**Concepts:** Input events, filtering, `createElement`, `DocumentFragment`, DOM updates.

### **HTML**

```html
<input type="search" id="searchInput" placeholder="Search users..." />

<ul id="userList"></ul>

<p id="emptyMessage" hidden>No users found.</p>
```

### **JavaScript**

```javascript
const users = [
  { id: 1, name: "John" },
  { id: 2, name: "David" },
  { id: 3, name: "Michael" },
  { id: 4, name: "Robert" },
  { id: 5, name: "Sudhir" },
];

const searchInput = document.querySelector("#searchInput");
const userList = document.querySelector("#userList");
const emptyMessage = document.querySelector("#emptyMessage");

function renderUsers(data) {
  const fragment = document.createDocumentFragment();

  data.forEach((user) => {
    const li = document.createElement("li");

    li.dataset.id = user.id;

    const name = document.createElement("span");
    name.textContent = user.name;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.type = "button";
    deleteButton.dataset.action = "delete";

    li.append(name, deleteButton);
    fragment.appendChild(li);
  });

  // Replace existing children with the new list.
  userList.replaceChildren(fragment);

  emptyMessage.hidden = data.length !== 0;
}

function searchUsers(query) {
  const normalizedQuery = query.trim().toLowerCase();

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(normalizedQuery),
  );

  renderUsers(filteredUsers);
}

searchInput.addEventListener("input", (event) => {
  searchUsers(event.target.value);
});

// Event delegation for dynamically generated Delete buttons.
userList.addEventListener("click", (event) => {
  const button = event.target.closest('button[data-action="delete"]');

  if (!button) return;

  const row = button.closest("li");
  const userId = Number(row.dataset.id);

  const index = users.findIndex((user) => user.id === userId);

  if (index !== -1) {
    users.splice(index, 1);
  }

  searchUsers(searchInput.value);
});

// Initial rendering.
renderUsers(users);
```

### **How it works**

1. User types in the search box.
2. The `input` event fires.
3. `filter()` searches the original data.
4. `createElement()` creates new list items.
5. `DocumentFragment` groups the new elements.
6. `replaceChildren()` replaces the previous results.
7. Event delegation handles Delete buttons.

**Important:** We use `textContent` rather than `innerHTML` because user-provided text should not be interpreted as HTML.

**Senior-level improvements:**

- Add debounce for expensive searches.
- Use pagination or virtualization for very large lists.
- Keep original data separate from rendered DOM.
- Add sorting and filtering.
- Preserve keyboard focus after deleting an item.

# **Additional senior-level interview challenges**

Here are follow-up scenarios that interviewers can ask after these implementations.

| Exercise         | Follow-up question                                              |
| ---------------- | --------------------------------------------------------------- |
| Event delegation | How do you handle nested buttons and dynamically added rows?    |
| Modal            | How do you implement a complete focus trap?                     |
| Infinite scroll  | How do you prevent duplicate API requests?                      |
| Dropdown         | How do you handle outside clicks on touch devices?              |
| Accordion        | How do you support multiple panels open simultaneously?         |
| Drag and drop    | How do you support keyboard-based reordering?                   |
| Dynamic form     | How do you implement conditional fields and nested validation?  |
| Scroll progress  | How do you optimize frequent scroll events?                     |
| Tooltip          | How do you prevent the tooltip from going outside the viewport? |
| Searchable list  | How do you handle 100,000 records efficiently?                  |

## **Important DOM APIs to remember**

| API                                 | Purpose                                                 |
| ----------------------------------- | ------------------------------------------------------- |
| `document.createElement()`          | Create an HTML element                                  |
| `document.createDocumentFragment()` | Create a temporary container for batching DOM insertion |
| `element.append()`                  | Append nodes or text                                    |
| `element.before()`                  | Insert before an element                                |
| `element.after()`                   | Insert after an element                                 |
| `element.remove()`                  | Remove an element                                       |
| `element.closest()`                 | Find nearest matching ancestor                          |
| `element.contains()`                | Check whether an element contains another               |
| `element.replaceChildren()`         | Replace all child nodes                                 |
| `element.getBoundingClientRect()`   | Get viewport-relative dimensions and position           |
| `element.classList`                 | Add, remove, and toggle CSS classes                     |
| `element.dataset`                   | Access `data-*` attributes                              |
| `IntersectionObserver`              | Observe visibility/intersection                         |
| `MutationObserver`                  | Observe DOM changes                                     |
| `ResizeObserver`                    | Observe element size changes                            |

## **Recommended practice order**

1. Event delegation
2. Searchable list
3. Accordion
4. Dropdown
5. Modal
6. Scroll progress
7. Tooltip
8. Infinite scrolling
9. Dynamic form
10. Drag and drop

**Senior interview focus:** Don't just make the functionality work. Be ready to explain event cleanup, memory leaks, accessibility, performance, browser rendering, security, and edge cases. These are what distinguish a basic DOM implementation from a production-quality implementation.
