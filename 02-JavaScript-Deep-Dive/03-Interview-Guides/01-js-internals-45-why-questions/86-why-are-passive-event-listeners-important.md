# Why are passive event listeners important?

## **41. Why are passive event listeners important?**

A touch or wheel event listener may call `preventDefault()` to cancel scrolling.

The browser may need to wait to determine whether the event handler will cancel the default behavior.

A passive listener tells the browser that the handler won't call `preventDefault()`.

```javascript
window.addEventListener("scroll", handleScroll, { passive: true });
```

This can improve scrolling responsiveness for applicable input listeners.

Note: `scroll` events themselves are not cancelable; passive listeners are particularly relevant to touch and wheel listeners.

