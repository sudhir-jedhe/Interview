# Return setData from a custom hook — Recommended

Yes. In React, you can return `setData` from a component, but **it depends on what you mean by returning it.**

### **1. Return **`setData`** from a custom hook — Recommended**

You can return the state and setter from a custom hook.

```js
import { useState } from "react";

function useData() {
  const [data, setData] = useState([]);

  return { data, setData };
}

function App() {
  const { data, setData } = useData();

  return <button onClick={() => setData([...data, "React"])}>Add Data</button>;
}
```

### **2. Return **`setData`** from a child component**

You can also expose the setter through a callback prop.

```js
function Child({ onSetData }) {
  return <button onClick={() => onSetData("Hello")}>Update Parent</button>;
}

function Parent() {
  const [data, setData] = useState("");

  return <Child onSetData={setData} />;
}
```

### **3. Return **`setData`** directly from a React component?**

```javascript
function MyComponent() {
  const [data, setData] = useState([]);

  return setData; // Incorrect
}
```

This is incorrect because React components must return renderable React content (or `null`), not a state setter function.

### **Interview takeaway**

| Approach                              | Valid? |
| ------------------------------------- | ------ |
| Return setter from custom hook        | Yes    |
| Pass setter through props             | Yes    |
| Return setter directly from component | No     |
| Return setter through Context         | Yes    |

**Senior React tip:** Prefer custom hooks for reusable state logic and Context or another state-management solution when multiple distant components need access to shared state.
