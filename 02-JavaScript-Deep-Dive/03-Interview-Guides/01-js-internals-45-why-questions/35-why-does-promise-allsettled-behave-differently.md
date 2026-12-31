# Why does Promise.allSettled behave differently?

## **35. Why does Promise.allSettled behave differently?**

Sometimes an application needs every operation's outcome, even if some fail.

```javascript
const results = await Promise.allSettled([
  Promise.resolve("Restaurant"),
  Promise.reject("Menu API failed"),
  Promise.resolve("Cart"),
]);

console.log(results);
```

Result conceptually:

```javascript
[
  { status: "fulfilled", value: "Restaurant" },
  { status: "rejected", reason: "Menu API failed" },
  { status: "fulfilled", value: "Cart" },
];
```

Use it when independent API calls should be handled separately.

Example: A dashboard can display restaurant information even if recommendations fail.

