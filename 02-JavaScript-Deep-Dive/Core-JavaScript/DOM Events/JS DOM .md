# **1. Document Object Model (DOM) in JavaScript**

The **Document Object Model (DOM)** is a programming interface that represents an HTML document as a tree of objects (nodes).

JavaScript uses the DOM to:

- Access HTML elements.
- Change content and styles.
- Add or remove elements.
- Handle user events.
- Dynamically update webpage content.

## **1. How does the DOM work?**

Consider this HTML:

```html
<html>
  <body>
    <div id="app">
      <h1>Hello World</h1>
      <p>Welcome to JavaScript</p>
    </div>
  </body>
</html>
```

The browser converts this HTML into a DOM tree.

## **DOM tree structure**

**document**

**html**

**body**

**div#app**

**h1**

Hello World

**p**

Welcome to JavaScript

Each HTML element, attribute and text section is represented through DOM nodes.

## **2. Types of DOM nodes**

| Node type | Description            | Example            |
| --------- | ---------------------- | ------------------ |
| Document  | Entire HTML document   | `document`         |
| Element   | HTML element           | `div`, `p`, `h1`   |
| Text      | Text inside an element | `Hello World`      |
| Attribute | Element attribute      | `id="app"`         |
| Comment   | HTML comment           | `<!-- comment -->` |

**Important:** `childNodes` includes text and comment nodes, whereas `children` includes only element nodes.

## **3. DOM Node Properties**

These properties help navigate and inspect DOM nodes.

Consider:

```html
<div id="parent">
  <h1>Hello</h1>
  <p>Welcome</p>
</div>
```

| Property          | Purpose                                                  |
| ----------------- | -------------------------------------------------------- |
| `attributes`      | Returns the element's attributes (`NamedNodeMap`).       |
| `baseURI`         | Returns the node's base URL.                             |
| `childNodes`      | Returns all child nodes, including text nodes.           |
| `firstChild`      | Returns the first child node.                            |
| `lastChild`       | Returns the last child node.                             |
| `nextSibling`     | Returns the next sibling node.                           |
| `nodeName`        | Returns the node's name.                                 |
| `nodeType`        | Returns the node's type.                                 |
| `nodeValue`       | Gets or sets a node's value.                             |
| `ownerDocument`   | Returns the document that owns the node.                 |
| `parentNode`      | Returns the parent node.                                 |
| `previousSibling` | Returns the previous sibling node.                       |
| `textContent`     | Gets or sets text content of a node and its descendants. |

### **Practical example**

```javascript
const parent = document.getElementById("parent");

console.log(parent.nodeName);       // DIV
console.log(parent.nodeType);       // 1
console.log(parent.childNodes);
console.log(parent.firstChild);
console.log(parent.lastChild);
console.log(parent.parentNode);
console.log(parent.textContent);
```

**Interview tip:**

- `nodeType = 1` → Element node.
- `nodeType = 3` → Text node.
- `nodeType = 8` → Comment node.
- `nodeType = 9` → Document node.

## **4. DOM Node Methods**

These methods help create, insert, compare, clone and remove nodes.

| Method                      | Purpose                                                         |
| --------------------------- | --------------------------------------------------------------- |
| `appendChild()`             | Adds a node as the last child.                                  |
| `cloneNode()`               | Clones a node.                                                  |
| `compareDocumentPosition()` | Compares the positions of two nodes.                            |
| `hasAttributes()`           | Checks whether an element has attributes.                       |
| `hasChildNodes()`           | Checks whether a node has children.                             |
| `insertBefore()`            | Inserts a node before another child.                            |
| `isEqualNode()`             | Checks whether two nodes have equivalent structure and content. |
| `isSameNode()`              | Checks whether two references point to the same node.           |
| `normalize()`               | Merges adjacent text nodes and removes empty text nodes.        |
| `removeChild()`             | Removes a child node.                                           |
| `replaceChild()`            | Replaces an existing child node.                                |

Some older DOM methods in your reference, such as `getFeature()` and `isSupported()`, are obsolete and should not be used in modern JavaScript.

### **Practical example**

```javascript
const parent = document.getElementById("parent");

// Create element
const newElement = document.createElement("h2");
newElement.textContent = "New Heading";

// Append element
parent.appendChild(newElement);

// Clone element
const clonedElement = newElement.cloneNode(true);

// Insert before another element
parent.insertBefore(clonedElement, newElement);

// Remove element
parent.removeChild(newElement);
```

**Important:** `cloneNode(true)` performs a deep clone, including descendants. It does not copy event listeners registered using `addEventListener()`.

## **5. DOM Element Methods**

Element methods are specifically used to access and manipulate HTML elements and their attributes.

| Method                     | Purpose                                         |
| -------------------------- | ----------------------------------------------- |
| `getAttribute()`           | Gets an attribute value.                        |
| `getAttributeNS()`         | Gets an attribute using its namespace and name. |
| `getAttributeNode()`       | Returns an attribute node.                      |
| `getAttributeNodeNS()`     | Returns a namespaced attribute node.            |
| `getElementsByTagName()`   | Finds descendant elements by tag name.          |
| `getElementsByTagNameNS()` | Finds elements by namespace and tag name.       |
| `hasAttribute()`           | Checks whether an attribute exists.             |
| `hasAttributeNS()`         | Checks for a namespaced attribute.              |
| `removeAttribute()`        | Removes an attribute.                           |
| `removeAttributeNS()`      | Removes a namespaced attribute.                 |
| `setAttributeNode()`       | Adds or replaces an attribute node.             |
| `setAttributeNodeNS()`     | Adds or replaces a namespaced attribute node.   |

### **Practical example**

```javascript
const element = document.getElementById("parent");

// Get attribute
console.log(element.getAttribute("id"));

// Set attribute
element.setAttribute("class", "container");

// Check attribute
console.log(element.hasAttribute("class"));

// Remove attribute
element.removeAttribute("class");

// Get elements by tag name
const headings = element.getElementsByTagName("h1");

console.log(headings);
```

### **Additional modern DOM methods worth knowing**

These are particularly important in JavaScript and React interviews:

| Method                         | Purpose                                                |
| ------------------------------ | ------------------------------------------------------ |
| `document.getElementById()`    | Finds an element by ID.                                |
| `document.querySelector()`     | Finds the first matching CSS selector.                 |
| `document.querySelectorAll()`  | Finds all matching CSS selectors.                      |
| `element.closest()`            | Finds the nearest matching ancestor, including itself. |
| `element.matches()`            | Checks whether an element matches a CSS selector.      |
| `element.insertAdjacentHTML()` | Inserts HTML at a specified position.                  |
| `element.remove()`             | Removes an element directly.                           |
| `element.replaceWith()`        | Replaces an element.                                   |

## **6. Important DOM interview comparisons**

| Comparison                                   | Difference                                          |
| -------------------------------------------- | --------------------------------------------------- |
| `childNodes` vs `children`                   | All nodes vs only element nodes.                    |
| `firstChild` vs `firstElementChild`          | First node vs first element.                        |
| `nextSibling` vs `nextElementSibling`        | Next node vs next element.                          |
| `textContent` vs `innerText`                 | All descendant text vs rendered, layout-aware text. |
| `innerHTML` vs `textContent`                 | Parses HTML vs treats content as text.              |
| `getElementById` vs `querySelector`          | ID lookup vs CSS selector lookup.                   |
| `querySelectorAll` vs `getElementsByTagName` | Static NodeList vs live HTMLCollection.             |
| `isEqualNode` vs `isSameNode`                | Equivalent contents vs same node identity.          |

## **7. Real-world React scenario**

Imagine a wealth-management dashboard displaying 1,000 customer records.

You need to:

- Find a particular customer.
- Update their status.
- Add a new transaction row.
- Remove an outdated record.

In plain JavaScript, you might manipulate the DOM directly:

```javascript
const status = document.querySelector("#status");
status.textContent = "Active";
```

In React, the preferred approach is to update state:

```javascript
function CustomerStatus() {
  const [status, setStatus] = React.useState("Pending");

  return (
    <div>
      <p>{status}</p>
      <button onClick={() => setStatus("Active")}>
        Activate Customer
      </button>
    </div>
  );
}
```

React updates the DOM based on changes in state. Avoid manually modifying DOM elements managed by React unless you have a specific reason, such as using a ref for focus, measurement or third-party integrations.

## **8. Interview-ready answer**

"The DOM is a programming interface provided by the browser that represents an HTML document as a hierarchical tree of nodes. JavaScript can use DOM APIs to access, create, update and remove elements, attributes and text. For example, querySelector selects an element, textContent updates its text, and appendChild inserts a new node. React uses a declarative approach to update the DOM based on component state."

## **9. Practice interview questions**

Try these common senior JavaScript / React interview questions.

**DOM interview quiz**

5 questions

**1. What is the difference between childNodes and children?**

Both return only HTML elements

childNodes returns all nodes; children returns only elements

children returns text nodes only

**2. What does cloneNode(true) do?**

Clones only the element

Clones the element and its descendants

Moves the original element

**3. Which method returns a static NodeList?**

getElementsByTagName()

querySelectorAll()

Both

**4. What is the difference between isEqualNode() and isSameNode()?**

They are identical

Equal content vs same object identity

Both compare only IDs

**5. In React, what is the preferred way to update rendered content?**

Directly change innerHTML

Update component state

Always use appendChild

Submit answers
