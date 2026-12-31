# Solution 1: Prevent default on pointerdown

### **Solution 1: Prevent default on pointerdown**

```javascript
suggestionList.addEventListener("pointerdown", (event) => {
  if (event.target.closest(".suggestion-item")) {
    event.preventDefault();
  }
});
```

This prevents the pointer interaction from moving focus away from the input in the usual mouse and touch interaction path.

