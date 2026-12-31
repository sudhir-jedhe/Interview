# Implementing a moveLeft Animation

### 20. Implementing a `moveLeft` Animation

Avoid animating `left` or `margin-left` because they trigger layout reflows. Use **`transform: translateX()`** on the compositor thread with **`requestAnimationFrame`**:

```javascript
function moveLeft(element, distance, duration) {
  const start = performance.now();

  function animate(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    
    // Ease-out formulation:
    const eased = 1 - Math.pow(1 - progress, 3);
    const currentOffset = -eased * distance;

    element.style.transform = `translateX(${currentOffset}px)`;

    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  }

  requestAnimationFrame(animate);
}

```

---

