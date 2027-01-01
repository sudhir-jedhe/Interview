# Method 3: Using mapStateToProps with connect (For Class Components)

#### **Method 3: Using `mapStateToProps` with `connect` (For Class Components)**

For **class components**, you can use `connect` from `react-redux` to map the Redux store’s state to component props.

Example:

```js
// src/components/Counter.js
import React from "react";
import { connect } from "react-redux";
import { increment, decrement } from "../redux/actions/types";

class Counter extends React.Component {
  render() {
    return (
      <div>
        <h1>Count: {this.props.count}</h1>
        <button onClick={this.props.increment}>Increment</button>
        <button onClick={this.props.decrement}>Decrement</button>
      </div>
    );
  }
}

// mapStateToProps is used to map state to component props
const mapStateToProps = (state) => ({
  count: state.count,
});

// mapDispatchToProps is used to map action creators to component props
const mapDispatchToProps = {
  increment,
  decrement,
};

// Connect the component to Redux store
export default connect(mapStateToProps, mapDispatchToProps)(Counter);
```

In this example:

- `mapStateToProps` is used to map the Redux store’s state (like `state.count`) to the component's props (`this.props.count`).
- `mapDispatchToProps` maps the action creators (`increment` and `decrement`) to props as well.

---

### **3. Subscribing to Store Changes**

If you want to listen for state changes and trigger certain actions when the state updates, you can use the `store.subscribe()` method.

Example:

```javascript
// Subscribing to the store for changes
import store from "./redux/store";

store.subscribe(() => {
  console.log("State changed:", store.getState());
});
```

This method will run the provided callback whenever the state changes. You typically don’t need to use this in React applications because `useSelector` or `connect` automatically re-renders your components when the store’s state changes.

---

### **Summary of Redux Store Creation and State Access**

1. **Creating the Store**:
   - Use `createStore(reducer)` to create the store with a root reducer that manages the app's state.
   - You can combine multiple reducers using `combineReducers()` if needed.
2. **Accessing State**:
   - **Directly** via `store.getState()` in non-React contexts.
   - **In React Components**:
     - Using `useSelector()` for functional components (recommended).
     - Using `connect()` with `mapStateToProps` for class components.

3. **Dispatching Actions**:
   - You can use the `dispatch()` function to trigger actions, either using `useDispatch()` in functional components or `connect()` for class components.

By following these patterns, Redux helps in managing the application state in a predictable way, especially in large-scale applications where state needs to be shared across different parts of the app.
