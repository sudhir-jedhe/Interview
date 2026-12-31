# `useDocVisible`**&#x20;– Reusable React Custom Hook**

`useDocVisible` detects whether the browser tab is currently visible or hidden using the **Page Visibility API**.

**Real-world use cases:**

- Pause video when the user switches tabs.
- Stop polling APIs when the tab is hidden.
- Pause animations.
- Resume background updates when the user returns.

## **1. Custom hook implementation**

```typescript
import { useEffect, useState } from "react";

export function useDocVisible(): boolean {
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof document === "undefined") {
      return true;
    }

    return document.visibilityState === "visible";
  });

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsVisible(document.visibilityState === "visible");
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return isVisible;
}
```

## **2. Usage in a React component**

```typescript
import { useEffect } from "react";
import { useDocVisible } from "./useDocVisible";

function Dashboard() {
  const isVisible = useDocVisible();

  useEffect(() => {
    if (!isVisible) {
      console.log("Tab is hidden");
    } else {
      console.log("Tab is visible");
    }
  }, [isVisible]);

  return (
    <div>
      <h2>Dashboard</h2>
      <p>
        Document status: {isVisible ? "Visible" : "Hidden"}
      </p>
    </div>
  );
}

export default Dashboard;
```

## **3. How it works**

- Initial state checks `document.visibilityState`.
- Browser fires `visibilitychange` when document visibility changes.
- The event handler updates React state.
- React re-renders the component with the latest visibility value.
- Cleanup removes the event listener on unmount.

## **4. Practical example: Pause API polling when the tab is hidden**

```typescript
import { useEffect } from "react";
import { useDocVisible } from "./useDocVisible";

function Dashboard() {
  const isVisible = useDocVisible();

  useEffect(() => {
    if (!isVisible) return;

    const timerId = setInterval(() => {
      console.log("Fetching dashboard data...");
    }, 5000);

    return () => clearInterval(timerId);
  }, [isVisible]);

  return <h2>Dashboard</h2>;
}
```

When the user switches tabs, polling stops. When they return, polling resumes.

For production API polling, consider using recursive `setTimeout` or a data-fetching library to avoid overlapping requests.

## **5. Senior React interview questions**

| Question                            | Answer                                                      |
| ----------------------------------- | ----------------------------------------------------------- |
| What is Page Visibility API?        | Browser API that reports document visibility.               |
| What is `visibilitychange`?         | Event fired when document visibility changes.               |
| What is `document.hidden`?          | Boolean indicating whether the document is hidden.          |
| What is `document.visibilityState`? | Returns `visible` or `hidden`.                              |
| Why use `useEffect`?                | To subscribe to the browser event after mounting.           |
| Why cleanup?                        | To remove the event listener.                               |
| Does it support SSR?                | Yes, with browser API access guarded during initialization. |
| Is it the same as window focus?     | No. Visibility and focus are different concepts.            |

## **6. Important edge cases**

- A user can switch tabs without closing the browser.
- Minimizing the browser can make the document hidden.
- Switching applications may change visibility depending on browser behavior.
- A hidden tab may have its timers throttled by the browser.
- `visibilitychange` does not guarantee that every background task immediately stops.

**Interview takeaway:** `useDocVisible` is a small but useful custom hook for optimizing background work, reducing unnecessary API calls, and improving frontend performance.
