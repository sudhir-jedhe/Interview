## **35. Why can unnecessary re-renders destroy performance?**

Unnecessary rendering becomes costly when many components repeatedly perform expensive work.

Example:

```plaintext
Cart count changes
       ↓
App renders
       ↓
Header renders
       ↓
Restaurant list renders
       ↓
10,000 restaurant rows render
```

Possible solutions:

- Localize state.
- Split components.
- Use Context selectively.
- Apply React.memo where beneficial.
- Virtualize large lists.
- Use selector-based state subscriptions.

Remember: a component rendering doesn't automatically mean the browser repaints its entire DOM.

# **10. Caching, Effects and Long-Running Applications**

