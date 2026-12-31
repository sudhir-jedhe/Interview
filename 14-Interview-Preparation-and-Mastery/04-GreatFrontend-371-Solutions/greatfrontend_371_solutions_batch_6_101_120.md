# GreatFrontEnd 371 Solutions — Batch 6 (Questions 101–120)

This file covers questions **101 to 120** with their title, question description, input/output examples, and JavaScript / React implementations.

---

## 101. useEffectOnce

**Meta:** Premium · JS functions · Easy

### Question Description
Implement a React hook that runs an effect callback only once when the component mounts (and runs its cleanup on unmount).

### Input / Output
* **Input:** `useEffectOnce(effect)`
* **Output:** `void`

### Solution (React)
```javascript
import { useEffect } from 'react';

export function useEffectOnce(effect) {
  useEffect(effect, []);
}
```

---

## 102. useEventListener

**Meta:** Premium · JS functions · Medium

### Question Description
Implement a React hook that subscribes to browser events on `window` or a target DOM element ref and safely cleans up on unmount.

### Input / Output
* **Input:** `useEventListener(eventName, handler, elementRef?)`
* **Output:** `void`

### Solution (React)
```javascript
import { useEffect, useRef } from 'react';

export function useEventListener(eventName, handler, elementRef) {
  const savedHandler = useRef(handler);

  useEffect(() => {
    savedHandler.current = handler;
  }, [handler]);

  useEffect(() => {
    const targetElement = elementRef?.current ?? window;
    if (!targetElement?.addEventListener) return;

    const eventListener = (event) => savedHandler.current(event);
    targetElement.addEventListener(eventName, eventListener);

    return () => {
      targetElement.removeEventListener(eventName, eventListener);
    };
  }, [eventName, elementRef]);
}
```

---

## 103. useFocus

**Meta:** Premium · JS functions · Easy

### Question Description
Implement a React hook that returns a ref and a helper function to programmatically focus the referenced DOM element.

### Input / Output
* **Input:** `useFocus()`
* **Output:** `[ref, setFocus]`

### Solution (React)
```javascript
import { useCallback, useRef } from 'react';

export function useFocus() {
  const ref = useRef(null);

  const setFocus = useCallback(() => {
    ref.current?.focus();
  }, []);

  return [ref, setFocus];
}
```

---

## 104. useHover

**Meta:** Premium · JS functions · Medium

### Question Description
Implement a React hook that tracks whether a DOM element is currently being hovered by the user's pointer.

### Input / Output
* **Input:** `useHover()`
* **Output:** `[ref, isHovered]`

### Solution (React)
```javascript
import { useEffect, useRef, useState } from 'react';

export function useHover() {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const handleEnter = () => setIsHovered(true);
    const handleLeave = () => setIsHovered(false);

    node.addEventListener('mouseenter', handleEnter);
    node.addEventListener('mouseleave', handleLeave);

    return () => {
      node.removeEventListener('mouseenter', handleEnter);
      node.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return [ref, isHovered];
}
```

---

## 105. useIdle

**Meta:** Premium · JS functions · Medium

### Question Description
Implement a React hook that detects user inactivity after a specified timeout period in milliseconds.

### Input / Output
* **Input:** `useIdle(ms = 60000)`
* **Output:** `boolean` (`true` if the user is idle)

### Solution (React)
```javascript
import { useEffect, useState } from 'react';

const EVENTS = ['mousemove', 'mousedown', 'resize', 'keydown', 'touchstart', 'wheel'];

export function useIdle(ms = 60000) {
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    let timeoutId;

    const handleTimeout = () => setIdle(true);

    const handleEvent = () => {
      setIdle(false);
      clearTimeout(timeoutId);
      timeoutId = setTimeout(handleTimeout, ms);
    };

    timeoutId = setTimeout(handleTimeout, ms);
    EVENTS.forEach((ev) => window.addEventListener(ev, handleEvent));

    return () => {
      clearTimeout(timeoutId);
      EVENTS.forEach((ev) => window.removeEventListener(ev, handleEvent));
    };
  }, [ms]);

  return idle;
}
```

---

## 106. useInputControl

**Meta:** Free · JS functions · Medium

### Question Description
Implement a React hook that manages a controlled input value while tracking its `dirty`, `touched`, and `different` state with `handleChange`, `handleBlur`, and `reset`.

### Input / Output
* **Input:** `useInputControl(initialValue = '')`
* **Output:** `{ value, dirty, touched, different, handleChange, handleBlur, reset }`

### Solution (React)
```javascript
import { useCallback, useState } from 'react';

export function useInputControl(initialValue = '') {
  const [value, setValue] = useState(initialValue);
  const [dirty, setDirty] = useState(false);
  const [touched, setTouched] = useState(false);

  const handleChange = useCallback((event) => {
    setValue(event.target.value);
    setDirty(true);
  }, []);

  const handleBlur = useCallback(() => {
    setTouched(true);
  }, []);

  const reset = useCallback(() => {
    setValue(initialValue);
    setDirty(false);
    setTouched(false);
  }, [initialValue]);

  const different = value !== initialValue;

  return { value, dirty, touched, different, handleChange, handleBlur, reset };
}
```

---

## 107. useInterval

**Meta:** Premium · JS functions · Medium

### Question Description
Implement a React hook that creates an interval invoking a callback at a specified delay (passing `null` pauses the interval).

### Input / Output
* **Input:** `useInterval(callback, delay)`
* **Output:** `void`

### Solution (React)
```javascript
import { useEffect, useRef } from 'react';

export function useInterval(callback, delay) {
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay == null) return;
    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}
```

---

## 108. useKeyPress

**Meta:** Premium · JS functions · Medium

### Question Description
Implement a React hook that subscribes to keyboard events and triggers a callback when a specific key is pressed.

### Input / Output
* **Input:** `useKeyPress(targetKey, callback, { event = 'keydown', target = window } = {})`
* **Output:** `void`

### Solution (React)
```javascript
import { useEffect, useRef } from 'react';

export function useKeyPress(targetKey, callback, { event = 'keydown', target } = {}) {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    const el = target ?? window;
    const listener = (e) => {
      if (e.key === targetKey) callbackRef.current(e);
    };
    el.addEventListener(event, listener);
    return () => el.removeEventListener(event, listener);
  }, [targetKey, event, target]);
}
```

---

## 109. useMediaQuery

**Meta:** Free · JS functions · Medium

### Question Description
Implement a React hook that subscribes to and responds to CSS media query changes (e.g., screen width, dark mode, orientation).

### Input / Output
* **Input:** `useMediaQuery('(max-width: 768px)')`
* **Output:** `boolean`

### Solution (React)
```javascript
import { useEffect, useState } from 'react';

export function useMediaQuery(query) {
  const getMatches = () => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  };

  const [matches, setMatches] = useState(getMatches);

  useEffect(() => {
    const mediaQueryList = window.matchMedia(query);
    const onChange = (event) => setMatches(event.matches);

    setMatches(mediaQueryList.matches);
    mediaQueryList.addEventListener('change', onChange);

    return () => mediaQueryList.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}
```

---

## 110. useMediatedState

**Meta:** Free · JS functions · Medium

### Question Description
Implement a React hook similar to `useState` that passes incoming state updates through a `mediator` function before storing them.

### Input / Output
* **Input:** `useMediatedState(mediator, initialState)`
* **Output:** `[state, setMediatedState]`

### Solution (React)
```javascript
import { useCallback, useRef, useState } from 'react';

export function useMediatedState(mediator, initialState) {
  const mediatorRef = useRef(mediator);
  mediatorRef.current = mediator;

  const [state, setState] = useState(initialState);

  const setMediatedState = useCallback((newState) => {
    setState((prev) => {
      const value = typeof newState === 'function' ? newState(prev) : newState;
      return mediatorRef.current ? mediatorRef.current(value) : value;
    });
  }, []);

  return [state, setMediatedState];
}
```

---

## 111. useObject

**Meta:** Premium · JS functions · Medium

### Question Description
Implement a React hook that manages an object value and provides a `merge` helper for shallow partial updates.

### Input / Output
* **Input:** `useObject(initialObject)`
* **Output:** `[state, merge]`

### Solution (React)
```javascript
import { useCallback, useState } from 'react';

export function useObject(initialValue = {}) {
  const [state, setState] = useState(initialValue);

  const merge = useCallback((patch) => {
    setState((prev) => ({
      ...prev,
      ...(typeof patch === 'function' ? patch(prev) : patch),
    }));
  }, []);

  return [state, merge];
}
```

---

## 112. usePrevious

**Meta:** Premium · JS functions · Easy

### Question Description
Implement a React hook that returns the previous distinct value of a state or prop from the prior render.

### Input / Output
* **Input:** `usePrevious(value)`
* **Output:** Previous value (`undefined` on initial render).

### Solution (React)
```javascript
import { useEffect, useRef } from 'react';

export function usePrevious(value) {
  const ref = useRef(undefined);

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
}
```

---

## 113. useSet

**Meta:** Free · JS functions · Medium

### Question Description
Implement a React hook that manages a JavaScript `Set` with `add`, `remove`, `toggle`, `reset`, and `clear` helpers.

### Input / Output
* **Input:** `useSet(initialValues = [])`
* **Output:** `{ set, add, remove, toggle, reset, clear }`

### Solution (React)
```javascript
import { useCallback, useState } from 'react';

export function useSet(initialState = new Set()) {
  const [set, setSet] = useState(() => new Set(initialState));

  const add = useCallback((item) => {
    setSet((prev) => {
      const next = new Set(prev);
      next.add(item);
      return next;
    });
  }, []);

  const remove = useCallback((item) => {
    setSet((prev) => {
      const next = new Set(prev);
      next.delete(item);
      return next;
    });
  }, []);

  const toggle = useCallback((item) => {
    setSet((prev) => {
      const next = new Set(prev);
      if (next.has(item)) next.delete(item);
      else next.add(item);
      return next;
    });
  }, []);

  const reset = useCallback(() => setSet(new Set(initialState)), [initialState]);
  const clear = useCallback(() => setSet(new Set()), []);

  return { set, add, remove, toggle, reset, clear };
}
```

---

## 114. useStep

**Meta:** Premium · JS functions · Medium

### Question Description
Implement a React hook that manages a 1-indexed step counter for a multi-step wizard or process.

### Input / Output
* **Input:** `useStep(maxStep)`
* **Output:** `{ step, hasNext, hasPrevious, next, previous, reset, setStep }`

### Solution (React)
```javascript
import { useCallback, useState } from 'react';

export function useStep(maxStep) {
  const [step, setStepState] = useState(1);

  const hasNext = step < maxStep;
  const hasPrevious = step > 1;

  const setStep = useCallback(
    (nextStep) => {
      setStepState((curr) => {
        const value = typeof nextStep === 'function' ? nextStep(curr) : nextStep;
        if (value >= 1 && value <= maxStep) return value;
        return curr;
      });
    },
    [maxStep]
  );

  const next = useCallback(() => {
    setStepState((s) => (s < maxStep ? s + 1 : s));
  }, [maxStep]);

  const previous = useCallback(() => {
    setStepState((s) => (s > 1 ? s - 1 : s));
  }, []);

  const reset = useCallback(() => setStepState(1), []);

  return { step, hasNext, hasPrevious, next, previous, reset, setStep };
}
```

---

## 115. useThrottle

**Meta:** Premium · JS functions · Medium

### Question Description
Implement a React hook that throttles a rapidly changing value so it updates at most once per `interval` milliseconds.

### Input / Output
* **Input:** `useThrottle(value, interval = 500)`
* **Output:** Throttled `value`.

### Solution (React)
```javascript
import { useEffect, useRef, useState } from 'react';

export function useThrottle(value, interval = 500) {
  const [throttledValue, setThrottledValue] = useState(value);
  const lastExecuted = useRef(Date.now());

  useEffect(() => {
    const elapsed = Date.now() - lastExecuted.current;
    if (elapsed >= interval) {
      lastExecuted.current = Date.now();
      setThrottledValue(value);
    } else {
      const timerId = setTimeout(() => {
        lastExecuted.current = Date.now();
        setThrottledValue(value);
      }, interval - elapsed);
      return () => clearTimeout(timerId);
    }
  }, [value, interval]);

  return throttledValue;
}
```

---

## 116. useToggle

**Meta:** Premium · JS functions · Easy

### Question Description
Implement a React hook that manages a boolean toggle state, allowing either toggling or setting an explicit boolean value.

### Input / Output
* **Input:** `useToggle(initialValue = false)`
* **Output:** `[value, toggle, setValue]`

### Solution (React)
```javascript
import { useCallback, useState } from 'react';

export function useToggle(initialValue = false) {
  const [value, setValue] = useState(Boolean(initialValue));

  const toggle = useCallback(() => {
    setValue((v) => !v);
  }, []);

  return [value, toggle, setValue];
}
```

---

## 117. useWindowSize

**Meta:** Free · JS functions · Medium

### Question Description
Implement a React hook that returns the current `{ width, height }` of the browser window and updates on resize.

### Input / Output
* **Input:** `useWindowSize()`
* **Output:** `{ width: number, height: number }`

### Solution (React)
```javascript
import { useEffect, useState } from 'react';

export function useWindowSize() {
  const [size, setSize] = useState(() => ({
    width: typeof window === 'undefined' ? 0 : window.innerWidth,
    height: typeof window === 'undefined' ? 0 : window.innerHeight,
  }));

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
}
```

---

## 118. Longest Increasing Subsequence

**Meta:** Free · Algo coding · Medium

### Question Description
Given an array of integers `nums`, return the length of the longest strictly increasing subsequence.

### Input / Output
* **Input:** `lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18])`
* **Output:** `4`

### Solution (JS)
```javascript
export function lengthOfLIS(nums) {
  const tails = [];

  for (const num of nums) {
    let left = 0;
    let right = tails.length;
    while (left < right) {
      const mid = (left + right) >> 1;
      if (tails[mid] < num) left = mid + 1;
      else right = mid;
    }
    if (left === tails.length) tails.push(num);
    else tails[left] = num;
  }

  return tails.length;
}
```

---

## 119. Minimum Coins for Change

**Meta:** Free · Algo coding · Medium

### Question Description
Given an array of coin denominations `coins` and a target `amount`, return the minimum number of coins needed to make up that amount, or `-1` if impossible.

### Input / Output
* **Input:** `coinChange([1, 2, 5], 11)`
* **Output:** `3`

### Solution (JS)
```javascript
export function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;

  for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
      if (a - coin >= 0) {
        dp[a] = Math.min(dp[a], dp[a - coin] + 1);
      }
    }
  }

  return dp[amount] === Infinity ? -1 : dp[amount];
}
```

---

## 120. Task Coordination

**Meta:** Free · Algo coding · Medium

### Question Description
Given a list of tasks represented by uppercase letters and a cooldown interval `n`, return the minimum number of intervals required to finish all tasks.

### Input / Output
* **Input:** `leastInterval(['A', 'A', 'A', 'B', 'B', 'B'], 2)`
* **Output:** `8`

### Solution (JS)
```javascript
export function leastInterval(tasks, n) {
  const freq = new Array(26).fill(0);
  for (const task of tasks) {
    freq[task.charCodeAt(0) - 65]++;
  }

  const maxFreq = Math.max(...freq);
  let maxCount = 0;
  for (const count of freq) {
    if (count === maxFreq) maxCount++;
  }

  return Math.max(tasks.length, (maxFreq - 1) * (n + 1) + maxCount);
}
```
