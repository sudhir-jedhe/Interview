***domTree2.md***

Here's a complete solution to the given `VDocument` and `Element` implementation along with a demonstration of its usage.

### Explanation

1. **Class `Element`**:
   - Represents an HTML element with properties like `tagName`, `children`, and `_innerHTML`.
   - Provides methods to set `innerHTML` and add child elements.
   - The `getHTML` function recursively generates the HTML content for the element and its children.

2. **Class `VDocument`**:
   - Acts as the root of the virtual DOM tree, with a fixed `html` tag.
   - Provides a `createElement` method to create new `Element` instances.
   - Manages child nodes and renders the entire structure to a string.

### Complete Code

```javascript
const SPACE = "    "; // Use 4 spaces for indentation

class Element {
  tagName = null;
  children = [];
  _innerHTML = "";

  constructor(tagName) {
    this.tagName = tagName;
  }

  set innerHTML(newHtml) {
    this._innerHTML = newHtml;
    this.children = []; // Clear children if innerHTML is directly set
  }

  get innerHTML() {
    if (this._innerHTML) {
      return this._innerHTML;
    }

    return this.children
      .map((child) => {
        const lines = child.getHTML().split("\n");
        return lines.map((line) => SPACE + line).join("\n");
      })
      .join("\n");
  }

  appendChild(child) {
    this.children.push(child);
  }

  getHTML() {
    const openingTag = `<${this.tagName}>`;
    const closingTag = `</${this.tagName}>`;

    if (this._innerHTML) {
      return `${openingTag}\n${SPACE}${this._innerHTML}\n${closingTag}`;
    }

    const childrenHTML = this.children
      .map((child) => {
        const lines = child.getHTML().split("\n");
        return lines.map((line) => SPACE + line).join("\n");
      })
      .join("\n");

    return `${openingTag}\n${childrenHTML}\n${closingTag}`;
  }
}

class VDocument {
  children = [];
  tagName = "html";

  createElement(tagName) {
    return new Element(tagName);
  }

  appendChild(child) {
    this.children.push(child);
  }

  render() {
    const openingTag = `<${this.tagName}>`;
    const closingTag = `</${this.tagName}>`;

    const childrenHTML = this.children
      .map((child) => {
        const lines = child.getHTML().split("\n");
        return lines.map((line) => SPACE + line).join("\n");
      })
      .join("\n");

    return `${openingTag}\n${childrenHTML}\n${closingTag}`;
  }
}

// Example Usage
const vDocument = new VDocument();
const body = vDocument.createElement("body");
const div1 = vDocument.createElement("div");
const div2 = vDocument.createElement("div");
const span = vDocument.createElement("span");

// Setting content
div1.innerHTML = "Hello, I am div 1!";
div2.innerHTML = "Hello, I am div 2!";
span.innerHTML = "I am a span inside div 2";

// Nesting elements
div2.appendChild(span);
body.appendChild(div1);
body.appendChild(div2);
vDocument.appendChild(body);

// Render and log the HTML structure
console.log(vDocument.render());
```

### Output

```html
<html>
    <body>
        <div>
            Hello, I am div 1!
        </div>
        <div>
            Hello, I am div 2!
            <span>
                I am a span inside div 2
            </span>
        </div>
    </body>
</html>
```

This code dynamically constructs the virtual DOM tree and generates cleanly formatted HTML as a string.

*****************

# `domTree1.md`**&#x20;vs&#x20;**`domTree2.md`**&#x20;– Detailed Code Review**

Both implementations solve the same problem: **represent an HTML-like document as nested JavaScript objects and recursively serialize the tree into an indented HTML string.**

The main difference is how they store content and generate the output.

- `domTree1.md` uses a single `Node` class for both the document root and HTML elements.
- `domTree2.md` separates `VDocument` and `Element`, and uses getters and setters for `innerHTML`.
- Both use recursion to render nested elements.
- Neither implementation is a complete browser DOM or a true React Virtual DOM implementation.

Let's compare their architecture, execution, limitations, and possible improvements.

## **1. Architecture comparison**

| Feature          | `domTree1.md`        | `domTree2.md`                                |
| ---------------- | -------------------- | -------------------------------------------- |
| Root document    | Extends `Node`       | Separate `VDocument`                         |
| Element class    | `Node`               | `Element`                                    |
| Tag property     | `name`               | `tagName`                                    |
| Content property | `innerHTML`          | `_innerHTML`                                 |
| Child collection | `children`           | `children`                                   |
| Add child        | `appendChild()`      | `appendChild()`                              |
| Rendering        | `VDocument.render()` | `Element.getHTML()` and `VDocument.render()` |
| Recursion        | `pushNode()`         | `getHTML()`                                  |
| Parent reference | Not implemented      | Not implemented                              |
| Attributes       | Not implemented      | Not implemented                              |

## **2. Understanding&#x20;**`domTree1.md`

### **Class structure**

```javascript
class Node {
  constructor(name, innerHTML = "") {
    this.name = name;
    this.innerHTML = innerHTML;
    this.children = [];
  }

  appendChild(child) {
    this.children.push(child);
    return this;
  }
}

class VDocument extends Node {
  constructor() {
    super("html");
  }

  createElement(elementName) {
    return new Node(elementName);
  }
}
```

**What happens here?**

1. `Node` represents an HTML-like element.
2. `VDocument` extends `Node`.
3. `super("html")` initializes the root node with the name `html`.
4. `createElement()` creates another `Node`.
5. `appendChild()` adds the child to the parent's array.

### **Understanding the tree**

```javascript
const vDocument = new VDocument();

const body = vDocument.createElement("body");
const div = vDocument.createElement("div");

div.innerHTML = "Hello World";

body.appendChild(div);
vDocument.appendChild(body);
```

The resulting structure is:

```plaintext
VDocument (html)
    |
    └── body
          |
          └── div
                |
                └── innerHTML: "Hello World"
```

### **Understanding the recursive rendering function**

```javascript
function pushNode(node, level) {
  if (!node.name) {
    throw new Error("Unnamed node detected!");
  }

  let result = `${getLevelSpaces(level)}<${node.name}>\n`;

  if (node.innerHTML) {
    result += `${getLevelSpaces(level + 1)}${node.innerHTML}\n`;
  }

  for (const child of node.children) {
    result += pushNode(child, level + 1);
  }

  result += `${getLevelSpaces(level)}</${node.name}>\n`;

  return result;
}
```

The important part is:

```javascript
result += pushNode(child, level + 1);
```

This is recursion.

The function processes the current node, then calls itself for every child.

`level + 1` increases indentation for every nested level.

## **3. Understanding&#x20;**`domTree2.md`

### **Class structure**

`domTree2.md` separates the document and element responsibilities.

```javascript
class Element {
  tagName = null;
  children = [];
  _innerHTML = "";

  constructor(tagName) {
    this.tagName = tagName;
  }

  set innerHTML(newHtml) {
    this._innerHTML = newHtml;
    this.children = [];
  }

  get innerHTML() {
    if (this._innerHTML) {
      return this._innerHTML;
    }

    return this.children
      .map(child => child.getHTML())
      .join("\n");
  }
}
```

The important concept is the getter and setter.

### **What is&#x20;**`get innerHTML()`**?**

A getter allows us to access a method like a property.

```javascript
const div = new Element("div");

div.innerHTML = "Hello World";

console.log(div.innerHTML);
```

Although `innerHTML` looks like a property, JavaScript invokes the getter or setter.

### **What is&#x20;**`set innerHTML()`**?**

```javascript
set innerHTML(newHtml) {
  this._innerHTML = newHtml;
  this.children = [];
}
```

When `innerHTML` is assigned, the implementation:

1. Stores the supplied content in `_innerHTML`.
2. Clears all existing child elements.

This is an intentional design decision, but it differs from the browser DOM because a real browser parses assigned HTML into nodes.

### **How does&#x20;**`getHTML()`**&#x20;work?**

```javascript
getHTML() {
  const openingTag = `<${this.tagName}>`;
  const closingTag = `</${this.tagName}>`;

  if (this._innerHTML) {
    return `${openingTag}\n${SPACE}${this._innerHTML}\n${closingTag}`;
  }

  const childrenHTML = this.children
    .map(child => {
      const lines = child.getHTML().split("\n");
      return lines.map(line => SPACE + line).join("\n");
    })
    .join("\n");

  return `${openingTag}\n${childrenHTML}\n${closingTag}`;
}
```

It has two paths:

- If `_innerHTML` contains content, it renders that content.
- Otherwise, it recursively renders its child elements.

The recursive call is:

```javascript
child.getHTML();
```

This is the same fundamental tree traversal technique used in `domTree1.md`.

## **4. Important bugs and limitations in both implementations**

There are some important differences between what these implementations demonstrate and what a real DOM does.

### **Issue 1:&#x20;**`innerHTML`**&#x20;and children can become inconsistent**

Consider `domTree2.md`:

```javascript
const div = new Element("div");
const span = new Element("span");

div.innerHTML = "Hello";
div.appendChild(span);

console.log(div.getHTML());
```

The `appendChild()` call adds `span` to the children array.

However, `getHTML()` checks `_innerHTML` first:

```javascript
if (this._innerHTML) {
  return `${openingTag}\n${SPACE}${this._innerHTML}\n${closingTag}`;
}
```

Therefore, the span is not rendered.

Bug

&#x20;The implementation silently ignores appended children whenever `_innerHTML` is non-empty.

**Correction:** Store text and element nodes together in the same ordered `children` array.

### **Issue 2: Neither implementation creates real text nodes**

In `domTree1.md`:

```javascript
div.innerHTML = "Hello World";
```

The text is stored as a string property.

In `domTree2.md`:

```javascript
div._innerHTML = "Hello World";
```

It is also stored as a string.

A more realistic DOM-like structure should represent text as a separate node.

For example:

```plaintext
div (Element)
  |
  └── VText("Hello World")
```

This allows text and elements to coexist in their original order.

### **Issue 3: No parent references**

Neither implementation has:

```javascript
child.parent = parent;
```

This means you cannot easily:

- Traverse from child to parent.
- Implement `removeChild()` consistently.
- Move nodes between parents.
- Implement event bubbling.
- Detect circular tree structures.

### **Issue 4: No circular-reference protection**

Consider:

```javascript
const parent = new Node("div");
const child = new Node("p");

parent.appendChild(child);
child.appendChild(parent);
```

This creates a circular relationship.

When `render()` recursively traverses this structure, it will keep calling itself until the JavaScript call stack overflows.

### **Issue 5:&#x20;**`innerHTML`**&#x20;is not escaped**

Both implementations insert the content directly into the output string.

For example:

```javascript
div.innerHTML = "<script>alert('Hello')</script>";
```

The output contains the supplied markup.

That is not equivalent to inserting text safely. A production implementation should distinguish text nodes from parsed HTML and escape text content when serializing.

### **Issue 6:&#x20;**`appendChild()`**&#x20;return behavior differs from the browser DOM**

In `domTree1.md`:

```javascript
appendChild(child) {
  this.children.push(child);
  return this;
}
```

It returns the parent.

In `domTree2.md`, it returns `undefined`.

The native browser `appendChild()` returns the appended child node.

For a browser-like API, the custom implementation should return the child.

## **5. Recommended implementation: Combine the strengths of both**

For interview preparation, I recommend improving the architecture by introducing three separate node types:

- `VDocument` – represents the document.
- `VElement` – represents HTML elements.
- `VText` – represents text content.

This is closer to the browser DOM's node model.

### **Complete implementation**

```javascript
// Base node class
class VNode {
  constructor(type) {
    this.type = type;
    this.parent = null;
  }
}

// Text node
class VText extends VNode {
  constructor(text) {
    super("TEXT_NODE");
    this.text = String(text);
  }
}

// Element node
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

  appendChild(child) {
    if (!(child instanceof VNode)) {
      throw new TypeError("Invalid child node");
    }

    // Prevent circular references
    let current = this;

    while (current) {
      if (current === child) {
        throw new Error("Circular tree detected");
      }

      current = current.parent;
    }

    // Move from previous parent
    if (child.parent) {
      child.parent.removeChild(child);
    }

    this.children.push(child);
    child.parent = this;

    return child;
  }

  removeChild(child) {
    const index = this.children.indexOf(child);

    if (index === -1) {
      throw new Error("Child not found");
    }

    this.children.splice(index, 1);
    child.parent = null;

    return child;
  }

  get textContent() {
    return this.children
      .map(child => child.textContent)
      .join("");
  }

  set textContent(value) {
    for (const child of this.children) {
      child.parent = null;
    }

    this.children = [];

    if (value !== "") {
      this.appendChild(new VText(value));
    }
  }
}

// Text node content
Object.defineProperty(VText.prototype, "textContent", {
  get() {
    return this.text;
  },
  set(value) {
    this.text = String(value);
  }
});

// Document class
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

  appendChild(child) {
    return this.documentElement.appendChild(child);
  }

  render() {
    return serialize(this.documentElement);
  }
}

// Escape text and attribute values
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// Serialize tree into HTML
function serialize(node, level = 0) {
  const indent = " ".repeat(level * 4);

  if (node instanceof VText) {
    return indent + escapeHTML(node.text);
  }

  if (!(node instanceof VElement)) {
    throw new TypeError("Unsupported node");
  }

  const attributes = Object.entries(node.attributes)
    .map(([key, value]) =>
      ` ${key}="${escapeHTML(value)}"`
    )
    .join("");

  const openingTag = `${indent}<${node.tagName}${attributes}>`;

  const voidTags = new Set([
    "area", "base", "br", "col", "embed",
    "hr", "img", "input", "link", "meta",
    "source", "track", "wbr"
  ]);

  if (voidTags.has(node.tagName.toLowerCase())) {
    if (node.children.length > 0) {
      throw new Error("Void elements cannot have children");
    }

    return openingTag;
  }

  if (node.children.length === 0) {
    return `${openingTag}</${node.tagName}>`;
  }

  const childrenHTML = node.children
    .map(child => serialize(child, level + 1))
    .join("\n");

  return `${openingTag}\n${childrenHTML}\n${indent}</${node.tagName}>`;
}
```

### **Example usage**

```javascript
const vDocument = new VDocument();

const body = vDocument.createElement("body");
const div1 = vDocument.createElement("div");
const div2 = vDocument.createElement("div");
const span = vDocument.createElement("span");

div1.setAttribute("id", "container1");
div2.setAttribute("id", "container2");

div1.appendChild(
  vDocument.createTextNode("Hello, I am div 1!")
);

div2.appendChild(
  vDocument.createTextNode("Hello, I am div 2!")
);

span.appendChild(
  vDocument.createTextNode("I am a span inside div 2")
);

div2.appendChild(span);

body.appendChild(div1);
body.appendChild(div2);

vDocument.appendChild(body);

console.log(vDocument.render());
```

### **Output**

```html
<html>
    <body>
        <div id="container1">
            Hello, I am div 1!
        </div>
        <div id="container2">
            Hello, I am div 2!
            <span>
                I am a span inside div 2
            </span>
        </div>
    </body>
</html>
```

Note: This is still a simplified DOM-like implementation. It serializes a tree but does not parse HTML strings, implement browser events, or update the browser's actual DOM.

## **6. How the three implementations differ**

**Implementation 1 –&#x20;**`domTree1.md`

**VDocument extends Node**

**Node**

name + innerHTML + children

**Implementation 2 –&#x20;**`domTree2.md`

**VDocument**

**Element**

tagName + \_innerHTML + children

**Improved implementation**

**VDocument**

**VElement**

tagName + attributes + children

**VElement**

**VText**

The improved model supports mixed text and element children.

| Concept                 | domTree1 | domTree2 | Improved |
| ----------------------- | -------- | -------- | -------- |
| Recursive rendering     | Yes      | Yes      | Yes      |
| Separate document class | No       | Yes      | Yes      |
| Separate text nodes     | No       | No       | Yes      |
| Attributes              | No       | No       | Yes      |
| Parent references       | No       | No       | Yes      |
| Circular protection     | No       | No       | Yes      |
| Safe text serialization | No       | No       | Yes      |
| Child removal           | No       | No       | Yes      |

## **7. Complexity analysis**

For a tree containing `n` nodes and maximum depth `d`:

| Operation            | Complexity                                         |
| -------------------- | -------------------------------------------------- |
| `createElement()`    | O(1)                                               |
| `appendChild()`      | O(d) in this implementation, due to cycle checking |
| `removeChild()`      | O(n) for the parent's child array                  |
| `textContent` getter | O(n + text length)                                 |
| `serialize()`        | O(n + output length)                               |
| Recursive traversal  | O(n)                                               |

Recursive rendering also requires O(d) call-stack space.

## **8. Senior React interview connection**

A common follow-up question is:

**Is this implementation the same as React Virtual DOM?**

No.

| Our implementation                            | React                                  |
| --------------------------------------------- | -------------------------------------- |
| Manually creates JavaScript objects           | Creates React elements from JSX        |
| Manually maintains parent-child relationships | Uses its internal Fiber architecture   |
| Recursively serializes HTML                   | Reconciles successive render results   |
| Does not update browser DOM                   | Commits required host updates          |
| No scheduling                                 | Supports scheduling and prioritization |

React's reconciliation is not simply recursive HTML string generation. It compares UI descriptions, determines the required changes, and applies them during the commit phase.

**My recommendation for interview preparation:** Be able to explain `domTree1.md` and `domTree2.md` first, then implement the improved version without looking at the code. Pay particular attention to why text nodes, parent references, cycle prevention, and recursive serialization are necessary.
