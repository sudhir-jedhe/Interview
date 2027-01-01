# Solution 2: Use shallowEqual

### **Solution 2: Use shallowEqual**

```javascript
import { useSelector, shallowEqual } from "react-redux";

const userData = useSelector(
  state => ({
    name: state.user.name,
    email: state.user.email
  }),
  shallowEqual
);
```

