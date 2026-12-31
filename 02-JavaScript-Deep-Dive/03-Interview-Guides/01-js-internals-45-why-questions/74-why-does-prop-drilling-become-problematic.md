## **29. Why does prop drilling become problematic?**

Prop drilling happens when values are passed through several components that don't actually need them.

```plaintext
App
 |
Header
 |
Navigation
 |
CartButton
 |
CartCount
```

If every component needs to pass `cartCount`, the component APIs become harder to maintain.

Solutions:

- Context.
- Redux Toolkit.
- Component composition.
- External stores with selectors.

Prop drilling isn't always bad. For short component chains, explicit props are often simpler.

# **8. React Fiber and Concurrent Rendering**

