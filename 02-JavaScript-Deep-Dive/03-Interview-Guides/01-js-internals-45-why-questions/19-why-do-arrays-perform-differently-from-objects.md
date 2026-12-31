# Why do arrays perform differently from objects?

## **19. Why do arrays perform differently from objects?**

Arrays are specialized objects designed for indexed collections.

They provide:

- Ordered indexed elements.
- A `length` property.
- Array iteration methods.
- Specialized engine optimizations for common array layouts.

```javascript
const arr = [10, 20, 30];

console.log(arr.length); // 3
```

An ordinary object is primarily designed for key-value properties:

```javascript
const user = {
  name: "React",
  age: 5,
};
```

JavaScript engines optimize arrays differently depending on their element types and layout. Don't assume every array operation is always \\(O(1)\\).

