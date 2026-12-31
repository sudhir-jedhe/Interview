# **⚛️ React.js Interview Questions**

## **1. What is the **`useRef`** Hook, and how does it work?**

`useRef` is a React Hook that stores a mutable value between renders without triggering a re-render when the value changes.

**Syntax:**

```javascript
const ref = useRef(initialValue);
```

It returns an object:

```javascript
{
  current: initialValue;
}
```

### **Example: Accessing a DOM element**

```javascript
import { useRef } from "react";

function Search() {
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  return (
    <>
      <input ref={inputRef} placeholder="Search..." />
      <button onClick={handleFocus}>Focus</button>
    </>
  );
}
```

**Important points:**

- The ref object persists across renders.
- Updating `ref.current` does not trigger a re-render.
- React assigns the DOM element to `ref.current` after mounting.
- Changing `ref.current` does not cause React to update the UI.

## **2. Apart from DOM manipulation, where else can **`useRef`** be useful?**

Common use cases:

**A. Store previous state**

```javascript
function Counter() {
  const [count, setCount] = useState(0);
  const previousCount = useRef();

  useEffect(() => {
    previousCount.current = count;
  }, [count]);

  return (
    <div>
      <p>Current: {count}</p>
      <p>Previous: {previousCount.current}</p>

      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
    </div>
  );
}
```

**B. Store timer IDs**

```javascript
const timerRef = useRef(null);

const startTimer = () => {
  timerRef.current = setInterval(() => {
    console.log("Timer running");
  }, 1000);
};

const stopTimer = () => {
  clearInterval(timerRef.current);
};
```

**C. Prevent duplicate actions**

```javascript
const isSubmitting = useRef(false);

async function handleSubmit() {
  if (isSubmitting.current) return;

  isSubmitting.current = true;

  try {
    await submitForm();
  } finally {
    isSubmitting.current = false;
  }
}
```

**D. Store mutable values without rendering**

Useful for:

- WebSocket connections.
- Previous values.
- Timeout and interval IDs.
- Request IDs.
- Third-party library instances.

**Interview tip:** Use state when a value affects the UI. Use refs when you need to preserve a value without triggering a render.

## **3. How does the **`useEffect`** Hook work?**

`useEffect` lets you synchronize a React component with external systems, such as APIs, timers, subscriptions, and browser events.

**Syntax:**

```javascript
useEffect(() => {
  // Side effect

  return () => {
    // Cleanup
  };
}, [dependencies]);
```

### **Three dependency scenarios**

**A. No dependency array**

Runs after every committed render.

```javascript
useEffect(() => {
  console.log("After every render");
});
```

**B. Empty dependency array**

Runs after the component mounts.

```javascript
useEffect(() => {
  console.log("Component mounted");
}, []);
```

**C. Dependency array with values**

Runs after mounting and when a dependency changes.

```javascript
useEffect(() => {
  console.log("Count changed:", count);
}, [count]);
```

### **Example: Fetch API data**

```javascript
function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function fetchUsers() {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );

      const data = await response.json();
      setUsers(data);
    }

    fetchUsers();
  }, []);

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

**Important:** Effects run after React commits the UI. In development, StrictMode can run an additional setup-and-cleanup cycle to help identify unsafe effects.

## **4. Why do we use a cleanup function inside **`useEffect`**?**

A cleanup function prevents resource leaks and unwanted behavior when an effect is no longer needed.

It is commonly used for:

- Clearing timers.
- Removing event listeners.
- Unsubscribing from WebSockets.
- Aborting API requests.
- Cleaning up subscriptions.

### **Example: Timer cleanup**

```javascript
function Timer() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return <h2>{count}</h2>;
}
```

### **Example: Event listener cleanup**

```javascript
useEffect(() => {
  const handleResize = () => {
    console.log(window.innerWidth);
  };

  window.addEventListener("resize", handleResize);

  return () => {
    window.removeEventListener("resize", handleResize);
  };
}, []);
```

### **When does cleanup execute?**

1. Before the effect runs again when its dependencies change.
2. When the component unmounts.
3. During the extra development StrictMode setup/cleanup cycle.

**Interview answer:** Cleanup ensures that resources created by an effect are released when they are no longer required.

## **5. Difference between **`localStorage`** and **`sessionStorage`

Both are browser Web Storage APIs that store key-value pairs as strings.

| Feature         | localStorage           | sessionStorage                         |
| --------------- | ---------------------- | -------------------------------------- |
| Lifetime        | Persists until cleared | Current tab session                    |
| Browser restart | Data remains           | Normally cleared when tab session ends |
| Scope           | Same origin            | Same origin and tab                    |
| Capacity        | Browser-dependent      | Browser-dependent                      |
| API             | Same                   | Same                                   |

### **localStorage example**

```javascript
// Store
localStorage.setItem("username", "Sudhir");

// Read
const username = localStorage.getItem("username");

// Remove one item
localStorage.removeItem("username");

// Clear everything
localStorage.clear();
```

### **sessionStorage example**

```javascript
sessionStorage.setItem("formStep", "2");

const step = sessionStorage.getItem("formStep");

sessionStorage.removeItem("formStep");
```

### **When should we use each?**

**localStorage:**

- Theme preference.
- Language preference.
- Non-sensitive user settings.
- Persistent UI preferences.

**sessionStorage:**

- Temporary form progress.
- Current tab workflow.
- Temporary filters.
- Short-lived tab-specific data.

**Security note:** Neither storage mechanism should hold sensitive authentication secrets. JavaScript can access both, making them vulnerable to theft through XSS.

