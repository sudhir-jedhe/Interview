# Method 1: Using getState() to Access the Store

#### **Method 1: Using `getState()` to Access the Store**

The `getState()` method is used to retrieve the current state from the store. It's typically used in situations where you don't need to react to state changes (like middleware or non-React applications).

Example:

```javascript
// Accessing the store directly
import store from "./redux/store";

// Get the current state of the store
const currentState = store.getState();
console.log(currentState); // Output: { count: 0 }
```

