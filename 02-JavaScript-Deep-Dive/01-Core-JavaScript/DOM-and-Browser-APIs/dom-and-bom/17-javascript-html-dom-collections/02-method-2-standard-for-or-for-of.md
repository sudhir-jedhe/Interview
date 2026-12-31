# Method 2: Standard for or for...of Loop

### Method 2: Standard `for` or `for...of` Loop

Works natively on both collection types without conversion:

```javascript
const collection = document.getElementsByClassName("item");

// for...of loop
for (const element of collection) {
  element.style.color = "blue";
}

// Traditional indexed for loop
for (let i = 0; i < collection.length; i++) {
  console.log(collection[i].textContent);
}

```

---

