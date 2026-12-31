# Solution 2: Clear timers in React

### **Solution 2: Clear timers in React**

```javascript
import { useEffect } from "react";

function Dashboard() {
  useEffect(() => {
    const timerId = setInterval(() => {
      console.log("Refreshing dashboard");
    }, 5000);

    return () => {
      clearInterval(timerId);
    };
  }, []);

  return <div>Dashboard</div>;
}
```

The cleanup runs when the component unmounts and before the effect is set up again when its dependencies change.

