# **7. React.memo and Fiber bailout**

React has internal optimization paths that allow it to avoid unnecessary work.

For a memoized component, React can compare its previous and next props.

If props are equal and relevant update conditions allow it, React can bail out of rendering that component.

Conceptually:

```javascript
if (previousProps === nextProps) {
  // Potentially reuse previous work
} else {
  // Process the component update
}
```

This is only conceptual. React's actual comparison and bailout logic is more sophisticated.

For default `React.memo`, React compares individual props using `Object.is`.

It also considers factors such as:

- Component state updates.
- Context updates.
- Scheduled work in the component subtree.
- Component identity.
- Refs and other relevant conditions.

**Senior-level point:** A memoized parent does not necessarily mean the entire subtree can always be skipped. React still needs to account for updates scheduled inside the subtree.

