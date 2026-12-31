# Solution 3: Use dependency injection

### **Solution 3: Use dependency injection**

Instead of having two services import each other, pass the required dependency into the service.

```js
export function createOrderService(userService) {
  return {
    getOrderUser(orderId) {
      return userService.getUserByOrder(orderId);
    }
  };
}
```

This reduces tight coupling and makes testing easier.

