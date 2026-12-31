# **1. React Rendering Lifecycle**

The React rendering lifecycle describes how a component goes through rendering, committing changes, and handling effects.

In modern React, we generally discuss two major phases:

- **Render phase**
- **Commit phase**

Effects are processed after the commit.

**1. Trigger**

State update, parent render, context update, etc.

**2. Render phase**

Execute component functions and calculate the next UI

**3. Reconciliation**

Compare previous and next React trees

**4. Commit phase**

Apply required changes to the DOM and update refs

**5. Effects**

Run layout effects and passive effects at their respective times

## **1.1 Render phase**

During the render phase, React calls component functions to calculate what the UI should look like.

Example:

```javascript
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  console.log("Counter rendered");

  return (
    <div>
      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

When the button is clicked:

```plaintext
Initial render
     |
     ↓
Counter() executes
     |
     ↓
count = 0
     |
     ↓
React creates the initial UI
     |
     ↓
User clicks Increment
     |
     ↓
setCount(1)
     |
     ↓
Counter() executes again
     |
     ↓
count = 1
```

Important points:

- React executes the component function again.
- React calculates the next UI.
- React does not necessarily update the actual DOM.
- Rendering can be interrupted or restarted in concurrent rendering.
- Render logic must be pure because React may execute it more than once.

**Interview point:** Rendering does not mean updating the DOM.

## **1.2 Commit phase**

After React determines the changes required, it commits them.

For example:

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h2>{count}</h2>
      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>
    </>
  );
}
```

When count changes from 0 to 1, React updates the necessary DOM text.

It does not need to recreate the entire DOM tree.

The commit phase also includes relevant ref updates and effect-related lifecycle work.

## **1.3 useEffect vs useLayoutEffect**

This is an important lifecycle interview question.

### **useEffect**

Runs after React commits the update. Its execution is generally scheduled so it does not block the browser from painting, although exact timing can vary depending on how the update was triggered.

```javascript
useEffect(() => {
  console.log("Effect executed");

  return () => {
    console.log("Effect cleanup");
  };
}, [count]);
```

### **useLayoutEffect**

Runs after DOM mutations but before the browser paints. It is useful when you need to measure or synchronously adjust layout.

```javascript
useLayoutEffect(() => {
  const height = ref.current.getBoundingClientRect().height;

  console.log(height);
}, []);
```

| Feature      | useEffect                | useLayoutEffect                     |
| ------------ | ------------------------ | ----------------------------------- |
| Execution    | After commit             | After DOM mutations, before paint   |
| Blocks paint | Generally no             | Yes, until its work finishes        |
| Typical use  | API calls, subscriptions | DOM measurement, layout adjustments |
| Performance  | Usually preferred        | Use only when necessary             |

**Real-world example:**

Suppose a tooltip needs to calculate its position based on the dimensions of a DOM element.

Use `useLayoutEffect` if measuring and positioning after the browser paints would cause a visible jump.

