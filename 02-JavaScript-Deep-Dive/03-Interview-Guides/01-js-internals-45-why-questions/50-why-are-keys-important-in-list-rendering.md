# Why are keys important in list rendering?

## **5. Why are keys important in list rendering?**

Keys help React identify which list item corresponds to which previous item.

```javascript
restaurants.map((restaurant) => (
  <RestaurantCard key={restaurant.id} restaurant={restaurant} />
));
```

Keys allow React to match items when lists are inserted, deleted, or reordered.

They should be:

- Unique among siblings.
- Stable between renders.
- Associated with the actual data item.

