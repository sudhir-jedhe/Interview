# What is event delegation, and how does it function in JavaScript?

### 2. **What is event delegation, and how does it function in JavaScript?**

Event delegation is a technique where instead of attaching event listeners to individual child elements, you attach a single event listener to a parent element. This listener catches events from its children through the event bubbling mechanism.

**How it works:**

1. Attach an event listener to a parent element.
2. Use `event.target` to determine which child element triggered the event.

**Example:**

```javascript
document.getElementById("parent").addEventListener("click", function (e) {
  if (e.target && e.target.matches("button.classname")) {
    console.log("Button clicked!");
  }
});
```

---

