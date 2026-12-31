# Why does hydration fail in SSR applications?

## **19. Why does hydration fail in SSR applications?**

Hydration connects React's client-side behavior to HTML already rendered on the server.

React expects the initial client render to match the server-generated HTML.

If they differ, React can report hydration errors.

Example:

```javascript
function Clock() {
  return <p>{new Date().toLocaleTimeString()}</p>;
}
```

The server and browser may produce different times.

This can create a hydration mismatch.

