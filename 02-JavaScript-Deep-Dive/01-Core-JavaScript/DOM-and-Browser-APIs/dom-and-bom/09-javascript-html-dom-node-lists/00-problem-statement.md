# How to Get a NodeList

A **`NodeList`** in JavaScript is a collection of DOM nodes returned by properties like `document.querySelectorAll()` or `element.childNodes`.

Unlike an `HTMLCollection` (which contains *only* HTML element tags), a `NodeList` can contain **any type of DOM node**, including HTML elements, text nodes (including whitespace and line breaks), and comments.

---

## 1. How to Get a `NodeList`

The two primary ways to obtain a `NodeList` are:

```javascript
// 1. Static NodeList (Snapshot of elements matching a CSS selector)
const staticList = document.querySelectorAll(".card");

// 2. Live NodeList (All child nodes including text/comments inside an element)
const container = document.getElementById("container");
const liveList = container.childNodes;

```

---

## 2. Static vs. Live NodeLists

Understanding the difference between **static** and **live** `NodeList` instances is essential to avoid unexpected bugs:

### A. Static `NodeList` (`querySelectorAll`)

A static `NodeList` represents a **snapshot** of the DOM tree at the exact millisecond the query was executed. Adding or removing matching elements in the DOM later will **not** change the static list's `.length` or contents.

```html
<div class="box">Box 1</div>
<div class="box">Box 2</div>

<script>
  const boxes = document.querySelectorAll(".box"); // Static NodeList
  console.log(boxes.length); // 2

  // Create and insert a new element into DOM
  const newBox = document.createElement("div");
  newBox.className = "box";
  document.body.append(newBox);

  // The static list length remains unchanged!
  console.log(boxes.length); // 2
</script>

```

---

### B. Live `NodeList` (`childNodes`)

A live `NodeList` automatically updates in real time whenever child nodes are added, removed, or modified inside the target element.

```html
<div id="wrapper">
  <p>Paragraph 1</p>
</div>

<script>
  const wrapper = document.getElementById("wrapper");
  const children = wrapper.childNodes; // Live NodeList
  console.log(children.length); // 3 (Includes text nodes for line breaks)

  // Append a new element
  const p = document.createElement("p");
  wrapper.append(p);

  // The live list updates automatically!
  console.log(children.length); // 4
</script>

```

---

## 3. How to Iterate Through a `NodeList`

