***callback function in setState.md***

In React, the **`setState()`** method is used to update the component's state. One important feature of `setState()` is that it can accept a **callback function** as its second argument, which is executed after the state has been successfully updated and the component has re-rendered.

### Purpose of the callback function in `setState()`

1. **Ensure State Update Completion:**
   The `setState()` method is **asynchronous**, meaning it doesn't immediately update the state. React batches state updates for performance reasons. The callback function is useful when you need to perform an action **after** the state has been fully updated and the component has re-rendered.

2. **Trigger Actions After State Change:**
   The callback allows you to trigger side effects or perform other operations that depend on the updated state. For example, you may want to focus an input field or perform a calculation based on the new state.

3. **Handle State Update Timing:**
   Since `setState()` is asynchronous, the callback helps manage the timing of your logic after React has completed the state update and DOM changes. This is especially useful when you need to work with the updated state immediately after the component re-renders.

### Syntax of `setState()` with a callback

```javascript
this.setState({ key: newValue }, () => {
  // This function will be called after the state has been updated and component re-renders
  console.log("State has been updated!");
});
```

### Example

```jsx
class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 }, () => {
      // Callback function runs after the state has been updated
      console.log("State updated! New count:", this.state.count);
    });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}
```

In this example:

- The `increment` method calls `setState()` to update the `count` state.
- The callback function inside `setState()` ensures that the `console.log()` runs only **after** the `count` state has been updated and the component has re-rendered.

### Summary

The **callback function** in `setState()` is helpful to perform actions or logic that depend on the state being updated and the component being re-rendered. It provides a way to execute code after React's state update cycle is complete.

Your explanation is correct for **React class components**, but there are a few important senior-level corrections and interview points to add.

## **1. What is the&#x20;**`setState()`**&#x20;callback?**

In class components, `this.setState()` accepts two arguments:

```javascript
this.setState(
  { count: 10 },
  () => {
    console.log("Updated count:", this.state.count);
  }
);
```

- First argument: Object or updater function used to calculate the next state.
- Second argument: Callback executed after React commits the update.

The callback is useful when you need to perform an action after the state update has been committed.

## **2. Important correction: Avoid using current state directly**

Your example uses:

```javascript
this.setState({
  count: this.state.count + 1
});
```

This can produce incorrect results when multiple updates are batched.

For example:

```javascript
increment = () => {
  this.setState({
    count: this.state.count + 1
  });

  this.setState({
    count: this.state.count + 1
  });
};
```

Both updates may read the same previous value.

**Better approach: use the functional updater.**

```javascript
increment = () => {
  this.setState(
    (prevState) => ({
      count: prevState.count + 1
    }),
    () => {
      console.log("Updated count:", this.state.count);
    }
  );
};
```

The functional updater ensures that each update calculates its value from the latest state available to React.

## **3. Complete example**

```javascript
import React from "react";

class Counter extends React.Component {
  state = {
    count: 0
  };

  increment = () => {
    this.setState(
      (prevState) => ({
        count: prevState.count + 1
      }),
      () => {
        console.log("Updated state:", this.state.count);
      }
    );
  };

  render() {
    return (
      <div>
        <h2>Count: {this.state.count}</h2>

        <button onClick={this.increment}>
          Increment
        </button>
      </div>
    );
  }
}

export default Counter;
```

## **4. Does the&#x20;**`useState`**&#x20;hook support a callback?**

Important interview question

No. Unlike class component `setState()`, the `useState` setter does not accept a callback as its second argument.

Incorrect:

```javascript
setCount(count + 1, () => {
  console.log("Updated");
});
```

Instead, use `useEffect()` when you need to run an effect after a state change.

```javascript
import React, { useEffect, useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Updated count:", count);
  }, [count]);

  return (
    <button onClick={() => setCount(prev => prev + 1)}>
      Count: {count}
    </button>
  );
}
```

**Important distinction:** `useEffect` runs after React commits the update and generally after the browser paints. It is not an exact replacement for the class callback in every situation.

## **5. Class component vs functional component**

| Feature                       | Class component     | Functional component         |
| ----------------------------- | ------------------- | ---------------------------- |
| State update                  | `this.setState()`   | `setState()` from `useState` |
| Callback argument             | Supported           | Not supported                |
| Run effect after state change | `setState` callback | `useEffect`                  |
| Functional update             | `prevState => ...`  | `prev => ...`                |
| Multiple updates              | May be batched      | May be batched               |

## **6. Senior-level interview questions**

1. Why does React batch multiple state updates?
2. What is the difference between `this.setState({ count: count + 1 })` and `this.setState(prev => ({ count: prev.count + 1 }))`?
3. Does the `setState` callback execute before or after the DOM update?
4. Why doesn't the `useState` setter support a callback?
5. What happens if multiple `setState` calls are executed in one event handler?
6. What is the difference between `useEffect` and `useLayoutEffect`?
7. Does the class `setState` callback execute after every render?

### **Interview-ready answer**

"In React class components, `setState` accepts an optional second argument, a callback that executes after React commits the state update. It is useful when we need to perform an operation using the updated state or interact with the updated DOM. For state-dependent calculations, I prefer the functional updater to avoid stale state issues during batching. In functional components, the `useState` setter doesn't support a callback, so I use `useEffect` to respond to state changes."

**One important senior-level detail:** The callback runs after the update associated with that `setState` call is committed; it does not mean every pending React update or every future render has finished.

# **7 Senior React Interview Questions:&#x20;**`setState`**, Batching and Effects**

## **1. Why does React batch multiple state updates?**

**Answer:**

React batches multiple state updates together to improve application performance and avoid unnecessary re-renders.

Instead of rendering the component after every state update, React can group multiple updates and perform a single render.

**Example:**

```javascript
import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("React");

  const handleClick = () => {
    setCount(prev => prev + 1);
    setName("JavaScript");
  };

  console.log("Component rendered");

  return (
    <button onClick={handleClick}>
      {name}: {count}
    </button>
  );
}
```

When the button is clicked:

- `setCount` schedules a state update.
- `setName` schedules another state update.
- React batches the updates.
- React renders the component with both updated values.

**Benefits:**

1. Fewer unnecessary renders.
2. Better application performance.
3. More efficient DOM updates.
4. Consistent UI updates.

**Senior-level point:**

Before React 18, automatic batching primarily applied to React event handlers. React 18 introduced automatic batching for more update sources, including promises, timers and native event handlers, when using the modern `createRoot` API.

## **2. Difference between&#x20;**`this.setState({ count: count + 1 })`**&#x20;and&#x20;**`this.setState(prev => ({ count: prev.count + 1 }))`**?**

**Answer:**

The first approach uses a state value captured from the current execution context.

The second approach uses the functional updater, which receives the latest pending state from React.

**Approach 1: Object-based update**

```javascript
increment = () => {
  this.setState({
    count: this.state.count + 1
  });

  this.setState({
    count: this.state.count + 1
  });
};
```

Suppose the initial count is `0`.

Both updates can calculate:

```javascript
0 + 1 = 1
```

The final count may be `1`, not `2`.

**Approach 2: Functional update**

```javascript
increment = () => {
  this.setState(prevState => ({
    count: prevState.count + 1
  }));

  this.setState(prevState => ({
    count: prevState.count + 1
  }));
};
```

React processes the updater functions using the previous pending state:

| Update | Previous count | New count |
| ------ | -------------- | --------- |
| First  | 0              | 1         |
| Second | 1              | 2         |

Recommended

&#x20;Use functional updates when the next state depends on the previous state.

**Interview takeaway:** Functional updates protect against stale state calculations when updates are batched.

## **3. Does the&#x20;**`setState`**&#x20;callback execute before or after the DOM update?**

**Answer:**

The class component `setState` callback executes after React commits the update to the DOM.

Example:

```javascript
class Counter extends React.Component {
  state = {
    count: 0
  };

  increment = () => {
    this.setState(
      prevState => ({
        count: prevState.count + 1
      }),
      () => {
        console.log("Updated state:", this.state.count);

        const element = document.getElementById("count");

        console.log("Updated DOM:", element.textContent);
      }
    );
  };

  render() {
    return (
      <div>
        <h2 id="count">{this.state.count}</h2>

        <button onClick={this.increment}>
          Increment
        </button>
      </div>
    );
  }
}
```

Execution sequence:

**1.** Call `setState()`

**2.** React schedules and processes the state update

**3.** React renders the updated component

**4.** React commits the changes to the DOM

**5.** `setState` callback executes

Important distinction: DOM changes have been committed, but the browser does not necessarily have painted the updated screen yet.

## **4. Why doesn't the&#x20;**`useState`**&#x20;setter support a callback?**

**Answer:**

Unlike class component `setState`, the `useState` setter does not accept a second callback argument.

Incorrect:

```javascript
setCount(10, () => {
  console.log("Updated");
});
```

React uses effects to handle operations that need to run after a state update.

**Correct approach:**

```javascript
import React, { useEffect, useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Count updated:", count);
  }, [count]);

  return (
    <button onClick={() => setCount(prev => prev + 1)}>
      Count: {count}
    </button>
  );
}
```

Here:

- `setCount` schedules the state update.
- React renders the component.
- React commits the update.
- `useEffect` runs after the commit, generally after the browser paints.

**Senior-level point:**

`useEffect` is not an exact replacement for the class callback.

For example, if you need to measure the DOM before the browser paints, use `useLayoutEffect`.

## **5. What happens if multiple&#x20;**`setState`**&#x20;calls are executed in one event handler?**

**Answer:**

React can batch multiple updates within an event handler.

Consider this example:

```javascript
class Counter extends React.Component {
  state = {
    count: 0
  };

  handleClick = () => {
    this.setState({ count: this.state.count + 1 });
    this.setState({ count: this.state.count + 1 });
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    console.log("Rendered");

    return (
      <button onClick={this.handleClick}>
        {this.state.count}
      </button>
    );
  }
}
```

Initial count = `0`.

All three object updates can calculate `1`.

Result: 1

Now consider functional updates:

```javascript
handleClick = () => {
  this.setState(prev => ({
    count: prev.count + 1
  }));

  this.setState(prev => ({
    count: prev.count + 1
  }));

  this.setState(prev => ({
    count: prev.count + 1
  }));
};
```

Result: 3

React processes the three updater functions in sequence and can commit them in one render.

**Important:** Batching does not mean React ignores updates. It means React can process multiple updates together before committing the resulting UI.

## **6. Difference between&#x20;**`useEffect`**&#x20;and&#x20;**`useLayoutEffect`**?**

**Answer:**

The main difference is when they execute relative to browser painting.

| Feature         | `useEffect`                     | `useLayoutEffect`                     |
| --------------- | ------------------------------- | ------------------------------------- |
| Execution       | After DOM commit                | After DOM commit                      |
| Browser paint   | Generally after paint           | Before paint                          |
| Blocks painting | No                              | Yes                                   |
| DOM measurement | Possible, but may cause flicker | Suitable for pre-paint measurement    |
| Performance     | Generally preferred             | Use only when necessary               |
| Common use      | API calls, subscriptions        | DOM measurement and layout correction |

### **Example:&#x20;**`useEffect`

```javascript
useEffect(() => {
  console.log("Effect executed");
}, []);
```

Useful for:

- API requests.
- Event subscriptions.
- Timers.
- Synchronizing with external systems.

### **Example:&#x20;**`useLayoutEffect`

Suppose a tooltip must be positioned based on its actual DOM dimensions.

```javascript
import { useLayoutEffect, useRef, useState } from "react";

function Tooltip() {
  const tooltipRef = useRef(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const element = tooltipRef.current;

    if (element) {
      setHeight(element.getBoundingClientRect().height);
    }
  }, []);

  return (
    <div ref={tooltipRef}>
      Tooltip height: {height}px
    </div>
  );
}
```

`useLayoutEffect` measures the element after React commits it but before the browser paints.

This helps avoid visual flickering when a layout correction must happen before the user sees the result.

**Senior-level takeaway:** Prefer `useEffect` by default. Use `useLayoutEffect` only when you need to measure or synchronously adjust layout before paint.

## **7. Does the class&#x20;**`setState`**&#x20;callback execute after every render?**

**Answer:**

No. The callback executes after the particular state update associated with that callback has been committed.

Example:

```javascript
class Counter extends React.Component {
  state = {
    count: 0
  };

  increment = () => {
    this.setState(
      prev => ({
        count: prev.count + 1
      }),
      () => {
        console.log("setState callback executed");
      }
    );
  };

  render() {
    console.log("Component rendered");

    return (
      <button onClick={this.increment}>
        {this.state.count}
      </button>
    );
  }
}
```

When the button is clicked:

1. `setState` is called.
2. React renders the updated component.
3. React commits the DOM update.
4. The callback executes.

However, suppose the component renders again because its parent changes its props.

The previous `setState` callback does not execute again just because another render occurred.

### **Difference between lifecycle methods**

| Method               | When it executes                                           |
| -------------------- | ---------------------------------------------------------- |
| `setState` callback  | After its associated state update is committed             |
| `componentDidUpdate` | After an update commit, with appropriate update conditions |
| `componentDidMount`  | After initial mount                                        |
| `render()`           | Whenever React renders the component                       |

**Important interview distinction:** If you need logic after every committed update, consider `componentDidUpdate`, not the `setState` callback.

# **Final senior-level revision**

| Question                          | Key concept to remember         |
| --------------------------------- | ------------------------------- |
| Why batching?                     | Performance and fewer renders   |
| Object vs functional update?      | Previous state and stale values |
| When does callback execute?       | After DOM commit                |
| Why no hook callback?             | Use effects for synchronization |
| Multiple state updates?           | Batching and updater queue      |
| `useEffect` vs `useLayoutEffect`? | After paint vs before paint     |
| Callback after every render?      | No, only its associated update  |

## **Additional real-world interview scenario**

**Scenario:** You are developing a booking application. When the user clicks Confirm Booking:

1. Update booking status to `confirmed`.
2. Display the confirmation ID.
3. Focus the confirmation message.
4. Navigate to the confirmation page.

How would you handle these operations in React?

**Senior developer considerations:**

- Don't assume state updates are immediately available after calling a setter.
- Use functional updates when the next state depends on previous state.
- Use `useEffect` for synchronization triggered by state changes.
- Use refs for DOM focus management.
- Prefer navigating based on the successful API response rather than assuming that a local state update means the booking succeeded.
- Prevent duplicate booking submissions and enforce idempotency on the backend.

These distinctions are particularly important in senior React interviews because they test not just hook knowledge, but your understanding of React's rendering and commit lifecycle.

The best approach is to use **API response + React state +&#x20;**`useEffect`**&#x20;+&#x20;**`useRef`**&#x20;+ React Router navigation**.

The important principle is that a booking should be marked as confirmed only after the backend successfully confirms it.

## **1. Expected execution flow**

**1. User clicks Confirm Booking**

**2. Call booking confirmation API**

**3. Backend confirms booking and returns confirmation ID**

**4. Update React state**

**5. React commits updated confirmation UI**

**6. useEffect focuses confirmation message**

**7. Navigate to confirmation page**

## **2. Complete React implementation**

Assume React Router v6+.

**BookingPage.jsx**

```javascript
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function BookingPage() {
  const navigate = useNavigate();

  const confirmationRef = useRef(null);

  const [booking, setBooking] = useState({
    status: "pending",
    confirmationId: null
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleConfirmBooking = async () => {
    if (loading || booking.status === "confirmed") return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/bookings/confirm", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          bookingId: "BOOKING_101"
        })
      });

      if (!response.ok) {
        throw new Error("Booking confirmation failed");
      }

      const data = await response.json();

      // Update state only after successful API confirmation.
      setBooking({
        status: "confirmed",
        confirmationId: data.confirmationId
      });

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Focus confirmation message after DOM update.
  useEffect(() => {
    if (booking.status === "confirmed") {
      confirmationRef.current?.focus();
    }
  }, [booking.status]);

  // Navigate after successful booking state update.
  useEffect(() => {
    if (
      booking.status === "confirmed" &&
      booking.confirmationId
    ) {
      navigate(
        `/booking-confirmation/${booking.confirmationId}`,
        { replace: true }
      );
    }
  }, [booking.status, booking.confirmationId, navigate]);

  return (
    <div>
      <h2>Booking Details</h2>

      <button
        onClick={handleConfirmBooking}
        disabled={loading || booking.status === "confirmed"}
      >
        {loading ? "Confirming..." : "Confirm Booking"}
      </button>

      {error && <p role="alert">{error}</p>}

      {booking.status === "confirmed" && (
        <div
          ref={confirmationRef}
          tabIndex={-1}
          role="status"
        >
          Booking Confirmed!

          <p>
            Confirmation ID: {booking.confirmationId}
          </p>
        </div>
      )}
    </div>
  );
}

export default BookingPage;
```

## **3. Explanation of the important concepts**

| Requirement                | React feature          | Reason                              |
| -------------------------- | ---------------------- | ----------------------------------- |
| Update booking status      | `useState`             | Store booking information           |
| Display confirmation ID    | State-driven rendering | React updates the UI                |
| Focus confirmation message | `useRef`               | Access the DOM element              |
| Focus after DOM update     | `useEffect`            | Wait until the element is committed |
| Navigate to confirmation   | `useNavigate`          | Change application route            |
| Prevent duplicate clicks   | Loading state          | Disable repeated submissions        |

## **4. Important senior-level improvements**

The above is an interview-friendly implementation. In a production booking system, consider these additional scenarios.

**A. Prevent duplicate booking requests**

Disabling the button is useful, but React state updates are not an immediate synchronous lock.

For stronger protection, use a ref as an immediate client-side guard:

```javascript
const requestInProgress = useRef(false);

const handleConfirmBooking = async () => {
  if (requestInProgress.current) return;

  requestInProgress.current = true;
  setLoading(true);

  try {
    // Call booking API.
  } finally {
    requestInProgress.current = false;
    setLoading(false);
  }
};
```

Also enforce an idempotency key on the backend. A client-side guard alone cannot guarantee exactly-once booking creation.

**B. Handle network failures**

Consider this situation:

- Backend successfully confirms the booking.
- Network connection fails before the response reaches the browser.
- Frontend displays an error.
- User clicks Confirm Booking again.

The backend should recognize the same idempotency key and return the existing confirmation instead of creating another booking.

**C. Consider navigation and focus**

In the example above, focus and navigation are both triggered by effects. Navigation may occur before the user meaningfully interacts with the focused message.

A better user experience is often to navigate first and focus the confirmation heading on the destination page.

For example:

```javascript
// ConfirmationPage.jsx

function ConfirmationPage() {
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <main>
      <h1 ref={headingRef} tabIndex={-1}>
        Booking Confirmed!
      </h1>
    </main>
  );
}
```

This ensures focus is placed on the page the user actually arrives at.

## **5. Alternative: Simplify the implementation**

For this particular scenario, you don't necessarily need two separate effects on the booking page.

You can navigate directly after receiving the successful API response:

```javascript
const data = await response.json();

setBooking({
  status: "confirmed",
  confirmationId: data.confirmationId
});

navigate(
  `/booking-confirmation/${data.confirmationId}`
);
```

Then focus the heading inside the confirmation page.

This is often the cleaner architecture because navigation depends on the actual API result, not on observing a state change.

## **6. Senior React interview follow-up questions**

1. What happens if the user clicks Confirm Booking five times quickly?
2. What if the API succeeds but the browser loses the response?
3. What happens if the user navigates away before the API completes?
4. Why use `useRef` instead of `useState` for the request lock?
5. Why should focus management happen on the confirmation page?
6. What happens if the component unmounts before the API response arrives?
7. Why should the backend implement idempotency?
8. Would you use React Context, Redux, or local state for booking information?

**Interview-ready answer:**

"I would call the booking confirmation API first and update the local state only after receiving a successful response. I would use React state to store the booking status and confirmation ID. Then I would navigate to the confirmation route using `useNavigate`. On the confirmation page, I would use a ref and `useEffect` to focus the confirmation heading after the DOM has committed. I would also prevent duplicate submissions on the client and use backend idempotency to protect against duplicate booking creation."

**Key senior-level principle:** The backend owns booking confirmation; React state reflects the confirmed result.

# **Senior React Interview: Booking Confirmation – 8 Real-World Scenarios**

These questions test your understanding of React state management, asynchronous API calls, race conditions, component lifecycle, accessibility, and backend reliability.

## **1. What happens if the user clicks Confirm Booking five times quickly?**

**Problem:**

Suppose the user clicks Confirm Booking five times before React updates the loading state.

Without protection, multiple API requests could be triggered, potentially creating duplicate bookings.

**Solution: Use a synchronous ref lock + disabled button.**

```javascript
const requestInProgress = useRef(false);

const [loading, setLoading] = useState(false);

const handleConfirmBooking = async () => {
  if (requestInProgress.current) return;

  requestInProgress.current = true;
  setLoading(true);

  try {
    const response = await fetch("/api/bookings/confirm", {
      method: "POST"
    });

    if (!response.ok) {
      throw new Error("Booking failed");
    }

    const data = await response.json();

    navigate(`/booking-confirmation/${data.confirmationId}`);

  } catch (error) {
    console.error(error);
  } finally {
    requestInProgress.current = false;
    setLoading(false);
  }
};
```

```javascript
<button
  disabled={loading}
  onClick={handleConfirmBooking}
>
  {loading ? "Confirming..." : "Confirm Booking"}
</button>
```

**Why use both?**

- `useRef` immediately prevents another handler invocation.
- `useState` updates the UI to communicate loading status.
- Backend idempotency prevents duplicate booking creation even if multiple requests reach the server.

**Senior-level takeaway:** UI-level protection is not sufficient for financial or booking transactions. The backend must enforce duplicate-request protection.

## **2. What if the API succeeds but the browser loses the response?**

**Problem:**

Consider this scenario:

1. User clicks Confirm Booking.
2. Frontend sends a POST request.
3. Backend successfully creates the booking.
4. Network connection fails before the response reaches the browser.
5. Frontend assumes the operation failed.

The frontend does not know whether the booking was created.

This is called an **ambiguous request outcome**.

**Solution: Idempotency key + booking status reconciliation.**

Generate an idempotency key for the booking operation:

```javascript
const idempotencyKey = useRef(
  crypto.randomUUID()
);

const response = await fetch("/api/bookings/confirm", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Idempotency-Key": idempotencyKey.current
  },
  body: JSON.stringify({
    bookingId: "BOOKING_101"
  })
});
```

If the request needs to be retried, reuse the same key.

Backend behavior:

| Request                    | Backend behavior              |
| -------------------------- | ----------------------------- |
| First request with key A   | Process booking               |
| Retry with key A           | Return original result        |
| Another request with key A | Do not create another booking |

The frontend can also call:

```http
GET /api/bookings/BOOKING_101/status
```

to retrieve the authoritative booking status.

**Senior-level takeaway:** A network failure does not necessarily mean the server operation failed. Never blindly create a new booking when the previous request outcome is unknown.

## **3. What happens if the user navigates away before the API completes?**

**Problem:**

1. User clicks Confirm Booking.
2. API request starts.
3. User navigates to another page.
4. API response arrives.
5. Previous component is no longer mounted.

You must decide whether the request should continue or be cancelled.

**Solution: AbortController when cancellation is appropriate.**

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function confirmBooking() {
    try {
      const response = await fetch(
        "/api/bookings/confirm",
        {
          method: "POST",
          signal: controller.signal
        }
      );

      if (!response.ok) {
        throw new Error("Booking failed");
      }

      const data = await response.json();

      navigate(
        `/booking-confirmation/${data.confirmationId}`
      );

    } catch (error) {
      if (error.name === "AbortError") {
        return;
      }

      console.error(error);
    }
  }

  // Triggering the request would normally be handled
  // by the user's explicit confirmation action.

  return () => {
    controller.abort();
  };
}, [navigate]);
```

The example illustrates cancellation; in a real implementation, create and manage the controller around the actual confirmation request rather than automatically submitting inside this effect.

**Important distinction:**

Aborting the browser request does not guarantee that the backend transaction is cancelled.

The server might already have processed the booking.

**Senior-level takeaway:** Cancellation of an HTTP request and cancellation of a business transaction are two different things.

## **4. Why use&#x20;**`useRef`**&#x20;instead of&#x20;**`useState`**&#x20;for the request lock?**

**Answer:**

The primary difference is that changing a ref does not trigger a React render, whereas changing state schedules a render.

| Feature                      | useRef | useState                                  |
| ---------------------------- | ------ | ----------------------------------------- |
| Stores value                 | Yes    | Yes                                       |
| Triggers re-render           | No     | Yes                                       |
| Updates synchronously        | Yes    | Schedules state update                    |
| Retains value across renders | Yes    | Yes                                       |
| Suitable for request lock    | Yes    | Can be used, but not as an immediate lock |

Example:

```javascript
const requestInProgress = useRef(false);

const handleClick = async () => {
  if (requestInProgress.current) return;

  requestInProgress.current = true;

  try {
    await confirmBookingAPI();
  } finally {
    requestInProgress.current = false;
  }
};
```

Why not only use state?

```javascript
const [loading, setLoading] = useState(false);

const handleClick = async () => {
  if (loading) return;

  setLoading(true);

  await confirmBookingAPI();
};
```

React state updates are scheduled. Multiple handler invocations can observe the same previous state before a render occurs.

**Interview answer:** I use `useRef` for an immediate mutable request lock because it doesn't require a re-render. I use `useState` separately to display the loading state.

## **5. Why should focus management happen on the confirmation page?**

**Problem:**

Suppose you focus the confirmation message on the booking page and immediately navigate away.

The focus operation becomes unnecessary because the original page is being removed.

**Better architecture:**

```plaintext
BookingPage
    |
    | Successful API response
    |
    v
Navigate to ConfirmationPage
    |
    v
React commits ConfirmationPage
    |
    v
useEffect executes
    |
    v
Focus confirmation heading
```

Example:

```javascript
import { useEffect, useRef } from "react";

function ConfirmationPage() {
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <main>
      <h1
        ref={headingRef}
        tabIndex={-1}
      >
        Booking Confirmed!
      </h1>

      <p>Your booking was successful.</p>
    </main>
  );
}
```

**Why is this important?**

- Improves keyboard navigation.
- Helps screen-reader users understand the page transition.
- Ensures the target element exists before focusing.
- Keeps focus management close to the component that owns the target element.

## **6. What happens if the component unmounts before the API response arrives?**

**Problem:**

A component starts an API request and then unmounts before the response arrives.

The response handler might attempt to update state or navigate after the user has left the page.

In modern React, a state update after unmount is generally ignored; it does not automatically produce the old React memory-leak warning. However, unnecessary work and unwanted navigation can still be problems.

**Solution: Use AbortController and cleanup.**

```javascript
function BookingPage() {
  const [booking, setBooking] = useState(null);
  const navigate = useNavigate();

  const controllerRef = useRef(null);

  useEffect(() => {
    return () => {
      controllerRef.current?.abort();
    };
  }, []);

  const handleConfirm = async () => {
    const controller = new AbortController();

    controllerRef.current = controller;

    try {
      const response = await fetch(
        "/api/bookings/confirm",
        {
          method: "POST",
          signal: controller.signal
        }
      );

      if (!response.ok) {
        throw new Error("Booking failed");
      }

      const data = await response.json();

      if (controller.signal.aborted) return;

      setBooking(data);

      navigate(
        `/booking-confirmation/${data.confirmationId}`
      );

    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    }
  };

  return (
    <button onClick={handleConfirm}>
      Confirm Booking
    </button>
  );
}
```

This prevents the component from continuing its response-handling flow after its cleanup aborts the request.

**Production consideration:** If a booking is a critical business operation, do not rely on component lifetime to determine whether the backend should finish it. The server must maintain transaction consistency independently of the React component.

## **7. Why should the backend implement idempotency?**

**Answer:**

Idempotency ensures that repeating the same logical operation does not create additional side effects.

Consider a booking operation:

```http
POST /api/bookings/confirm
Idempotency-Key: abc-123
```

The backend should:

1. Receive the idempotency key.
2. Check whether the key has already been processed.
3. If new, process the booking.
4. Store the result associated with that key.
5. If repeated, return the stored result rather than creating another booking.

Example:

**Without idempotency**

Request 1

Booking created

Request 2

Another booking created

**With idempotency**

Request 1

Booking created

Request 2

Existing result returned

**Important backend considerations:**

- Store idempotency keys durably.
- Scope keys to the appropriate user and operation.
- Use database transactions or atomic operations.
- Handle simultaneous requests using the same key.
- Reject reuse of a key with a different request payload.
- Define how long keys and their results are retained.

**Senior-level takeaway:** Frontend prevents accidental duplicate interactions; backend guarantees business-level consistency.

## **8. Would you use React Context, Redux, or local state for booking information?**

**Answer:**

It depends on how widely the booking information is shared and how complex its lifecycle is.

| Approach                 | Best use case                                                             |
| ------------------------ | ------------------------------------------------------------------------- |
| Local state (`useState`) | Booking data used only inside one page                                    |
| React Context            | Booking data shared across a small group of related components            |
| Redux Toolkit            | Complex shared state, multiple workflows, predictable centralized updates |

### **Option 1: Local state**

```javascript
function BookingPage() {
  const [booking, setBooking] = useState({
    status: "pending",
    confirmationId: null
  });

  return <BookingDetails booking={booking} />;
}
```

Use when booking information is limited to the booking page.

### **Option 2: React Context**

```javascript
const BookingContext = createContext(null);

function BookingProvider({ children }) {
  const [booking, setBooking] = useState(null);

  return (
    <BookingContext.Provider
      value={{ booking, setBooking }}
    >
      {children}
    </BookingContext.Provider>
  );
}
```

Use when several components need booking information, such as:

- Booking summary.
- Payment section.
- Confirmation section.
- Booking navigation.

### **Option 3: Redux Toolkit**

Use Redux Toolkit when the application has complex booking workflows:

```plaintext
Booking
 ├── Search Availability
 ├── Select Room
 ├── Guest Details
 ├── Payment
 ├── Confirm Booking
 └── Booking History
```

Redux can centralize state transitions and coordinate updates across multiple application sections.

**My recommendation for a typical application:**

- Use local state for a simple booking page.
- Use Context for a small shared booking flow.
- Use Redux Toolkit when booking state is shared across multiple features and requires complex coordination.
- Use a server-state solution such as TanStack Query or RTK Query for caching, refetching and synchronizing API data.

Remember: Redux or Context does not replace backend persistence. The server remains the source of truth for confirmed bookings.

# **Final interview revision**

| Scenario                    | Senior-level concept               |
| --------------------------- | ---------------------------------- |
| Five rapid clicks           | Ref lock + idempotency             |
| API succeeds, response lost | Ambiguous outcome + reconciliation |
| User navigates away         | Request cancellation policy        |
| `useRef` vs `useState`      | Mutable value vs reactive state    |
| Focus after navigation      | Accessibility + DOM lifecycle      |
| Component unmounts          | Cleanup + cancellation             |
| Backend idempotency         | Transaction consistency            |
| Context vs Redux            | State ownership and architecture   |

## **Bonus: Three challenging follow-up scenarios**

These are especially useful for senior React interviews.

**Scenario A:** The user clicks Confirm Booking, the API succeeds, but the browser crashes before navigation. When the user reopens the application, how would you recover the confirmation?

Expected concepts: backend status API, persistent booking ID, route recovery, idempotency.

**Scenario B:** Two browser tabs attempt to confirm the same booking simultaneously. How would you prevent duplicate confirmation?

Expected concepts: database transactions, optimistic locking, unique constraints, idempotency.

**Scenario C:** The booking API returns success, but the payment gateway later reports payment failure. Should React continue showing `confirmed`?

Expected concepts: booking/payment state machine, asynchronous payment updates, server-authoritative status, compensation or cancellation workflows.

**Key principle for senior developers:** React manages the user interface and interaction state. The backend owns transaction correctness, booking status, and consistency.
