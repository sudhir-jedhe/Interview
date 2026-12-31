***Alert.md***

````js
import React, { Component } from "react";
import PropTypes from "prop-types";
import cx from "classnames";
import styles from "./index.module.css";

class AlertBox extends Component {
  static propTypes = {
    show: PropTypes.bool.isRequired,
    autoClose: PropTypes.bool.isRequired,
    time: PropTypes.number.isRequired,
    message: PropTypes.string.isRequired,
    onClose: PropTypes.func,
    variant: PropTypes.oneOf(["danger", "primary", "basic"]).isRequired,
    placement: PropTypes.oneOf(["top", "bottom"]).isRequired
  };

  static defaultProps = {
    message: "",
    show: false,
    autoClose: false,
    time: 3000,
    variant: "primary",
    placement: "top"
  };

  state = {
    show: this.props.show
  };

  startTimer = () => {
    const { autoClose, time, show, onClose } = this.props;
    if (autoClose && show) {
      this.timer = setTimeout(() => {
        this.setState({
          show: false
        });

        onClose && onClose(false);
      }, time);
    }
  };

  componentDidMount() {
    this.startTimer();
  }

  componentWillUnmount() {
    clearTimeout(this.timer);
  }

  componentDidUpdate(prevProps) {
    const { show } = this.props;
    if (show !== prevProps.show) {
      this.setState({
        show
      });

      if (show) {
        this.startTimer();
      } else {
        clearTimeout(this.timer);
      }
    }
  }

  onClose = () => {
    const { onClose } = this.props;
    this.setState({
      show: false
    });
    onClose && onClose(false);
    clearTimeout(this.timer);
  };

  render() {
    const { message, variant, placement } = this.props;
    const { show } = this.state;
    return (
      show && (
        <div
          className={cx(styles.alertBox, styles[variant], styles[placement])}
        >
          <div>{message}</div>
          <span onClick={this.onClose} className={styles.close}>
            x
          </span>
        </div>
      )
    );
  }
}

export default AlertBox;


/********************* */
//index.module.css
.alertBox {
    position: fixed;
    width: 80%;
    left: 10%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    border-radius: 5px;
    background: #eee;
    border: 1px solid #aba3a3;
  }

  .bottom {
    bottom: 5%;
  }

  .top {
    top: 5%;
  }

  .danger {
    background: #ff5722;
    border: 1px solid #bf360c;
  }

  .primary {
    background: #8bc34a;
    border: 1px solid #33691e;
  }

  .basic {
    background: #00bcd4;
    border: 1px solid #006064;
  }

  .close {
    font-size: 20px;
    cursor: pointer;
    font-weight: 600;
  }


  /*********************** */

  import React, { Component } from "react";
import AlertBox from "./index";

class AlertBoxTest extends Component {
  state = {
    isActive: true
  };

  onChange = isActive => {
    this.setState({
      isActive
    });
  };

  onClick = () => {
    this.setState({
      isActive: !this.state.isActive
    });
  };

  render() {
    const { isActive } = this.state;
    return (
      <>
        <AlertBox
          show={isActive}
          onClose={this.onChange}
          message={"Primary!: AlertBox"}
          autoClose={false}
        />

        <AlertBox
          show={isActive}
          onClose={this.onChange}
          message={"Danger!: AlertBox"}
          autoClose={false}
          variant={"danger"}
        />

        <AlertBox
          show={isActive}
          onClose={this.onChange}
          message={"Basic!: AlertBox"}
          autoClose={false}
          variant={"basic"}
        />
      </>
    );
  }
}

export default AlertBoxTest;



Perfect — let’s finish this off by making the **progress bar color match the alert variant**. That way, the countdown feels visually tied to the type of alert (green for success, red for danger, blue for info, etc.).

---

## 📄 Full Merged Code (with Variant-Colored Progress Bar)

```jsx
import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import cx from "classnames";
import "./index.css";

/* ------------------ AlertBox ------------------ */
const AlertBox = ({
  show,
  autoClose,
  time,
  message,
  onClose,
  variant,
  placement,
  darkMode
}) => {
  const [visible, setVisible] = useState(show);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    setVisible(show);
    let timer;
    let interval;

    if (autoClose && show) {
      const start = Date.now();
      interval = setInterval(() => {
        const elapsed = Date.now() - start;
        const percent = Math.max(0, 100 - (elapsed / time) * 100);
        setProgress(percent);
      }, 100);

      timer = setTimeout(() => {
        setVisible(false);
        onClose && onClose(false);
      }, time);
    }

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [show, autoClose, time, onClose]);

  const handleClose = () => {
    setVisible(false);
    onClose && onClose(false);
  };

  const getIcon = (variant) => {
    switch (variant) {
      case "danger":
        return "❌";
      case "primary":
        return "✅";
      case "basic":
        return "ℹ️";
      default:
        return "🔔";
    }
  };

  return (
    <div
      className={cx(
        "alertBox",
        variant,
        placement,
        { show: visible },
        { dark: darkMode }
      )}
      role="alert"
      aria-live="assertive"
    >
      <div className="content">
        <span className="icon">{getIcon(variant)}</span>
        {message}
      </div>
      <span onClick={handleClose} className="close">
        ×
      </span>
      {autoClose && (
        <div className="progressBar">
          <div
            className={cx("progressFill", variant)}
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      )}
    </div>
  );
};

AlertBox.propTypes = {
  show: PropTypes.bool.isRequired,
  autoClose: PropTypes.bool,
  time: PropTypes.number,
  message: PropTypes.string,
  onClose: PropTypes.func,
  variant: PropTypes.oneOf(["danger", "primary", "basic"]),
  placement: PropTypes.oneOf(["top", "bottom"]),
  darkMode: PropTypes.bool
};

AlertBox.defaultProps = {
  message: "",
  show: false,
  autoClose: false,
  time: 3000,
  variant: "primary",
  placement: "top",
  darkMode: false
};

/* ------------------ AlertStack ------------------ */
const AlertStack = ({ placement = "top", darkMode = false }) => {
  const [alerts, setAlerts] = useState([]);

  const addAlert = (message, variant = "primary", autoClose = true, time = 3000) => {
    const newAlert = { id: Date.now(), message, variant, autoClose, time, show: true };
    setAlerts((prev) => [...prev, newAlert]);
  };

  const handleClose = (id) => {
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.id === id ? { ...alert, show: false } : alert
      )
    );
  };

  return (
    <div className={`alertStack ${placement}`}>
      {alerts.map((alert) => (
        <AlertBox
          key={alert.id}
          show={alert.show}
          message={alert.message}
          variant={alert.variant}
          autoClose={alert.autoClose}
          time={alert.time}
          placement={placement}
          darkMode={darkMode}
          onClose={() => handleClose(alert.id)}
        />
      ))}

      {/* Demo buttons */}
      <div className="buttons">
        <button onClick={() => addAlert("Primary Alert!", "primary")}>Add Primary</button>
        <button onClick={() => addAlert("Danger Alert!", "danger")}>Add Danger</button>
        <button onClick={() => addAlert("Basic Alert!", "basic")}>Add Basic</button>
      </div>
    </div>
  );
};

export default AlertStack;
````

---

## 🎨 CSS (`index.css`)

```css
.alertBox {
  position: relative;
  width: 80%;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  border-radius: 5px;
  background: #eee;
  border: 1px solid #aba3a3;
  opacity: 0;
  transition:
    opacity 0.4s ease,
    transform 0.4s ease;
}

.alertBox.show {
  opacity: 1;
  transform: translateY(0);
}

.top {
  transform: translateY(-20px);
}

.bottom {
  transform: translateY(20px);
}

.primary {
  background: #8bc34a;
  border: 1px solid #33691e;
}

.danger {
  background: #ff5722;
  border: 1px solid #bf360c;
}

.basic {
  background: #00bcd4;
  border: 1px solid #006064;
}

.dark {
  background: #333;
  color: #fff;
  border: 1px solid #555;
}

.icon {
  margin-right: 10px;
  font-size: 20px;
}

.close {
  font-size: 20px;
  cursor: pointer;
  font-weight: 600;
}

.progressBar {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 4px;
  width: 100%;
  background: rgba(0, 0, 0, 0.1);
}

.progressFill {
  height: 100%;
  transition: width 0.1s linear;
}

/* Variant-colored progress bars */
.progressFill.primary {
  background: #33691e;
}

.progressFill.danger {
  background: #bf360c;
}

.progressFill.basic {
  background: #006064;
}

.alertStack {
  position: fixed;
  width: 80%;
  left: 10%;
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 9999;
}

.alertStack.top {
  top: 5%;
}

.alertStack.bottom {
  bottom: 5%;
}

.buttons {
  margin-top: 20px;
  display: flex;
  gap: 10px;
}
```

---

## 🪄 Result

- Alerts **fade in/out** with placement-aware animation.
- **Stack dynamically** without overlap.
- **Icons per variant** (✅, ❌, ℹ️).
- **Progress bar** shrinks as auto-close counts down.
- Progress bar **color matches variant** (green, red, blue).
- **Dark mode support** with `darkMode` prop.

---

Would you like me to also show how to make the alerts **slide horizontally** (like toast notifications from the side) instead of vertical fade, for a more modern AlertBox style?

************************

This is a good senior React interview exercise because it covers **class components, lifecycle methods, timers,&#x20;**`useEffect`**, controlled state, cleanup, reusable components, and toast notifications**.

Your original `AlertBox` works as a starting point, and the functional version adds useful features. However, there are some important bugs and architectural improvements to understand.

## **1. Problems in the original class component**

| Problem                               | Why it matters                                      | Recommended fix                              |
| ------------------------------------- | --------------------------------------------------- | -------------------------------------------- |
| Timer is not restarted safely         | Multiple timers can be created                      | Clear existing timer before starting another |
| `componentDidUpdate` calls `setState` | Can cause unnecessary additional renders            | Synchronize state carefully                  |
| Local `show` duplicates prop state    | Parent and child can disagree                       | Prefer controlled visibility                 |
| Timer uses `this.props.show`          | It may not reflect the latest visibility state      | Use consistent state ownership               |
| Close uses `<span>`                   | Not keyboard accessible                             | Use a button                                 |
| No `role="alert"`                     | Screen readers may not announce the alert correctly | Add appropriate accessibility attributes     |

### **Important bug: duplicated state**

You have:

```typescript
state = {
  show: this.props.show
};
```

But the parent also controls visibility:

```typescript
<AlertBox show={isActive} />
```

This creates two sources of truth.

For example:

1. Parent sets `show={false}`.
2. Child updates its internal state.
3. Timer independently updates child state.
4. Parent and child can become inconsistent.

For this component, I recommend making `show` a controlled prop.

## **2. Problems in the functional implementation**

Your functional implementation is better structured, but it still has several issues.

**Issue 1: Progress is not reset.**

When a new alert appears, progress may retain the previous alert's value.

Reset it when a new countdown starts:

```typescript
useEffect(() => {
  if (!show || !autoClose) return;

  setProgress(100);

  // Start countdown...
}, [show, autoClose, time]);
```

**Issue 2: Alert remains mounted after closing.**

Your implementation renders the alert even when `visible` is false:

```typescript
<div className={cx("alertBox", { show: visible })}>
```

It only changes opacity. This can leave invisible alerts in the DOM.

**Issue 3:&#x20;**`Date.now()`**&#x20;can produce duplicate IDs.**

Use:

```typescript
const id = crypto.randomUUID();
```

**Issue 4:&#x20;**`AlertStack`**&#x20;retains closed alerts.**

Your `handleClose` changes `show` to false but never removes the alert from the array. Over time, the array grows.

**Issue 5: Multiple alerts share the same positional CSS classes.**

Your `.top` and `.bottom` classes are applied to both the stack and individual alerts. This can create conflicting positioning and animation behavior.

## **3. Recommended production implementation**

I would separate responsibilities:

- `Alert`: displays one alert and manages its countdown.
- `AlertProvider`: manages multiple alerts.
- `useAlert`: provides an API to trigger notifications.

### **Alert.tsx**

```typescript
import { useEffect, useState } from "react";

interface AlertProps {
  id: string;
  message: string;
  variant: "primary" | "danger" | "basic";
  autoClose: boolean;
  time: number;
  onClose: (id: string) => void;
}

export function Alert({
  id,
  message,
  variant,
  autoClose,
  time,
  onClose,
}: AlertProps) {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (!autoClose) return;

    const startTime = Date.now();

    const interval = window.setInterval(() => {
      const elapsed = Date.now() - startTime;

      const remaining = Math.max(
        0,
        100 - (elapsed / time) * 100
      );

      setProgress(remaining);
    }, 50);

    const timeout = window.setTimeout(() => {
      onClose(id);
    }, time);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [id, autoClose, time, onClose]);

  return (
    <div className={`alertBox ${variant}`} role="alert">
      <span>{message}</span>

      <button
        type="button"
        aria-label="Close alert"
        onClick={() => onClose(id)}
      >
        ×
      </button>

      {autoClose && (
        <div className="progressBar">
          <div
            className={`progressFill ${variant}`}
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </div>
  );
}
```

### **AlertProvider.tsx**

```typescript
import {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";

import { Alert } from "./Alert";

interface AlertItem {
  id: string;
  message: string;
  variant: "primary" | "danger" | "basic";
  autoClose: boolean;
  time: number;
}

interface AlertContextType {
  addAlert: (
    message: string,
    variant?: AlertItem["variant"]
  ) => void;
}

const AlertContext = createContext<AlertContextType | null>(null);

export function AlertProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [alerts, setAlerts] = useState<AlertItem[]>([]);

  const addAlert = useCallback(
    (
      message: string,
      variant: AlertItem["variant"] = "primary"
    ) => {
      setAlerts((previous) => [
        ...previous,
        {
          id: crypto.randomUUID(),
          message,
          variant,
          autoClose: true,
          time: 3000,
        },
      ]);
    },
    []
  );

  const removeAlert = useCallback((id: string) => {
    setAlerts((previous) =>
      previous.filter((alert) => alert.id !== id)
    );
  }, []);

  return (
    <AlertContext.Provider value={{ addAlert }}>
      {children}

      <div className="alertStack" aria-label="Notifications">
        {alerts.map((alert) => (
          <Alert
            key={alert.id}
            {...alert}
            onClose={removeAlert}
          />
        ))}
      </div>
    </AlertContext.Provider>
  );
}

export function useAlert() {
  const context = useContext(AlertContext);

  if (!context) {
    throw new Error("useAlert must be used inside AlertProvider");
  }

  return context;
}
```

### **App.tsx**

```typescript
import { AlertProvider, useAlert } from "./AlertProvider";

function Dashboard() {
  const { addAlert } = useAlert();

  return (
    <div>
      <button onClick={() => addAlert("Saved successfully", "primary")}>
        Success
      </button>

      <button onClick={() => addAlert("Something went wrong", "danger")}>
        Error
      </button>

      <button onClick={() => addAlert("New information available", "basic")}>
        Info
      </button>
    </div>
  );
}

export default function App() {
  return (
    <AlertProvider>
      <Dashboard />
    </AlertProvider>
  );
}
```

The provider now owns the alert collection, and individual alerts own their countdown progress.

## **4. Senior React interview questions**

These are particularly important follow-up questions.

### **Q1. What is the functional equivalent of&#x20;**`componentDidMount`**?**

`useEffect` with an empty dependency array:

```typescript
useEffect(() => {
  console.log("Mounted");

  return () => {
    console.log("Unmounted");
  };
}, []);
```

### **Q2. What is the equivalent of&#x20;**`componentWillUnmount`**?**

The cleanup function returned from `useEffect`.

In this alert component, it clears the interval and timeout.

### **Q3. What happens if the component unmounts while the timer is running?**

The cleanup function clears the timer, preventing callbacks from running after the component has been removed.

### **Q4. Why use&#x20;**`useCallback`**&#x20;for&#x20;**`removeAlert`**?**

Because `removeAlert` is passed to child components and used in their effect dependencies.

Without `useCallback`, a new function reference is created on each provider render, potentially restarting every alert's countdown.

### **Q5. Why use functional state updates?**

Instead of:

```typescript
setAlerts([...alerts, newAlert]);
```

Use:

```typescript
setAlerts(previous => [...previous, newAlert]);
```

This ensures the update uses the latest state, which is particularly important when multiple notifications are triggered close together.

### **Q6. How would you handle 100 alerts?**

- Limit the number of visible alerts.
- Remove expired alerts.
- Use stable IDs.
- Avoid unnecessary context updates.
- Consider queueing notifications.
- Use accessible live regions.

### **Q7. What happens if the user clicks Close while auto-close is running?**

The alert unmounts, and its effect cleanup clears both the timeout and interval.

### **Q8. How would you support pause on hover?**

Track whether the alert is hovered and calculate the remaining duration rather than restarting the original countdown.

## **5. Class lifecycle vs Hooks**

| Class component        | Functional component           |
| ---------------------- | ------------------------------ |
| `componentDidMount`    | `useEffect`                    |
| `componentDidUpdate`   | `useEffect` with dependencies  |
| `componentWillUnmount` | `useEffect` cleanup            |
| `this.state`           | `useState`                     |
| `this.setState`        | State setter                   |
| Instance methods       | Functions and callbacks        |
| `this.timer`           | `useRef` or effect-local timer |

**One important distinction:** Hooks do not provide a direct one-to-one replacement for every lifecycle method. `useEffect` synchronizes with external systems, and its cleanup runs before an effect is re-established and when the component unmounts.

## **6. Senior-level architecture**

**Application components**

Call useAlert()

**AlertProvider**

Owns alert collection and notification API

**Alert components**

Render message, variant, close button and countdown

**My senior interview recommendation:** Be prepared to explain why timer cleanup, state ownership, callback identity, and multiple notification handling matter. These are more valuable than simply converting a class component into a functional component.
