# Method 2: Convert to a Real Array (Array.from or Spread Operator)

### Method 2: Convert to a Real Array (`Array.from` or Spread Operator)

Converting a `NodeList` into a true JavaScript `Array` grants full access to array methods like `.map()`, `.filter()`, and `.reduce()`:

```javascript
const nodes = document.querySelectorAll(".user-name");

// 1. Using Array.from()
const namesArray = Array.from(nodes).map(node => node.textContent);

// 2. Using Spread Syntax
const activeNodes = [...nodes].filter(node => node.classList.contains("active"));

```

---

