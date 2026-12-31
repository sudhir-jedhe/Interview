## **6. Why can wrong keys break reconciliation?**

Consider using array indexes as keys:

```javascript
items.map((item, index) => <input key={index} defaultValue={item.name} />);
```

Suppose the first item is removed.

React may reuse the component instance previously associated with index 0 for a different item.

This can cause:

- Incorrect input values.
- State appearing on the wrong row.
- Unexpected component reuse.
- Incorrect focus or selection behavior.

Better:

```javascript
items.map((item) => <input key={item.id} defaultValue={item.name} />);
```

**Senior interview point:** Keys define identity within a parent's list, not simply uniqueness across the entire application.

# **2. Memory, Context and Large Lists**

