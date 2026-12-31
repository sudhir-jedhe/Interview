# Interview Questions

### Difference Between Capturing and Bubbling?

**Capturing**

```text
Top → Bottom
```

**Bubbling**

```text
Bottom → Top
```

***

### Default Phase?

```text
Bubbling
```

***

### How to Enable Capture?

```javascript
addEventListener(
  "click",
  handler,
  true
);
```

or in React:

```jsx
onClickCapture
```

***

### Why Event Delegation?

```text
Less Memory
Better Performance
Handles Dynamic Elements
```

***

