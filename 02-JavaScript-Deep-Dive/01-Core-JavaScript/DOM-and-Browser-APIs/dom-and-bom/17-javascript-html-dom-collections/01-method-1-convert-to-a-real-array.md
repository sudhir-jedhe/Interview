# Method 1: Convert to a Real Array (Array.from or Spread Operator)

### Method 1: Convert to a Real Array (`Array.from` or Spread Operator)

This works on both `HTMLCollection` and `NodeList` and grants access to all array methods:

```javascript
const collection = document.getElementsByClassName("item");

// 1. Using Array.from() (Recommended)
const itemArray = Array.from(collection);
itemArray.map(item => item.textContent);

// 2. Using Spread Syntax
const itemArray2 = [...collection];
itemArray2.filter(item => item.classList.contains("active"));

```

---

