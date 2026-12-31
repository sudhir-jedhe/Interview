# First Principle

A bad solution would be:

```javascript
100000 elements
↓
100000 event listeners
```

Example:

```javascript
items.forEach((item) => {
  item.addEventListener("click", handleClick);
});
```

Problems:

❌ Huge memory usage

❌ Slower page initialization

❌ More GC pressure

❌ Hard to manage dynamic elements

For applications with very large numbers of interactive elements, event delegation is the preferred approach. Internal training materials explicitly describe event delegation as attaching a listener to a parent and handling events from child elements. [1](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/JavaScript%20PPT-v2%202.pdf?web=1)[2](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/ScenarioBased%20question-Updated.pdf?web=1)

---

