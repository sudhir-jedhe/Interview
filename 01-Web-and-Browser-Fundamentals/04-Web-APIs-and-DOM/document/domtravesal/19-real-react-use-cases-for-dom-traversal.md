# Real React Use Cases for DOM Traversal

### Focus Management

```jsx
inputRef.current.focus();
```

***

### Scroll to Element

```jsx
sectionRef.current.scrollIntoView();
```

***

### Measuring Elements

```jsx
const width =
  divRef.current.offsetWidth;
```

***

### Drag & Drop

```jsx
itemRef.current.parentElement;
```

***

### Event Delegation in Lists

```jsx
event.target.closest(
  ".list-item"
);
```

***

