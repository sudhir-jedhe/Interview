# Why does rendering large lists become slow?

## **9. Why does rendering large lists become slow?**

Rendering thousands of elements creates substantial work for:

- React reconciliation.
- DOM node creation.
- Style calculation.
- Layout.
- Painting.
- Memory allocation.

Example:

```javascript
restaurants.map((item) => <RestaurantCard key={item.id} item={item} />);
```

If there are 50,000 restaurants, rendering all of them is unnecessary when only a small portion is visible.

