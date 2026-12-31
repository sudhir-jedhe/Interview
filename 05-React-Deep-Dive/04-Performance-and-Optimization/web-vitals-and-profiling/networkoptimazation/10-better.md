# Better

```js
requestAnimationFrame(() => {
  element.style.width =
    "500px";
});
```

Using `requestAnimationFrame` is commonly recommended for smoother visual updates. [\[dev.to\]](https://dev.to/tianyaschool/in-depth-understanding-of-front-end-performance-optimization-from-network-to-rendering-kfj), [\[linkedin.com\]](https://www.linkedin.com/pulse/in-depth-understanding-front-end-performance-network-rendering-zeng-sfmvc)

***

# Expensive CSS Properties

Bad:

```css
top
left
width
height
```

Cause layout updates.

***

