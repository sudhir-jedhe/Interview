***domApi.md***

Here’s the complete implementation, including an example that demonstrates how dynamic content can be added and rendered:

```javascript
/**
 * Virtual DOM implementation for rendering HTML structure dynamically.
 * Author: Yomesh Gupta (https://yomeshgupta.com)
 */

const INDENT_SIZE = 4; // Number of spaces for indentation
const getSpaces = (length) => new Array(length).fill(" ").join("");

class Node {
  constructor(name) {
    this.name = name;
    this.innerHTML = "";
    this.children = [];
  }

  appendChild(node) {
    this.children.push(node);
  }
}

class VDocument extends Node {
  constructor() {
    super("html");
  }

  createElement(nodeName) {
    return new Node(nodeName);
  }

  render() {
    function printTree(currentNode, currentLevel) {
      const spaces = getSpaces(currentLevel * INDENT_SIZE);
      let output = "";

      // Opening tag
      output += `${spaces}<${currentNode.name}>\n`;

      // Add innerHTML content if present
      if (currentNode.innerHTML) {
        output += `${spaces}${getSpaces(INDENT_SIZE)}${currentNode.innerHTML}\n`;
      }

      // Recursively add child nodes
      for (const child of currentNode.children) {
        output += printTree(child, currentLevel + 1);
      }

      // Closing tag
      output += `${spaces}</${currentNode.name}>\n`;

      return output;
    }

    console.log(printTree(this, 0)); // Start rendering from the root node
  }
}

// Example Usage
const vDocument = new VDocument();
const body = vDocument.createElement("body");
const div = vDocument.createElement("div");

div.innerHTML = "Hello, I am a div!";
body.appendChild(div);

// Dynamic Insertion
const div1 = vDocument.createElement("div");
const div2 = vDocument.createElement("div");

div1.innerHTML = "Hello, I am a div 1!";
div2.innerHTML = "Hello, I am a div 2!";

div.appendChild(div1); // div1 nested inside the first div
body.appendChild(div2); // div2 directly added to the body

vDocument.appendChild(body);

// Render the HTML structure
vDocument.render();
```

---

### **Output**

```html
<html>
    <body>
        <div>
            Hello, I am a div!
            <div>
                Hello, I am a div 1!
            </div>
        </div>
        <div>
            Hello, I am a div 2!
        </div>
    </body>
</html>
```

This code represents a fully functional virtual document object model that builds and renders an HTML structure dynamically, supporting nesting and formatted output.

**********************

# `domApi.md`**&#x20;– Building a Mini Virtual DOM Using JavaScript**

This is a good JavaScript interview exercise because it tests **classes, inheritance, object composition, tree traversal, recursion, and DOM concepts**.

One important clarification: this implementation is a simplified, in-memory tree that prints HTML-like output. It is not a complete browser DOM implementation or a React-style Virtual DOM.

Let's understand it step by step.

## **1. Understand the architecture**

The implementation has two classes:

| Class       | Responsibility                                                       |
| ----------- | -------------------------------------------------------------------- |
| `Node`      | Represents an individual element and stores its children             |
| `VDocument` | Represents the root document, creates elements, and renders the tree |

The relationship is:

```plaintext
VDocument
   |
   └── html
       |
       └── body
           |
           ├── div
           |   |
           |   └── div1
           |
           └── div2
```

Each node contains:

- `name`: Element name, such as `div` or `body`.
- `innerHTML`: Text or HTML-like content.
- `children`: An array of child nodes.

## **2. Explanation of the original code**

### **Step 1: Indentation helper**

```javascript
const INDENT_SIZE = 4;

const getSpaces = length =>
  new Array(length).fill(" ").join("");
```

This creates a string containing the requested number of spaces.

Example:

```javascript
console.log(getSpaces(4)); // "    "
```

It is used to indent nested elements when printing the tree.

### **Step 2: Node class**

```javascript
class Node {
  constructor(name) {
    this.name = name;
    this.innerHTML = "";
    this.children = [];
  }

  appendChild(node) {
    this.children.push(node);
  }
}
```

Every node stores its name, content, and children.

For example:

```javascript
const div = new Node("div");

div.innerHTML = "Hello";

const child = new Node("p");

child.innerHTML = "Welcome";

div.appendChild(child);
```

The resulting structure is:

```plaintext
div
 ├── Content: Hello
 └── p
     └── Content: Welcome
```

### **Step 3: VDocument class**

```javascript
class VDocument extends Node {
  constructor() {
    super("html");
  }

  createElement(nodeName) {
    return new Node(nodeName);
  }
}
```

`VDocument` extends `Node`.

- `extends` establishes inheritance.
- `super("html")` invokes the parent constructor.
- `createElement()` creates a new element node.

This is an example of object-oriented programming and inheritance.

### **Step 4: Recursive rendering**

The most important part is:

```javascript
function printTree(currentNode, currentLevel) {
  let output = "";

  output += `<${currentNode.name}>\n`;

  for (const child of currentNode.children) {
    output += printTree(child, currentLevel + 1);
  }

  output += `</${currentNode.name}>\n`;

  return output;
}
```

The function calls itself for every child node.

This is called **Depth-First Traversal (DFS)**.

It visits a parent before recursively visiting its children.

### **Step 5: Dynamic insertion**

```javascript
const vDocument = new VDocument();

const body = vDocument.createElement("body");
const div = vDocument.createElement("div");

div.innerHTML = "Hello, I am a div!";

body.appendChild(div);

vDocument.appendChild(body);
```

The tree is built dynamically in memory. Calling `render()` traverses the completed tree and generates the output.

## **3. Important limitations in the original implementation**

The code is a useful basic exercise, but calling it a fully functional Virtual DOM is inaccurate.

| Limitation             | Explanation                                                                        |
| ---------------------- | ---------------------------------------------------------------------------------- |
| No attributes          | Cannot represent `id`, `class`, `style`, etc.                                      |
| No text nodes          | Text is stored directly on elements.                                               |
| No parent reference    | Cannot navigate from a child to its parent.                                        |
| No removal API         | Cannot remove or replace children.                                                 |
| No validation          | Can append invalid values or create cycles.                                        |
| No HTML escaping       | Raw content can produce unintended markup or XSS if it comes from untrusted input. |
| Fixed content ordering | `innerHTML` is always printed before children, regardless of insertion order.      |
| No real DOM updates    | `render()` only prints a string to the console.                                    |

### **Important interview point:&#x20;**`innerHTML`**&#x20;is misleading here**

In a real browser DOM, `innerHTML` parses and represents HTML markup.

In this implementation, `innerHTML` is simply a string property. It does not parse the content into child nodes.

For example:

```javascript
div.innerHTML = "<h1>Hello</h1>";
```

The implementation prints the string as markup, but does not create a separate `h1` node in its tree.

Also, because the content is printed directly, untrusted content could inject markup into the generated output.

## **4. Improved implementation: Mini DOM API**

For a senior interview, I would extend the implementation to support:

1. Element nodes.
2. Text nodes.
3. Parent-child relationships.
4. Dynamic insertion and removal.
5. Attributes.
6. Recursive rendering.
7. Basic validation and HTML escaping.

Here is a more complete implementation:

```javascript
// Escape special HTML characters.
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return entities[char];
  });
}

// Base node class.
class VNode {
  constructor() {
    this.parent = null;
  }
}

// Text node.
class VText extends VNode {
  constructor(text) {
    super();
    this.text = String(text);
  }
}

// Element node.
class VElement extends VNode {
  constructor(tagName) {
    super();

    this.tagName = tagName;
    this.children = [];
    this.attributes = {};
  }

  setAttribute(name, value) {
    this.attributes[name] = String(value);
  }

  appendChild(node) {
    if (!(node instanceof VNode)) {
      throw new TypeError("Child must be a VNode");
    }

    // Prevent appending itself or an ancestor.
    let current = this;

    while (current) {
      if (current === node) {
        throw new Error("Cannot create a circular node tree");
      }

      current = current.parent;
    }

    // Move node from its previous parent.
    if (node.parent) {
      const oldParent = node.parent;

      const index = oldParent.children.indexOf(node);

      if (index !== -1) {
        oldParent.children.splice(index, 1);
      }
    }

    this.children.push(node);
    node.parent = this;

    return node;
  }

  removeChild(node) {
    const index = this.children.indexOf(node);

    if (index === -1) {
      throw new Error("Node is not a child of this element");
    }

    this.children.splice(index, 1);
    node.parent = null;

    return node;
  }
}

// Document class.
class VDocument {
  constructor() {
    this.documentElement = new VElement("html");
  }

  createElement(tagName) {
    return new VElement(tagName);
  }

  createTextNode(text) {
    return new VText(text);
  }

  render() {
    function serialize(node) {
      // Text node.
      if (node instanceof VText) {
        return escapeHTML(node.text);
      }

      // Attributes.
      const attributes = Object.entries(node.attributes)
        .map(([key, value]) => {
          return `${key}="${escapeHTML(value)}"`;
        })
        .join(" ");

      const openingTag = attributes
        ? `<${node.tagName} ${attributes}>`
        : `<${node.tagName}>`;

      // Render children recursively.
      const childrenHTML = node.children
        .map(serialize)
        .join("");

      return `${openingTag}${childrenHTML}</${node.tagName}>`;
    }

    return serialize(this.documentElement);
  }
}

// Example usage.
const document = new VDocument();

const body = document.createElement("body");

const div = document.createElement("div");

div.setAttribute("id", "container");
div.setAttribute("class", "wrapper");

div.appendChild(
  document.createTextNode("Hello World")
);

const heading = document.createElement("h1");

heading.appendChild(
  document.createTextNode("Welcome")
);

div.appendChild(heading);
body.appendChild(div);

document.documentElement.appendChild(body);

console.log(document.render());
```

Output:

```html
<html><body><div id="container" class="wrapper">Hello World<h1>Welcome</h1></div></body></html>
```

This version is still a simplified implementation. It does not implement all browser DOM APIs, HTML parsing, event handling, namespaces, or HTML void-element rules.

## **5. How recursion works in the improved implementation**

Consider:

```plaintext
html
 └── body
      └── div
           ├── Text: Hello World
           └── h1
                └── Text: Welcome
```

The `serialize()` function follows this execution order:

```plaintext
serialize(html)
    |
    └── serialize(body)
          |
          └── serialize(div)
                |
                ├── serialize(Text)
                |
                └── serialize(h1)
                      |
                      └── serialize(Text)
```

This is a depth-first traversal.

The resulting complexity for a tree with `n` nodes and total output length `L` is:

- **Time:** O(n + L), including output serialization.
- **Traversal stack:** O(d), where `d` is maximum tree depth.
- **Output storage:** O(L).

## **6. Difference between Browser DOM and this Mini DOM**

| Feature             | Browser DOM                 | Mini DOM implementation |
| ------------------- | --------------------------- | ----------------------- |
| Element creation    | `document.createElement()`  | `createElement()`       |
| Text node           | `document.createTextNode()` | `createTextNode()`      |
| Append child        | `appendChild()`             | `appendChild()`         |
| Remove child        | `removeChild()`             | `removeChild()`         |
| Attributes          | Full attribute API          | Basic `setAttribute()`  |
| Parent relationship | `parentNode`                | `parent`                |
| Event handling      | Supported                   | Not implemented         |
| HTML parsing        | Supported                   | Not implemented         |
| Rendering           | Browser rendering engine    | String serialization    |
| CSS/layout          | Supported                   | Not implemented         |

## **7. Connection with React Virtual DOM**

This is where the interview question becomes interesting.

Your implementation builds a tree of JavaScript objects representing elements. React also uses an internal representation of UI elements and manages updates to the host environment.

Simplified React update flow:

```plaintext
Component State Changes
         |
         v
React Render Phase
         |
         v
New Element Tree
         |
         v
Reconciliation
         |
         v
Determine Required Changes
         |
         v
Commit Phase
         |
         v
Update Browser DOM
```

Your implementation:

```plaintext
Create Nodes
    |
    v
Build Tree
    |
    v
Traverse Tree
    |
    v
Generate HTML String
```

**Important distinction:** Your implementation does not perform reconciliation or update an existing browser DOM. It serializes the entire in-memory tree into a string.

React's implementation is much more sophisticated. It uses Fiber to coordinate rendering work, reconciliation, and committing updates.

## **8. Senior interview questions**

**Q1. What is the difference between a DOM node and an element node?**

A node is a general interface in the DOM hierarchy. An element is a specific type of node representing an HTML or XML element.

Examples of nodes include:

- Document nodes.
- Element nodes.
- Text nodes.
- Comment nodes.

**Q2. Why do we use recursion to render a DOM tree?**

Because each element can contain children, and each child can contain additional children. Recursion naturally handles arbitrary nesting.

**Q3. What is the difference between&#x20;**`appendChild()`**&#x20;and&#x20;**`createElement()`**?**

- `createElement()` creates a new element.
- `appendChild()` inserts an existing node into a parent.

Creating an element does not automatically insert it into the document.

**Q4. Why do we maintain a parent reference?**

It allows us to navigate upward through the tree, remove nodes from their parent, and check for invalid circular relationships.

**Q5. What happens if a node is appended to another parent?**

In the browser DOM, an existing node is moved from its old parent to the new parent. It is not duplicated. The improved implementation follows this basic behavior.

**Q6. What is the difference between&#x20;**`innerHTML`**&#x20;and&#x20;**`createTextNode()`**?**

`innerHTML` parses markup into DOM content. `createTextNode()` creates a text node and treats its input as text rather than HTML.

**Q7. How would you optimise rendering a large tree?**

Possible improvements include:

- Avoid unnecessary tree traversal.
- Cache serialized output where safe.
- Use incremental updates instead of serializing the entire tree.
- Track changed nodes.
- Use iterative traversal for extremely deep trees.
- Batch DOM mutations when interacting with the browser.

**Q8. How would you implement a&#x20;**`replaceChild()`**&#x20;method?**

Find the existing child, replace it in the parent's children array, detach the old node, and assign the new node's parent reference. Also validate that the replacement does not introduce a cycle.

## **9. Additional coding exercises**

These are natural follow-up questions to this mini DOM implementation:

| Exercise                           | What it tests                     |
| ---------------------------------- | --------------------------------- |
| Implement `removeChild()`          | Array manipulation and references |
| Implement `replaceChild()`         | Tree manipulation                 |
| Implement `insertBefore()`         | Index handling                    |
| Implement `cloneNode()`            | Deep vs shallow copying           |
| Implement `contains()`             | Tree traversal                    |
| Implement `getElementById()`       | DFS traversal                     |
| Implement `getElementsByTagName()` | Recursive search                  |
| Implement `textContent`            | Recursive text extraction         |
| Implement `innerHTML` parser       | Parsing and tree construction     |
| Implement event bubbling           | Event propagation                 |
| Implement `querySelector()`        | Selector parsing and traversal    |

**Final interview takeaway:** This exercise demonstrates how a DOM-like tree can be represented using JavaScript objects. Focus on understanding node types, parent-child relationships, tree traversal, recursion, serialization, and how this simplified structure differs from React's reconciliation and browser DOM updates.

# **Mini DOM implementation – 11 JavaScript exercises**

These exercises extend your `VDocument`, `VNode`, `VElement`, and `VText` implementation. They cover DOM tree manipulation, recursive traversal, cloning, parsing, event propagation, and selector handling.

For a senior JavaScript interview, focus on **node references, parent-child consistency, edge cases, and time complexity**, not just getting the basic output.

## **1.&#x20;**`removeChild()`**&#x20;– Remove a child node**

**What it tests:** Array manipulation, object references, and parent-child relationships.

**Requirement:**

- Remove the specified child from `children`.
- Set the removed node's `parent` to `null`.
- Throw an error if the node is not a direct child.
- Return the removed node.

### **Solution**

```javascript
removeChild(node) {
  const index = this.children.indexOf(node);

  if (index === -1) {
    throw new Error("Node is not a child of this element");
  }

  this.children.splice(index, 1);
  node.parent = null;

  return node;
}
```

**Interview point:** `removeChild()` removes only a direct child, not any descendant. Removing a node from the tree does not destroy the object; other JavaScript references to it remain valid.

## **2.&#x20;**`replaceChild()`**&#x20;– Replace an existing child**

**What it tests:** Tree manipulation and maintaining references.

**Requirement:**

- Replace an existing direct child with a new node.
- Detach the new node from its previous parent.
- Update both parent references.
- Return the replaced node.

```javascript
replaceChild(newNode, oldNode) {
  const index = this.children.indexOf(oldNode);

  if (index === -1) {
    throw new Error("Old node is not a child of this element");
  }

  if (newNode === oldNode) {
    return oldNode;
  }

  // Prevent inserting this element into itself or its descendants.
  let current = this;

  while (current) {
    if (current === newNode) {
      throw new Error("Cannot create a circular tree");
    }

    current = current.parent;
  }

  // Detach newNode from its previous parent.
  if (newNode.parent) {
    newNode.parent.removeChild(newNode);
  }

  // Recalculate index because removing newNode may change children.
  const updatedIndex = this.children.indexOf(oldNode);

  this.children[updatedIndex] = newNode;
  newNode.parent = this;
  oldNode.parent = null;

  return oldNode;
}
```

**Example:**

```javascript
const parent = new VElement("div");
const oldNode = new VElement("p");
const newNode = new VElement("h1");

parent.appendChild(oldNode);

parent.replaceChild(newNode, oldNode);

console.log(parent.children[0].tagName); // h1
console.log(oldNode.parent);             // null
console.log(newNode.parent === parent);  // true
```

**Senior interview point:** Always consider what happens when `newNode` already belongs to the same parent. Removing it can change the index of `oldNode`, which is why the index is recalculated.

## **3.&#x20;**`insertBefore()`**&#x20;– Insert a node before another node**

**What it tests:** Array indexes and reference management.

**Requirement:**

- Insert a node before a reference child.
- If the reference node is `null`, append the new node.
- Throw an error if the reference node isn't a direct child.
- Prevent circular tree structures.

```javascript
insertBefore(newNode, referenceNode) {
  if (referenceNode === null) {
    return this.appendChild(newNode);
  }

  if (!this.children.includes(referenceNode)) {
    throw new Error("Reference node is not a child");
  }

  if (newNode === referenceNode) {
    return newNode;
  }

  let current = this;

  while (current) {
    if (current === newNode) {
      throw new Error("Cannot create a circular tree");
    }

    current = current.parent;
  }

  if (newNode.parent) {
    newNode.parent.removeChild(newNode);
  }

  const index = this.children.indexOf(referenceNode);

  this.children.splice(index, 0, newNode);
  newNode.parent = this;

  return newNode;
}
```

**Example:**

```javascript
const parent = new VElement("div");

const first = new VElement("p");
const second = new VElement("h1");

parent.appendChild(first);
parent.insertBefore(second, first);

console.log(parent.children.map(node => node.tagName));
// ["h1", "p"]
```

**Important:** `splice(index, 0, newNode)` inserts without removing existing elements.

## **4.&#x20;**`cloneNode()`**&#x20;– Shallow and deep cloning**

**What it tests:** Object copying, recursion, and reference independence.

**Requirement:**

- `cloneNode(false)` creates a shallow copy.
- `cloneNode(true)` creates a deep copy, including descendants.
- The clone must not share child-node references with the original.

Add this method to `VNode`:

```javascript
cloneNode(deep = false) {
  if (this instanceof VText) {
    return new VText(this.text);
  }

  if (this instanceof VElement) {
    const clone = new VElement(this.tagName);

    clone.attributes = { ...this.attributes };

    if (deep) {
      for (const child of this.children) {
        clone.appendChild(child.cloneNode(true));
      }
    }

    return clone;
  }

  throw new Error("Unsupported node type");
}
```

**Example:**

```javascript
const parent = new VElement("div");
const child = new VElement("p");

child.appendChild(new VText("Hello"));
parent.appendChild(child);

const shallow = parent.cloneNode(false);
const deep = parent.cloneNode(true);

console.log(shallow.children.length); // 0
console.log(deep.children.length);    // 1

console.log(parent === deep);         // false
console.log(parent.children[0] === deep.children[0]); // false
```

| Feature                         | Shallow clone  | Deep clone |
| ------------------------------- | -------------- | ---------- |
| Copies current node             | Yes            | Yes        |
| Copies attributes               | Yes            | Yes        |
| Copies descendants              | No             | Yes        |
| Creates independent child nodes | Not applicable | Yes        |

**Senior interview point:** A deep clone should create new node objects recursively. Copying the `children` array with spread syntax alone would still share the original child objects.

## **5.&#x20;**`contains()`**&#x20;– Check whether a node is a descendant**

**What it tests:** Tree traversal and recursion.

**Requirement:**

- Return `true` if the given node is the current node or one of its descendants.
- Otherwise return `false`.

```javascript
contains(targetNode) {
  if (this === targetNode) {
    return true;
  }

  for (const child of this.children) {
    if (child.contains(targetNode)) {
      return true;
    }
  }

  return false;
}
```

**Example:**

```javascript
const root = new VElement("div");
const child = new VElement("section");
const grandChild = new VElement("p");

root.appendChild(child);
child.appendChild(grandChild);

console.log(root.contains(grandChild)); // true
console.log(child.contains(root));      // false
console.log(root.contains(root));       // true
```

**Complexity:** O(n) in the worst case, where `n` is the number of nodes visited.

## **6.&#x20;**`getElementById()`**&#x20;– Find an element by ID**

**What it tests:** Depth-first search (DFS).

**Requirement:**

- Search the complete element tree.
- Return the first matching element.
- Return `null` if no match exists.

Add this method to `VDocument`:

```javascript
getElementById(id) {
  function search(node) {
    if (node instanceof VElement && node.attributes.id === id) {
      return node;
    }

    for (const child of node.children ?? []) {
      const result = search(child);

      if (result) {
        return result;
      }
    }

    return null;
  }

  return search(this.documentElement);
}
```

**Example:**

```javascript
const document = new VDocument();

const body = document.createElement("body");
const div = document.createElement("div");

div.setAttribute("id", "container");

document.documentElement.appendChild(body);
body.appendChild(div);

console.log(document.getElementById("container") === div);
// true

console.log(document.getElementById("missing"));
// null
```

**Interview point:** DFS explores one branch completely before moving to the next. Returning immediately after a match avoids unnecessary traversal.

## **7.&#x20;**`getElementsByTagName()`**&#x20;– Find elements by tag name**

**What it tests:** Recursive search and collection building.

**Requirement:**

- Find all matching elements.
- Search descendants recursively.
- Support `"*"` to match all elements.
- Return an array in document order.

```javascript
getElementsByTagName(tagName) {
  const result = [];
  const searchTag = tagName.toLowerCase();

  function search(node) {
    if (!(node instanceof VElement)) {
      return;
    }

    if (
      searchTag === "*" ||
      node.tagName.toLowerCase() === searchTag
    ) {
      result.push(node);
    }

    for (const child of node.children) {
      search(child);
    }
  }

  search(this.documentElement);

  return result;
}
```

**Example:**

```javascript
const document = new VDocument();

const body = document.createElement("body");
const div = document.createElement("div");
const p1 = document.createElement("p");
const p2 = document.createElement("p");

document.documentElement.appendChild(body);
body.appendChild(div);
div.appendChild(p1);
div.appendChild(p2);

console.log(document.getElementsByTagName("p").length);
// 2

console.log(document.getElementsByTagName("*").length);
// 5
```

**Important distinction:** This implementation returns a normal array. The browser's native `getElementsByTagName()` returns a live `HTMLCollection`, which updates as the DOM changes.

## **8.&#x20;**`textContent`**&#x20;– Extract all descendant text**

**What it tests:** Recursive traversal and string concatenation.

**Requirement:**

- Return the text of the current node and all descendants.
- Ignore element tags and attributes.
- Preserve the order of text nodes.

Add this getter to `VElement`:

```javascript
get textContent() {
  return this.children
    .map(child => child.textContent)
    .join("");
}
```

Add this getter to `VText`:

```javascript
get textContent() {
  return this.text;
}
```

**Example:**

```javascript
const div = new VElement("div");
const p = new VElement("p");

div.appendChild(new VText("Hello "));
p.appendChild(new VText("World"));

div.appendChild(p);

console.log(div.textContent);
// Hello World
```

A browser-like `textContent` setter can replace all existing children with a single text node:

```javascript
set textContent(value) {
  for (const child of this.children) {
    child.parent = null;
  }

  this.children = [];

  if (value !== "") {
    this.appendChild(new VText(value));
  }
}
```

**Senior interview point:** `textContent` treats the supplied value as text. It does not parse HTML.

For example:

```javascript
div.textContent = "<h1>Hello</h1>";

console.log(div.children[0] instanceof VText); // true
```

## **9.&#x20;**`innerHTML`**&#x20;– Parse HTML into a node tree**

**What it tests:** Tokenization, parsing, stack-based tree construction, and serialization.

This is the most challenging exercise in the list.

**Requirement:**

- Parse HTML-like strings into elements and text nodes.
- Support nested elements and attributes.
- Handle closing tags.
- Serialize the node tree back into HTML.

A complete browser-compatible HTML parser is extremely complex. The following is an educational parser supporting a limited subset of HTML.

### **Step 1: Add&#x20;**`innerHTML`**&#x20;getter and setter**

```javascript
get innerHTML() {
  return this.children.map(serializeNode).join("");
}

set innerHTML(html) {
  for (const child of this.children) {
    child.parent = null;
  }

  this.children = [];

  parseHTML(this, html);
}
```

### **Step 2: Serialize nodes**

```javascript
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return entities[char];
  });
}

function serializeNode(node) {
  if (node instanceof VText) {
    return escapeHTML(node.text);
  }

  const attributes = Object.entries(node.attributes)
    .map(([key, value]) => ` ${key}="${escapeHTML(value)}"`)
    .join("");

  const voidTags = new Set([
    "area", "base", "br", "col", "embed",
    "hr", "img", "input", "link", "meta",
    "source", "track", "wbr"
  ]);

  const openingTag = `<${node.tagName}${attributes}>`;

  if (voidTags.has(node.tagName.toLowerCase())) {
    return openingTag;
  }

  const content = node.children.map(serializeNode).join("");

  return `${openingTag}${content}</${node.tagName}>`;
}
```

### **Step 3: Parse the HTML**

```javascript
function parseHTML(parent, html) {
  const stack = [parent];

  const tokens = html.match(
    /<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>|[^<]+/g
  ) || [];

  const voidTags = new Set([
    "area", "base", "br", "col", "embed",
    "hr", "img", "input", "link", "meta",
    "source", "track", "wbr"
  ]);

  for (const token of tokens) {
    // Ignore comments in this simplified parser.
    if (token.startsWith("<!--")) {
      continue;
    }

    // Closing tag
    if (token.startsWith("</")) {
      const tagName = token.slice(2, -1).trim().toLowerCase();

      if (stack.length > 1 &&
          stack[stack.length - 1].tagName.toLowerCase() === tagName) {
        stack.pop();
      }

      continue;
    }

    // Opening tag
    if (token.startsWith("<")) {
      const match = token.match(/^<([a-zA-Z][\w-]*)/);

      if (!match) continue;

      const tagName = match[1];
      const element = new VElement(tagName);

      const attributeText = token
        .slice(match[0].length, token.length - 1)
        .replace(/\/$/, "");

      const attributeRegex =
        /([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;

      let attributeMatch;

      while ((attributeMatch = attributeRegex.exec(attributeText))) {
        const [, name, doubleQuoted, singleQuoted, unquoted] =
          attributeMatch;

        element.setAttribute(
          name,
          doubleQuoted ?? singleQuoted ?? unquoted ?? ""
        );
      }

      stack[stack.length - 1].appendChild(element);

      const selfClosing = /\/>$/.test(token);

      if (!selfClosing && !voidTags.has(tagName.toLowerCase())) {
        stack.push(element);
      }

      continue;
    }

    // Text
    stack[stack.length - 1].appendChild(
      new VText(token)
    );
  }
}
```

### **Step 4: Test it**

```javascript
const div = new VElement("div");

div.innerHTML = `
  <h1 id="title">Hello</h1>
  <p>Welcome to JavaScript</p>
`;

console.log(div.textContent);
// HelloWelcome to JavaScript

console.log(div.innerHTML);
// <h1 id="title">Hello</h1><p>Welcome to JavaScript</p>
```

**Important limitations:**

- This is not a production-safe HTML parser.
- It does not implement browser error recovery, entity decoding, namespaces, raw-text elements, or the full HTML parsing specification.
- It does not validate or sanitize potentially dangerous HTML.
- Do not use a homemade parser to process untrusted HTML in a real application.

## **10. Event bubbling – Propagate events from child to parent**

**What it tests:** Event propagation, callbacks, and parent references.

**Requirement:**

- Register event listeners.
- Trigger an event on a node.
- If bubbling is enabled, propagate the event through its ancestors.
- Support `stopPropagation()`.

### **Step 1: Create a simplified event class**

```javascript
class VEvent {
  constructor(type, { bubbles = false } = {}) {
    this.type = type;
    this.bubbles = bubbles;
    this.target = null;
    this.currentTarget = null;
    this.propagationStopped = false;
  }

  stopPropagation() {
    this.propagationStopped = true;
  }
}
```

### **Step 2: Add event methods to&#x20;**`VElement`

Add this initialization inside the `VElement` constructor:

```javascript
this.listeners = new Map();
```

Add these methods to `VElement`:

```javascript
addEventListener(type, callback) {
  if (!this.listeners.has(type)) {
    this.listeners.set(type, new Set());
  }

  this.listeners.get(type).add(callback);
}

removeEventListener(type, callback) {
  this.listeners.get(type)?.delete(callback);
}

dispatchEvent(event) {
  if (!(event instanceof VEvent)) {
    throw new TypeError("Expected a VEvent");
  }

  event.target = this;

  let current = this;

  while (current) {
    event.currentTarget = current;

    const listeners = current.listeners?.get(event.type);

    if (listeners) {
      for (const callback of [...listeners]) {
        callback.call(current, event);

        if (event.propagationStopped) {
          break;
        }
      }
    }

    if (!event.bubbles || event.propagationStopped) {
      break;
    }

    current = current.parent;
  }

  event.currentTarget = null;

  return true;
}
```

### **Step 3: Test event bubbling**

```javascript
const parent = new VElement("div");
const child = new VElement("button");

parent.appendChild(child);

parent.addEventListener("click", event => {
  console.log("Parent clicked");
});

child.addEventListener("click", event => {
  console.log("Child clicked");
});

child.dispatchEvent(new VEvent("click", { bubbles: true }));
```

**Output:**

```plaintext
Child clicked
Parent clicked
```

### **Step 4: Test&#x20;**`stopPropagation()`

```javascript
child.addEventListener("click", event => {
  console.log("Child handler");
  event.stopPropagation();
});

child.dispatchEvent(new VEvent("click", { bubbles: true }));
```

The event stops at the child handler and does not reach the parent.

**Senior interview points:**

| Concept             | Meaning                                       |
| ------------------- | --------------------------------------------- |
| `target`            | Original element where the event started      |
| `currentTarget`     | Element whose listener is currently executing |
| `stopPropagation()` | Prevents propagation to further ancestors     |
| `preventDefault()`  | Prevents a browser's default action           |
| Bubbling            | Event travels from target towards ancestors   |
| Capturing           | Event travels from ancestors towards target   |

This implementation supports bubbling only. A full browser event system also needs capturing, listener options, `once`, `passive`, event cancellation, and more.

## **11.&#x20;**`querySelector()`**&#x20;– Find an element using a CSS selector**

**What it tests:** Selector matching, parsing, and DFS traversal.

**Requirement:**

Support these basic selectors:

- `#id` – ID selector.
- `.class` – Class selector.
- `div` – Tag selector.

For this exercise, we will not implement complex selectors such as descendant selectors, attribute selectors, pseudo-classes, or combinators.

### **Step 1: Implement selector matching**

```javascript
function matchesSelector(element, selector) {
  if (!(element instanceof VElement)) {
    return false;
  }

  selector = selector.trim();

  // ID selector
  if (selector.startsWith("#")) {
    return element.attributes.id === selector.slice(1);
  }

  // Class selector
  if (selector.startsWith(".")) {
    const classes = (element.attributes.class || "")
      .split(/\s+/)
      .filter(Boolean);

    return classes.includes(selector.slice(1));
  }

  // Tag selector
  return element.tagName.toLowerCase() === selector.toLowerCase();
}
```

### **Step 2: Implement&#x20;**`querySelector()`

Add this method to `VElement`:

```javascript
querySelector(selector) {
  for (const child of this.children) {
    if (!(child instanceof VElement)) {
      continue;
    }

    if (matchesSelector(child, selector)) {
      return child;
    }

    const result = child.querySelector(selector);

    if (result) {
      return result;
    }
  }

  return null;
}
```

Add this method to `VDocument`:

```javascript
querySelector(selector) {
  const root = this.documentElement;

  if (matchesSelector(root, selector)) {
    return root;
  }

  return root.querySelector(selector);
}
```

### **Step 3: Test it**

```javascript
const document = new VDocument();

const body = document.createElement("body");
const div = document.createElement("div");
const p = document.createElement("p");

div.setAttribute("id", "container");
div.setAttribute("class", "wrapper active");

document.documentElement.appendChild(body);
body.appendChild(div);
div.appendChild(p);

console.log(document.querySelector("#container") === div);
// true

console.log(document.querySelector(".active") === div);
// true

console.log(document.querySelector("p") === p);
// true

console.log(document.querySelector("#missing"));
// null
```

**Important:** The browser's `querySelector()` supports the full CSS selector syntax. This implementation intentionally supports only three simple selector types.

## **Complexity and interview revision**

| Exercise                 | Time complexity                     | Main concept                     |
| ------------------------ | ----------------------------------- | -------------------------------- |
| `removeChild()`          | O(n)                                | Array search and removal         |
| `replaceChild()`         | O(n)                                | Reference management             |
| `insertBefore()`         | O(n)                                | Index manipulation               |
| `cloneNode()`            | O(n) for deep clone                 | Recursion and copying            |
| `contains()`             | O(n)                                | DFS                              |
| `getElementById()`       | O(n)                                | DFS with early exit              |
| `getElementsByTagName()` | O(n)                                | Complete tree traversal          |
| `textContent`            | O(n + L)                            | Recursive text extraction        |
| `innerHTML` parser       | O(n + L) for this simplified parser | Tokenization and parsing         |
| Event bubbling           | O(h + k)                            | Ancestor traversal and listeners |
| `querySelector()`        | O(n)                                | Selector matching and DFS        |

Here:

- `n` = number of nodes.
- `L` = total text/output length.
- `h` = tree height.
- `k` = number of event listeners executed.

## **Important senior-level interview questions**

1. What is the difference between `appendChild()` and `insertBefore()`?
2. Why must we update the `parent` reference when moving a node?
3. What is the difference between shallow and deep cloning?
4. How would you prevent circular references in a DOM tree?
5. Why does `delete array[index]` create an empty slot instead of reducing array length?
6. What is the difference between `textContent` and `innerHTML`?
7. Why is writing a complete HTML parser difficult?
8. What is the difference between event bubbling and capturing?
9. What is the difference between `event.target` and `event.currentTarget`?
10. How does `querySelector()` differ from `getElementById()`?
11. How would you optimize searching a very large DOM tree?
12. How would you implement event delegation in this mini DOM?

## **Recommended implementation order**

For interview preparation, practise in this order:

1. `removeChild()`
2. `replaceChild()`
3. `insertBefore()`
4. `contains()`
5. `getElementById()`
6. `getElementsByTagName()`
7. `textContent`
8. `cloneNode()`
9. Event bubbling
10. `querySelector()`
11. `innerHTML` parser

**My recommendation:** Master the first 10 exercises before attempting the HTML parser. They cover the core JavaScript concepts most commonly tested when interviewers ask you to implement a simplified DOM from scratch.

One important distinction: these are educational mini-DOM implementations, not drop-in replacements for browser DOM APIs. Their simplified behavior should be stated clearly during an interview.

# **Building a DOM-like Tree Using JavaScript Objects**

A DOM-like tree is a JavaScript representation of an HTML document using objects connected through parent-child relationships.

The goal is to understand how a browser represents HTML structurally, how JavaScript can create and manipulate a tree, and how React's rendering process differs from this simplified implementation.

For a senior JavaScript / React interview, focus on these six concepts:

1. Node types
2. Parent-child relationships
3. Tree traversal
4. Recursion
5. Serialization
6. Difference between a mini DOM, browser DOM, and React reconciliation

## **1. What is a DOM-like tree?**

Consider this HTML:

```html
<html>
  <body>
    <div id="container">
      <h1>Hello World</h1>
      <p>Welcome to JavaScript</p>
    </div>
  </body>
</html>
```

The browser represents this structure as a tree.

**html**

**body**

**div#container**

**h1**

"Hello World"

**p**

"Welcome to JavaScript"

Simplified DOM tree: elements contain child elements and text nodes.

Each element is a JavaScript object. Each object can contain:

- A node type.
- A tag name or text value.
- Attributes.
- A reference to its parent.
- An array of child nodes.

This creates a hierarchical data structure called a **tree**.

## **2. Understanding node types**

A DOM tree contains different types of nodes.

| Node type | Example         | Purpose                  |
| --------- | --------------- | ------------------------ |
| Document  | `document`      | Represents the document  |
| Element   | `<div>`, `<p>`  | Represents HTML elements |
| Text      | `Hello World`   | Represents text content  |
| Comment   | `<!-- note -->` | Represents comments      |

For our simplified implementation, we will initially support three types:

- `VDocument`
- `VElement`
- `VText`

The `V` prefix indicates that these are custom JavaScript classes, not native browser DOM classes.

### **Step 1: Create a base Node class**

```javascript
class VNode {
  constructor(type) {
    this.type = type;
    this.parent = null;
  }
}
```

Every node inherits from `VNode`.

Why?

Because every node should have a common structure, including a node type and a parent reference.

### **Step 2: Create an Element node**

```javascript
class VElement extends VNode {
  constructor(tagName) {
    super("ELEMENT_NODE");

    this.tagName = tagName;
    this.attributes = {};
    this.children = [];
  }

  setAttribute(name, value) {
    this.attributes[name] = String(value);
  }
}
```

Example:

```javascript
const div = new VElement("div");

div.setAttribute("id", "container");
div.setAttribute("class", "wrapper");

console.log(div);
```

Conceptually:

```javascript
{
  type: "ELEMENT_NODE",
  tagName: "div",
  attributes: {
    id: "container",
    class: "wrapper"
  },
  children: [],
  parent: null
}
```

### **Step 3: Create a Text node**

```javascript
class VText extends VNode {
  constructor(text) {
    super("TEXT_NODE");

    this.text = String(text);
  }
}
```

Example:

```javascript
const text = new VText("Hello World");

console.log(text.text); // Hello World
```

### **Step 4: Create a Document node**

```javascript
class VDocument extends VNode {
  constructor() {
    super("DOCUMENT_NODE");

    this.documentElement = new VElement("html");
  }

  createElement(tagName) {
    return new VElement(tagName);
  }

  createTextNode(text) {
    return new VText(text);
  }
}
```

The document owns the root HTML element.

## **3. Parent-child relationships**

A tree is formed by connecting nodes.

For example:

```javascript
const document = new VDocument();

const body = document.createElement("body");
const div = document.createElement("div");
const h1 = document.createElement("h1");

const text = document.createTextNode("Hello World");

document.documentElement.appendChild(body);
body.appendChild(div);
div.appendChild(h1);
h1.appendChild(text);
```

The resulting relationship is:

```plaintext
document
   |
  html
   |
  body
   |
  div
   |
  h1
   |
  "Hello World"
```

### **Implement&#x20;**`appendChild()`

Add this method to `VElement`:

```javascript
appendChild(node) {
  if (!(node instanceof VNode)) {
    throw new TypeError("Child must be a VNode");
  }

  // Prevent inserting a node into itself or its descendants.
  let current = this;

  while (current) {
    if (current === node) {
      throw new Error("Cannot create a circular tree");
    }

    current = current.parent;
  }

  // Move the node from its previous parent, if any.
  if (node.parent) {
    node.parent.removeChild(node);
  }

  this.children.push(node);
  node.parent = this;

  return node;
}
```

### **Implement&#x20;**`removeChild()`

```javascript
removeChild(node) {
  const index = this.children.indexOf(node);

  if (index === -1) {
    throw new Error("Node is not a child of this element");
  }

  this.children.splice(index, 1);
  node.parent = null;

  return node;
}
```

### **Why do we need both references?**

Suppose we have:

```javascript
div.appendChild(h1);
```

Two relationships are created:

```javascript
div.children.includes(h1); // true
h1.parent === div;          // true
```

The `children` array allows us to travel downward.

The `parent` property allows us to travel upward.

## **Tree navigation**

Parent

children

Child

parent

**Important interview concept:** A tree must maintain consistent references. If you remove a node from the parent's `children` array but forget to set its `parent` to `null`, the data structure becomes inconsistent.

## **4. Tree traversal – How to visit every node**

Tree traversal means visiting nodes in a particular order.

The two common approaches are:

- Depth-First Search (DFS)
- Breadth-First Search (BFS)

### **A. Depth-First Search (DFS)**

DFS visits a node and then explores its children before moving to the next sibling.

Example tree:

```plaintext
        div
       /   \
     h1     p
    /      / \
  Text   span  a
```

DFS order:

```plaintext
div → h1 → Text → p → span → a
```

Implementation:

```javascript
function dfs(node) {
  console.log(node.type, node.tagName || node.text || "");

  for (const child of node.children || []) {
    dfs(child);
  }
}
```

Usage:

```javascript
dfs(document.documentElement);
```

### **B. Breadth-First Search (BFS)**

BFS visits nodes level by level.

For the same tree:

```plaintext
div → h1 → p → Text → span → a
```

Implementation:

```javascript
function bfs(root) {
  const queue = [root];

  while (queue.length > 0) {
    const node = queue.shift();

    console.log(node.type, node.tagName || node.text || "");

    for (const child of node.children || []) {
      queue.push(child);
    }
  }
}
```

For large trees, repeatedly calling `shift()` can be inefficient because remaining array elements need to be reindexed. A queue with a moving index is preferable:

```javascript
function bfs(root) {
  const queue = [root];
  let index = 0;

  while (index < queue.length) {
    const node = queue[index++];

    console.log(node.type, node.tagName || node.text || "");

    for (const child of node.children || []) {
      queue.push(child);
    }
  }
}
```

### **DFS vs BFS**

| Feature        | DFS                   | BFS                            |
| -------------- | --------------------- | ------------------------------ |
| Approach       | Goes deep first       | Goes level by level            |
| Data structure | Recursion / stack     | Queue                          |
| Common use     | Recursive search      | Level-order traversal          |
| Memory         | Depends on tree depth | Depends on maximum level width |

**Real-world applications:**

- `getElementById()` – DFS search.
- `getElementsByTagName()` – DFS collection.
- `contains()` – DFS existence check.
- DOM level inspection – BFS.
- Serializing nested elements – DFS.

## **5. Recursion – Why it is important**

Recursion is when a function calls itself to solve a smaller version of the same problem.

A DOM tree is naturally recursive because:

- An element can contain another element.
- That element can contain more elements.
- Those elements can contain text nodes.

Consider this tree:

```plaintext
div
 ├── h1
 │    └── "Hello"
 └── p
      └── "Welcome"
```

To process the complete tree, we process the current node and recursively process each child.

### **Example: Count all nodes**

```javascript
function countNodes(node) {
  let count = 1;

  for (const child of node.children || []) {
    count += countNodes(child);
  }

  return count;
}
```

### **Execution walkthrough**

For the tree above:

1. Start at `div`, count = 1.
2. Visit `h1`, count = 1.
3. Visit `"Hello"`, count = 1.
4. Return to `div`.
5. Visit `p`, count = 1.
6. Visit `"Welcome"`, count = 1.
7. Add the returned counts together.

Total:

```javascript
console.log(countNodes(div)); // 5
```

### **Example: Find an element by ID**

```javascript
function findById(node, id) {
  if (
    node instanceof VElement &&
    node.attributes.id === id
  ) {
    return node;
  }

  for (const child of node.children || []) {
    const result = findById(child, id);

    if (result !== null) {
      return result;
    }
  }

  return null;
}
```

**Key interview concept:** Every recursive function needs:

1. A base condition.
2. A recursive call.
3. A way to combine or return results.

Without a base condition, recursion may continue indefinitely or cause a stack overflow.

## **6. Serialization – Convert a tree into an HTML string**

Serialization means converting an object tree into a string representation.

For example, the JavaScript tree:

```javascript
const div = new VElement("div");
const h1 = new VElement("h1");

h1.appendChild(new VText("Hello World"));
div.appendChild(h1);
```

Should produce:

```html
<div><h1>Hello World</h1></div>
```

### **Implement serialization**

```javascript
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return entities[char];
  });
}

function serialize(node) {
  // Text node
  if (node instanceof VText) {
    return escapeHTML(node.text);
  }

  // Element node
  if (node instanceof VElement) {
    const attributes = Object.entries(node.attributes)
      .map(([key, value]) => {
        return ` ${key}="${escapeHTML(value)}"`;
      })
      .join("");

    const openingTag = `<${node.tagName}${attributes}>`;

    const voidTags = new Set([
      "area", "base", "br", "col", "embed",
      "hr", "img", "input", "link", "meta",
      "source", "track", "wbr"
    ]);

    if (voidTags.has(node.tagName.toLowerCase())) {
      return openingTag;
    }

    const childrenHTML = node.children
      .map(child => serialize(child))
      .join("");

    return `${openingTag}${childrenHTML}</${node.tagName}>`;
  }

  throw new TypeError("Unsupported node type");
}
```

### **Test serialization**

```javascript
const div = new VElement("div");
div.setAttribute("id", "container");

const h1 = new VElement("h1");
h1.appendChild(new VText("Hello World"));

const p = new VElement("p");
p.appendChild(new VText("Welcome to JavaScript"));

div.appendChild(h1);
div.appendChild(p);

console.log(serialize(div));
```

Output:

```html
<div id="container"><h1>Hello World</h1><p>Welcome to JavaScript</p></div>
```

### **How serialization works**

The function:

1. Checks whether the current node is text or an element.
2. If it is text, escapes special HTML characters.
3. If it is an element, creates the opening tag.
4. Recursively serializes every child.
5. Combines the serialized children.
6. Adds the closing tag, except for void elements.

This is a recursive Depth-First traversal.

**Complexity:** O(n + L), where `n` is the number of nodes and `L` is the output string length.

## **7. Mini DOM vs Browser DOM vs React**

This is particularly important for senior React interviews.

Although all three involve tree structures, they solve different problems.

### **A. Mini DOM (our JavaScript implementation)**

Our implementation represents nodes using ordinary JavaScript objects.

For example:

```javascript
const div = new VElement("div");
const p = new VElement("p");

div.appendChild(p);
```

The result is an in-memory object tree.

It does not automatically:

- Display anything in the browser.
- Calculate CSS styles.
- Handle browser events.
- Perform layout or painting.
- Update the actual browser document.

It only represents and manipulates data.

### **B. Browser DOM**

The browser provides native DOM APIs.

```javascript
const div = document.createElement("div");
const p = document.createElement("p");

div.appendChild(p);

document.body.appendChild(div);
```

The browser maintains its DOM tree and integrates DOM changes with its rendering engine.

A simplified rendering pipeline looks like this:

**1**

**JavaScript**

DOM mutations and application logic

**2**

**Style calculation**

Calculate applicable CSS styles

**3**

**Layout**

Calculate element sizes and positions

**4**

**Paint**

Draw text, borders, backgrounds, etc.

**5**

**Compositing**

Combine rendered layers into the final frame

This is a simplified conceptual pipeline. Browsers may optimize, skip, or combine work depending on the changes.

### **C. React reconciliation**

React uses a different approach.

React components describe what the UI should look like. React creates an internal representation of that UI, compares successive render results, and determines what changes need to be committed to the host environment.

Example:

```javascript
function App() {
  const [count, setCount] = React.useState(0);

  return (
    <div>
      <h1>Counter: {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

When the button is clicked:

1. `setCount()` schedules a state update.
2. React renders the component again.
3. React creates the next React element description.
4. React reconciles the new result with the previous result.
5. React commits the required host updates.
6. The browser processes the resulting DOM changes and renders the updated UI as needed.

For example, if `count` changes from `0` to `1`, React can update the text content without recreating the entire DOM tree.

### **React reconciliation architecture**

**React Component**

Application state and JSX

**React Element Tree**

Description of the UI

**Reconciliation**

Compare previous and next render results

**Commit Phase**

Apply necessary host environment changes

**Browser DOM**

Actual browser elements are updated

**Browser Rendering**

Style, layout, paint and compositing as needed

React's internal architecture uses Fiber to represent and process work. Fiber supports scheduling, prioritization, and interruptible render work. The commit phase applies the completed changes.

### **Comparison table**

| Feature                 | Mini DOM                   | Browser DOM              | React                         |
| ----------------------- | -------------------------- | ------------------------ | ----------------------------- |
| Representation          | JavaScript objects         | Native browser objects   | React elements and Fiber      |
| Tree structure          | Yes                        | Yes                      | Yes                           |
| Parent-child references | Manually implemented       | Browser-managed          | Internal React representation |
| Traversal               | Manually implemented       | DOM APIs                 | Internal reconciliation       |
| Rendering               | Not supported              | Browser rendering engine | Uses a host renderer          |
| Event system            | Manually implemented       | Native browser events    | React event system            |
| Updates                 | Manual object manipulation | DOM API mutations        | Reconciliation and commit     |
| CSS/layout              | Not supported              | Supported                | Delegated to host environment |

**Important interview distinction:** React elements are not the DOM, and the React Fiber tree is not simply a copy of the browser DOM. React maintains its own representation of component and host work.

## **8. How React uses keys during reconciliation**

Consider rendering a list:

```javascript
function UserList({ users }) {
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>
          {user.name}
        </li>
      ))}
    </ul>
  );
}
```

Initially:

```plaintext
A → B → C
```

After adding a user:

```plaintext
D → A → B → C
```

React uses keys to match elements between renders and understand which items were added, removed, or moved.

Without stable keys, React may incorrectly associate component state with list positions, particularly when items are reordered or removed.

**Senior interview question:** Why should we avoid array indexes as keys?

Because an item's index can change when the list changes. This can cause React to reuse the wrong component instance and associate state with the wrong item.

Use stable IDs whenever possible.

## **9. Practical React scenario: Updating a DOM-like tree**

Suppose you have a user-management application:

```plaintext
div#users
  ├── div#user-1
  │     └── "Sudhir"
  ├── div#user-2
  │     └── "John"
  └── div#user-3
        └── "David"
```

The application removes user 2.

### **In our mini DOM**

We manually manipulate the object tree:

```javascript
const user2 = findById(root, "user-2");

if (user2) {
  user2.parent.removeChild(user2);
}
```

### **In browser DOM**

We use browser DOM APIs:

```javascript
const user2 = document.getElementById("user-2");

user2?.remove();
```

### **In React**

We update the application data and let React handle the UI update:

```javascript
function Users() {
  const [users, setUsers] = React.useState([
    { id: 1, name: "Sudhir" },
    { id: 2, name: "John" },
    { id: 3, name: "David" }
  ]);

  const removeUser = id => {
    setUsers(previousUsers =>
      previousUsers.filter(user => user.id !== id)
    );
  };

  return (
    <div>
      {users.map(user => (
        <div key={user.id}>
          {user.name}

          <button onClick={() => removeUser(user.id)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
```

The key difference is that React encourages **declarative UI updates**: change the state, and React determines the necessary UI changes.

## **10. Interview questions and answers**

**Q1. What is a DOM-like tree?**

A DOM-like tree is a hierarchical representation of a document using JavaScript objects. Each node can contain information about its type, attributes, parent, and children.

**Q2. Why do we use recursion in DOM traversal?**

Because DOM elements can contain nested elements. Recursion allows us to process each node and its descendants using the same logic.

**Q3. What is the difference between DFS and BFS?**

DFS explores one branch deeply before visiting another branch. BFS visits all nodes at one level before moving to the next level.

**Q4. What is serialization?**

Serialization converts an in-memory tree structure into a string representation, such as HTML.

**Q5. Is a JavaScript object tree the same as the browser DOM?**

No. A JavaScript object tree is a custom data structure. The browser DOM is a native API-backed representation integrated with browser functionality such as events, styles, and rendering.

**Q6. Is React Virtual DOM the same as our mini DOM?**

No. Our mini DOM is a manually implemented object tree. React uses React elements and Fiber to represent and process UI updates. Reconciliation determines what needs to change in the host environment.

**Q7. Does React recreate the entire browser DOM whenever state changes?**

No. React reconciles the next render result with the previous one and commits the necessary updates. The exact work depends on the changes and the component tree.

**Q8. Does one React render always mean one browser repaint?**

No. React rendering and browser painting are separate processes. A React render does not necessarily produce a DOM mutation or a browser paint.

## **11. Final revision checklist**

**Your learning progress**

# **0/12**

I can explain the difference between Document, Element, and Text nodes.

I can create JavaScript classes to represent different node types.

I understand parent-child relationships and reference consistency.

I can implement appendChild() and removeChild().

I can explain DFS and BFS with examples.

I can implement recursive tree traversal.

I understand recursion and base conditions.

I can implement getElementById() and contains().

I can serialize a tree into an HTML string.

I understand the difference between a mini DOM and browser DOM.

I can explain React elements, Fiber, reconciliation, and commit.

I understand why stable keys matter in React lists.

Reset progress

## **The most important senior-level takeaway**

Remember this distinction:

- **Mini DOM:** Understand how trees are represented and manipulated using JavaScript objects.
- **Browser DOM:** Understand how the browser exposes and updates the actual document structure.
- **React reconciliation:** Understand how React compares UI descriptions and commits necessary changes to the host environment.

If you can implement a mini DOM from scratch and explain how React's reconciliation differs from it, you demonstrate a strong understanding of JavaScript objects, recursion, tree algorithms, browser fundamentals, and React internals.

# **12 Senior JavaScript DOM Interview Questions and Answers**

These questions test your understanding of DOM architecture, JavaScript objects, tree traversal, browser behavior, event handling, and React fundamentals.

## **1. What is the difference between&#x20;**`appendChild()`**&#x20;and&#x20;**`insertBefore()`**?**

Both methods insert a node into a parent element, but they differ in where the node is inserted.

`appendChild()` adds a node at the end of the parent's children.

```javascript
const parent = document.createElement("div");

const h1 = document.createElement("h1");
const p = document.createElement("p");

parent.appendChild(h1);
parent.appendChild(p);

console.log(parent.children);
// [h1, p]
```

`insertBefore()` inserts a node before a specified reference child.

```javascript
const parent = document.createElement("div");

const h1 = document.createElement("h1");
const p = document.createElement("p");
const span = document.createElement("span");

parent.appendChild(h1);
parent.appendChild(p);

parent.insertBefore(span, p);

console.log(parent.children);
// [h1, span, p]
```

| Feature        | appendChild()   | insertBefore()        |
| -------------- | --------------- | --------------------- |
| Position       | End of children | Before reference node |
| Reference node | Not required    | Required (or null)    |
| Return value   | Appended node   | Inserted node         |
| Existing node  | Moves it        | Moves it              |

**Important:** Both methods move an existing node rather than creating a copy. A node cannot have two parents.

**Senior interview example:** If you want to insert a notification before an existing message in a chat application, use `insertBefore()`. If you want to add the newest message at the end, use `appendChild()`.

## **2. Why must we update the&#x20;**`parent`**&#x20;reference when moving a node?**

A DOM-like tree maintains two relationships:

- Parent to child through `children`.
- Child to parent through `parent`.

Example:

```javascript
const parent = new VElement("div");
const child = new VElement("p");

parent.appendChild(child);
```

The relationships are:

```javascript
parent.children.includes(child); // true
child.parent === parent;         // true
```

Now suppose we remove the child:

```javascript
parent.children.splice(0, 1);
```

The parent no longer contains the child, but:

```javascript
child.parent === parent; // Still true
```

This creates an inconsistent tree.

Consequences:

- Event bubbling might follow an incorrect parent.
- Parent traversal might return an incorrect result.
- Moving nodes can create unexpected relationships.
- Memory and lifecycle logic can become difficult to manage.

**Correct implementation:**

```javascript
removeChild(node) {
  const index = this.children.indexOf(node);

  if (index === -1) {
    throw new Error("Node is not a child");
  }

  this.children.splice(index, 1);
  node.parent = null;

  return node;
}
```

When moving a node:

```javascript
appendChild(node) {
  if (node.parent) {
    node.parent.removeChild(node);
  }

  this.children.push(node);
  node.parent = this;

  return node;
}
```

**Interview takeaway:** Parent-child references must always remain synchronized to preserve tree integrity.

## **3. What is the difference between shallow and deep cloning?**

Cloning means creating a copy of an existing object or node.

### **Shallow cloning**

A shallow clone copies the top-level object but does not recursively copy nested objects.

```javascript
const original = {
  name: "Sudhir",
  address: {
    city: "Pune"
  }
};

const clone = { ...original };

clone.name = "John";
clone.address.city = "Mumbai";

console.log(original.name);          // Sudhir
console.log(original.address.city);  // Mumbai
```

Why did the address change?

Because both objects reference the same nested `address` object.

**Shallow clone**

**Original**

**Clone**

**Same address object**

Both objects share the nested reference.

### **Deep cloning**

A deep clone recursively copies nested objects.

```javascript
const original = {
  name: "Sudhir",
  address: {
    city: "Pune"
  }
};

const clone = structuredClone(original);

clone.address.city = "Mumbai";

console.log(original.address.city); // Pune
console.log(clone.address.city);    // Mumbai
```

### **DOM-like tree example**

```javascript
cloneNode(deep = false) {
  if (this instanceof VText) {
    return new VText(this.text);
  }

  if (this instanceof VElement) {
    const clone = new VElement(this.tagName);

    clone.attributes = { ...this.attributes };

    if (deep) {
      for (const child of this.children) {
        clone.appendChild(child.cloneNode(true));
      }
    }

    return clone;
  }

  throw new Error("Unsupported node type");
}
```

| Feature                  | Shallow clone | Deep clone                     |
| ------------------------ | ------------- | ------------------------------ |
| Copies root              | Yes           | Yes                            |
| Copies attributes        | Yes           | Yes                            |
| Copies descendants       | No            | Yes                            |
| Shares nested references | Potentially   | No, for supported copied nodes |
| Recursion                | No            | Yes                            |

**Senior interview point:** `structuredClone()` is useful for supported data types, but it cannot clone functions or arbitrary DOM nodes. Native DOM provides `node.cloneNode(true)` for DOM cloning.

## **4. How would you prevent circular references in a DOM tree?**

A circular reference occurs when a node is inserted into itself or one of its descendants.

For example:

```plaintext
div
 └── section
      └── p
```

If we try:

```javascript
p.appendChild(div);
```

We would create:

```plaintext
div → section → p → div → ...
```

This is no longer a valid tree.

### **Solution: Check ancestors before insertion**

```javascript
function validateInsertion(parent, node) {
  let current = parent;

  while (current) {
    if (current === node) {
      throw new Error("Cannot create a circular tree");
    }

    current = current.parent;
  }
}
```

Use it in `appendChild()`:

```javascript
appendChild(node) {
  if (!(node instanceof VNode)) {
    throw new TypeError("Invalid node");
  }

  validateInsertion(this, node);

  if (node.parent) {
    node.parent.removeChild(node);
  }

  this.children.push(node);
  node.parent = this;

  return node;
}
```

**How does it work?**

Suppose we insert `div` into `p`.

1. Start from `p`.
2. Check whether `p === div`.
3. Move to `p.parent`.
4. Check whether the parent is `div`.
5. If found, reject insertion.

This prevents inserting an ancestor into its own descendant.

**Complexity:** O(h), where `h` is the height of the tree.

## **5. Why does&#x20;**`delete array[index]`**&#x20;create an empty slot instead of reducing array length?**

In JavaScript, arrays are special objects with indexed properties and a `length` property.

Consider:

```javascript
const numbers = [10, 20, 30, 40];

delete numbers[1];

console.log(numbers);
// [10, empty, 30, 40]

console.log(numbers.length);
// 4
```

The `delete` operator removes the indexed property but does not change the array's length.

### **Why?**

Because JavaScript arrays are not fixed-size memory blocks. Deleting an indexed property removes that property, while `length` remains unchanged.

### **Correct approach:&#x20;**`splice()`

```javascript
const numbers = [10, 20, 30, 40];

numbers.splice(1, 1);

console.log(numbers);
// [10, 30, 40]

console.log(numbers.length);
// 3
```

| Operation       | Result                       | Changes length?              |
| --------------- | ---------------------------- | ---------------------------- |
| `delete arr[1]` | Creates a hole               | No                           |
| `splice(1, 1)`  | Removes and shifts elements  | Yes                          |
| `filter()`      | Creates a new filtered array | New array has shorter length |

### **DOM-like tree scenario**

Suppose children are:

```javascript
const children = [h1, p, span];
```

Using:

```javascript
delete children[1];
```

Produces:

```javascript
[h1, empty, span]
```

This is generally undesirable for a DOM-like child list.

Use:

```javascript
children.splice(1, 1);
```

**Interview takeaway:** Use `splice()` when you need to remove an array element and shift subsequent indexes.

## **6. What is the difference between&#x20;**`textContent`**&#x20;and&#x20;**`innerHTML`**?**

Both properties can read or update the content of an element, but they behave differently.

### `textContent`

- Reads or writes plain text.
- Does not parse HTML.
- Includes descendant text regardless of CSS visibility.
- Is generally safer for displaying untrusted text.

```javascript
const div = document.createElement("div");

div.textContent = "<h1>Hello</h1>";

console.log(div.innerHTML);
// &lt;h1&gt;Hello&lt;/h1&gt;
```

The browser displays the literal text:

```plaintext
<h1>Hello</h1>
```

### `innerHTML`

- Reads or writes HTML markup.
- Parses HTML when assigned.
- Creates actual DOM elements from valid markup.
- Can introduce XSS vulnerabilities when assigned untrusted content.

```javascript
const div = document.createElement("div");

div.innerHTML = "<h1>Hello</h1>";

console.log(div.children[0].tagName);
// H1
```

### **Comparison**

| Feature                       | textContent            | innerHTML             |
| ----------------------------- | ---------------------- | --------------------- |
| Handles                       | Text                   | HTML markup           |
| Parses HTML                   | No                     | Yes                   |
| Creates elements              | No                     | Yes                   |
| XSS risk with untrusted input | Generally safe as text | Potentially dangerous |
| Reads descendant text         | Yes                    | Returns markup        |

### **React example**

Avoid:

```javascript
<div dangerouslySetInnerHTML={{ __html: userInput }} />
```

unless the HTML has been appropriately sanitized and its use is intentional.

Prefer:

```javascript
<div>{userInput}</div>
```

React escapes text values when rendering them.

**Senior interview point:** `textContent` is a text operation; `innerHTML` is an HTML parsing and serialization operation.

## **7. Why is writing a complete HTML parser difficult?**

An HTML parser does much more than split a string into opening and closing tags.

For example:

```html
<div>
  <p>Hello <strong>World</strong></p>
  <img src="photo.jpg">
</div>
```

A parser must understand the structure, nesting, attributes, and HTML-specific rules.

### **Major challenges**

| Challenge          | Explanation                                             |
| ------------------ | ------------------------------------------------------- |
| Tokenization       | Identify opening tags, closing tags, text, and comments |
| Nested elements    | Maintain the correct parent-child structure             |
| Attributes         | Parse quoted, unquoted, and boolean attributes          |
| Void elements      | Handle elements like `img`, `br`, and `input`           |
| Malformed HTML     | Recover from incorrectly nested or missing tags         |
| Character entities | Decode `&amp;`, `&lt;`, and other entities              |
| Comments           | Recognize and preserve or ignore comments               |
| Raw-text elements  | Handle `script` and `style` differently                 |
| Namespaces         | Handle HTML, SVG, and MathML                            |
| Security           | Avoid unsafe interpretation of untrusted markup         |

### **Example of malformed HTML**

```html
<p>Hello
<div>World</div>
```

A browser's HTML parser applies defined error-recovery rules rather than simply failing because the closing `p` tag is missing.

### **How is it implemented conceptually?**

A simplified parser generally uses:

1. A tokenizer to identify HTML tokens.
2. A stack to track open elements.
3. Rules to construct the node tree.
4. Error-recovery logic for malformed input.

Example stack:

```plaintext
Read <div>  → Stack: [div]
Read <p>    → Stack: [div, p]
Read Hello  → Add text under p
Read </p>   → Stack: [div]
Read </div> → Stack: []
```

**Senior interview takeaway:** A regex-based parser can demonstrate basic parsing, but it cannot correctly implement the full HTML parsing specification. Real applications should use the browser parser and appropriate sanitization rather than a homemade parser.

## **8. What is the difference between event bubbling and capturing?**

Event propagation describes how an event travels through the DOM tree.

There are three conceptual phases:

1. Capturing phase – from ancestors towards the target.
2. Target phase – event reaches the target.
3. Bubbling phase – from the target back towards ancestors.

**Event propagation**

Parent

Capturing ↓

Child

Target

Bubbling ↑

Parent

### **Example**

```html
<div id="parent">
  <button id="child">Click Me</button>
</div>
```

JavaScript:

```javascript
const parent = document.getElementById("parent");
const child = document.getElementById("child");

parent.addEventListener("click", () => {
  console.log("Parent bubbling");
});

parent.addEventListener("click", () => {
  console.log("Parent capturing");
}, true);

child.addEventListener("click", () => {
  console.log("Child clicked");
});
```

Clicking the child produces:

```plaintext
Parent capturing
Child clicked
Parent bubbling
```

### **Comparison**

| Feature               | Capturing                 | Bubbling         |
| --------------------- | ------------------------- | ---------------- |
| Direction             | Parent to child           | Child to parent  |
| Order                 | First                     | After target     |
| Default listener mode | No                        | Yes              |
| Common use            | Intercepting events early | Event delegation |

Not all browser events bubble. For example, `focus` and `blur` do not bubble in the same way as `focusin` and `focusout`.

**React interview point:** React supports event propagation and commonly uses delegated event handling for supported events. Its event behavior is implemented through React's event system, not simply by attaching one listener to every DOM element.

## **9. What is the difference between&#x20;**`event.target`**&#x20;and&#x20;**`event.currentTarget`**?**

This is one of the most frequently asked JavaScript event questions.

- `event.target` identifies the original element where the event originated.
- `event.currentTarget` identifies the element whose event listener is currently executing.

### **Example**

```html
<div id="parent">
  <button id="child">
    <span>Click Me</span>
  </button>
</div>
```

```javascript
const parent = document.getElementById("parent");

parent.addEventListener("click", event => {
  console.log("Target:", event.target.tagName);
  console.log("Current Target:", event.currentTarget.tagName);
});
```

If the user clicks the `span`:

```plaintext
Target: SPAN
Current Target: DIV
```

Why?

The event originated from the `span`, but the listener is attached to the parent `div`.

### **Visual explanation**

```plaintext
DIV (Listener attached here)
  |
 BUTTON
  |
 SPAN (User clicks here)
```

| Property        | Value |
| --------------- | ----- |
| `target`        | SPAN  |
| `currentTarget` | DIV   |

### **Real-world use case: Event delegation**

```javascript
const list = document.getElementById("list");

list.addEventListener("click", event => {
  const button = event.target.closest("button");

  if (!button || !list.contains(button)) {
    return;
  }

  console.log("Clicked:", button.dataset.id);
});
```

Here, the event listener is attached to the parent list, but we identify which button was clicked using `target`.

**Important:** `currentTarget` is meaningful while the listener is executing. Do not expect it to remain populated if you access it later in an asynchronous callback.

## **10. How does&#x20;**`querySelector()`**&#x20;differ from&#x20;**`getElementById()`**?**

Both methods search for elements in the DOM, but their selector capabilities differ.

### `getElementById()`

Searches for an element by its ID.

```javascript
const element = document.getElementById("container");
```

### `querySelector()`

Accepts a CSS selector and returns the first matching element.

```javascript
const element = document.querySelector("#container");
```

It also supports:

```javascript
document.querySelector(".active");
document.querySelector("div");
document.querySelector("input[type='text']");
document.querySelector("ul li:first-child");
```

### **Comparison**

| Feature          | getElementById()               | querySelector()                |
| ---------------- | ------------------------------ | ------------------------------ |
| Selector support | ID only                        | CSS selectors                  |
| Return           | First matching element or null | First matching element or null |
| Multiple matches | Returns one element            | Returns one element            |
| Syntax           | ID string without `#`          | CSS selector string            |
| Scope            | Document                       | Document or element subtree    |

### **Important difference**

```javascript
document.getElementById("container");
```

But:

```javascript
document.querySelector("#container");
```

The second requires the `#` symbol.

**Senior interview point:** If you need all matching elements, use `querySelectorAll()`, not `querySelector()`.

## **11. How would you optimize searching a very large DOM tree?**

Suppose your application contains 50,000 DOM nodes and repeatedly searches for elements.

A naive DFS implementation:

```javascript
function findById(node, id) {
  if (node.attributes?.id === id) {
    return node;
  }

  for (const child of node.children || []) {
    const result = findById(child, id);

    if (result) {
      return result;
    }
  }

  return null;
}
```

**Problem:** In the worst case, every node is visited, resulting in O(n) time for each search.

### **Optimization 1: Use an index**

Maintain a `Map` for ID-based lookups.

```javascript
class VDocument {
  constructor() {
    this.documentElement = new VElement("html");
    this.idMap = new Map();
  }

  registerElement(element) {
    const id = element.attributes.id;

    if (id) {
      this.idMap.set(id, element);
    }
  }

  unregisterElement(element) {
    const id = element.attributes.id;

    if (id && this.idMap.get(id) === element) {
      this.idMap.delete(id);
    }
  }

  getElementById(id) {
    return this.idMap.get(id) || null;
  }
}
```

Now lookup is approximately O(1) on average.

However, this requires carefully maintaining the index when:

- Elements are inserted.
- Elements are removed.
- IDs change.
- Subtrees are moved.
- Duplicate IDs exist.

A production implementation needs a consistent indexing policy.

### **Optimization 2: Avoid unnecessary traversal**

If you only need to find one matching element, stop searching immediately after finding it.

```javascript
if (result) {
  return result;
}
```

### **Optimization 3: Use iterative DFS for deeply nested trees**

Recursive traversal can cause call-stack overflow when the tree is extremely deep.

```javascript
function findById(root, id) {
  const stack = [root];

  while (stack.length > 0) {
    const node = stack.pop();

    if (
      node instanceof VElement &&
      node.attributes.id === id
    ) {
      return node;
    }

    for (let i = node.children.length - 1; i >= 0; i--) {
      stack.push(node.children[i]);
    }
  }

  return null;
}
```

### **Optimization 4: Use native browser APIs**

If you are working with the actual browser DOM, use built-in APIs:

```javascript
document.getElementById("container");
document.querySelector(".active");
document.querySelectorAll("div");
```

The browser can use internal optimizations unavailable to our custom JavaScript tree.

### **Optimization summary**

| Technique               | Benefit                             |
| ----------------------- | ----------------------------------- |
| Map-based ID index      | Faster repeated ID lookup           |
| Early return            | Avoid unnecessary traversal         |
| Iterative DFS           | Avoid recursive call-stack overflow |
| Native DOM APIs         | Use browser-provided optimizations  |
| Cache results carefully | Avoid repeated expensive work       |

**Senior interview point:** An index improves lookup speed but increases the complexity of mutations and cache consistency. Optimize based on actual access patterns.

## **12. How would you implement event delegation in this mini DOM?**

Event delegation means attaching one event listener to a parent instead of attaching individual listeners to every child.

### **Without event delegation**

```javascript
button1.addEventListener("click", handleClick);
button2.addEventListener("click", handleClick);
button3.addEventListener("click", handleClick);
```

If there are 1,000 buttons, we may register 1,000 listeners.

### **With event delegation**

```javascript
parent.addEventListener("click", handleClick);
```

One listener handles events originating from multiple descendants.

### **Step 1: Create an event object**

```javascript
class VEvent {
  constructor(type, { bubbles = false } = {}) {
    this.type = type;
    this.bubbles = bubbles;
    this.target = null;
    this.currentTarget = null;
    this.propagationStopped = false;
  }

  stopPropagation() {
    this.propagationStopped = true;
  }
}
```

### **Step 2: Add event listeners to the element**

```javascript
class VElement extends VNode {
  constructor(tagName) {
    super("ELEMENT_NODE");

    this.tagName = tagName;
    this.attributes = {};
    this.children = [];
    this.listeners = new Map();
  }

  addEventListener(type, callback) {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, new Set());
    }

    this.listeners.get(type).add(callback);
  }

  removeEventListener(type, callback) {
    this.listeners.get(type)?.delete(callback);
  }
}
```

### **Step 3: Implement event propagation**

```javascript
dispatchEvent(event) {
  if (!(event instanceof VEvent)) {
    throw new TypeError("Expected a VEvent");
  }

  event.target = this;

  let current = this;

  while (current) {
    event.currentTarget = current;

    const listeners = current.listeners?.get(event.type);

    if (listeners) {
      for (const callback of [...listeners]) {
        callback.call(current, event);

        if (event.propagationStopped) {
          break;
        }
      }
    }

    if (!event.bubbles || event.propagationStopped) {
      break;
    }

    current = current.parent;
  }

  event.currentTarget = null;

  return true;
}
```

This is a simplified bubbling-only implementation.

### **Step 4: Test event delegation**

Create a parent with three buttons:

```javascript
const parent = new VElement("div");

const button1 = new VElement("button");
const button2 = new VElement("button");
const button3 = new VElement("button");

button1.setAttribute("id", "btn-1");
button2.setAttribute("id", "btn-2");
button3.setAttribute("id", "btn-3");

parent.appendChild(button1);
parent.appendChild(button2);
parent.appendChild(button3);
```

Register only one listener on the parent:

```javascript
parent.addEventListener("click", event => {
  console.log(
    "Clicked element:",
    event.target.attributes.id
  );

  console.log(
    "Listener attached to:",
    event.currentTarget.tagName
  );
});
```

Dispatch an event from button 2:

```javascript
button2.dispatchEvent(
  new VEvent("click", { bubbles: true })
);
```

Output:

```plaintext
Clicked element: btn-2
Listener attached to: div
```

### **How does this work?**

1. Event originates on `button2`.
2. `event.target` remains `button2`.
3. The event moves to its parent.
4. The parent listener executes.
5. `event.currentTarget` becomes the parent.
6. The listener identifies the original button through `event.target`.

### **Real-world React scenario**

Imagine a product list containing 5,000 products.

Instead of attaching a separate click listener to every product card, event delegation can allow one parent listener to handle interactions.

In React, event handling is managed by React's event system. You generally attach handlers declaratively to components rather than manually implementing event delegation.

# **Final revision: 12 questions at a glance**

| No. | Question                                | Main concept             |
| --- | --------------------------------------- | ------------------------ |
| 1   | `appendChild()` vs `insertBefore()`     | Node insertion           |
| 2   | Parent reference update                 | Tree consistency         |
| 3   | Shallow vs deep clone                   | Object references        |
| 4   | Prevent circular references             | Tree validation          |
| 5   | `delete` vs `splice()`                  | Array behavior           |
| 6   | `textContent` vs `innerHTML`            | DOM content and security |
| 7   | HTML parser complexity                  | Parsing and tokenization |
| 8   | Bubbling vs capturing                   | Event propagation        |
| 9   | `target` vs `currentTarget`             | Event handling           |
| 10  | `querySelector()` vs `getElementById()` | DOM selection            |
| 11  | Optimize large tree searches            | Algorithms and caching   |
| 12  | Event delegation                        | Efficient event handling |

## **What interviewers expect from a senior developer**

For each implementation question, explain these five things:

1. **Approach:** How will you solve the problem?
2. **Data structure:** Which objects, arrays, maps, or stacks will you use?
3. **Edge cases:** What happens with null values, missing nodes, duplicate IDs, and deep nesting?
4. **Complexity:** What are the time and space complexities?
5. **Real-world usage:** How does this concept apply to browser DOM or React?

The strongest interview answers connect JavaScript fundamentals to browser behavior and React architecture, rather than simply memorizing DOM API definitions.
