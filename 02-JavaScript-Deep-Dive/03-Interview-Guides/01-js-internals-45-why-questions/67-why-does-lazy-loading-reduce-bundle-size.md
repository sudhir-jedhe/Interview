## **22. Why does lazy loading reduce bundle size?**

Lazy loading defers downloading and evaluating code until it is needed.

For example, users viewing a restaurant page don't necessarily need the order-tracking map code immediately.

```javascript
const OrderMap = lazy(() => import("./OrderMap"));
```

Lazy loading doesn't necessarily reduce the total application code. It reduces the initial code required for a particular route or interaction.

# **6. React Hooks and API Integration**

