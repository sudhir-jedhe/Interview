# **9. React lifecycle: Class components vs Function components**

This is also a common interview topic.

| Class component           | Function component                                                                    |
| ------------------------- | ------------------------------------------------------------------------------------- |
| `constructor`             | Function initialization and state hooks                                               |
| `render`                  | Component function execution                                                          |
| `componentDidMount`       | Usually `useEffect(..., [])` for similar passive-effect behavior                      |
| `componentDidUpdate`      | `useEffect` with dependencies                                                         |
| `componentWillUnmount`    | Effect cleanup                                                                        |
| `getSnapshotBeforeUpdate` | `useLayoutEffect` can handle some related layout work, but is not a direct equivalent |
| `shouldComponentUpdate`   | `React.memo` for function components                                                  |
| `componentDidCatch`       | Error Boundary class lifecycle; no direct built-in function-component equivalent      |

Important: `useEffect` is not an exact one-to-one replacement for every class lifecycle method. The mental model should be synchronization with external systems, not lifecycle method substitution.

### **Example: Mount, update and unmount**

```javascript
import { useEffect } from "react";

function UserProfile({ userId }) {
  useEffect(() => {
    console.log("Subscribe or load user:", userId);

    return () => {
      console.log("Cleanup user:", userId);
    };
  }, [userId]);

  return <h2>User: {userId}</h2>;
}
```

Behavior:

```plaintext
Initial mount
     |
     ↓
Effect runs for userId = 1
     |
     ↓
userId changes to 2
     |
     ↓
Previous effect cleanup runs
     |
     ↓
New effect runs for userId = 2
     |
     ↓
Component unmounts
     |
     ↓
Latest effect cleanup runs
```

In development Strict Mode, React may perform an extra setup-and-cleanup cycle for effects to help detect unsafe side effects. Do not assume an effect with an empty dependency array always runs exactly once in every environment.

