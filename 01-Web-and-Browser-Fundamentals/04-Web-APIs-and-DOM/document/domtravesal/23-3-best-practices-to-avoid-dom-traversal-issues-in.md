# 3. Best Practices to Avoid DOM Traversal Issues in React

### ✅ Prefer State Over DOM Manipulation

❌ Bad

```javascript
element.innerHTML = "Hello";
```

✅ Good

```js
setMessage("Hello");
```

React updates the DOM.

---

### ✅ Prefer useRef Over querySelector

❌ Bad

```javascript
document.querySelector(".input");
```

✅ Good

```js
const inputRef = useRef();
```

---

### ✅ Use closest() Instead of Multiple parentElement Calls

❌ Bad

```javascript
event.target.parentElement.parentElement.parentElement;
```

✅ Good

```javascript
event.target.closest(".card");
```

---

### ✅ Access Refs After Mount

❌ Bad

```js
console.log(inputRef.current);
```

During render:

```javascript
null;
```

✅ Good

```js
useEffect(() => {
  console.log(inputRef.current);
}, []);
```

---

### ✅ Avoid Mixing DOM Updates with React State

❌ Bad

```js
inputRef.current.value = "Sudhir";

setName("Sudhir");
```

Two sources of truth.

✅ Good

```js
setName("Sudhir");
```

Controlled component.

---

### ✅ Use Event Delegation for Large Lists

Instead of:

```js
1000 buttons
1000 listeners
```

Use:

```js
1 parent listener
```

Benefits:

```text
Better Performance
Less Memory
Cleaner Code
```

---

### ✅ Use Refs Only For DOM Access

Good use cases:

```text
Focus Management
Scrolling
Measuring Elements
Canvas
Charts
Drag & Drop
Third-party Libraries
```

Avoid using refs for:

```text
Business Logic
Application State
API Data
```

Use:

```js
useState;
useReducer;
Context;
Redux;
```

instead.

---
