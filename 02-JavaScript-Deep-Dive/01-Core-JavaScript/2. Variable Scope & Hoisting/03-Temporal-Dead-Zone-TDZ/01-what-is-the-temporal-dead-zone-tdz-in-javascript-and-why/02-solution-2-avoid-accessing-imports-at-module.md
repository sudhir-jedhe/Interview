# Solution 2: Avoid accessing imports at module top level

### **Solution 2: Avoid accessing imports at module top level**

Problem:

```js
import { getUser } from "./user.js";

export const userName = getUser().name;
```

If `getUser()` accesses a binding in a module that is still being evaluated, it can cause TDZ.

Better:

```js
import { getUser } from "./user.js";

export function getUserName() {
  return getUser().name;
}
```

The access is deferred until the function is called. Ensure the dependency is initialized before that call.

