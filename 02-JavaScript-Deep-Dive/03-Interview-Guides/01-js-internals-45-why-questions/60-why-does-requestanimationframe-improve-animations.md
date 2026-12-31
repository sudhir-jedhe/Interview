## **15. Why does requestAnimationFrame improve animations?**

`requestAnimationFrame()` schedules a callback before the browser's next repaint opportunity.

```javascript
function animate() {
  element.style.transform = `translateX(${position}px)`;

  position += 2;

  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
```

Benefits:

- Synchronizes updates with browser rendering.
- Avoids unnecessary timer-based updates.
- Can adapt to display refresh rates.
- Usually pauses or gets throttled in background tabs.

For production animation, calculate movement using the callback's timestamp rather than assuming every frame takes the same amount of time.

# **4. Event Loop and JavaScript Execution**

