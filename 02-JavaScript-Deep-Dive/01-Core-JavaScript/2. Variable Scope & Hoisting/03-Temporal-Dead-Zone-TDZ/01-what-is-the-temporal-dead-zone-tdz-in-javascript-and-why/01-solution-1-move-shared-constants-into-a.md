# Solution 1: Move shared constants into a separate module

### **Solution 1: Move shared constants into a separate module**

Problem:

```text
userService.js → orderService.js
orderService.js → userService.js
```

Better:

```text
          shared.js
          /      \
         v        v
 userService.js  orderService.js
```

**shared.js**

```bash
export const DEFAULT_ROLE = "USER";
```

Both modules import the shared constant without depending on each other.

