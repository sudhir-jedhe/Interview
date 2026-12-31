# Step 3: DOM Tree Creation

The browser converts HTML into a **DOM (Document Object Model)** tree. DOM manipulation, traversal, and performance considerations are commonly highlighted in DOM interview preparation materials. [1](https://persistentsystems.sharepoint.com/sites/DevPi/ResponsiveAssets/js/jquery.dataTables.min.js?web=1)[2](https://www.measurethat.net/Benchmarks/Show/13556/0/createelement-vs-createdocumentfragment-1)

HTML:

```html
<body>
  <div>
    <p>Hello</p>
  </div>
</body>
```

DOM:

```text
Document
 └── html
      └── body
           └── div
                └── p
                     └── "Hello"
```

### Where Does the DOM Fit?

✅ The DOM is created immediately after HTML parsing.

✅ It represents the page structure in memory.

✅ JavaScript interacts with the page through the DOM.

Example:

```javascript
document.querySelector("p").textContent = "Updated";
```

---

