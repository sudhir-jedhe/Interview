# Get all text content on a web page

### 19. Get all text content on a web page

* **Visible rendered text (respects CSS and layout):**

```javascript
const visibleText = document.body.innerText;

```

* **Raw text nodes (including hidden text and styles):**

```javascript
const allText = document.body.textContent;

```

* **Iterate across all distinct text nodes using `TreeWalker`:**

```javascript
const walker = document.createTreeWalker(
  document.body,
  NodeFilter.SHOW_TEXT,
  {
    acceptNode(node) {
      return node.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  }
);

const texts = [];
while (walker.nextNode()) {
  texts.push(walker.currentNode.textContent.trim());
}

```

---

