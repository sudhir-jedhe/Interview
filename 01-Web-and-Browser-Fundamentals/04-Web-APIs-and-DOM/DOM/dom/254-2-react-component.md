# 2. React Component

```jsx
import { useEffect, useRef } from "react";

function App() {
  const userCardRef = useRef(null);

  useEffect(() => {
    const element = userCardRef.current;

    const handleUserSelected = (event) => {
      console.log("User Selected:", event.detail);
    };

    element.addEventListener("user-selected", handleUserSelected);

    return () => {
      element.removeEventListener("user-selected", handleUserSelected);
    };
  }, []);

  return <user-card ref={userCardRef} />;
}

export default App;
```

---

