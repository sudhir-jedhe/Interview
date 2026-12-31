```js
const timeEl = document.querySelector('.time');
const durationButtons = document.querySelectorAll('.duration-button');
const breakElConf = document.querySelector('#breaklen');
const sessElConf = document.querySelector('#sesslen');
const minEl = document.querySelector('#minute');
const secEl = document.querySelector('#second');
const playButton = document.querySelector('#play');
const resetButton = document.querySelector('#reset');
const timerHeader = document.querySelector('.timer-header');
const beep = document.querySelector('#beep');
const playIcon = document.querySelector('#playicon');

class Timer {
  constructor() {
    this.state = 'session'; // session | break;
    this.session = {
      time: 25,
      interval: [5, 60],
    };
    this.break = {
      time: 5,
      interval: [2, 20],
    };
    this.timeLeft = [25, 0];
    this.isRunning = false;
    this.startInterval = null;
  }

  #prependZero(n) {
    return n > 9 ? n : `0${n}`;
  }

  start() {
    this.isRunning = true;
    this.startInterval = setInterval(() => this.run(), 1000);
    playIcon.classList.remove('fa-play');
    playIcon.classList.add('fa-pause');
  }

  pause() {
    clearInterval(this.startInterval);
    this.isRunning = false;
    playIcon.classList.remove('fa-pause');
    playIcon.classList.add('fa-play');
  }

  reset() {
    this.pause();
    this.timeLeft = [25, 0];
    this.break.time = 5;
    this.session.time = 25;
    this.state = 'session';

    this.render();
  }

  setTime(e) {
    if (this.isRunning) return;
    const {
      currentTarget: {
        dataset: { target, direction },
      },
    } = e;
    const increment = direction === 'up' ? 1 : -1;
    // prevent increment and decrement outside the range
    const { time, interval } = this[target];
    const newTime = time + increment;
    const [bottom, top] = interval;
    if (newTime > top || newTime < bottom) return;

    this[target]['time'] = newTime;
    if (this.state == target) {
      this.timeLeft[0] = newTime;
    }
    this.render();
  }

  run() {
    const [min, sec] = this.timeLeft;

    if (sec === 0) {
      this.timeLeft[1] = 59;
      if (min === 0) {
        if (this.state === 'session') {
          this.state = 'break';
          this.timeLeft[0] = this.break.time - 1;
        } else {
          this.state = 'session';
          this.timeLeft[0] = this.session.time - 1;
        }
      } else {
        this.timeLeft[0] = min - 1;
      }
    } else {
      this.timeLeft[1] = sec - 1;
    }
    this.render();
  }

  render() {
    const [t, ...r] = this.state;
    timerHeader.innerText = `${t.toUpperCase()}${r.join('')}`;

    const [min, sec] = this.timeLeft;
    breakElConf.innerText = this.#prependZero(this.break.time);
    sessElConf.innerText = this.#prependZero(this.session.time);
    minEl.innerText = this.#prependZero(min);
    secEl.innerText = this.#prependZero(sec);
    if (min === 0) {
      timeEl.classList.add('last-minute');
    } else {
      timeEl.classList.remove('last-minute');
    }
    if (min === 0 && sec === 59) beep.play();
  }
}

const timer = new Timer();
timer.render();

durationButtons.forEach((button) => {
  button.addEventListener('click', (e) => timer.setTime(e));
});

playButton.addEventListener('click', () => {
  if (timer.isRunning) {
    timer.pause();
  } else {
    timer.start();
  }
});

resetButton.addEventListener('click', () => timer.reset());



```

Would you like me to **convert this Pomodoro Timer into a complete React application using functional components and hooks**, preserving the existing features?

I'll include:

- `useState` for timer state and configuration.
- `useEffect` for timer lifecycle.
- `useRef` for interval management.
- Start, pause and reset functionality.
- Session and break duration controls.
- Automatic session/break switching.
- Audio notification.
- Cleanup to prevent memory leaks.
- Responsive component structure.

Let's convert your JavaScript Pomodoro Timer into a **React application using functional components and custom hooks**.

I'll preserve the original functionality while improving timer accuracy, interval cleanup, and state management.

## **1. Project structure**

```plaintext
pomodoro-timer/
├── src/
│   ├── components/
│   │   ├── Timer.jsx
│   │   ├── DurationControl.jsx
│   │   └── TimerDisplay.jsx
│   ├── hooks/
│   │   └── usePomodoroTimer.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
└── package.json
```

## **2. Custom hook: usePomodoroTimer.js**

This hook contains the timer's business logic.

We use:

- `useState` for timer data.
- `useEffect` for interval lifecycle.
- `useRef` for audio reference.
- `Date.now()` to avoid inaccurate countdowns caused by delayed intervals.

```javascript

import { useState, useEffect, useRef } from "react";

const INITIAL_SESSION = 25;
const INITIAL_BREAK = 5;

export function usePomodoroTimer() {
  const [session, setSession] = useState(INITIAL_SESSION);
  const [breakTime, setBreakTime] = useState(INITIAL_BREAK);

  const [mode, setMode] = useState("session");
  const [secondsLeft, setSecondsLeft] = useState(
    INITIAL_SESSION * 60
  );

  const [isRunning, setIsRunning] = useState(false);

  const audioRef = useRef(null);
  const deadlineRef = useRef(null);
  const modeRef = useRef("session");
  const durationsRef = useRef({
    session: INITIAL_SESSION,
    break: INITIAL_BREAK
  });

  useEffect(() => {
    modeRef.current = mode;
    durationsRef.current = {
      session,
      break: breakTime
    };
  }, [mode, session, breakTime]);

  useEffect(() => {
    if (!isRunning) return;

    const tick = () => {
      const remaining = Math.max(
        0,
        Math.ceil((deadlineRef.current - Date.now()) / 1000)
      );

      setSecondsLeft(remaining);

      if (remaining === 0) {
        const nextMode =
          modeRef.current === "session" ? "break" : "session";

        const nextDuration =
          durationsRef.current[nextMode] * 60;

        modeRef.current = nextMode;
        setMode(nextMode);
        setSecondsLeft(nextDuration);
        deadlineRef.current = Date.now() + nextDuration * 1000;

        if (audioRef.current) {
          audioRef.current.currentTime = 0;
          audioRef.current.play().catch(() => {});
        }
      }
    };

    if (!deadlineRef.current) {
      deadlineRef.current = Date.now() + secondsLeft * 1000;
    }

    tick();

    const intervalId = setInterval(tick, 250);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  const startPause = () => {
    if (isRunning) {
      setIsRunning(false);
      deadlineRef.current = null;
    } else {
      deadlineRef.current = Date.now() + secondsLeft * 1000;
      setIsRunning(true);
    }
  };

  const reset = () => {
    setIsRunning(false);
    deadlineRef.current = null;
    modeRef.current = "session";

    setMode("session");
    setSession(INITIAL_SESSION);
    setBreakTime(INITIAL_BREAK);
    setSecondsLeft(INITIAL_SESSION * 60);

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const adjustDuration = (type, direction) => {
    if (isRunning) return;

    const isSession = type === "session";
    const current = isSession ? session : breakTime;

    const min = isSession ? 5 : 2;
    const max = isSession ? 60 : 20;

    const updated = Math.min(
      max,
      Math.max(min, current + direction)
    );

    if (isSession) {
      setSession(updated);

      if (mode === "session") {
        setSecondsLeft(updated * 60);
      }
    } else {
      setBreakTime(updated);

      if (mode === "break") {
        setSecondsLeft(updated * 60);
      }
    }
  };

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  return {
    session,
    breakTime,
    mode,
    isRunning,
    minutes,
    seconds,
    audioRef,
    startPause,
    reset,
    adjustDuration
  };
}

```

## **3. DurationControl.jsx**

Reusable component for session and break duration.

```javascript

export default function DurationControl({
  title,
  value,
  type,
  onAdjust,
  disabled
}) {
  return (
    <div className="duration-control">
      <h3>{title}</h3>

      <button
        disabled={disabled}
        onClick={() => onAdjust(type, -1)}
      >
        -
      </button>

      <span>{String(value).padStart(2, "0")}</span>

      <button
        disabled={disabled}
        onClick={() => onAdjust(type, 1)}
      >
        +
      </button>
    </div>
  );
}

```

## **4. TimerDisplay.jsx**

Displays the current session, countdown, and controls.

```javascript

export default function TimerDisplay({
  mode,
  minutes,
  seconds,
  isRunning,
  onStartPause,
  onReset,
  audioRef
}) {
  const formattedTime =
    `${String(minutes).padStart(2, "0")}:` +
    `${String(seconds).padStart(2, "0")}`;

  return (
    <div className="timer-display">
      <h2>
        {mode === "session" ? "Session" : "Break"}
      </h2>

      <h1 className={minutes === 0 ? "last-minute" : ""}>
        {formattedTime}
      </h1>

      <button onClick={onStartPause}>
        {isRunning ? "Pause" : "Start"}
      </button>

      <button onClick={onReset}>
        Reset
      </button>

      <audio
        ref={audioRef}
        src="/sounds/beep.mp3"
        preload="auto"
      />
    </div>
  );
}

```

Place your own notification audio file at `public/sounds/beep.mp3`.

## **5. Timer.jsx**

Combines the reusable components and custom hook.

```javascript

import { usePomodoroTimer } from "../hooks/usePomodoroTimer";
import DurationControl from "./DurationControl";
import TimerDisplay from "./TimerDisplay";

export default function Timer() {
  const timer = usePomodoroTimer();

  return (
    <div className="pomodoro-container">
      <h1>Pomodoro Timer</h1>

      <div className="duration-controls">
        <DurationControl
          title="Break Length"
          value={timer.breakTime}
          type="break"
          onAdjust={timer.adjustDuration}
          disabled={timer.isRunning}
        />

        <DurationControl
          title="Session Length"
          value={timer.session}
          type="session"
          onAdjust={timer.adjustDuration}
          disabled={timer.isRunning}
        />
      </div>

      <TimerDisplay
        mode={timer.mode}
        minutes={timer.minutes}
        seconds={timer.seconds}
        isRunning={timer.isRunning}
        onStartPause={timer.startPause}
        onReset={timer.reset}
        audioRef={timer.audioRef}
      />
    </div>
  );
}

```

## **6. App.jsx**

```javascript
import Timer from "./components/Timer";
import "./App.css";

export default function App() {
  return <Timer />;
}
```

## **7. App.css**

```css

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #202c3b;
  color: white;
}

.pomodoro-container {
  max-width: 600px;
  margin: 60px auto;
  padding: 30px;
  text-align: center;
}

.duration-controls {
  display: flex;
  justify-content: space-around;
  gap: 20px;
  flex-wrap: wrap;
}

.duration-control {
  display: flex;
  align-items: center;
  gap: 15px;
}

button {
  padding: 10px 16px;
  cursor: pointer;
  border: none;
  border-radius: 6px;
  font-size: 16px;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.timer-display {
  margin-top: 50px;
  padding: 35px;
  border: 3px solid white;
  border-radius: 20px;
}

.timer-display h1 {
  font-size: 70px;
  margin: 25px;
}

.last-minute {
  color: #ff7777;
}

```

## **8. How the React hooks work**

| Hook        | Responsibility                            |
| ----------- | ----------------------------------------- |
| `useState`  | Session, break, countdown, running status |
| `useEffect` | Start and clean up timer interval         |
| `useRef`    | Audio element and deadline reference      |
| Custom hook | Reusable timer business logic             |

### **Important senior-level interview point**

Why use `useRef` for the timer deadline instead of `useState`?

Because the deadline is an internal mutable value. Updating it does not need to trigger a component render.

Also, `setInterval` does not guarantee execution exactly every second. Using `Date.now()` to calculate the remaining time avoids accumulating timer drift.

**One implementation detail:** This version handles one session/break transition per timer tick. For a timer that must recover correctly after the browser sleeps through multiple complete intervals, the transition logic should use a deadline-based loop.

## **9. Senior React interview challenges based on this project**

1. What happens if the component unmounts while the timer is running?
2. How would you prevent multiple intervals from being created?
3. Why is `useRef` preferable to a normal variable for interval IDs?
4. How would you persist timer progress after browser refresh?
5. How would you synchronize the timer across multiple browser tabs?
6. How would you write unit tests using Jest or Vitest fake timers?
7. How would you prevent stale closures in the timer callback?
8. How would you implement pause/resume without losing elapsed time?

**Next challenge:** Explain how you would synchronize this Pomodoro timer across multiple browser tabs using `BroadcastChannel`, while ensuring that only one tab controls the timer and duplicate intervals never occur.

# **Senior React Interview: Pomodoro Timer – 8 Questions + Advanced Architecture**

These questions test React hooks, lifecycle management, browser APIs, concurrency, state synchronization, and testing.

I'll explain each with a real-world example and interview-ready answers.

## **1. What happens if the component unmounts while the timer is running?**

**Problem:** The user navigates to another page while the timer is running.

If the interval is not cleared, it continues executing even though the component no longer exists.

This can cause:

- Memory leaks.
- Unnecessary background execution.
- State updates after the component has unmounted.

**Solution: useEffect cleanup**

```javascript
useEffect(() => {
  if (!isRunning) return;

  const intervalId = setInterval(() => {
    setSecondsLeft(prev => Math.max(0, prev - 1));
  }, 1000);

  return () => {
    clearInterval(intervalId);
  };
}, [isRunning]);
```

**Interview answer:**

"I use the cleanup function returned by useEffect to clear the interval whenever the component unmounts or the effect reruns."

## **2. How would you prevent multiple intervals from being created?**

**Problem:**

Suppose the user clicks Start multiple times.

Without proper protection, multiple intervals could decrement the timer simultaneously.

<details><summary>Show Solution</summary>


Use a running-state guard and an interval reference.

```javascript
const intervalRef = useRef(null);

const startTimer = () => {
  if (intervalRef.current !== null) return;

  intervalRef.current = setInterval(() => {
    setSecondsLeft(prev => Math.max(0, prev - 1));
  }, 1000);
};

const stopTimer = () => {
  clearInterval(intervalRef.current);
  intervalRef.current = null;
};
```

Also clear it during unmount:

```javascript
useEffect(() => {
  return () => {
    clearInterval(intervalRef.current);
  };
}, []);
```

**Senior-level point:** Keep timer creation and cleanup in one lifecycle-managed place where possible. A ref guard is useful, but it should not replace correct effect cleanup.


</details>

## **3. Why is useRef preferable to a normal variable for interval IDs?**

Consider:

```javascript
function Timer() {
  let intervalId;

  const start = () => {
    intervalId = setInterval(() => {
      console.log("Running");
    }, 1000);
  };
}
```

Every render creates a new local variable. Its previous value is not retained.

Instead:

```javascript
const intervalRef = useRef(null);
```

| useRef                          | Normal variable                              |
| ------------------------------- | -------------------------------------------- |
| Persists across renders         | Recreated on each render                     |
| Updating doesn't trigger render | Local assignment doesn't trigger render      |
| Suitable for interval IDs       | Not suitable for persistent timer references |

**Interview answer:** useRef stores mutable values across renders without causing unnecessary re-renders.

## **4. How would you persist timer progress after browser refresh?**

**Problem:** The user starts a 25-minute session, spends 10 minutes, and refreshes the browser.

The timer should resume with approximately 15 minutes remaining.

I would persist a deadline rather than just the displayed countdown.

```javascript
const STORAGE_KEY = "pomodoro-timer";

function saveTimer(deadline, mode, isRunning) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      deadline,
      mode,
      isRunning
    })
  );
}
```

On application initialization:

```javascript
function restoreTimer() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) return null;

  const timer = JSON.parse(saved);

  if (timer.isRunning) {
    return {
      ...timer,
      remainingSeconds: Math.max(
        0,
        Math.ceil((timer.deadline - Date.now()) / 1000)
      )
    };
  }

  return timer;
}
```

**Important:** Validate stored data before using it. If the timer is paused, persist the remaining seconds instead of an active deadline.

For sensitive banking applications, don't store authentication tokens or sensitive customer information in localStorage.

## **5. How would you synchronize the timer across multiple browser tabs?**

**Scenario:**

The user opens the Pomodoro application in two tabs.

**Tab A**

Leader

# **15:00**

Controls timer

**Tab B**

Follower

# **15:00**

Displays synchronized state

Tab A publishes timer updates; Tab B receives them and updates its display.

I would use:

- `BroadcastChannel` for cross-tab communication.
- Web Locks API for exclusive leadership.
- A shared timer deadline for accurate countdowns.
- A monotonically increasing version for rejecting stale messages.

### **Step 1: Create BroadcastChannel**

```javascript
const channel = new BroadcastChannel("pomodoro-channel");
```

### **Step 2: Broadcast timer updates**

```javascript
channel.postMessage({
  type: "TIMER_UPDATE",
  payload: {
    mode: "session",
    deadline: Date.now() + 15 * 60 * 1000,
    version: 10
  }
});
```

### **Step 3: Receive updates**

```javascript
channel.onmessage = (event) => {
  const message = event.data;

  if (message.type === "TIMER_UPDATE") {
    setTimerState(message.payload);
  }
};
```

### **Step 4: Ensure only one tab controls the timer**

Use the Web Locks API:

```javascript
navigator.locks.request(
  "pomodoro-leader",
  async () => {
    // This tab owns the timer while holding the lock.
    await runTimerUntilStopped();
  }
);
```

The lock is released when the callback finishes or the tab is terminated.

**Important:** The lock must be held for the entire period of leadership, not just while starting the timer.

### **Step 5: Clean up**

```javascript
useEffect(() => {
  const channel = new BroadcastChannel("pomodoro-channel");

  channel.onmessage = handleMessage;

  return () => {
    channel.close();
  };
}, []);
```

A production implementation also needs leader-state recovery, stale-message rejection, and a policy for what happens when the leader tab closes.

## **6. How would you write unit tests using Jest or Vitest fake timers?**

We should test timer behavior without waiting for real seconds.

Example using Vitest:

```javascript
import { describe, it, expect, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { usePomodoroTimer } from "./usePomodoroTimer";

describe("Pomodoro Timer", () => {
  it("starts the timer", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T10:00:00Z"));

    const { result } = renderHook(() => usePomodoroTimer());

    act(() => {
      result.current.startPause();
    });

    expect(result.current.isRunning).toBe(true);

    vi.useRealTimers();
  });
});
```

Other important tests:

| Test                  | Expected behavior        |
| --------------------- | ------------------------ |
| Start                 | Timer starts             |
| Pause                 | Countdown stops          |
| Resume                | Remaining time continues |
| Reset                 | Returns to 25:00         |
| Session completion    | Switches to break        |
| Break completion      | Switches to session      |
| Unmount               | Interval is cleaned up   |
| Multiple Start clicks | Only one timer runs      |

For deadline-based timers, advance the fake system clock and trigger the interval callbacks. Test the clock calculation as well as the callback lifecycle.

## **7. How would you prevent stale closures in the timer callback?**

**Problem:**

```javascript
useEffect(() => {
  const interval = setInterval(() => {
    setSecondsLeft(secondsLeft - 1);
  }, 1000);

  return () => clearInterval(interval);
}, []);
```

The callback captures the initial `secondsLeft` value.

It can repeatedly use stale state.

**Solution 1: Functional state update**

```javascript
setSecondsLeft(prev => prev - 1);
```

React supplies the latest state value.

**Solution 2: useRef**

For values that must be read by a long-lived callback, maintain a ref containing the latest value.

**Solution 3: Dependencies**

Include the values used by the effect in its dependency array when appropriate.

My preference is a functional update for simple counters and a deadline-based model for a production timer.

## **8. How would you implement pause/resume without losing elapsed time?**

Do not restart the full session duration when the user resumes.

Maintain the remaining seconds.

```javascript
const deadlineRef = useRef(null);

const start = () => {
  deadlineRef.current = Date.now() + secondsLeft * 1000;
  setIsRunning(true);
};

const pause = () => {
  const remaining = Math.max(
    0,
    Math.ceil(
      (deadlineRef.current - Date.now()) / 1000
    )
  );

  setSecondsLeft(remaining);
  deadlineRef.current = null;
  setIsRunning(false);
};
```

When resuming, create a new deadline from the saved remaining seconds.

This prevents the timer from losing elapsed time.

# **Advanced challenge: Design the complete multi-tab timer architecture**

Now let's combine the concepts.

**Proposed architecture**

**Tab A — Leader**

Web Lock + Timer Engine

BroadcastChannel

**Tab B**

Follower

**Tab C**

Follower

**Shared state**

- Mode
- Deadline
- Running / paused
- Version
- Leader identity

## **Your interview question**

Imagine the following production scenario:

1. Tab A becomes the leader.
2. Tab A starts the timer.
3. Tab B opens and becomes a follower.
4. Tab A crashes unexpectedly.
5. Tab B should become the new leader.
6. Tab C opens at exactly the same time.
7. Both Tab B and Tab C attempt to become leader.
8. The previous leader's delayed message arrives after the new leader has started.

**How would you guarantee that only one leader controls the timer and that stale messages cannot overwrite the latest state?**

Consider:

- Web Locks API.
- Leader election.
- BroadcastChannel.
- Leader identity and epoch/fencing token.
- Monotonically increasing state versions.
- Heartbeats and leader recovery.
- Deadline-based countdown.
- Duplicate event prevention.

**Your turn:** Answer this as a senior React developer. I'll evaluate your design out of 10, identify concurrency and race-condition gaps, and then show a production-quality solution.

This is a classic **distributed coordination problem inside a browser**. The strongest senior-level solution combines three mechanisms:

1. **Web Locks API** – exclusive leader ownership.
2. **BroadcastChannel** – communication between tabs.
3. **Epoch + version numbers** – protection against stale messages.

The key principle is that **heartbeats detect suspected failures, but locks determine actual leadership**.

## **1. Architecture**

Leader

**Tab B**

Exclusive Web Lock · Timer Engine

**BroadcastChannel**

**Tab A**

Old leader

Crashed

**Tab C**

Follower

Waits for lock

**Shared timer state**

- Mode
- Deadline
- Running status
- Leadership epoch
- State version
- Last transition ID

## **2. Leader election with Web Locks**

Every tab attempts to acquire the same exclusive lock.

```javascript
async function acquireLeadership() {
  await navigator.locks.request(
    "pomodoro-leader",
    { mode: "exclusive" },
    async () => {
      await becomeLeader();
    }
  );
}
```

If Tab A crashes, its lock is released. Tab B and Tab C compete.

Only one can acquire the exclusive lock.

The leader must retain the lock for its entire leadership period.

## **3. Fencing tokens and message versions**

Each new leader receives a higher epoch.

Example:

| Tab | Epoch | Version | Status     |
| --- | ----- | ------- | ---------- |
| A   | 11    | 25      | Old leader |
| B   | 12    | 26      | New leader |
| C   | 12    | 26      | Follower   |

Message format:

```javascript
{
  type: "TIMER_STATE",
  leaderId: "tab-B",
  epoch: 12,
  version: 26,
  payload: {
    mode: "session",
    deadline: 1790000000000,
    isRunning: true
  }
}
```

Reject older messages:

```javascript
function acceptMessage(incoming, current) {
  if (incoming.epoch < current.epoch) {
    return false;
  }

  if (incoming.epoch === current.epoch) {
    return incoming.version > current.version;
  }

  return true;
}
```

For production, the epoch must be generated from a shared, atomic, persistent counter or authoritative coordinator. A UUID alone is not a fencing token.

## **4. BroadcastChannel synchronization**

```javascript
const channel = new BroadcastChannel("pomodoro-sync");

function publishState(state) {
  channel.postMessage({
    type: "TIMER_STATE",
    payload: state
  });
}

channel.onmessage = (event) => {
  const message = event.data;

  if (message.type === "TIMER_STATE") {
    // Validate epoch and version before applying.
  }
};
```

Only the leader changes the timer state. Followers calculate the countdown using the shared deadline.

```javascript
const remainingSeconds = Math.max(
  0,
  Math.ceil((deadline - Date.now()) / 1000)
);
```

## **5. Crash recovery**

The leader sends periodic heartbeats.

```javascript
setInterval(() => {
  channel.postMessage({
    type: "HEARTBEAT",
    leaderId,
    epoch
  });
}, 2000);
```

If heartbeats stop, followers attempt to acquire the lock. They do not assume they are leaders merely because a timeout expired.

## **6. Important concurrency protections**

| Risk                            | Protection                |
| ------------------------------- | ------------------------- |
| Two tabs become leader          | Exclusive Web Lock        |
| Old leader sends delayed update | Epoch validation          |
| Messages arrive out of order    | Version validation        |
| Duplicate message               | Event ID                  |
| Leader crashes                  | Lock release and recovery |
| Timer drift                     | Absolute deadline         |
| Duplicate completion sound      | Idempotent transition ID  |

**Senior-level takeaway:** Leadership ownership, message ordering, and timer correctness are three separate problems. Solve each independently.

## **Interview evaluation criteria**

A strong answer should explain all of these:

1. Why Web Locks are stronger than a localStorage leader flag.
2. How two competing tabs acquire leadership safely.
3. How epochs distinguish old and new leaders.
4. Why heartbeat timeout alone cannot establish leadership.
5. How versions prevent out-of-order updates.
6. How followers recover the timer from its deadline.
7. How duplicate transition events are prevented.
8. How leadership survives refreshes and browser crashes.

**Let's take this one level deeper.**

## **Next challenge: Crash during a timer transition**

Tab A reaches `00:00`.

1. Tab A changes the state from `session` to `break`.
2. Tab A crashes before broadcasting the update.
3. Tab B acquires the leadership lock.
4. Tab B restores the previously persisted `session` state.
5. Tab B detects that the deadline has expired.
6. Tab B also changes the state to `break`.
7. A delayed completion message from Tab A arrives.

**Question:** How would you guarantee that the session-to-break transition happens exactly once?

Your solution should address atomic state transitions, persistent event IDs, compare-and-set updates, fencing tokens, idempotency, and recovery from partially completed operations.

# **Senior-level solution: Exactly-once timer transitions across browser tabs**

I would solve this using **persistent atomic state transitions, compare-and-set (CAS), fencing tokens, and idempotent event processing**.

The most important principle is:

**Do not treat BroadcastChannel as the source of truth. Persist the transition before broadcasting it.**

BroadcastChannel is only a notification mechanism. Persistent storage is the authoritative timer state.

## **1. Understand the failure**

Initial state:

```json
{
  "mode": "session",
  "deadline": 100000,
  "isRunning": true,
  "epoch": 11,
  "version": 25
}
```

Tab A reaches the deadline and calculates:

```plaintext
session → break
```

But it crashes before broadcasting.

Tab B acquires leadership and reads the previously persisted state.

It still sees:

```plaintext
mode = session
version = 25
```

It detects that the deadline expired and attempts the same transition.

Without atomic protection, both tabs could process the transition.

## **2. Use persistent state as the source of truth**

I would maintain a shared timer record.

For a browser-only application, IndexedDB is a better choice than localStorage because it supports atomic read-write transactions.

Example record:

```javascript
{
  id: "pomodoro",
  mode: "session",
  deadline: 100000,
  isRunning: true,

  epoch: 11,
  version: 25,

  lastTransitionId: null
}
```

Each transition receives a deterministic event ID.

```javascript
const transitionId =
  `session-end-${timer.version}`;
```

For version 25:

```plaintext
session-end-25
```

A retry of the same logical transition uses the same ID.

## **3. Use compare-and-set for atomic transitions**

The transition must succeed only if the state still matches what the leader originally read.

Conceptually:

```javascript
async function transitionToBreak(expectedState) {
  return db.transaction(
    "readwrite",
    async (store) => {
      const current = await store.get("pomodoro");

      if (
        current.version !== expectedState.version ||
        current.mode !== "session" ||
        current.isRunning !== true
      ) {
        return {
          success: false,
          reason: "STATE_CHANGED"
        };
      }

      if (Date.now() < current.deadline) {
        return {
          success: false,
          reason: "NOT_EXPIRED"
        };
      }

      const transitionId =
        `session-end-${current.version}`;

      const nextState = {
        ...current,
        mode: "break",
        deadline: Date.now() + 5 * 60 * 1000,
        isRunning: true,
        version: current.version + 1,
        lastTransitionId: transitionId
      };

      await store.put(nextState);

      return {
        success: true,
        state: nextState,
        transitionId
      };
    }
  );
}
```

This is conceptual IndexedDB transaction pseudocode; the actual implementation needs an IndexedDB wrapper or explicit transaction completion handling.

The important part is that reading, validating, and writing happen inside one read-write transaction.

## **4. What happens when both tabs attempt the transition?**

**Concurrent transition attempts**

**Tab A**

Old leader

Attempts version 25

**Tab B**

New leader

Attempts version 25

**IndexedDB atomic transaction**

Only one transaction can successfully transition the matching state.

Success

Version 26, mode break

Conflict

Reload latest state

The losing tab sees version 26 and does not execute the transition again.

## **5. Use fencing tokens to reject old leaders**

Now consider the delayed message from Tab A.

Tab A has epoch 11.

Tab B has acquired leadership with epoch 12.

The message from Tab A must not be allowed to change shared state.

Example:

```javascript
function validateLeader(message, state) {
  if (message.epoch < state.epoch) {
    return false;
  }

  if (message.epoch > state.epoch) {
    return false;
  }

  if (message.leaderId !== state.leaderId) {
    return false;
  }

  return true;
}
```

Why reject a higher epoch here?

Because a message announcing a new epoch should not itself authorize a new leader. The new leader must first establish ownership through the Web Lock and atomically establish its leadership epoch in persistent state.

Every state-changing operation must validate the current epoch against the persisted record.

**Important distinction:** Web Locks provide exclusive browser-tab ownership. The persistent epoch provides stale-owner protection. For stronger guarantees, the epoch must be allocated atomically in shared persistent storage.

## **6. Make completion events idempotent**

A successful transition should create one logical event.

Example:

```javascript
{
  eventId: "session-end-25",
  type: "SESSION_COMPLETED",
  from: "session",
  to: "break",
  resultingVersion: 26
}
```

Maintain a unique event ID in an event store.

```javascript
async function processCompletion(event) {
  const alreadyProcessed =
    await eventStore.get(event.eventId);

  if (alreadyProcessed) {
    return;
  }

  await eventStore.add({
    eventId: event.eventId,
    processedAt: Date.now()
  });

  // Trigger application-level completion handling.
}
```

For real production code, checking and inserting the event must happen in the same atomic transaction.

A unique key on `eventId` prevents duplicate logical event records.

This is useful for:

- Completion notifications.
- Statistics.
- Session history.
- Cross-tab event delivery.

## **7. What if the leader crashes after persistence but before broadcasting?**

This is the most important recovery case.

Sequence:

```plaintext
1. Tab A calculates session completion.
2. Tab A persists session → break.
3. IndexedDB commits version 26.
4. Tab A crashes.
5. BroadcastChannel message never happens.
6. Tab B becomes leader.
7. Tab B reads version 26.
8. Tab B broadcasts the current state.
```

No transition needs to be repeated.

Tab B simply publishes the already-committed state.

This is why persistence must happen before broadcasting.

## **8. What if the leader crashes before persistence?**

Sequence:

```plaintext
1. Tab A calculates session completion.
2. Tab A crashes.
3. IndexedDB still contains version 25.
4. Tab B becomes leader.
5. Tab B checks the deadline.
6. Tab B performs the CAS transition.
7. Version becomes 26.
8. Tab B broadcasts the new state.
```

Again, only one committed transition occurs.

## **9. Complete recovery algorithm**

```javascript
async function recoverTimerAsLeader() {
  // 1. Acquire exclusive Web Lock before calling this.

  // 2. Atomically increment the leadership epoch.
  const leadership = await establishLeadership();

  // 3. Load authoritative persisted state.
  let state = await loadTimerState();

  // 4. Recover expired transitions.
  if (
    state.isRunning &&
    Date.now() >= state.deadline
  ) {
    const result = await performAtomicTransition({
      expectedVersion: state.version,
      expectedEpoch: leadership.epoch
    });

    if (result.success) {
      state = result.state;
    } else {
      state = await loadTimerState();
    }
  }

  // 5. Publish the latest committed state.
  broadcastTimerState(state);
}
```

The function `performAtomicTransition` must validate the expected version and epoch inside the same IndexedDB transaction that updates the record.

## **10. Final architecture**

**Web Locks**

Exclusive leader ownership

**Leader Timer Engine**

Deadline detection and transition decisions

**IndexedDB Atomic Transaction**

CAS + epoch validation + version increment + event record

**Committed Timer State**

One authoritative transition

**BroadcastChannel**

Notify followers after persistence

## **11. Important distinction: Exactly-once execution versus exactly-once effects**

There is a subtle distributed-systems point interviewers appreciate.

We cannot guarantee that JavaScript code executes exactly once across browser crashes and retries.

What we can guarantee is:

- One committed logical state transition.
- One unique transition event record.
- Idempotent handling of duplicate messages.
- Recovery from a crash between persistence and notification.

For external side effects, such as playing a sound, absolute exactly-once delivery is not guaranteed across crashes. The application can use an idempotent notification policy, but a crash between playing the sound and recording that it played creates an unavoidable ambiguity.

For a timer, this is generally acceptable.

## **12. Interview-ready answer**

"I would use IndexedDB as the authoritative persistent state store and Web Locks for exclusive leader ownership.

When the session expires, the leader performs an atomic compare-and-set transaction. It verifies the expected version, leadership epoch, current mode and deadline, then updates the mode, deadline, version and transition event ID in one transaction.

If the leader crashes before the transaction commits, the next leader detects the expired deadline and performs the transition. If it crashes after commit but before broadcasting, the next leader loads the already-committed state and republishes it.

Every message carries a leader epoch and state version. Old epochs and stale versions are rejected. Completion events use deterministic IDs and unique records to make retries idempotent.

This guarantees one committed logical transition, even though execution and message delivery may happen more than once."

# **Next challenge: Timer synchronization when the device clock changes**

**Scenario:**

Your timer uses `Date.now()` and an absolute deadline.

1. Tab A starts a 25-minute session.
2. The device clock is adjusted forward by 10 minutes.
3. Tab B receives the updated timer state.
4. The operating system adjusts the clock backward by 15 minutes.
5. Tabs now calculate different remaining times.
6. The browser goes into sleep mode and wakes up.

**How would you maintain consistent timer behavior across tabs when the system clock changes?**

Consider `performance.now()`, wall-clock versus monotonic time, persisted deadlines, browser suspension, clock calibration, and recovery after device sleep.

# **Senior-level solution: Clock drift and timer synchronization across browser tabs**

I would solve this by separating **wall-clock time, monotonic time, and persistent timer state**.

The important principle is:

**Use a monotonic clock for measuring elapsed time, not **`Date.now()`** alone.**

`Date.now()` can change when the operating system adjusts its clock. `performance.now()` is designed to measure elapsed time and is monotonic within its time origin.

However, there is an important complication: browser suspension and device sleep can affect how monotonic clocks behave across browsers and operating systems. Therefore, I would combine monotonic timing with persisted state and recovery logic.

## **1. Understand the problem**

Suppose Tab A starts a 25-minute session.

```javascript
const deadline = Date.now() + 25 * 60 * 1000;
```

Initial state:

```plaintext
Remaining time: 25 minutes
```

The device clock moves forward by 10 minutes.

```plaintext
Date.now() increases by 10 minutes
```

The timer incorrectly calculates:

```plaintext
Remaining time: 15 minutes
```

Then the clock moves backward by 15 minutes.

The timer may suddenly show more remaining time.

This is why wall-clock time alone is not reliable for measuring elapsed time.

## **2. Use performance.now() for elapsed time**

Unlike `Date.now()`, `performance.now()` is monotonic.

Example:

```javascript
const startTime = performance.now();

function getElapsedTime() {
  return performance.now() - startTime;
}
```

If the device clock changes, the elapsed-time calculation is unaffected.

For a 25-minute session:

```javascript
const DURATION = 25 * 60 * 1000;

const startTime = performance.now();

function getRemainingTime() {
  const elapsed = performance.now() - startTime;

  return Math.max(0, DURATION - elapsed);
}
```

**But there is a limitation:** `performance.now()` is relative to a particular performance time origin. Values from different tabs cannot simply be compared, and its behavior during system sleep has historically varied across platforms.

So I would not broadcast a raw `performance.now()` deadline from Tab A and expect Tab B to interpret it correctly.

## **3. Use a hybrid timer model**

I would maintain the following state:

```javascript
{
  mode: "session",
  isRunning: true,

  durationMs: 1500000,
  remainingMs: 1500000,

  wallStartTime: 1790000000000,
  wallDeadline: 1790001500000,

  monotonicStartTime: 45000,

  epoch: 12,
  version: 26
}
```

The fields have different responsibilities.

| Field                | Purpose                                     |
| -------------------- | ------------------------------------------- |
| `durationMs`         | Original session duration                   |
| `remainingMs`        | Persisted remaining duration when paused    |
| `wallDeadline`       | Recovery after refresh or device sleep      |
| `monotonicStartTime` | Elapsed-time measurement in the current tab |
| `epoch`              | Leader identity generation                  |
| `version`            | State ordering                              |

I would not treat `monotonicStartTime` as a shared timestamp. Each tab has its own monotonic clock.

## **4. Calculate remaining time using monotonic time**

The leader records its local monotonic start time:

```javascript
const timerRef = {
  start: performance.now(),
  duration: 25 * 60 * 1000
};

function getRemainingTime() {
  const elapsed =
    performance.now() - timerRef.start;

  return Math.max(
    0,
    timerRef.duration - elapsed
  );
}
```

This protects the active countdown against ordinary wall-clock adjustments.

## **5. How do followers synchronize?**

I would broadcast the authoritative remaining time and a shared wall-clock observation.

Example:

```javascript
channel.postMessage({
  type: "TIMER_SYNC",
  payload: {
    mode: "session",
    isRunning: true,
    remainingMs: 900000,
    observedWallTime: Date.now(),
    wallDeadline: Date.now() + 900000,
    epoch: 12,
    version: 26
  }
});
```

The follower receives the message and establishes its own monotonic reference:

```javascript
function applyTimerSync(payload) {
  const receivedAt = performance.now();

  followerTimerRef.current = {
    remainingMs: payload.remainingMs,
    receivedAt
  };
}
```

It then calculates:

```javascript
function getFollowerRemainingTime() {
  const timer = followerTimerRef.current;

  const elapsed = performance.now() - timer.receivedAt;

  return Math.max(
    0,
    timer.remainingMs - elapsed
  );
}
```

This avoids comparing monotonic timestamps across tabs.

For a more accurate implementation, account for message transport delay and periodically resynchronize from the leader.

## **6. What happens when the browser sleeps?**

This is where the hybrid design matters.

Suppose:

- Session has 15 minutes remaining.
- Browser sleeps for 20 minutes.
- Browser wakes up.

The leader should not blindly resume from the previously stored monotonic reference.

Instead:

1. Detect that the tab has resumed.
2. Read the persisted timer state.
3. Compare the wall-clock deadline with the current wall clock.
4. Reconcile the timer according to the application's clock-change policy.
5. Persist the corrected state.
6. Broadcast the new state.

Example:

```javascript
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    recoverTimer();
  }
});
```

Also listen for the browser's `pageshow` event, including when a page is restored from the back-forward cache.

## **7. Detect wall-clock changes**

I would periodically compare the difference between wall-clock and monotonic-clock elapsed time.

```javascript
let previousWall = Date.now();
let previousMono = performance.now();

function detectClockChange() {
  const wallElapsed = Date.now() - previousWall;

  const monoElapsed =
    performance.now() - previousMono;

  const difference = Math.abs(
    wallElapsed - monoElapsed
  );

  if (difference > 5000) {
    console.warn("Possible system clock adjustment");
  }

  previousWall = Date.now();
  previousMono = performance.now();
}
```

This can detect many clock adjustments, but it is not a perfect detector of device sleep. Browser and operating-system behavior varies.

## **8. Important design decision: What should happen after sleep?**

There are two legitimate timer policies.

**Policy A: Real elapsed-time timer**

Recommended for Pomodoro

- Timer continues while the device sleeps.
- On wake, calculate how much real time has passed.
- Switch sessions or breaks if their deadlines have passed.

  **Policy B: Active-time timer**
- Timer pauses while the device sleeps.
- Remaining time is preserved.
- User explicitly resumes it.

For a Pomodoro application, I would choose Policy A unless the product explicitly defines sleep as a pause.

However, a browser-only application cannot always determine trustworthy real elapsed time across arbitrary system clock changes and sleep.

If accurate elapsed time is essential, use a trusted external time source or server-side timer authority.

## **9. Complete architecture**

**Leader Timer Engine**

Monotonic elapsed-time calculation

**Persistent Timer State**

Deadline · remaining duration · version · epoch

**BroadcastChannel**

Synchronization across tabs

**Tab B**

Local monotonic clock

**Tab C**

Local monotonic clock

## **10. Interview-ready answer**

"I would not rely exclusively on Date.now() because the operating system can adjust the wall clock.

During active execution, I would use performance.now() to measure elapsed time because it is monotonic. Since performance time origins are different across tabs, I would not directly compare their timestamps.

The leader would publish authoritative timer state through BroadcastChannel, and followers would establish their own local monotonic references.

I would persist the timer deadline and remaining duration so the application can recover after refresh or browser suspension. When a tab wakes up, it reconciles its state with persistent storage and the selected sleep policy.

I would also detect discrepancies between wall-clock and monotonic-clock elapsed time. For applications requiring strict time accuracy across device sleep and clock manipulation, I would use a trusted server-side time source.

Finally, all recovered state updates would still use the existing leader epoch, version checks and atomic state transitions."

# **Next advanced challenge: Multiple tabs disagree about the timer**

**Scenario:**

Your timer has three tabs:

- Tab A is the leader.
- Tab B is displaying 10 minutes remaining.
- Tab C is displaying 9 minutes and 58 seconds remaining.

Suddenly:

1. Tab A broadcasts a timer update.
2. Tab B receives it immediately.
3. Tab C receives it 3 seconds later.
4. Tab A crashes.
5. Tab B and Tab C acquire different local timer snapshots.
6. Tab B believes 8 minutes remain.
7. Tab C believes 8 minutes and 3 seconds remain.

**Question:** How would you guarantee that all tabs converge on the same timer state without continuously broadcasting every second?

Consider authoritative deadlines, versioned snapshots, clock synchronization, leader recovery, periodic reconciliation and state-based rendering.

# **Senior-level solution: Achieving timer consistency across multiple tabs**

I would use **one authoritative timer state, versioned snapshots, monotonic local countdowns, and periodic reconciliation**.

The key principle is:

> Tabs should not maintain independent timer truth. They should maintain local views of one authoritative timer state.

I would avoid broadcasting every second. Instead, broadcast state changes and let each tab calculate its displayed countdown locally.

## **1. Establish one authoritative state**

Store the timer state in IndexedDB:

```javascript
{
  timerId: "pomodoro-123",

  mode: "session",
  isRunning: true,

  deadline: 1790000600000,

  epoch: 12,
  version: 45,

  updatedAt: 1790000000000
}
```

Important fields:

| Field       | Responsibility                 |
| ----------- | ------------------------------ |
| `deadline`  | Authoritative timer expiration |
| `mode`      | Session or break               |
| `isRunning` | Running or paused              |
| `epoch`     | Leader generation              |
| `version`   | State revision                 |
| `updatedAt` | Last persisted update          |

Only the current leader can commit timer transitions.

Use Web Locks for same-origin leader election and IndexedDB transactions for atomic state updates.

## **2. Broadcast snapshots, not every second**

When the timer starts, pauses, resets, or changes mode, the leader broadcasts a snapshot.

```javascript
channel.postMessage({
  type: "TIMER_STATE",
  payload: {
    mode: "session",
    isRunning: true,
    deadline: 1790000600000,
    epoch: 12,
    version: 45
  }
});
```

Followers receive the snapshot and update their local state.

They calculate the displayed remaining time independently.

```javascript
function getRemainingTime(deadline) {
  return Math.max(0, deadline - Date.now());
}
```

This is a simple version. In the hybrid clock design, use a local monotonic anchor during active execution and reconcile against the persisted deadline after suspension.

## **3. Reject stale snapshots**

Suppose:

- Tab B has version 45.
- Tab C has version 44.
- A delayed message containing version 43 arrives.

The follower must reject it.

```javascript
function shouldAcceptSnapshot(current, incoming) {
  if (incoming.epoch < current.epoch) {
    return false;
  }

  if (incoming.epoch === current.epoch &&
      incoming.version <= current.version) {
    return false;
  }

  return true;
}
```

This handles stale messages within the same leader generation.

However, version comparison alone does not establish leadership. A new leader must acquire the lock and atomically commit a new epoch before publishing authoritative updates.

## **4. Recover when Tab A crashes**

Suppose Tab A crashes.

Both B and C may notice that the leader is no longer responding.

They should not independently declare themselves leaders based on heartbeat timeout.

Instead:

1. Both attempt to acquire the same exclusive Web Lock.
2. Only one succeeds.
3. The winner reads the latest persisted state from IndexedDB.
4. It atomically increments the leader epoch.
5. It becomes the new leader.
6. It reconciles the timer and broadcasts a fresh snapshot.

Example:

```plaintext
Before crash:
Leader: A
Epoch: 12
Version: 45

After recovery:
Leader: B
Epoch: 13
Version: 46
```

The new leader does not trust its previous local snapshot. It reads persistent state.

**Important:** Heartbeats detect possible failure; Web Locks establish exclusive leadership. A heartbeat timeout alone cannot guarantee a single leader.

## **5. How do B and C converge?**

Consider the scenario:

**Before leader failure**

**Tab B**

# **10:00**

Version 45

**Tab C**

# **09:58**

Delayed snapshot

**After leader recovery**

**Tab B becomes leader**

Acquires lock · reads IndexedDB · advances epoch

**Authoritative snapshot**

# **08:00**

Epoch 13 · Version 46

**Tab B**

# **08:00**

Leader

**Tab C**

# **08:00**

Follower

The 8-minute value is illustrative. The actual remaining time must be calculated from the persisted deadline and the chosen clock policy.

Both tabs eventually render from the same committed snapshot.

## **6. Avoid continuous broadcasting**

I would use three synchronization mechanisms.

| Mechanism                 | When it runs        | Purpose                         |
| ------------------------- | ------------------- | ------------------------------- |
| BroadcastChannel          | State changes       | Notify other tabs               |
| Periodic reconciliation   | Every 15–30 seconds | Repair missed updates           |
| Visibility/focus recovery | Tab becomes active  | Refresh potentially stale state |

For example:

```javascript
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    reconcileTimerState();
  }
});
```

The reconciliation process should read IndexedDB and compare the stored epoch and version with the local snapshot.

BroadcastChannel is an optimization for fast notification, not the source of truth.

## **7. Use state-based rendering**

React components should render from synchronized timer state, rather than independently maintaining their own countdown truth.

```javascript
function TimerDisplay({ timer }) {
  const [remainingMs, setRemainingMs] = useState(0);

  useEffect(() => {
    if (!timer.isRunning) {
      setRemainingMs(timer.remainingMs);
      return;
    }

    const update = () => {
      setRemainingMs(
        Math.max(0, timer.deadline - Date.now())
      );
    };

    update();

    const interval = setInterval(update, 250);

    return () => clearInterval(interval);
  }, [timer]);

  return (
    <div>
      {formatTime(remainingMs)}
    </div>
  );
}
```

This is illustrative; a production implementation should use the hybrid monotonic-clock approach discussed previously and avoid depending on a newly created `timer` object every render.

The UI refreshes locally. It does not require a cross-tab message every second.

## **8. Important race condition: Old leader sends a delayed message**

Imagine Tab A crashes, Tab B becomes leader with epoch 13, and then a delayed message from A arrives with epoch 12.

The follower rejects it:

```javascript
if (message.epoch < currentEpoch) {
  return;
}
```

But there is an additional backend-style concurrency concern: an old leader must not commit after losing leadership.

Therefore, every persistent write must validate the current epoch and expected version atomically.

```plaintext
Read current state
      |
Validate epoch and version
      |
Apply state transition
      |
Increment version
      |
Commit transaction
```

If validation fails, reject the write.

This is fencing: an older leader cannot overwrite newer state merely because it still believes it is the leader.

## **9. Final architecture**

**Web Locks**

Exclusive leader election

**Leader Timer Engine**

Calculates deadline and transitions

**IndexedDB**

Atomic writes · Epoch · Version · Deadline

**BroadcastChannel**

State-change notifications

**Tab B**

Local rendering + reconciliation

**Tab C**

Local rendering + reconciliation

## **10. Interview-ready answer**

"I would use IndexedDB as the persistent source of truth and Web Locks for exclusive leader election.

The leader would broadcast versioned snapshots only when the timer state changes, rather than broadcasting every second. Each follower would calculate its displayed countdown locally.

Every snapshot would include an epoch and version. Followers would reject stale messages, and every persistent state transition would validate the expected epoch and version atomically.

If the leader crashes, the new leader acquires the Web Lock, reads the latest committed state, advances the epoch, and publishes a fresh snapshot.

To recover missed notifications, I would periodically reconcile with IndexedDB and also reconcile when a tab becomes visible.

This gives us efficient synchronization, stale-message protection, leader recovery, and eventual convergence without continuous cross-tab broadcasting."

## **Next challenge: IndexedDB becomes unavailable**

**Scenario:**

Your Pomodoro timer is running across three tabs.

1. Tab A is the leader.
2. IndexedDB temporarily fails because of a storage error.
3. Tab A cannot persist the next session-to-break transition.
4. BroadcastChannel is still working.
5. Tab B receives an old snapshot.
6. Tab C reloads and has no reliable local timer state.
7. Tab A attempts the transition again after IndexedDB recovers.

**Question:** How would you maintain correctness when the persistent source of truth becomes temporarily unavailable?

Consider fail-closed versus degraded operation, in-memory state, duplicate transitions, recovery, and whether the timer can safely continue without durable storage.

# **Senior-level solution: Handling IndexedDB failure in a multi-tab timer**

I would use a **fail-closed strategy for authoritative state transitions, with a controlled degraded mode for displaying the timer**.

The most important principle is:

> BroadcastChannel can distribute state, but it cannot replace durable storage or establish that a state transition was committed.

If IndexedDB is unavailable, the application must not pretend that a transition has been permanently committed.

## **1. Identify what can continue and what must stop**

When IndexedDB fails, different operations have different safety requirements.

| Operation                      | Can continue?    | Reason                                  |
| ------------------------------ | ---------------- | --------------------------------------- |
| Display countdown              | Yes              | Local display only                      |
| Calculate remaining time       | Yes              | Based on last trusted snapshot          |
| Broadcast last committed state | Yes              | Notification only                       |
| Session-to-break transition    | Not as committed | Cannot persist authoritative transition |
| Elect a new durable leader     | No               | Cannot safely advance persistent epoch  |
| Reload recovery                | Limited          | Latest state may be unavailable         |

I would distinguish between:

- **Display availability:** The user can still see an approximate countdown.
- **State consistency:** The application knows which timer state was committed.
- **Durability:** The application can recover that state after a crash or reload.

These are different guarantees.

## **2. Introduce explicit storage health**

I would maintain an application state such as:

```javascript
const storageStatus = {
  status: "DEGRADED",
  lastKnownVersion: 45,
  lastKnownEpoch: 12,
  lastCommittedState: null,
  lastStorageError: null
};
```

Possible statuses:

```plaintext
HEALTHY
   |
   | IndexedDB failure
   v
DEGRADED
   |
   | Successful storage recovery
   v
RECOVERING
   |
   | State validated
   v
HEALTHY
```

During `DEGRADED`:

- Continue displaying the last known committed timer state.
- Optionally show a storage warning.
- Do not commit new transitions.
- Do not claim that unpersisted state is authoritative.

## **3. What should Tab A do when the transition fails?**

Suppose the session deadline expires.

Tab A attempts this transition:

```plaintext
SESSION → BREAK
```

But IndexedDB returns an error.

The transition must not be broadcast as committed.

Illustrative pseudocode:

```javascript
async function transitionToBreak(expectedVersion) {
  try {
    const result = await commitTransition({
      expectedVersion,
      expectedMode: "session",
      nextMode: "break"
    });

    channel.postMessage({
      type: "TIMER_STATE",
      payload: result
    });

    return result;
  } catch (error) {
    markStorageDegraded(error);

    return {
      committed: false,
      reason: "STORAGE_UNAVAILABLE"
    };
  }
}
```

The critical detail is that the broadcast happens **after the persistent transaction commits**.

If persistence fails, the transition remains uncommitted.

## **4. How should Tabs B and C behave?**

**Tab A — Leader**

Storage unavailable

- Retains last committed snapshot.
- Does not publish an uncommitted transition.
- Reports degraded status.

  **Tab B — Follower**
- Rejects stale or uncommitted snapshots.
- Continues local countdown from the last trusted state.
- Shows synchronization warning.

  **Tab C — Reloaded**

  No trusted snapshot
- Cannot reconstruct authoritative state.
- Shows recovery or unavailable state.
- Does not invent a new session or break.

Tab C is particularly important.

It cannot assume that the last message received before reload represents the latest committed state.

BroadcastChannel is not a durable message queue. Messages sent while a tab is not listening are not automatically replayed.

## **5. What happens when IndexedDB recovers?**

I would introduce a recovery protocol.

```plaintext
IndexedDB becomes available
          |
          v
New read-write transaction
          |
          v
Read latest committed state
          |
          v
Validate epoch and version
          |
          v
Check whether deadline expired
          |
          v
Commit any required transition
          |
          v
Broadcast committed snapshot
          |
          v
All tabs reconcile
```

Example:

```javascript
async function recoverTimer() {
  const snapshot = await readTimerState();

  if (!snapshot) {
    throw new Error("No trusted timer state");
  }

  const result = await reconcileAndCommit(snapshot);

  channel.postMessage({
    type: "TIMER_STATE",
    payload: result
  });

  return result;
}
```

`reconcileAndCommit` must use an atomic transaction that checks the expected version and epoch before writing.

It must not simply write the leader's in-memory state back into IndexedDB. That could overwrite a newer state committed by another tab or recovery process.

## **6. How do we prevent duplicate transitions?**

This is a major interview point.

Suppose Tab A attempts the session-to-break transition twice after storage recovery.

Both attempts must not create two logical transitions.

I would use a deterministic transition ID:

```javascript
const transitionId =
  `${timerId}:${sessionId}:session-to-break`;
```

The transaction checks whether this transition has already been committed.

Illustrative pseudocode:

```javascript
async function commitTransition({
  transitionId,
  expectedVersion,
  nextMode
}) {
  return runIndexedDBTransaction(async (tx) => {
    const state = await tx.getTimerState();

    if (state.version !== expectedVersion) {
      throw new Error("VERSION_CONFLICT");
    }

    const existing =
      await tx.getTransition(transitionId);

    if (existing) {
      return state;
    }

    const nextState = {
      ...state,
      mode: nextMode,
      version: state.version + 1
    };

    await tx.putTimerState(nextState);

    await tx.putTransition({
      transitionId,
      committedVersion: nextState.version
    });

    return nextState;
  });
}
```

The state update and transition record must be written in the **same IndexedDB transaction**.

This gives us one committed logical transition even if the caller retries.

For a real implementation, transaction lifetime and asynchronous request handling must follow IndexedDB's transaction rules; arbitrary asynchronous work must not be performed while keeping a transaction open.

## **7. Should the timer continue in degraded mode?**

I would make this a product-level decision.

**Option A: Strict consistency**

Safest

- Stop authoritative transitions.
- Continue displaying the last known countdown.
- Show that synchronization is unavailable.
- Resume after durable recovery.

  **Option B: Best-effort offline operation**
- Continue a local countdown.
- Record a provisional transition in memory.
- Do not broadcast it as committed.
- Reconcile after storage recovers.
- Accept that a crash may lose provisional progress.

For a normal Pomodoro timer, Option B might be acceptable if the user understands that progress can be lost.

For a timer that controls financial deadlines, billing, or other critical workflows, I would require durable or server-side authority.

**Never silently treat an in-memory transition as durable.**

## **8. One more complication: What if IndexedDB is unavailable in every tab?**

If every tab loses access to IndexedDB, Web Locks may still be available, but the application cannot safely advance its persistent epoch or commit a new authoritative state.

I would:

1. Keep the existing leader's last known state in memory.
2. Avoid electing a replacement leader for authoritative transitions.
3. Allow followers to display the last known snapshot.
4. Retry storage recovery with bounded backoff.
5. Reconcile from the latest durable state when storage becomes available.

If the leader crashes during this period, the application may temporarily lose the ability to make progress.

That is an availability trade-off I would accept rather than allowing two tabs to independently commit conflicting timer states.

## **9. Complete architecture**

**Leader Timer Engine**

Calculate elapsed time and detect transitions

**IndexedDB Transaction**

Validate epoch · Validate version · Commit transition

**Success**

Broadcast committed snapshot

**Failure**

Enter degraded mode

**BroadcastChannel**

Committed state notifications only

**Tab B**

**Tab C**

## **10. Interview-ready answer**

"I would treat IndexedDB as the durable source of truth and BroadcastChannel as a notification mechanism.

If IndexedDB fails, I would enter degraded mode. The leader can continue displaying a local countdown, but it must not announce a session-to-break transition as committed unless the IndexedDB transaction succeeds.

Followers continue displaying the last trusted snapshot. A reloaded tab without a trusted snapshot must wait for recovery rather than inventing timer state.

When storage recovers, the leader reads the latest committed state, validates the epoch and version, and reconciles any expired deadline. Transitions use deterministic IDs and atomic state-plus-transition-record writes to prevent duplicate commits.

For a normal Pomodoro timer, best-effort local countdown during storage failure may be acceptable. For correctness-critical workflows, I would fail closed or move timer authority to a server.

The important trade-off is that when durable storage is unavailable, we cannot guarantee both uninterrupted progress and durable consistency."

## **Next challenge: Two different timer versions are committed**

**Scenario:**

Your timer application now has three tabs.

1. Tab A is the leader with version 50.
2. IndexedDB becomes available again.
3. Tab B performs recovery and commits version 51.
4. Tab A still believes it is the leader and attempts to commit version 51 independently.
5. Both tabs broadcast their snapshots.
6. Tab C receives both messages in different orders.
7. The two snapshots have the same version but different timer deadlines.

**Question:** How would you prevent split-brain state and resolve conflicting snapshots with the same version?

Consider atomic compare-and-swap, leader fencing, transaction IDs, deterministic conflict resolution, and why version numbers alone are insufficient.

# **Senior-level solution: Preventing split-brain and conflicting timer states**

I would solve this using **atomic compare-and-swap (CAS), leader fencing, unique commit IDs, and authoritative state reconciliation**.

The most important principle is:

> A version number identifies the revision of a state, but it does not prove that the state was legitimately committed by the current leader.

In your scenario, both Tab A and Tab B believe they can create version 51. The solution is to make it impossible for both writes to commit against the same previous version.

## **1. Understand why version numbers alone are insufficient**

Initial state:

```plaintext
IndexedDB:
Version: 50
Epoch: 12
Deadline: 10:00
```

Tab B performs recovery:

```plaintext
Version: 50 → 51
Epoch: 12 → 13
Deadline: 09:58
```

Tab A still has an old snapshot:

```plaintext
Version: 50
Epoch: 12
Deadline: 10:00
```

Tab A attempts another update:

```plaintext
Version: 50 → 51
Epoch: 12
Deadline: 09:55
```

If the implementation blindly writes both snapshots, we have conflicting states with the same version.

This is a classic lost-update and split-brain problem.

## **2. Use atomic compare-and-swap**

Every state update must specify the version it expects to replace.

Conceptually:

```javascript
async function updateTimer(expectedVersion, nextState) {
  return runIndexedDBTransaction(async (tx) => {
    const current = await tx.getTimerState();

    if (current.version !== expectedVersion) {
      throw new Error("VERSION_CONFLICT");
    }

    const committedState = {
      ...nextState,
      version: current.version + 1
    };

    await tx.putTimerState(committedState);

    return committedState;
  });
}
```

Both tabs attempt to update version 50.

**Concurrent update attempts**

**Tab A**

Expected version: 50

Rejected

**Tab B**

Expected version: 50

Committed

**IndexedDB**

# **Version 51**

Only one transaction successfully replaced version 50.

IndexedDB read-write transactions serialize conflicting writes within the same database and overlapping object stores. The version check and write must happen inside the same transaction.

A separate read followed by a later write is not sufficient.

## **3. Add leader fencing**

CAS prevents conflicting writes against the same version, but I would also validate the leader's epoch.

Example authoritative state:

```javascript
{
  mode: "session",
  deadline: 1790000600000,

  epoch: 13,
  version: 51,

  leaderId: "tab-B",
  lastCommitId: "commit-abc123"
}
```

Every write must satisfy:

```javascript
if (current.epoch !== expectedEpoch) {
  throw new Error("STALE_LEADER");
}

if (current.version !== expectedVersion) {
  throw new Error("VERSION_CONFLICT");
}
```

Tab A still has epoch 12.

Tab B has acquired epoch 13.

Therefore, Tab A cannot commit using its old leadership generation.

**Important:** The epoch check must be performed atomically with the state write. Checking the epoch before opening the transaction creates another race condition.

## **4. Introduce unique transaction IDs**

I would give every logical state transition a unique ID.

For example:

```javascript
{
  commitId: "timer-123-session-45-transition",
  timerId: "timer-123",

  expectedVersion: 50,
  nextVersion: 51,

  epoch: 13,

  operation: "SESSION_TO_BREAK",

  deadline: 1790000600000
}
```

The commit ID helps distinguish:

- Duplicate delivery of the same committed update.
- A retry of the same logical operation.
- Two different operations that happen to target the same version.

Store the commit record and updated timer state atomically.

If the same commit ID is received again, return the original committed result rather than creating another transition.

A commit ID alone does not establish ordering or authority. That comes from the atomic version and epoch checks.

## **5. How should Tab C handle conflicting messages?**

Suppose Tab C receives:

```javascript
const messageA = {
  epoch: 12,
  version: 51,
  deadline: 1790000700000,
  commitId: "commit-A"
};

const messageB = {
  epoch: 13,
  version: 51,
  deadline: 1790000600000,
  commitId: "commit-B"
};
```

Tab C must not choose whichever message arrives last.

Its acceptance rules should be:

| Incoming snapshot                             | Decision                |
| --------------------------------------------- | ----------------------- |
| Lower epoch                                   | Reject                  |
| Same epoch, lower version                     | Reject                  |
| Same epoch, same version, same commit ID      | Duplicate; ignore       |
| Same epoch, same version, different commit ID | Conflict; reconcile     |
| Higher epoch with valid committed state       | Accept after validation |

The critical case is the fourth row.

Two different snapshots with the same epoch and version indicate an integrity problem. Do not resolve it by choosing the larger deadline, the smaller deadline, or the latest message.

Instead, read the authoritative state from IndexedDB.

```javascript
async function handleTimerMessage(message) {
  const local = currentTimerState;

  if (message.epoch < local.epoch) return;

  if (
    message.epoch === local.epoch &&
    message.version < local.version
  ) {
    return;
  }

  if (
    message.epoch === local.epoch &&
    message.version === local.version &&
    message.commitId !== local.commitId
  ) {
    await reconcileFromIndexedDB();
    return;
  }

  await reconcileFromIndexedDB();
}
```

For simplicity, this example reconciles from storage for newer messages too. An optimized implementation can use the message as a notification and avoid unnecessary reads.

## **6. Why deterministic conflict resolution is dangerous**

Imagine these two states:

```plaintext
Version 51 / Deadline 10:00
Version 51 / Deadline 09:55
```

A tempting approach is to choose the earlier deadline.

But what if one snapshot represents a pause and the other represents a reset?

The deadline alone does not contain enough information to determine which operation is correct.

Therefore:

- Do not resolve conflicts using timestamps alone.
- Do not trust message arrival order.
- Do not use arbitrary leader priority.
- Do not merge incompatible timer states.

**The authoritative committed record determines the answer.**

## **7. Complete commit protocol**

I would implement the following sequence:

**Leader requests transition**

Expected epoch + version + commit ID

**IndexedDB read-write transaction**

Read current state and validate expected values

**Valid**

Write state + commit record atomically

**Invalid**

Abort transaction

**Broadcast committed snapshot**

Only after transaction completion

**Followers reconcile**

Epoch · Version · Commit ID

## **8. Production-level considerations**

There are three important limitations to mention in a senior interview.

**A. Web Locks are not the complete correctness mechanism**

Web Locks help elect one leader among cooperating same-origin tabs. They do not replace atomic fencing checks in persistent writes.

**B. IndexedDB transactions must be short**

Do not perform network requests, arbitrary asynchronous calculations, or unrelated promises inside a transaction. Read, validate, and write using IndexedDB requests while the transaction remains active.

**C. This protects one browser's shared database**

If the timer must synchronize across multiple devices, IndexedDB cannot be the global authority. A backend database with transactional conditional writes or another strongly coordinated state service is required.

## **9. Interview-ready answer**

"I would use atomic compare-and-swap with leader fencing.

Every timer transition would include an expected version, expected epoch, and unique commit ID. Inside a single IndexedDB read-write transaction, I would verify that the stored epoch and version match the expected values, then update the timer state and transition record atomically.

If Tab B commits version 51 with epoch 13, Tab A's stale epoch 12 write must fail. Even if both tabs attempt to write concurrently, the atomic version check prevents both from successfully replacing version 50.

For followers, version and epoch determine ordering. If two messages have the same epoch and version but different commit IDs, I would treat that as a conflict and reload the authoritative snapshot from IndexedDB rather than selecting one based on message arrival time or deadline.

BroadcastChannel remains a notification mechanism, while IndexedDB is the authority.

This provides split-brain protection, stale-leader fencing, duplicate-transition protection, and eventual convergence."

## **Next challenge: Browser storage is cleared unexpectedly**

**Scenario:**

Your timer is running with three tabs.

1. Tab A is the leader, epoch 13, version 51.
2. The user clears browser site data.
3. IndexedDB is deleted while Tab B is still open.
4. Tab A still has an in-memory snapshot.
5. Tab C opens a new tab and finds no timer state.
6. BroadcastChannel messages from the old tabs are still arriving.
7. The user expects the timer to continue correctly.

**Question:** How would you recover the timer when the durable state has been deleted entirely?

Consider storage deletion detection, in-memory snapshots, browser lifecycle events, leader fencing, recovery from another source, and whether you can distinguish a fresh timer from a deleted timer.

# **Senior-level solution: Recovering after browser storage is deleted**

I would introduce a **storage-generation identifier, recovery protocol, and explicit distinction between a new timer and a deleted timer**.

The most important principle is:

> Missing persistent state does not mean the timer was never created. It may mean that previously committed state has been deleted.

This is a data-loss scenario, not an ordinary application restart.

There is also an important limitation: if all durable copies are deleted and the remaining tabs eventually close, a browser-only application cannot guarantee recovery of the original timer.

## **1. Detect storage deletion**

Tab A has the last known state in memory:

```javascript
{
  timerId: "timer-123",
  mode: "session",
  deadline: 1790000600000,
  epoch: 13,
  version: 51,
  generationId: "generation-abc"
}
```

Tab C opens and attempts to read IndexedDB.

```javascript
const state = await readTimerState();

if (!state) {
  // Do not immediately create a new timer.
  await enterRecoveryMode();
}
```

The important distinction:

```plaintext
No timer state found
        |
        v
Is this a new installation?
        |
    Yes | No / Unknown
        | 
 Create  | Recovery required
 new     |
 timer   |
```

A missing record alone cannot establish whether the user has never created a timer or whether storage was deleted.

## **2. Introduce a storage generation ID**

When initializing the application, create a unique generation identifier.

```javascript
{
  generationId: "generation-abc",
  timerId: "timer-123",
  epoch: 13,
  version: 51
}
```

The generation identifies a particular lifetime of the persistent timer state.

If IndexedDB is deleted and recreated, the new database must not silently reuse the old generation.

For example:

```plaintext
Old database:
Generation: G1
Epoch: 13
Version: 51

New database:
Generation: G2
Epoch: 0
Version: 0
```

A message from G1 must not automatically become authoritative in G2.

**Important:** A generation ID stored only in IndexedDB cannot detect that the entire database was deleted. It must be compared with another surviving source, such as an active tab's memory or a backend.

## **3. Use the surviving tab as a recovery source**

Tab A still has an in-memory snapshot.

It can respond to Tab C's recovery request:

```javascript
channel.postMessage({
  type: "RECOVERY_REQUEST",
  requesterId: "tab-C",
  knownGeneration: null
});
```

Tab A responds:

```javascript
channel.postMessage({
  type: "RECOVERY_RESPONSE",
  payload: {
    timerId: "timer-123",
    generationId: "generation-abc",
    mode: "session",
    deadline: 1790000600000,
    epoch: 13,
    version: 51
  }
});
```

Tab C now has a candidate recovery snapshot.

But it must not immediately trust any message merely because it arrived through BroadcastChannel.

It should validate:

- Timer identity.
- Generation identity.
- Epoch and version.
- Snapshot structure.
- Whether the sender is a currently authorized leader.
- Whether the snapshot is consistent with any available durable backup.

## **4. Prevent old leaders from becoming authoritative again**

This is the hardest part.

Suppose Tab A still believes it is the leader with epoch 13, but storage has been deleted.

Tab C creates a new database and independently initializes epoch 0.

We now have two competing histories:

```plaintext
Old history:
Generation G1
Epoch 13
Version 51

New history:
Generation G2
Epoch 0
Version 0
```

I would introduce a recovery state machine:

```plaintext
NORMAL
  |
  | Storage missing
  v
RECOVERY_REQUIRED
  |
  | Recover candidate snapshot
  v
VALIDATING
  |
  | Validate recovery source
  v
REINITIALIZING
  |
  | Establish new generation
  v
NORMAL
```

During recovery:

- No tab can commit ordinary timer transitions.
- Old-generation messages are treated as recovery candidates, not automatically accepted.
- A single recovery coordinator establishes the new generation.
- All tabs synchronize to the recovered state.

If a backend exists, it should issue or validate the new generation and fencing token. Without a surviving authoritative source, there is no fully reliable way to distinguish the legitimate old history from a competing new history.

## **5. How should the recovered timer state be created?**

Suppose Tab A provides a validated snapshot.

The recovery coordinator creates a new durable state:

```javascript
{
  timerId: "timer-123",

  generationId: "generation-def",

  mode: "session",
  isRunning: true,

  deadline: 1790000600000,

  epoch: 1,
  version: 1,

  recoveredFrom: {
    generationId: "generation-abc",
    epoch: 13,
    version: 51
  }
}
```

Notice that the new generation starts its own version sequence.

I would retain the previous generation and version as recovery metadata for diagnostics.

The recovered deadline should be recalculated or validated according to the application's clock policy. Do not blindly trust an old absolute deadline if the device clock may have changed.

## **6. What if Tab A crashes before recovery finishes?**

This exposes an unavoidable limitation.

**Recovery source availability**

**Tab A still open**

Recoverable candidate

Its in-memory snapshot can be used, subject to validation.

**Tab A crashes, backend backup exists**

Recoverable

Retrieve the last durable server-side state.

**All tabs close, no backup exists**

Not guaranteed

The original timer state may be permanently lost.

This is why important state should not exist only in browser memory and IndexedDB.

For a normal Pomodoro timer, asking the user whether to resume or restart may be acceptable.

For critical workflows, a backend must retain authoritative state.

## **7. How do we prevent stale BroadcastChannel messages?**

Every message should include the generation ID:

```javascript
{
  type: "TIMER_STATE",

  generationId: "generation-abc",

  epoch: 13,
  version: 51,

  commitId: "commit-xyz"
}
```

After recovery establishes generation G2:

```javascript
function validateMessage(message, currentState) {
  if (
    message.generationId !== currentState.generationId
  ) {
    return false;
  }

  if (message.epoch < currentState.epoch) {
    return false;
  }

  if (
    message.epoch === currentState.epoch &&
    message.version <= currentState.version
  ) {
    return false;
  }

  return true;
}
```

Messages from G1 are rejected during normal G2 operation.

During recovery, they can be evaluated as candidate snapshots, but they must not bypass recovery validation.

## **8. Browser lifecycle and storage events**

I would use several browser APIs to detect and respond to storage changes.

| API                | Purpose                                              |
| ------------------ | ---------------------------------------------------- |
| `storage` event    | Detect changes to localStorage from another document |
| `visibilitychange` | Reconcile when a tab becomes visible                 |
| `pageshow`         | Recover when a page is restored                      |
| `BroadcastChannel` | Exchange recovery requests and responses             |
| IndexedDB          | Read and persist timer state                         |
| Web Locks          | Coordinate recovery ownership                        |

One important detail: the `storage` event does not fire for IndexedDB deletion. It is not a universal storage-deletion notification.

Also, IndexedDB may become unavailable because of quota problems, permission changes, or browser restrictions. A failed read does not necessarily mean the database was deleted.

I would distinguish:

- Missing timer record.
- Database unavailable.
- Database deleted or recreated.
- Storage access denied.
- Corrupted or invalid persisted state.

These conditions require different recovery behavior.

## **9. Recommended production architecture**

**Backend timer authority (optional for ordinary Pomodoro)**

Durable recovery source across browser storage loss

**IndexedDB**

Local persisted snapshot and generation

**Recovery coordinator**

Validate snapshot · Establish generation · Fence old state

**BroadcastChannel**

Notify tabs of recovered authoritative state

**Tab A**

Synced

**Tab B**

Synced

**Tab C**

Synced

## **10. Interview-ready answer**

"I would treat complete storage deletion as a recovery event rather than assuming that an empty database represents a new timer.

I would maintain a storage generation ID, timer ID, epoch, and version. If IndexedDB is missing, the new tab enters recovery mode and requests a snapshot from surviving tabs or a backend recovery service.

The candidate snapshot must be validated before it becomes authoritative. I would establish a new generation, fence off messages from the old generation, and synchronize all tabs to the recovered state.

If all tabs close and no external backup exists, browser-only recovery cannot guarantee restoration of the original timer. Therefore, for a critical application, I would maintain server-side durable state. For a Pomodoro application, I could offer a safe resume-or-restart experience.

The important distinction is that missing state is not proof of a fresh installation, and an in-memory snapshot is a recovery candidate, not automatically a durable source of truth."

## **Next challenge: User opens the same timer on two devices**

**Scenario:**

Your timer now supports cloud synchronization.

1. Laptop A starts a 25-minute session.
2. Mobile B opens the same timer.
3. Both devices have local IndexedDB copies.
4. Laptop A goes offline.
5. Mobile B pauses the timer and commits the change to the backend.
6. Laptop A is still running its old local countdown.
7. Laptop A reconnects and attempts to publish its old state.
8. Both devices now have different timer states.

**Question:** How would you design conflict-free synchronization across devices?

Consider server authority, optimistic concurrency, offline writes, idempotency keys, conflict detection, and whether an offline device can overwrite a newer cloud state.

# **Senior-level solution: Conflict-free timer synchronization across devices**

I would use a **server-authoritative architecture with optimistic concurrency control, versioned state, and idempotent commands**.

The most important principle is:

> An offline device can display and calculate a local timer, but it cannot overwrite a newer server state without passing concurrency validation.

In this scenario, Mobile B pauses the timer while Laptop A is offline. When Laptop A reconnects, its old state must not overwrite Mobile B's committed pause.

## **1. Make the backend the single source of truth**

Previously, IndexedDB was the authoritative source within one browser.

Now that multiple devices are involved, the backend must become authoritative.

Architecture:

**Laptop A**

IndexedDB cache

**Mobile B**

IndexedDB cache

**Backend Timer Service**

Validation · Version control · Conflict resolution

**Database**

Authoritative timer state

Each device maintains a local copy for fast rendering and offline access, but only the backend accepts authoritative state changes.

## **2. Store a versioned timer state**

Example database document:

```javascript
{
  timerId: "timer-123",
  userId: "user-456",

  mode: "session",
  isRunning: true,

  deadline: "2026-12-27T12:25:00.000Z",

  version: 10,

  updatedBy: "laptop-A",
  updatedAt: "2026-12-27T12:00:00.000Z"
}
```

Every successful mutation increments the version.

The client must send the version it originally read.

## **3. Understand the conflict in this scenario**

Initial state:

```plaintext
Laptop A:
Version 10
Running
Remaining: 15 minutes
```

Mobile B also has version 10.

Mobile B pauses the timer:

```plaintext
Mobile B → Backend

Expected version: 10
Operation: PAUSE
```

The backend accepts the operation:

```plaintext
Version 11
Paused
Remaining: 15 minutes
```

Laptop A remains offline with version 10.

When it reconnects, it attempts to publish its old running state.

```plaintext
Laptop A → Backend

Expected version: 10
Operation: UPDATE_TIMER
```

The backend sees version 11.

Conflict detected

The backend rejects the stale write.

## **4. Implement optimistic concurrency control**

I would use a conditional database update.

Example using MongoDB:

```javascript
async function pauseTimer(timerId, expectedVersion) {
  const result = await Timer.findOneAndUpdate(
    {
      timerId,
      version: expectedVersion,
      isRunning: true
    },
    {
      $set: {
        isRunning: false,
        remainingMs: 15 * 60 * 1000
      },
      $inc: {
        version: 1
      }
    },
    {
      new: true
    }
  );

  if (!result) {
    throw new Error("VERSION_CONFLICT");
  }

  return result;
}
```

This is illustrative; production code should calculate remaining time from the authoritative deadline rather than hardcoding 15 minutes.

The important part is:

```javascript
{
  timerId,
  version: expectedVersion
}
```

The database update succeeds only if the expected version still matches.

The update and version increment happen atomically.

For a REST API, I would also consider using HTTP ETags:

```http
PATCH /api/timers/timer-123
If-Match: "10"
```

If the version has changed, return:

```http
412 Precondition Failed
```

Alternatively, an application-level version conflict can return `409 Conflict`.

## **5. Add idempotency keys**

Another problem occurs when a device sends a pause request but times out before receiving the response.

The client retries.

Without idempotency, the backend might execute the operation twice.

I would attach a unique command ID:

```javascript
{
  commandId: "cmd-abc123",
  timerId: "timer-123",
  operation: "PAUSE",
  expectedVersion: 10,
  deviceId: "mobile-B"
}
```

The backend stores the command ID with its result.

```plaintext
First request:
Command ID: cmd-abc123
Result: Version 11

Retry:
Command ID: cmd-abc123
Result: Return original result
```

Use a unique database constraint on the appropriate command scope, for example:

```plaintext
(timerId, commandId)
```

The command record and timer update should be committed atomically.

A repeated command ID with a different payload must be rejected rather than treated as a valid retry.

## **6. What should Laptop A do after reconnecting?**

It must not blindly retry its old local state.

I would implement this reconciliation process:

```plaintext
Laptop reconnects
       |
       v
Fetch latest server state
       |
       v
Compare local and server versions
       |
       v
Is local version older?
       |
    Yes
       |
       v
Discard stale pending state updates
       |
       v
Apply server snapshot
       |
       v
Resume rendering from authoritative state
```

Example:

```javascript
async function reconcileTimer(timerId) {
  const serverState = await api.getTimer(timerId);

  const localState = await getLocalTimer(timerId);

  if (localState.version < serverState.version) {
    await saveLocalTimer(serverState);
    return serverState;
  }

  if (localState.version === serverState.version) {
    return serverState;
  }

  // A higher local version is not automatically authoritative.
  // Investigate its pending commands and recover against server state.
  return reconcilePendingCommands(localState, serverState);
}
```

A local version greater than the server version does not automatically mean the local state should win. It may represent provisional offline work.

## **7. How should offline operations work?**

I would distinguish between local display and offline commands.

| Operation                    | Offline behavior           |
| ---------------------------- | -------------------------- |
| Display countdown            | Allowed                    |
| View last synchronized state | Allowed                    |
| Pause locally                | Can be provisional         |
| Reset locally                | Can be provisional         |
| Publish authoritative update | Requires server validation |
| Resolve conflicting commands | Backend decides            |

For a Pomodoro application, I might allow users to pause locally while offline.

However, I would mark that operation as pending synchronization.

Example:

```javascript
{
  commandId: "cmd-offline-001",
  operation: "PAUSE",
  expectedVersion: 10,
  status: "PENDING",
  createdAt: "2026-12-27T12:10:00.000Z"
}
```

When the device reconnects, it submits the command.

If the server has already advanced to version 11, the command enters conflict resolution instead of automatically overwriting version 11.

## **8. Should the backend automatically merge the conflict?**

Not always.

Consider these commands:

| Laptop A             | Mobile B | Suggested behavior                                                                         |
| -------------------- | -------- | ------------------------------------------------------------------------------------------ |
| Old running snapshot | Pause    | Reject stale snapshot                                                                      |
| Pause                | Pause    | Idempotently acknowledge equivalent intent where safe                                      |
| Reset                | Pause    | Conflict; require explicit policy                                                          |
| Change duration      | Reset    | Conflict; apply documented command ordering                                                |
| Start                | Pause    | Conflict; latest accepted server command wins only if product semantics define that policy |

For timer controls, I prefer **command-based synchronization** rather than sending complete state snapshots.

Instead of:

```javascript
{
  isRunning: true,
  deadline: "..."
}
```

Send:

```javascript
{
  operation: "PAUSE",
  expectedVersion: 10
}
```

The backend interprets the command against the current state.

This avoids clients overwriting fields they do not own or do not understand.

## **9. Server-side timer calculation**

There is another important detail.

If Mobile B pauses a running timer, the backend should calculate the remaining time using its authoritative time source.

Conceptually:

```javascript
const remainingMs = Math.max(
  0,
  timer.deadline.getTime() - serverNow.getTime()
);
```

Then it commits:

```javascript
{
  isRunning: false,
  remainingMs,
  deadline: null,
  version: timer.version + 1
}
```

When resuming:

```javascript
{
  isRunning: true,
  deadline: serverNow + remainingMs,
  version: timer.version + 1
}
```

The server clock determines the timer's real-time progression. Client clocks are used for rendering, not for deciding which device's state is authoritative.

## **10. Complete synchronization protocol**

**Client command**

Command ID + expected version + operation

**Backend validation**

Authentication · Ownership · Idempotency · Version

**Valid**

Atomic update and version increment

**Conflict**

Return current authoritative state

**Realtime notification**

WebSocket or server-sent event

**Laptop A**

**Mobile B**

Realtime messages are notifications, not proof of a successful write. A disconnected device must fetch the latest state when reconnecting.

## **11. Interview-ready answer**

"I would make the backend the single source of truth because IndexedDB cannot coordinate state across different devices.

Each timer state would have a monotonically increasing version. Every client mutation would send an expected version, and the backend would use an atomic conditional update to prevent stale writes.

I would also use idempotency keys so network retries cannot execute the same command twice.

Offline devices could continue displaying their local countdown and optionally queue provisional commands. But on reconnection, they must fetch the latest server state and submit pending commands through conflict validation. They must never blindly publish an old timer snapshot.

I would prefer sending commands such as PAUSE, RESUME, and RESET rather than complete state snapshots. The backend would calculate deadlines using server time, commit the new version, and notify other devices through WebSockets or server-sent events.

This gives us cross-device consistency, safe offline behavior, and protection against stale updates."

# **Next challenge: Concurrent commands from two devices**

**Scenario:**

Both devices are online and synchronized at version 20.

1. Laptop A sends `PAUSE` with expected version 20.
2. Mobile B sends `RESET` with expected version 20.
3. Both requests reach the backend almost simultaneously.
4. The database accepts Laptop A's pause and creates version 21.
5. Mobile B receives a version conflict.
6. Mobile B automatically retries RESET using version 21.
7. The timer is now reset, even though the user may have intended to pause it.

**Question:** How would you design command conflict handling so that automatic retries do not silently change user intent?

Consider command semantics, idempotency, optimistic concurrency, conflict policies, user intent, and whether certain commands can be safely retried.
