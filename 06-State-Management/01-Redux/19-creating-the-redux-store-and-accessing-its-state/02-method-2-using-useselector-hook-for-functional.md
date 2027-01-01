# Method 2: Using useSelector() Hook (For Functional Components)

#### **Method 2: Using `useSelector()` Hook (For Functional Components)**

The `useSelector()` hook is part of `react-redux` and allows React functional components to **subscribe** to the Redux store and access specific parts of the state. It automatically re-renders the component when the relevant part of the state changes.

Example using `useSelector`:

```js
// src/components/Counter.js
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "../redux/actions/types";

function Counter() {
  // Access the count from the Redux store
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
    </div>
  );
}

export default Counter;
```

In this example:

- `useSelector((state) => state.count)` accesses the `count` value from the Redux store’s state.
- The `useDispatch()` hook gives access to the `dispatch` function, which is used to dispatch actions (like `increment()` and `decrement()`).
