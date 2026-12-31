***index.md***

```js
const clock = document.querySelector('.clock');
const hoursHand = document.querySelector('.hours-hand');
const minutesHand = document.querySelector('.minutes-hand');
const secondsHand = document.querySelector('.seconds-hand');
const clockDigitsEl = document.querySelector('.digits');
const clockDigits = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

for (let i = 0; i < clockDigits.length; i++) {
  const digitsEl = document.createElement('div');
  digitsEl.textContent = clockDigits[i];
  digitsEl.classList.add('digit');
  digitsEl.style.left = 50 + Math.sin(((Math.PI *2) / clockDigits.length)* i + 0.5) *45 + '%';
  digitsEl.style.top = 50 - Math.cos(((Math.PI* 2) / clockDigits.length) *i + 0.5)* 45 + '%';

  clockDigitsEl.appendChild(digitsEl);
}

const getTimeInAngles = (date) => {
  return {
    seconds: (clockDigits.length / 2) *date.getSeconds(),
    minutes: (clockDigits.length / 2)* date.getMinutes() + date.getSeconds() / 10,
    hours: date.getMinutes() / 2 + (date.getHours() % clockDigits.length) * 30,
  };
};

const setClockHands = () => {
  const date = new Date();
  const angles = getTimeInAngles(date);
  hoursHand.style.transform = `rotate(${angles.hours}deg)`;
  minutesHand.style.transform = `rotate(${angles.minutes}deg)`;
  secondsHand.style.transform = `rotate(${angles.seconds}deg)`;
};

setInterval(setClockHands, 1000);
setClockHands();


```

This is a vanilla JavaScript **Analog Clock** implementation. Let's convert it into a reusable React component using hooks, while avoiding direct DOM manipulation.

# **1. React implementation**

We will use:

- `useState` to store the current time.
- `useEffect` to start and clean up the interval.
- `useMemo` to calculate hand angles.
- React rendering to generate clock digits.
- CSS transforms to rotate the clock hands.

```javascript

import React, {
  useEffect,
  useMemo,
  useState
} from "react";

import "./Clock.css";

const digits = [
  1, 2, 3, 4, 5, 6,
  7, 8, 9, 10, 11, 12
];

function Clock() {
  const [currentTime, setCurrentTime] = useState(
    () => new Date()
  );

  // Update clock every second.
  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  // Calculate clock hand angles.
  const angles = useMemo(() => {
    const seconds = currentTime.getSeconds();
    const minutes = currentTime.getMinutes();
    const hours = currentTime.getHours();

    return {
      seconds: seconds * 6,
      minutes: minutes * 6 + seconds * 0.1,
      hours: (hours % 12) * 30 + minutes * 0.5
    };
  }, [currentTime]);

  return (
    <div className="clock">
      <div className="digits">
        {digits.map((digit, index) => {
          const angle =
            (Math.PI * 2 / 12) * index;

          const left =
            50 + Math.sin(angle) * 45;

          const top =
            50 - Math.cos(angle) * 45;

          return (
            <div
              key={digit}
              className="digit"
              style={{
                left: `${left}%`,
                top: `${top}%`
              }}
            >
              {digit}
            </div>
          );
        })}
      </div>

      <div
        className="hand hours-hand"
        style={{
          transform: `rotate(${angles.hours}deg)`
        }}
      />

      <div
        className="hand minutes-hand"
        style={{
          transform: `rotate(${angles.minutes}deg)`
        }}
      />

      <div
        className="hand seconds-hand"
        style={{
          transform: `rotate(${angles.seconds}deg)`
        }}
      />

      <div className="clock-center" />
    </div>
  );
}

export default Clock;

```

# **2. CSS styling**

```css

.clock {
  width: 300px;
  height: 300px;
  border: 8px solid #333;
  border-radius: 50%;
  position: relative;
  margin: 40px auto;
  background: white;
}

.digits {
  position: absolute;
  inset: 0;
}

.digit {
  position: absolute;
  transform: translate(-50%, -50%);
  font-size: 20px;
  font-weight: bold;
}

.hand {
  position: absolute;
  bottom: 50%;
  left: 50%;
  transform-origin: bottom center;
  border-radius: 5px;
}

.hours-hand {
  width: 6px;
  height: 65px;
  background: #333;
}

.minutes-hand {
  width: 4px;
  height: 95px;
  background: #555;
}

.seconds-hand {
  width: 2px;
  height: 110px;
  background: red;
}

.clock-center {
  position: absolute;
  width: 12px;
  height: 12px;
  background: #333;
  border-radius: 50%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

```

# **3. Understand the vanilla JS to React conversion**

| Vanilla JavaScript         | React equivalent             |
| -------------------------- | ---------------------------- |
| `document.querySelector()` | JSX and component references |
| `document.createElement()` | JSX                          |
| `appendChild()`            | Array `.map()`               |
| `element.style.left`       | JSX `style`                  |
| `setInterval()`            | `useEffect()`                |
| `clearInterval()`          | Effect cleanup               |
| `setClockHands()`          | Update React state           |
| Calculate angles           | `useMemo()`                  |

One important improvement: the original code adds an extra `0.5` radian offset when positioning digits. The React implementation above removes that offset so the numbers align with conventional clock positions.

# **4. Senior React interview questions**

1. Why should we use `useEffect` for `setInterval`?
2. What happens if we forget `clearInterval`?
3. Why does `useEffect` use an empty dependency array?
4. Why use `useMemo` for calculating clock-hand angles?
5. How would you prevent unnecessary re-renders?
6. What happens to the clock when the browser tab becomes inactive?
7. How would you make the clock accurate if the browser throttles background timers?
8. How would you implement a digital clock and 12/24-hour format?
9. How would you support different time zones?
10. How would you extract the clock functionality into a reusable `useClock` custom hook?

## **Next senior-level challenge**

**Scenario: Browser tab becomes inactive for five minutes.**

Your clock uses:

```javascript
setInterval(() => {
  setCurrentTime(new Date());
}, 1000);
```

The browser throttles the timer while the tab is in the background.

When the user returns, the clock appears to have skipped several seconds.

**How would you guarantee that the clock displays the correct current time without depending on the accuracy of&#x20;**`setInterval`**?**

Think about `Date.now()`, `performance.now()`, the Page Visibility API, and timer cleanup.

# **Senior React Solution: Accurate Clock Despite Browser Timer Throttling**

The main issue is that `setInterval`**&#x20;is not a reliable clock**.

Browsers throttle timers when tabs become inactive. Therefore, we should never calculate current time by counting interval executions.

Instead, we should calculate the actual current time whenever the browser gives us an opportunity to update the UI.

## **1. Understand the difference**

Consider:

```javascript
setInterval(() => {
  setSeconds((previous) => previous + 1);
}, 1000);
```

Suppose the browser throttles this interval for five minutes.

The application might execute fewer callbacks than expected.

The displayed time becomes inaccurate because it depends on callback execution.

**Better approach:**

```javascript
setInterval(() => {
  setCurrentTime(new Date());
}, 1000);
```

Now each callback reads the actual system clock instead of incrementing an artificial counter.

Even if the callback is delayed, the next execution gets the current time.

## **2. Understand Date.now() vs performance.now()**

| Feature                               | Date.now()                  | performance.now()           |
| ------------------------------------- | --------------------------- | --------------------------- |
| Time source                           | System wall clock           | Monotonic clock             |
| Can change when system clock changes? | Yes                         | No                          |
| Suitable for current date/time        | Yes                         | No                          |
| Suitable for measuring elapsed time   | Less reliable               | Yes                         |
| Affected by browser throttling?       | No, reading it is immediate | No, reading it is immediate |

For an ordinary analog clock, use `new Date()` or `Date.now()`.

For measuring elapsed durations, use `performance.now()`.

Important distinction: `performance.now()` is not a replacement for the actual calendar clock. It measures time relative to a performance time origin.

## **3. Production React implementation**

I would combine:

- `setTimeout` for scheduling the next UI update.
- `Date.now()` for the actual time.
- Page Visibility API for detecting when the user returns.
- Effect cleanup to prevent multiple timers.

```javascript

import { useEffect, useState } from "react";

function useClock() {
  const [currentTime, setCurrentTime] = useState(
    () => new Date()
  );

  useEffect(() => {
    let timerId;

    const updateClock = () => {
      // Always read actual system time.
      setCurrentTime(new Date());

      // Schedule the next update.
      timerId = setTimeout(updateClock, 1000);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        // Immediately synchronize when user returns.
        clearTimeout(timerId);
        updateClock();
      } else {
        // Stop unnecessary background updates.
        clearTimeout(timerId);
      }
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    // Initial synchronization.
    updateClock();

    return () => {
      clearTimeout(timerId);

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, []);

  return currentTime;
}

export default useClock;

```

### **Using the custom hook**

```javascript
function Clock() {
  const currentTime = useClock();

  return (
    <div>
      <h2>
        {currentTime.toLocaleTimeString()}
      </h2>
    </div>
  );
}
```

### **Why this works**

1. The clock reads the real system time.
2. It does not increment seconds manually.
3. Background updates are stopped when the tab becomes hidden.
4. When the tab becomes visible, the clock immediately synchronizes.
5. Only one timeout is scheduled at a time.
6. Cleanup prevents timer leaks.

## **4. Why not use performance.now() for the clock?**

Imagine:

```javascript
const start = performance.now();

setInterval(() => {
  const elapsed = performance.now() - start;

  console.log(elapsed);
}, 1000);
```

This is useful for measuring elapsed time.

However, it does not directly tell us the current calendar time.

For example:

- `Date.now()` tells us the current date and time.
- `performance.now()` tells us how much time has elapsed since a browser performance time origin.

For a Pomodoro timer, stopwatch, or elapsed-duration measurement, `performance.now()` can be useful.

For a wall clock, `Date.now()` is appropriate.

## **5. What if the operating system clock changes?**

This is an additional senior-level consideration.

Suppose the user manually changes their system clock.

`Date.now()` immediately reflects that change.

`performance.now()` remains monotonic, but it does not independently establish the correct real-world time.

Therefore:

- For a normal desktop clock, use system time.
- For a stopwatch, use monotonic time.
- For a globally accurate banking timestamp, use trusted server time.
- For security-sensitive expiration, do not trust the browser's local clock as the authority.

## **6. Architecture**

**Browser clock**

Date.now() / new Date()

**Tab visible**

Schedule next update

**Tab hidden**

Clear pending timeout

**Page Visibility API**

On returning, immediately read actual time

**React state update**

Render accurate clock display

## **Interview-ready answer**

"I would not depend on setInterval execution count to calculate time. Instead, I would read the actual system time using Date.now() or new Date() whenever the UI needs updating.

I would use the Page Visibility API to detect when the browser tab becomes inactive. When hidden, I would stop unnecessary updates. When the user returns, I would immediately synchronize the clock with the current system time.

I would use setTimeout to schedule the next UI refresh and clean it up inside useEffect.

For elapsed-time calculations, I would consider performance.now() because it is monotonic and is not affected by system wall-clock adjustments. For actual calendar time, I would use Date.now(). For security-sensitive server operations, I would rely on server time rather than the browser clock."

## **Next senior-level challenge**

**Scenario: The user changes the system clock while the application is running.**

1. Clock starts at 10:00 AM.
2. The application uses `Date.now()`.
3. User changes the operating system clock to 11:00 AM.
4. The React clock immediately displays 11:00 AM.
5. Your application also has a 25-minute Pomodoro timer.

**Question:** How would you design the architecture so that:

- The analog clock displays actual system time.
- The Pomodoro timer does not unexpectedly jump forward or backward.
- Background-tab throttling does not affect timer accuracy.
- Timer state survives page refresh.

Consider `Date.now()`, `performance.now()`, persisted deadlines, and server time.

# **Senior React Solution: Clock vs Pomodoro Timer – System Clock Changes**

I would design these as **two independent time-management systems** because they have different requirements.

1. Analog clock: displays the actual system time.
2. Pomodoro timer: measures elapsed duration and must not jump when the system clock changes.

The important distinction is:

- `Date.now()` measures wall-clock time.
- `performance.now()` measures monotonic elapsed time.
- A persisted deadline supports recovery after page refresh.
- Server time provides a trusted time reference when stronger accuracy is required.

## **1. Proposed architecture**

**React Application**

**Analog Clock**

Wall-clock time

`Date.now()`

Displays actual system date and time.

**Pomodoro Timer**

Elapsed duration

`performance.now()`

Measures duration without wall-clock adjustments.

**Persistent Timer State**

IndexedDB / localStorage: remaining duration, mode, status, deadline metadata

**Optional Trusted Time Service**

Server time for stronger cross-session and cross-device accuracy

## **2. Analog clock: use Date.now()**

The analog clock should reflect the operating system clock.

```javascript
function useSystemClock() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    let timer;

    const update = () => {
      setNow(Date.now());

      timer = setTimeout(update, 1000);
    };

    const handleVisibility = () => {
      clearTimeout(timer);

      if (document.visibilityState === "visible") {
        update();
      }
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    update();

    return () => {
      clearTimeout(timer);

      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );
    };
  }, []);

  return new Date(now);
}
```

If the user changes their system time from 10 AM to 11 AM, the analog clock should display 11 AM.

That is expected behavior.

## **3. Pomodoro timer: use performance.now()**

The Pomodoro timer should not calculate remaining time by incrementing or decrementing a counter every second.

Bad approach:

```javascript
setInterval(() => {
  setSecondsLeft((previous) => previous - 1);
}, 1000);
```

Why is this problematic?

- Browser throttling.
- Missed callbacks.
- System clock changes.
- Timer drift.

Instead, use a monotonic deadline during the active browser session.

```javascript
const deadline = performance.now() + 25 * 60 * 1000;

const getRemainingTime = () => {
  return Math.max(
    0,
    deadline - performance.now()
  );
};
```

Now, even if the user changes the system clock, the running timer does not jump because `performance.now()` is not based on the adjustable wall clock.

## **4. Build a reusable Pomodoro hook**

Here is a simplified implementation for one browser session.

```javascript

import { useEffect, useRef, useState } from "react";

const SESSION_DURATION = 25 * 60 * 1000;

function usePomodoro() {
  const [remainingMs, setRemainingMs] =
    useState(SESSION_DURATION);

  const [isRunning, setIsRunning] =
    useState(false);

  const deadlineRef = useRef(null);

  useEffect(() => {
    if (!isRunning) return;

    let timeoutId;

    const update = () => {
      const remaining = Math.max(
        0,
        deadlineRef.current - performance.now()
      );

      setRemainingMs(remaining);

      if (remaining === 0) {
        setIsRunning(false);
        return;
      }

      timeoutId = setTimeout(update, 250);
    };

    update();

    return () => clearTimeout(timeoutId);
  }, [isRunning]);

  const start = () => {
    if (isRunning) return;

    deadlineRef.current =
      performance.now() + remainingMs;

    setIsRunning(true);
  };

  const pause = () => {
    if (!isRunning) return;

    const remaining = Math.max(
      0,
      deadlineRef.current - performance.now()
    );

    setRemainingMs(remaining);
    setIsRunning(false);
  };

  const reset = () => {
    setIsRunning(false);
    deadlineRef.current = null;
    setRemainingMs(SESSION_DURATION);
  };

  return {
    remainingMs,
    isRunning,
    start,
    pause,
    reset
  };
}

```

This implementation handles wall-clock changes during a browser session.

However, there is an important limitation: `performance.now()` is not a durable timestamp that can be saved and reused after a page refresh.

We need another mechanism for persistence.

## **5. Persist the timer state across refreshes**

I would persist:

```javascript
{
  mode: "session",
  status: "running",
  remainingMs: 1500000,
  wallClockUpdatedAt: Date.now(),
  deadlineEpochMs: Date.now() + 1500000,
  version: 1
}
```

The deadline is useful for recovering the timer after refresh.

However, there is a problem.

If the user changes the system clock, the persisted wall-clock deadline can become inaccurate.

For example:

- Timer starts at 10:00 AM.
- Deadline is 10:25 AM.
- User changes the clock to 11:00 AM.
- The persisted deadline now appears expired.

Therefore, we should not blindly trust the persisted `Date.now()` deadline.

## **6. Better solution: combine monotonic runtime and persisted state**

Use two different mechanisms.

| Situation                    | Time source                                |
| ---------------------------- | ------------------------------------------ |
| Active browser session       | `performance.now()`                        |
| Analog clock                 | `Date.now()`                               |
| Timer recovery after refresh | Persisted remaining time + recovery policy |
| Strong cross-device timing   | Server-authoritative deadline              |

When the timer starts:

```javascript
const timerState = {
  status: "running",
  remainingMs: 25 * 60 * 1000,
  startedAtWallClock: Date.now(),
  startedAtMonotonic: performance.now()
};
```

While running:

```javascript
const elapsed =
  performance.now() - timerState.startedAtMonotonic;

const remaining = Math.max(
  0,
  timerState.remainingMs - elapsed
);
```

Persist the remaining time periodically and on important transitions such as pause, resume, and reset.

On refresh, the old `performance.now()` value cannot safely be reused as a new browser session's reference point.

You must establish a recovery policy.

### **Recovery policy**

For a normal Pomodoro application, I would choose real elapsed time semantics:

- The timer continues while the browser is closed.
- The timer continues while the computer is sleeping.
- A system clock adjustment should not arbitrarily change the timer.

The best solution for this is a trusted server-side deadline.

## **7. Strongest architecture: server-authoritative timer**

The backend stores:

```javascript
{
  timerId: "timer-123",
  mode: "session",
  status: "running",
  deadline: "2026-12-27T10:25:00Z",
  version: 10
}
```

When the user starts the timer:

1. Backend calculates the deadline using server time.
2. Backend saves the timer state.
3. React receives the deadline and server time.
4. React calculates the remaining duration.
5. Browser updates the display locally.
6. After refresh, React fetches the authoritative timer state again.

For a robust client, estimate the server's current time using a synchronized server-time offset, then use `performance.now()` to advance that estimate during the active session.

For example:

```javascript
const serverOffset =
  serverTimeMs - Date.now();

const estimatedServerTime = () =>
  Date.now() + serverOffset;
```

A stronger implementation anchors the server timestamp to `performance.now()`:

```javascript
const serverAnchor = {
  serverTimeMs,
  monotonicTime: performance.now()
};

const getEstimatedServerTime = () => {
  return (
    serverAnchor.serverTimeMs +
    (performance.now() - serverAnchor.monotonicTime)
  );
};
```

This prevents local wall-clock changes from shifting the estimated server time during the current browser session.

On reconnect or refresh, synchronize again with the backend.

**Note:** This is a clock synchronization estimate, not a guarantee of exact server time. Network latency, server clock quality, sleep behavior, and synchronization uncertainty must be considered.

## **8. Final comparison**

| Requirement                    | Recommended solution                                |
| ------------------------------ | --------------------------------------------------- |
| Analog clock follows OS time   | `Date.now()`                                        |
| Timer ignores OS clock changes | `performance.now()`                                 |
| Browser timer throttling       | Recalculate from deadline                           |
| Refresh recovery               | Persisted state and recovery policy                 |
| Computer sleep                 | Server-authoritative deadline for real elapsed time |
| Multiple devices               | Backend timer state + versioning                    |
| Concurrent pause/reset         | Optimistic concurrency control                      |

## **Interview-ready answer**

"I would separate the analog clock and Pomodoro timer because they represent different concepts of time.

For the analog clock, I would use Date.now() because it must reflect the system's current wall-clock time.

For the Pomodoro timer, I would use a monotonic clock such as performance.now() and calculate remaining time from a deadline rather than decrementing state every second. This avoids drift and system-clock adjustments during an active browser session.

For persistence, I would store the timer's mode, status, remaining duration, and recovery metadata in IndexedDB. Since performance.now() cannot be reused across page refreshes, I would establish a recovery policy.

If the timer must continue accurately during browser closure, computer sleep, and across devices, I would make the backend authoritative. The server would maintain the deadline, while React would only render the remaining time locally.

This gives us separate wall-clock and duration-based time management."

## **Next senior-level challenge**

**Scenario: Two browser tabs control the same Pomodoro timer.**

1. Tab A starts a 25-minute timer.
2. Tab B opens the same application.
3. Tab A pauses the timer.
4. Tab B still displays the running timer.
5. Tab B resets the timer.
6. Tab A resumes using its old state.
7. Both tabs now show different remaining times.

**Question:** How would you design a distributed timer architecture that guarantees consistent state across multiple tabs?

Consider:

- BroadcastChannel.
- Web Locks.
- IndexedDB.
- Leader election.
- Version numbers and optimistic concurrency.
- Server authority when synchronization across devices is required.
