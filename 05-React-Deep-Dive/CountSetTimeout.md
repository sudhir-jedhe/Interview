***CountSetTimeout.md***

```js
import React, { useEffect, useState, useRef } from "react";

//setTimeout
const CountSetTimeout = (props) => {
  const intervalRef = useRef();
  const countRef = useRef();

  // label of counter
  // number to increment to
  // duration of count in seconds
  const { number, duration } = props;

  // number displayed by component
  const [count, setCount] = useState("0");

  // calc time taken for computation
  const [timeTaken, setTimeTaken] = useState(Date.now());

  useEffect(() => {
    let start = 0;
    // first three numbers from props
    const end = parseInt(number);
    // if zero, return
    if (start === end) return;

    // find duration per increment
    let totalMilSecDur = parseInt(duration);
    let incrementTime = (totalMilSecDur / end) * 1000;

    // timer increments start counter
    // then updates count
    // ends if start reaches end
    let counter = () => {
      intervalRef.current = setTimeout(() => {
        start += 1;

        //update using state
        setCount(String(start));

        //update using ref
        // countRef.current.innerHTML = start;
        counter();

        if (start === end) {
          clearTimeout(intervalRef.current);
          const diff = Date.now() - timeTaken;

          //uncomment this when using ref
          //   setCount(String(start));
          setTimeTaken(diff / 1000);
        }
      }, incrementTime);
    };

    //invoke
    counter();

    // dependency array
  }, [number, duration]);

  return (
    <>
      <span ref={countRef} className="Count">
        {count}
      </span>{" "}
      {"     "}
      {number === count && (
        <span>
          | Took : <b>{timeTaken}</b> seconds to complete
        </span>
      )}
    </>
  );
};

//setInterval
const CountSetInterval = (props) => {
  const intervalRef = useRef();
  const countRef = useRef();

  // label of counter
  // number to increment to
  // duration of count in seconds
  const { number, duration } = props;

  // number displayed by component
  const [count, setCount] = useState("0");

  // calc time taken for computation
  const [timeTaken, setTimeTaken] = useState(Date.now());

  useEffect(() => {
    let start = 0;
    // first three numbers from props
    const end = parseInt(number);
    // if zero, return
    if (start === end) return;

    // find duration per increment
    let totalMilSecDur = parseInt(duration);
    let incrementTime = (totalMilSecDur / end) * 1000;

    // timer increments start counter
    // then updates count
    // ends if start reaches end
    let timer = setInterval(() => {
      start += 1;

      //update uisng state
      setCount(String(start));

      //update using ref
      //   countRef.current.innerHTML = start;

      if (start === end) {
        clearInterval(timer);
        const diff = Date.now() - timeTaken;
        setTimeTaken(diff / 1000);

        //uncomment this when using ref
        // setCount(String(start));
      }
    }, incrementTime);

    // dependency array
  }, [number, duration]);

  return (
    <>
      <span ref={countRef} className="Count">
        {count}
      </span>{" "}
      {"     "}
      {number === count && (
        <span>
          | Took : <b>{timeTaken}</b> seconds to complete
        </span>
      )}
    </>
  );
};

//Animation
const countAnimate = (obj, initVal, lastVal, duration) => {
  let startTime = null;

  //get the current timestamp and assign it to the currentTime variable
  let currentTime = Date.now();

  //pass the current timestamp to the step function
  const step = (currentTime) => {
    //if the start time is null, assign the current time to startTime
    if (!startTime) {
      startTime = currentTime;
    }

    //calculate the value to be used in calculating the number to be displayed
    const progress = Math.min((currentTime - startTime) / duration, 1);

    //calculate what to be displayed using the value gotten above
    obj.innerHTML = Math.floor(progress * (lastVal - initVal) + initVal);

    //checking to make sure the counter does not exceed the last value (lastVal)
    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      window.cancelAnimationFrame(window.requestAnimationFrame(step));

      // add time diff
      const diff = currentTime - startTime;
      const elm = document.createElement("SPAN");
      elm.innerHTML = `  | Took : <b>${diff / 1000}</b> seconds to complete`;
      obj.appendChild(elm);
    }
  };

  //start animating
  window.requestAnimationFrame(step);
};

export { countAnimate, CountSetInterval, CountSetTimeout };

import React, { useState, useRef } from "react";
import {
  countAnimate,
  CountSetInterval,
  CountSetTimeout,
} from "./CountMethods";

const App = () => {
  const [inputValue, setInputValue] = useState(0);
  const [duration, setDuration] = useState(0);
  const [start, setStart] = useState(false);
  const countRef = useRef();

  const basicReset = () => {
    setStart(false);
    countRef.current.innerHTML = "0";
  };

  const inputChangeHandler = (e) => {
    const { value } = e.target;
    setInputValue(value);
    basicReset();
  };

  const durationChangeHandler = (e) => {
    const { value } = e.target;
    setDuration(value);
    basicReset();
  };

  const startHandler = () => {
    setStart(true);
    countAnimate(
      countRef.current,
      0,
      parseInt(inputValue),
      parseInt(duration) * 1000,
    );
  };

  const resetHandler = () => {
    window.location.reload();
  };

  return (
    <main style={{ width: "500px", margin: "50px auto" }}>
      <section className="input-area">
        <div>
          <div>
            <label>Number:</label>{" "}
            <input
              type="number"
              value={inputValue}
              onChange={inputChangeHandler}
            />
          </div>
          <div>
            <label>Duration:</label>{" "}
            <input
              type="number"
              value={duration}
              onChange={durationChangeHandler}
            />
          </div>
        </div>
        <br />
        <div>
          <button onClick={startHandler}>start</button>{" "}
          <button onClick={resetHandler}>reset</button>
        </div>
      </section>
      <br />
      <section className="result-area">
        <div>
          SetTimeout:{" "}
          {(start && (
            <CountSetTimeout
              label={"count"}
              number={inputValue}
              duration={parseInt(duration)}
            />
          )) ||
            0}
        </div>
        <div>
          SetInterval:{" "}
          {(start && (
            <CountSetInterval
              label={"count"}
              number={inputValue}
              duration={parseInt(duration)}
            />
          )) ||
            0}
        </div>
        <div>
          Animate: <span ref={countRef}>0</span>
        </div>
      </section>
    </main>
  );
};

export default App;
```

Your `CountSetTimeout.md` demonstrates three ways to implement an animated counter:

1. Recursive `setTimeout`
2. `setInterval`
3. `requestAnimationFrame`

This is a good senior React interview exercise because it tests timer management, React lifecycle, refs, DOM manipulation, animation timing, and performance.

However, your current implementation has several important bugs. The biggest ones are **missing timer cleanup, incorrect animation-frame cancellation, direct DOM manipulation, and unreliable completion-time calculation**.

# **1. Review of your implementation**

## **A.&#x20;**`CountSetTimeout`

Your recursive timeout approach is valid:

```javascript
let counter = () => {
  intervalRef.current = setTimeout(() => {
    start += 1;
    setCount(String(start));
    counter();
  }, incrementTime);
};
```

It schedules one timeout at a time.

**Problem 1: Missing cleanup**

Your effect doesn't return a cleanup function. If `number` or `duration` changes, or the component unmounts, the previous timeout can continue running.

Correct approach:

```javascript
useEffect(() => {
  let start = 0;
  const end = Number(number);

  if (end <= 0) {
    setCount("0");
    return;
  }

  const incrementTime = (Number(duration) * 1000) / end;

  let timeoutId;

  const counter = () => {
    timeoutId = setTimeout(() => {
      start += 1;
      setCount(String(start));

      if (start < end) {
        counter();
      }
    }, incrementTime);
  };

  counter();

  return () => {
    clearTimeout(timeoutId);
  };
}, [number, duration]);
```

**Problem 2: Missing input validation**

Consider:

- `number = 0`
- `number = -10`
- `number = "abc"`
- `duration = 0`
- `duration = "abc"`

Your original implementation can calculate invalid timer intervals or never reach its expected completion condition.

Validate inputs before starting the counter.

## **B.&#x20;**`CountSetInterval`

Your interval implementation also works conceptually:

```javascript
let timer = setInterval(() => {
  start += 1;
  setCount(String(start));

  if (start === end) {
    clearInterval(timer);
  }
}, incrementTime);
```

But it has the same missing cleanup problem.

A corrected effect:

```javascript
useEffect(() => {
  let start = 0;
  const end = Number(number);

  setCount("0");

  if (!Number.isInteger(end) || end <= 0) {
    return;
  }

  const incrementTime = (Number(duration) * 1000) / end;

  if (!Number.isFinite(incrementTime) || incrementTime <= 0) {
    return;
  }

  const timer = setInterval(() => {
    start += 1;
    setCount(String(start));

    if (start >= end) {
      clearInterval(timer);
    }
  }, incrementTime);

  return () => {
    clearInterval(timer);
  };
}, [number, duration]);
```

Notice that both timer implementations now clean up when dependencies change or the component unmounts.

## **C.&#x20;**`countAnimate`**&#x20;using&#x20;**`requestAnimationFrame`

This section has the most important problems.

### **Problem 1: Incorrect cancellation**

Your code:

```javascript
window.cancelAnimationFrame(
  window.requestAnimationFrame(step)
);
```

This schedules a new animation frame and immediately cancels that newly scheduled frame.

It does not cancel a previously scheduled animation frame.

The correct approach is to store the returned animation frame ID:

```javascript
let animationId;

animationId = requestAnimationFrame(step);

// Cleanup
cancelAnimationFrame(animationId);
```

### **Problem 2: Direct DOM manipulation**

```javascript
obj.innerHTML = Math.floor(...);
```

And:

```javascript
obj.appendChild(elm);
```

React should generally manage the DOM it renders.

Direct DOM manipulation can cause conflicts between React's virtual representation and the actual DOM.

For this counter, use React state to display the count and completion time.

### **Problem 3: Unused variable**

```javascript
let currentTime = Date.now();
```

This variable is never used.

Also, `requestAnimationFrame` supplies its own timestamp to the callback. Use that timestamp to calculate animation progress.

### **Problem 4: No animation cleanup**

If the component unmounts while the animation is running, your animation can continue executing.

Store the animation ID and cancel it during effect cleanup.

# **2. Recommended implementation using&#x20;**`requestAnimationFrame`

This version uses React state for rendering and properly cleans up the animation.

```javascript

import React, { useEffect, useState } from "react";

function CountAnimate({ number, duration, runId }) {
  const [count, setCount] = useState(0);
  const [timeTaken, setTimeTaken] = useState(null);

  useEffect(() => {
    const target = Number(number);
    const durationMs = Number(duration) * 1000;

    setCount(0);
    setTimeTaken(null);

    if (
      !Number.isInteger(target) ||
      target < 0 ||
      !Number.isFinite(durationMs) ||
      durationMs <= 0
    ) {
      return;
    }

    if (target === 0) {
      return;
    }

    let animationId;
    let startTime = null;

    const animate = (timestamp) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const elapsed = timestamp - startTime;

      const progress = Math.min(
        elapsed / durationMs,
        1
      );

      const currentCount = Math.floor(
        progress * target
      );

      setCount(currentCount);

      if (progress < 1) {
        animationId = requestAnimationFrame(animate);
      } else {
        setCount(target);
        setTimeTaken(elapsed / 1000);
      }
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [number, duration, runId]);

  return (
    <div>
      <h2>{count}</h2>

      {timeTaken !== null && (
        <p>
          Took: {timeTaken.toFixed(2)} seconds
        </p>
      )}
    </div>
  );
}

export default CountAnimate;

```

**Why this implementation is better:**

- Uses the browser's animation scheduling.
- Uses React state for displayed values.
- Cancels pending animation frames.
- Resets when the target, duration, or run ID changes.
- Handles invalid input.
- Does not manipulate React-managed DOM manually.

One performance consideration: this implementation updates React state on animation frames. That's reasonable for a small counter, but for many simultaneously animated elements, consider batching updates or using an animation library.

# **3. Problems in the parent&#x20;**`App`**&#x20;component**

There are also some architectural issues in your parent component.

### **Issue 1: Avoid&#x20;**`window.location.reload()`

Your reset function:

```javascript
const resetHandler = () => {
  window.location.reload();
};
```

This reloads the entire application.

Instead, reset React state:

```javascript
const resetHandler = () => {
  setStart(false);
  setInputValue(0);
  setDuration(0);
};
```

If you use an animation component, unmounting it will also trigger its cleanup.

### **Issue 2: Multiple Start clicks**

Your original code:

```javascript
const startHandler = () => {
  setStart(true);

  countAnimate(
    countRef.current,
    0,
    parseInt(inputValue),
    parseInt(duration) * 1000
  );
};
```

Every click creates another animation loop.

Use validation and prevent repeated starts while an animation is active.

### **Issue 3: Avoid direct DOM reset**

Your original code:

```javascript
countRef.current.innerHTML = "0";
```

Instead, reset the React state responsible for displaying the count.

### **Issue 4: Avoid parsing numbers unnecessarily**

You use:

```javascript
parseInt(duration)
```

This removes decimal precision.

For example:

```javascript
parseInt("2.5"); // 2
Number("2.5");   // 2.5
```

Use `Number()` when decimal durations are allowed.

# **4. Improved parent component**

This example uses the corrected `CountAnimate` component above.

```javascript

import React, { useState } from "react";
import CountAnimate from "./CountAnimate";

function App() {
  const [inputValue, setInputValue] = useState("100");
  const [duration, setDuration] = useState("5");
  const [runId, setRunId] = useState(null);
  const [error, setError] = useState("");

  const startHandler = () => {
    const target = Number(inputValue);
    const seconds = Number(duration);

    if (!Number.isInteger(target) || target < 0) {
      setError("Enter a valid non-negative integer.");
      return;
    }

    if (!Number.isFinite(seconds) || seconds <= 0) {
      setError("Duration must be greater than zero.");
      return;
    }

    setError("");
    setRunId((prev) => (prev ?? 0) + 1);
  };

  const resetHandler = () => {
    setRunId(null);
    setError("");
  };

  return (
    <main>
      <div>
        <label>
          Number:
          <input
            type="number"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              setRunId(null);
            }}
          />
        </label>

        <label>
          Duration (seconds):
          <input
            type="number"
            value={duration}
            onChange={(e) => {
              setDuration(e.target.value);
              setRunId(null);
            }}
          />
        </label>

        <button onClick={startHandler}>Start</button>
        <button onClick={resetHandler}>Reset</button>
      </div>

      {error && <p role="alert">{error}</p>}

      {runId !== null && (
        <CountAnimate
          key={runId}
          runId={runId}
          number={inputValue}
          duration={duration}
        />
      )}
    </main>
  );
}

export default App;

```

Here, changing `runId` gives each animation a new component identity. The previous animation is unmounted and its cleanup cancels its pending animation frame.

# **5.&#x20;**`setTimeout`**&#x20;vs&#x20;**`setInterval`**&#x20;vs&#x20;**`requestAnimationFrame`

**setTimeout**

Executes a callback once after a delay. Can be recursively scheduled.

**setInterval**

Repeatedly schedules a callback at a specified interval.

**requestAnimationFrame**

Schedules visual updates around the browser's next repaint.

| Requirement                     | Recommended approach                  |
| ------------------------------- | ------------------------------------- |
| Simple counter                  | `setInterval`                         |
| Recursive polling               | `setTimeout`                          |
| Animated number                 | `requestAnimationFrame`               |
| Smooth visual animation         | `requestAnimationFrame`               |
| API polling with variable delay | Recursive `setTimeout`                |
| Stop animation on unmount       | Cleanup with timer/frame cancellation |

**Important:** Neither `setInterval` nor `setTimeout` guarantees exact timing. Browser scheduling, background-tab throttling, and main-thread workload can delay callbacks.

# **6. Fifteen senior-level interview questions**

These are the additional scenarios I would prepare from this exercise.

**Senior interview practice**

0/15 reviewed

1.Why is requestAnimationFrame better for visual animations?

2.What happens when a browser tab becomes inactive?

3.Why should animation progress use timestamps instead of incrementing by one each frame?

4.Why is Date.now() less suitable than the animation callback timestamp?

5.What happens if duration is zero?

6.What happens if the target number changes while the counter is running?

7.Why should we avoid innerHTML in React?

8.How would you animate 1,000 counters?

9.Why can setInterval cause overlapping asynchronous API requests?

10.How do you calculate elapsed time accurately?

11.Why does the counter jump when a tab becomes active again?

12.How do you prevent duplicate animation loops?

13.How does React Strict Mode affect timer effects?

14.Can useRef update the counter without React re-rendering?

15.Would you use useMemo or useCallback to optimize this counter?

Show all answers

## **7. Final interview takeaway**

The most important distinction is:

- **setTimeout:** Execute once after a delay.
- **setInterval:** Execute repeatedly at an interval.
- **requestAnimationFrame:** Schedule visual work around browser repaint.
- **useRef:** Store timer and animation IDs without causing renders.
- **useEffect cleanup:** Cancel scheduled work when dependencies change or components unmount.
- **performance.now():** Measure elapsed time reliably.

One final senior-level point: for a counter animation, calculate the displayed value from elapsed time rather than assuming every timer callback executes exactly on schedule. This makes the animation much more resilient to browser delays.
