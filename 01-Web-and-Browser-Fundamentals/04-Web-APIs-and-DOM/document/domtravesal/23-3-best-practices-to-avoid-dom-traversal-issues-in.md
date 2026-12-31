# 3. Best Practices to Avoid DOM Traversal Issues in React

### ✅ Prefer State Over DOM Manipulation

❌ Bad

```javascript
element.innerHTML =
  "Hello";
```

✅ Good

```jsx
setMessage("Hello");
```

React updates the DOM.

***

### ✅ Prefer useRef Over querySelector

❌ Bad

```javascript
document.querySelector(
  ".input"
);
```

✅ Good

```jsx
const inputRef =
  useRef();
```

***

### ✅ Use closest() Instead of Multiple parentElement Calls

❌ Bad

```javascript
event.target
  .parentElement
  .parentElement
  .parentElement;
```

✅ Good

```javascript
event.target.closest(
  ".card"
);
```

***

### ✅ Access Refs After Mount

❌ Bad

```jsx
console.log(
  inputRef.current
);
```

During render:

```javascript
null
```

✅ Good

```jsx
useEffect(() => {
  console.log(
    inputRef.current
  );
}, []);
```

***

### ✅ Avoid Mixing DOM Updates with React State

❌ Bad

```jsx
inputRef.current.value =
  "Sudhir";

setName("Sudhir");
```

Two sources of truth.

✅ Good

```jsx
setName("Sudhir");
```

Controlled component.

***

### ✅ Use Event Delegation for Large Lists

Instead of:

```jsx
1000 buttons
1000 listeners
```

Use:

```jsx
1 parent listener
```

Benefits:

```text
Better Performance
Less Memory
Cleaner Code
```

***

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

```jsx
useState
useReducer
Context
Redux
```

instead.

***

