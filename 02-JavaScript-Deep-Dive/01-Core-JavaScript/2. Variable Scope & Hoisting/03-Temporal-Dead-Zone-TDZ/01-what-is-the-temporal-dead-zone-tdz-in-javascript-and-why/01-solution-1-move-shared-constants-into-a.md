# Solution 1: Move shared constants into a separate module

### **Solution 1: Move shared constants into a separate module**

Problem:

```
userService.js → orderService.js
orderService.js → userService.js
```

Better:

```
          shared.js
          /      \
         v        v
 userService.js  orderService.js
```

**shared.js**

```
export const DEFAULT_ROLE = "USER";
```

Both modules import the shared constant without depending on each other.

