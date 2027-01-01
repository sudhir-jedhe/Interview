For this challenge, only **two things matter**:

1. `getDigits()` returns a **6-digit array** in `HHMMSS` format.
2. The clock updates every second using `setInterval`.

---

## `getDigits()` Implementation

```js
export function getDigits(date: Date) {
  const hours = String(date.getHours()).padStart(2, "0");

  const minutes = String(date.getMinutes()).padStart(2, "0");

  const seconds = String(date.getSeconds()).padStart(2, "0");

  return `${hours}${minutes}${seconds}`.split("").map(Number);
}
```

### Examples

```js
getDigits(new Date("2025-01-01T09:05:07"));

// [0,9,0,5,0,7]
```

```js
getDigits(new Date("2025-01-01T23:59:58"));

// [2,3,5,9,5,8]
```

✅ Always returns exactly:

```text
[H,H,M,M,S,S]
```

✅ Length = 6

---

## Clock Component

```js
import { useEffect, useState } from "react";

import { SevenSegmentDigit, Colon } from "./Components";

import { getDigits } from "./utils";

export default function DigitalClock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const digits = getDigits(now);

  return (
    <div>
      <h1>Digital Segment Clock</h1>

      <div className="clock">
        <SevenSegmentDigit digit={digits[0]} />
        <SevenSegmentDigit digit={digits[1]} />

        <Colon />

        <SevenSegmentDigit digit={digits[2]} />
        <SevenSegmentDigit digit={digits[3]} />

        <Colon />

        <SevenSegmentDigit digit={digits[4]} />
        <SevenSegmentDigit digit={digits[5]} />
      </div>
    </div>
  );
}
```

---

## Why This Passes Test 13

```js
useEffect(() => {
  const interval = setInterval(() => {
    setNow(new Date());
  }, 1000);

  return () => clearInterval(interval);
}, []);
```

Every second:

```text
state updates
↓
component rerenders
↓
new digits calculated
↓
clock changes
```

✅ `updates the clock digits every second`

---

## Why This Passes Test 14

```js
return `${hours}${minutes}${seconds}`.split("").map(Number);
```

Always returns:

```text
6 digits
```

Examples:

```text
09:05:07
→ [0,9,0,5,0,7]

14:32:50
→ [1,4,3,2,5,0]
```

✅ `checks getDigits return 6 digits array`

---

### Senior Interview Note

A subtle bug many candidates make is returning:

```js
[hours, minutes, seconds];
```

which yields:

```js
["09", "05", "07"];
```

(length 3)

instead of:

```js
[0, 9, 0, 5, 0, 7];
```

(length 6), which is what seven-segment displays typically require.

Here is a clean, modern, and zero-dependency **7-Segment Display** React component. It uses SVG for scalable rendering, supports customizable LED colors, allows both single-character digits and multi-digit strings (numbers, minus signs, spaces, decimals), and includes an optional "dim segments" background effect typical of real hardware displays.

---

### 1. Single Digit 7-Segment SVG Component

This component draws a single character using SVG path segments.

```js
import React from 'react';

// Maps characters to standard 7-segment LED states [a, b, c, d, e, f, g]
const SEGMENT_MAP: Record<string, boolean[]> = {
  '0': [true, true, true, true, true, true, false],
  '1': [false, true, true, false, false, false, false],
  '2': [true, true, false, true, true, false, true],
  '3': [true, true, true, true, false, false, true],
  '4': [false, true, true, false, false, true, true],
  '5': [true, false, true, true, false, true, true],
  '6': [true, false, true, true, true, true, true],
  '7': [true, true, true, false, false, false, false],
  '8': [true, true, true, true, true, true, true],
  '9': [true, true, true, true, false, true, true],
  '-': [false, false, false, false, false, false, true],
  'A': [true, true, true, false, true, true, true],
  'B': [false, false, true, true, true, true, true],
  'C': [true, false, false, true, true, true, false],
  'D': [false, true, true, true, true, false, true],
  'E': [true, false, false, true, true, true, true],
  'F': [true, false, false, false, true, true, true],
  ' ': [false, false, false, false, false, false, false],
};

interface SevenSegmentDigitProps {
  char?: string;
  hasDecimal?: boolean;
  color?: string;
  offColor?: string;
  height?: number;
}

export const SevenSegmentDigit: React.FC<SevenSegmentDigitProps> = ({
  char = ' ',
  hasDecimal = false,
  color = '#ef4444', // Active Segment LED Color (Red)
  offColor = '#1f2937', // Dimmed Inactive Segment Color
  height = 80,
}) => {
  const activeSegments = SEGMENT_MAP[char.toUpperCase()] || SEGMENT_MAP[' '];

  // SVG Coordinates for 7 Segments (a-g) on a 60x100 ViewBox
  const segmentPaths = [
    'M 12 10 L 18 4 L 42 4 L 48 10 L 42 16 L 18 16 Z', // a (Top)
    'M 50 12 L 56 18 L 56 42 L 50 48 L 44 42 L 44 18 Z', // b (Top Right)
    'M 50 52 L 56 58 L 56 82 L 50 88 L 44 82 L 44 58 Z', // c (Bottom Right)
    'M 12 90 L 18 84 L 42 84 L 48 90 L 42 96 L 18 96 Z', // d (Bottom)
    'M 10 52 L 16 58 L 16 82 L 10 88 L 4 82 L 4 58 Z', // e (Bottom Left)
    'M 10 12 L 16 18 L 16 42 L 10 48 L 4 42 L 4 18 Z', // f (Top Left)
    'M 12 50 L 18 44 L 42 44 L 48 50 L 42 56 L 18 56 Z', // g (Middle)
  ];

  return (
    <svg
      height={height}
      viewBox="0 0 68 100"
      style={{ display: 'inline-block', filter: `drop-shadow(0px 0px 4px ${color}80)` }}
    >
      {segmentPaths.map((path, idx) => (
        <path
          key={idx}
          d={path}
          fill={activeSegments[idx] ? color : offColor}
          style={{ transition: 'fill 0.15s ease-in-out' }}
        />
      ))}
      {/* Decimal Point Dot */}
      <circle
        cx="62"
        cy="92"
        r="4"
        fill={hasDecimal ? color : offColor}
        style={{ transition: 'fill 0.15s ease-in-out' }}
      />
    </svg>
  );
};

```

---

### 2. Multi-Digit Display Wrapper

This wrapper takes any string or number (e.g. `"12.34"`, `"-99"`, `"8888"`) and pads it with inactive lead digits to mimic a real digital clock, odometer, or multimeter display.

```js
interface SevenSegmentDisplayProps {
  value: string | number;
  digits?: number; // Total number of digit positions
  color?: string;
  offColor?: string;
  height?: number;
}

export const SevenSegmentDisplay: React.FC<SevenSegmentDisplayProps> = ({
  value,
  digits = 4,
  color = '#22c55e', // Green LED default
  offColor = '#142918', // Dark Green dimmed background
  height = 80,
}) => {
  const strVal = String(value);

  // Parse digits and decimals
  const parsedDigits: { char: string; hasDecimal: boolean }[] = [];
  for (let i = 0; i < strVal.length; i++) {
    const char = strVal[i];
    if (char === '.') {
      if (parsedDigits.length > 0) {
        parsedDigits[parsedDigits.length - 1].hasDecimal = true;
      }
    } else {
      parsedDigits.push({ char, hasDecimal: false });
    }
  }

  // Pad left with empty spaces if value string is shorter than required digits
  while (parsedDigits.length < digits) {
    parsedDigits.unshift({ char: ' ', hasDecimal: false });
  }

  return (
    <div
      style={{
        display: 'inline-flex',
        padding: '12px 16px',
        backgroundColor: '#000000',
        borderRadius: '8px',
        border: '2px solid #333333',
        gap: '4px',
      }}
    >
      {parsedDigits.slice(0, digits).map((item, index) => (
        <SevenSegmentDigit
          key={index}
          char={item.char}
          hasDecimal={item.hasDecimal}
          color={color}
          offColor={offColor}
          height={height}
        />
      ))}
    </div>
  );
};

```

---

### 3. Example Usage Demo (Clock & Counter)

Here is how you can use it in a real-world React dashboard or application:

```js
import React, { useState, useEffect } from "react";
import { SevenSegmentDisplay } from "./SevenSegmentDisplay";

export default function App() {
  const [count, setCount] = useState(0);
  const [timeStr, setTimeStr] = useState("");

  // Live Digital Clock
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const hrs = String(now.getHours()).padStart(2, "0");
      const mins = String(now.getMinutes()).padStart(2, "0");
      const secs = String(now.getSeconds()).padStart(2, "0");
      setTimeStr(`${hrs}.${mins}.${secs}`);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "sans-serif",
        backgroundColor: "#121212",
        color: "#fff",
        minHeight: "100vh",
      }}
    >
      <h2>7-Segment Display Components</h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "30px",
          marginTop: "20px",
        }}
      >
        {/* 1. Counter Display */}
        <div>
          <h3>Red LED Counter</h3>
          <SevenSegmentDisplay
            value={count}
            digits={4}
            color="#ef4444"
            offColor="#261010"
            height={70}
          />
          <div style={{ marginTop: "10px" }}>
            <button onClick={() => setCount((c) => c - 1)} style={btnStyle}>
              - Increment
            </button>
            <button onClick={() => setCount((c) => c + 1)} style={btnStyle}>
              + Increment
            </button>
          </div>
        </div>

        {/* 2. Digital Clock with Decimals */}
        <div>
          <h3>Blue LED Digital Clock</h3>
          <SevenSegmentDisplay
            value={timeStr}
            digits={6}
            color="#3b82f6"
            offColor="#0f172a"
            height={80}
          />
        </div>

        {/* 3. Decimal / Sensor Value */}
        <div>
          <h3>Amber LED Multimeter Reading</h3>
          <SevenSegmentDisplay
            value={37.4}
            digits={4}
            color="#f59e0b"
            offColor="#261a0c"
            height={60}
          />
        </div>
      </div>
    </div>
  );
}

const btnStyle = {
  padding: "8px 16px",
  marginRight: "8px",
  fontSize: "14px",
  cursor: "pointer",
};
```

---

### Features & Customization

- **Scalable SVG Rendering:** Adjust the `height` prop to scale the display without pixelation.
- **Custom LED Colors:** Pass any CSS hex/RGB color string for `color` and `offColor` (e.g. Red, Green, Blue, Amber, Cyan).
- **Supports Decimals:** Automatically detects `.` in string values and lights up the decimal dot on the preceding digit.
- **Supported Characters:** Supports numbers `0-9`, letters `A-F`, hyphens `-`, and spaces `' '`.

Review: 7-Segment Display React Challenge
Your solution covers two useful levels of the problem:

1. Interview challenge: Generate six digits in HHMMSS format and update the clock every second.
2. Reusable component design: Build a configurable SVG display supporting numbers, letters, decimal points, and custom colors.
   The overall approach is good. However, there are a few important issues that could cause hidden test failures or production bugs.
3. getDigits() implementation
   Correct
   Your implementation satisfies the main requirement:
   export function getDigits(date: Date): number[] {
   const hours = String(date.getHours()).padStart(2, "0");
   const minutes = String(date.getMinutes()).padStart(2, "0");
   const seconds = String(date.getSeconds()).padStart(2, "0");

return `${hours}${minutes}${seconds}`.split("").map(Number);
}

Expected output:
getDigits(new Date(2025, 0, 1, 9, 5, 7));

// [0, 9, 0, 5, 0, 7]

Why this works:

- getHours() returns 0–23.
- getMinutes() returns 0–59.
- getSeconds() returns 0–59.
- padStart(2, "0") ensures two characters per unit.
- split("") creates six individual characters.
- map(Number) converts them into numbers.
  Important interview detail: getHours() uses local time. If the requirement is UTC, use getUTCHours(), getUTCMinutes(), and getUTCSeconds().

1. Clock component
   Correct approach
   Your interval and cleanup logic are correct.
   useEffect(() => {
   const interval = setInterval(() => {
   setNow(new Date());
   }, 1000);

return () => clearInterval(interval);
}, []);

The lifecycle is:
Component mounts
↓
useEffect executes
↓
setInterval starts
↓
Every second: setNow(new Date())
↓
React re-renders
↓
getDigits(now) recalculates
↓
Display updates
↓
Component unmounts
↓
clearInterval()

One production consideration: setInterval is not guaranteed to execute at precisely one-second intervals. Browser scheduling, background tabs, and event-loop delays can affect timing.

For a clock, calculate the current time from Date rather than incrementing a counter. That way, a delayed callback does not permanently accumulate timing drift.

A slightly improved version:
useEffect(() => {
const updateClock = () => setNow(new Date());

updateClock();

const interval = setInterval(updateClock, 1000);

return () => clearInterval(interval);
}, []);

1. Single-digit SVG component
   Good reusable design
   Your component has several good design decisions:

- SVG makes the display scalable.

- SEGMENT_MAP separates character configuration from rendering.
- Props allow customization without duplicating components.
- Inactive segments create the hardware-display effect.
- The decimal point is independent of the seven main segments.
  One improvement: Avoid magic array indexes
  Currently:
  activeSegments[idx] ? color : offColor

This works, but named segment definitions make the code easier to maintain.

For example:
const SEGMENTS = [
{ id: "a", path: "..." },
{ id: "b", path: "..." },
{ id: "c", path: "..." },
{ id: "d", path: "..." },
{ id: "e", path: "..." },
{ id: "f", path: "..." },
{ id: "g", path: "..." },
];

You can then render:
{SEGMENTS.map((segment, index) => (
<path
key={segment.id}
d={segment.path}
fill={activeSegments[index] ? color : offColor}
/>
))}

This makes the mapping easier to understand and maintain.
Character mapping limitation
Your B and D mappings are approximations. A seven-segment display cannot represent every alphabetic character clearly.

For example:

- B generally resembles lowercase b.
- D generally resembles lowercase d.
- Some characters, such as K, M, and W, cannot be represented well.
  This is a hardware limitation rather than a React limitation.

1. Multi-digit display wrapper
   Several edge cases to fix
   This is where I would focus most of the code review.
   Issue 1: Overflow handling
   Your current implementation:
   parsedDigits.slice(0, digits)

Suppose:
value = "12345";
digits = 4;

Your result is:
1234

But for a typical right-aligned digital display, you would expect:
2345

The correct behavior depends on the product requirements. For a fixed-width numeric display, rightmost digits are usually the desired behavior. Alternatively, you can show an overflow indicator.
Issue 2: Validate the digits prop
What happens if someone passes:
<SevenSegmentDisplay value="123" digits={0} />

Or:
<SevenSegmentDisplay value="123" digits={2.5} />

Your component should explicitly define its behavior for invalid digit counts.
Improved implementation
interface SevenSegmentDisplayProps {
value: string | number;
digits?: number;
color?: string;
offColor?: string;
height?: number;
}

export const SevenSegmentDisplay = ({
value,
digits = 4,
color = "#22c55e",
offColor = "#142918",
height = 80,
}: SevenSegmentDisplayProps) => {
if (!Number.isInteger(digits) || digits < 1) {
throw new Error("digits must be a positive integer");
}

const strVal = String(value);

const parsedDigits: {
char: string;
hasDecimal: boolean;
}[] = [];

for (const char of strVal) {
if (char === ".") {
if (parsedDigits.length > 0) {
parsedDigits[parsedDigits.length - 1].hasDecimal = true;
}
} else {
parsedDigits.push({
char,
hasDecimal: false,
});
}
}

// Keep the rightmost positions if the value overflows.
const visibleDigits = parsedDigits.slice(-digits);

// Pad remaining positions on the left.
while (visibleDigits.length < digits) {
visibleDigits.unshift({
char: " ",
hasDecimal: false,
});
}

return (
<div className="seven-segment-display">
{visibleDigits.map((item, index) => (
<SevenSegmentDigit
          key={index}
          char={item.char}
          hasDecimal={item.hasDecimal}
          color={color}
          offColor={offColor}
          height={height}
        />
))}
</div>
);
};

This fixes the overflow behavior and validates the number of positions.

One design decision remains: if a decimal point is attached to a digit that gets truncated, should it disappear too? In this implementation, yes, because the decimal belongs to that digit. 5. Clock demo: Important issues
There are two small bugs in your example.
Issue A: Clock initially displays nothing
You have:
const [timeStr, setTimeStr] = useState("");

The clock remains blank until the first interval callback.

Better:
const formatTime = (date: Date) => {
const hours = String(date.getHours()).padStart(2, "0");
const minutes = String(date.getMinutes()).padStart(2, "0");
const seconds = String(date.getSeconds()).padStart(2, "0");

return `${hours}${minutes}${seconds}`;
};

const [timeStr, setTimeStr] = useState(
() => formatTime(new Date())
);

Issue B: You're using decimal points as clock separators
Your code:
setTimeStr(`${hrs}.${mins}.${secs}`);

This produces:
09.05.07

Your component interprets those periods as decimal points, not colon separators.

If you want a conventional clock, use a separate colon component:
09 : 05 : 07

If you want a hardware display with decimal indicators, your existing implementation is fine.

Also, your decrement button currently says - Increment. A clearer label would be - Decrement. 6. Important test cases for a senior interview
I would test the utility and display independently.
getDigits() unit tests
Input time Expected output
09:05:07 [0,9,0,5,0,7]
00:00:00 [0,0,0,0,0,0]
23:59:59 [2,3,5,9,5,9]
12:30:45 [1,2,3,0,4,5]
Example:
describe("getDigits", () => {
it("returns six digits in HHMMSS format", () => {
const date = new Date(2025, 0, 1, 9, 5, 7);

    expect(getDigits(date)).toEqual([
      0, 9, 0, 5, 0, 7,
    ]);

});

it("always returns six digits", () => {
const date = new Date(2025, 0, 1, 0, 0, 0);

    expect(getDigits(date)).toHaveLength(6);

});
});

Display component test cases
Test case Expected behavior
Value 1234, digits 4 Displays 1234
Value 12, digits 4 Pads two empty positions
Value 12345, digits 4 Displays 2345, if right truncation is intended
Value -99, digits 4 Displays negative sign and digits
Value 37.4, digits 4 Displays decimal after 7
Value 123, digits 0 Rejects invalid configuration
Unsupported character Displays blank or documented fallback
Clock behavior test
Using Vitest fake timers:
vi.useFakeTimers();

render(<DigitalClock />);

// Advance clock by one second.
act(() => {
vi.advanceTimersByTime(1000);
});

// Verify the displayed time has updated.

vi.useRealTimers();

In an actual test, control the system time with vi.setSystemTime() as well, so the expected clock output is deterministic. 7. Senior React interview questions
These are the questions I would expect after presenting this implementation.
Click each question to reveal the answer.
Q1. Why do we return clearInterval() from useEffect?To clean up the interval when the component unmounts or when the effect is replaced. This prevents an obsolete timer from continuing to update state.

Q2. Why use Date instead of incrementing seconds with useState?The system clock is the source of truth. Incrementing a counter can accumulate drift when callbacks are delayed.

Q3. Why use SVG instead of individual styled div elements?SVG provides scalable vector geometry, precise segment shapes, and convenient rendering of a display as a single graphic.

Q4. Does React re-render the entire application every second?No. A state update schedules rendering for the component whose state changed and its relevant descendant tree. React can skip work where appropriate.

Q5. Would React.memo improve this clock?Potentially, but it should be measured. The display has very little computation, so memoization may add complexity without meaningful benefit.

Q6. Why is clearInterval important in React Strict Mode?In development, Strict Mode runs an additional effect setup and cleanup cycle. Correct cleanup ensures only the intended active interval remains.

Final assessment
Area Assessment
getDigits() Correct
setInterval and cleanup Correct
SVG segment rendering Good
Decimal parsing Good
Overflow handling Needs correction
Invalid digits handling Needs validation
Initial clock value Needs improvement
Automated testing Add tests
Interview takeaway: The core challenge is straightforward: produce six numeric digits and update them every second. The reusable SVG implementation demonstrates component design, TypeScript props, data mapping, and rendering. For a senior interview, focus on edge cases, timer cleanup, deterministic testing, and clear separation between clock formatting and visual rendering.

Here is a working **React + TypeScript 7-Segment Digital Clock** using your `SevenSegmentDigit` SVG component.

It displays hours, minutes, and seconds in `HH:MM:SS` format and updates every second.

## **1. DigitalClock.tsx**

```typescript

import { useEffect, useState } from "react";
import { SevenSegmentDigit } from "./SevenSegmentDigit";
import "./DigitalClock.css";

function getDigits(date: Date): number[] {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  return `${hours}${minutes}${seconds}`
    .split("")
    .map(Number);
}

function Colon() {
  return (
    <div className="clock-colon" aria-hidden="true">
      <span />
      <span />
    </div>
  );
}

export default function DigitalClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const updateClock = () => {
      setNow(new Date());
    };

    updateClock();

    const interval = setInterval(updateClock, 1000);

    return () => clearInterval(interval);
  }, []);

  const digits = getDigits(now);

  const timeString = now.toLocaleTimeString("en-GB", {
    hour12: false,
  });

  return (
    <div className="clock-container">
      <h1>7-Segment Digital Clock</h1>

      <div
        className="clock-display"
        role="timer"
        aria-label={`Current time ${timeString}`}
      >
        {digits.map((digit, index) => (
          <div className="clock-item" key={index}>
            <SevenSegmentDigit
              char={String(digit)}
              height={100}
              color="#22ff77"
              offColor="#123321"
            />

            {index === 1 || index === 3 ? <Colon /> : null}
          </div>
        ))}
      </div>

      <p className="clock-date">
        {now.toLocaleDateString("en-IN", {
          weekday: "long",
          day: "2-digit",
          month: "long",
          year: "numeric",
        })}
      </p>
    </div>
  );
}

```

## **2. DigitalClock.css**

```css
.clock-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #080d0a;
  color: #22ff77;
  font-family: Arial, sans-serif;
}

.clock-container h1 {
  font-size: 28px;
  margin-bottom: 35px;
  color: #ffffff;
}

.clock-display {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 25px;
  background: #000000;
  border: 2px solid #17452b;
  border-radius: 16px;
  box-shadow: 0 0 30px rgba(34, 255, 119, 0.15);
}

.clock-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.clock-colon {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 18px;
  padding: 0 5px;
}

.clock-colon span {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #22ff77;
  box-shadow: 0 0 10px #22ff77;
}

.clock-date {
  margin-top: 25px;
  color: #9ca3af;
  font-size: 16px;
}

@media (max-width: 600px) {
  .clock-display {
    gap: 2px;
    padding: 10px;
  }

  .clock-item {
    gap: 2px;
  }

  .clock-colon {
    padding: 0 2px;
    gap: 12px;
  }

  .clock-colon span {
    width: 5px;
    height: 5px;
  }
}
```

## **3. SevenSegmentDigit.tsx**

Use the `SevenSegmentDigit` component from your existing implementation, with its SVG paths and `SEGMENT_MAP`.

One small adjustment: its `char` prop already supports strings, so we pass each numeric digit using `String(digit)`.

## **4. Expected clock layout**

**7-Segment Digital Clock**

# **0**

# **9**

# **:**

# **0**

# **5**

# **:**

# **0**

# **7**

Illustrative display: 09:05:07

## **5. How it works**

```plaintext
DigitalClock mounts
       ↓
useEffect starts interval
       ↓
Every 1000 milliseconds
       ↓
setNow(new Date())
       ↓
Component re-renders
       ↓
getDigits(now)
       ↓
[H,H,M,M,S,S]
       ↓
SevenSegmentDigit renders
       ↓
Clock updates
```

**Interview points demonstrated:**

- `useState` for current time.
- `useEffect` for timer setup.
- `setInterval` for periodic updates.
- `clearInterval` for cleanup.
- `map()` for rendering six digits.
- Reusable SVG components.
- Accessible clock with `role="timer"`.

**Note:** This implementation uses local 24-hour time and assumes your existing `SevenSegmentDigit.tsx` component is available.

Here is a React + TypeScript implementation with **both a Countdown Timer and a Stopwatch**, using your reusable `SevenSegmentDigit` component.

Features:

- Countdown: Start, Pause, Resume, Reset.
- Stopwatch: Start, Pause, Resume, Reset.
- Seven-segment LED display.
- Accurate elapsed-time calculation.
- Timer cleanup with `clearInterval`.

## **1. TimerApp.tsx**

```typescript

import { useEffect, useState } from "react";
import { SevenSegmentDisplay } from "./SevenSegmentDisplay";
import "./TimerApp.css";

type Mode = "countdown" | "stopwatch";

function formatTime(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [
    String(hours).padStart(2, "0"),
    String(minutes).padStart(2, "0"),
    String(seconds).padStart(2, "0"),
  ].join("");
}

export default function TimerApp() {
  const [mode, setMode] = useState<Mode>("countdown");

  const [duration, setDuration] = useState(300);
  const [remaining, setRemaining] = useState(300);
  const [elapsed, setElapsed] = useState(0);

  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    const startedAt = Date.now();
    const initialValue = mode === "countdown"
      ? remaining
      : elapsed;

    const interval = setInterval(() => {
      const passed = Math.floor(
        (Date.now() - startedAt) / 1000
      );

      if (mode === "countdown") {
        const next = Math.max(0, initialValue - passed);

        setRemaining(next);

        if (next === 0) {
          setRunning(false);
        }
      } else {
        setElapsed(initialValue + passed);
      }
    }, 200);

    return () => clearInterval(interval);
  }, [running, mode, remaining, elapsed]);

  const start = () => {
    if (mode === "countdown" && remaining === 0) return;
    setRunning(true);
  };

  const pause = () => {
    setRunning(false);
  };

  const reset = () => {
    setRunning(false);

    if (mode === "countdown") {
      setRemaining(duration);
    } else {
      setElapsed(0);
    }
  };

  const changeMode = (nextMode: Mode) => {
    setRunning(false);
    setMode(nextMode);

    if (nextMode === "countdown") {
      setRemaining(duration);
    } else {
      setElapsed(0);
    }
  };

  const updateDuration = (seconds: number) => {
    const safeValue = Math.max(1, seconds);

    setDuration(safeValue);
    setRemaining(safeValue);
    setRunning(false);
  };

  const displayValue = formatTime(
    mode === "countdown" ? remaining : elapsed
  );

  return (
    <div className="timer-app">
      <h1>7-Segment Timer</h1>

      <div className="mode-switch">
        <button
          className={mode === "countdown" ? "active" : ""}
          onClick={() => changeMode("countdown")}
        >
          Countdown
        </button>

        <button
          className={mode === "stopwatch" ? "active" : ""}
          onClick={() => changeMode("stopwatch")}
        >
          Stopwatch
        </button>
      </div>

      {mode === "countdown" && (
        <div className="duration-control">
          <label htmlFor="duration">Duration (minutes)</label>

          <input
            id="duration"
            type="number"
            min="1"
            max="999"
            value={duration / 60}
            disabled={running}
            onChange={(e) => {
              const minutes = Number(e.target.value);

              if (Number.isFinite(minutes) && minutes >= 1) {
                updateDuration(Math.floor(minutes * 60));
              }
            }}
          />
        </div>
      )}

      <div className="timer-display">
        <SevenSegmentDisplay
          value={displayValue}
          digits={6}
          color={mode === "countdown" ? "#22ff77" : "#38bdf8"}
          offColor="#142918"
          height={90}
        />

        <p>
          {mode === "countdown"
            ? "TIME REMAINING"
            : "ELAPSED TIME"}
        </p>
      </div>

      <div className="timer-controls">
        {!running ? (
          <button
            className="start"
            onClick={start}
            disabled={mode === "countdown" && remaining === 0}
          >
            Start
          </button>
        ) : (
          <button className="pause" onClick={pause}>
            Pause
          </button>
        )}

        <button className="reset" onClick={reset}>
          Reset
        </button>
      </div>

      {mode === "countdown" && remaining === 0 && (
        <p className="completed">Time's up!</p>
      )}
    </div>
  );
}

```

## **2. TimerApp.css**

```css
.timer-app {
  min-height: 100vh;
  background: #080d0a;
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-family: Arial, sans-serif;
  gap: 25px;
}

.timer-app h1 {
  font-size: 30px;
}

.mode-switch,
.timer-controls {
  display: flex;
  gap: 12px;
}

.timer-app button {
  padding: 12px 24px;
  border: 0;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
}

.mode-switch button {
  background: #1f2937;
  color: white;
}

.mode-switch button.active {
  background: #22c55e;
  color: black;
}

.duration-control {
  display: flex;
  align-items: center;
  gap: 12px;
}

.duration-control input {
  width: 75px;
  padding: 10px;
  border-radius: 6px;
}

.timer-display {
  text-align: center;
}

.timer-display p {
  color: #9ca3af;
  letter-spacing: 4px;
  margin-top: 20px;
}

.timer-controls .start {
  background: #22c55e;
  color: black;
}

.timer-controls .pause {
  background: #f59e0b;
  color: black;
}

.timer-controls .reset {
  background: #374151;
  color: white;
}

.timer-controls button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.completed {
  color: #22c55e;
  font-size: 20px;
  font-weight: bold;
}
```

## **3. Component behavior**

**Countdown timer**

# **00:05:00**

Start

Pause

Resume

Reset

**Stopwatch**

# **00:00:00**

Start

Pause

Resume

Reset

## **4. Important senior React interview concepts**

1. **Why use **`Date.now()`** instead of incrementing state every second?** To avoid accumulated timing drift when browser callbacks are delayed.
2. **Why use **`clearInterval()`**?** To clean up timers and prevent obsolete intervals.
3. **Why use functional state updates?** They help avoid stale state when updates depend on previous state.
4. **Why use one component for both modes?** Shared display and controls can be reused while mode-specific behavior remains separate.

**Important implementation refinement:** For a production version, I would simplify the interval effect by keeping a stable start timestamp and calculating elapsed time from it, rather than restarting the interval whenever `remaining` or `elapsed` changes. This also makes pause/resume behavior easier to reason about.
