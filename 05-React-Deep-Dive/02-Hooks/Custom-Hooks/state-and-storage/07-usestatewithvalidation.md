# Implementation

`useStateWithValidation` is a custom React hook that wraps `useState` alongside a validation predicate, automatically tracking whether the current state value is valid whenever it updates. It returns a three-element tuple—`[state, setState, isValid]`—making it ideal for real-time form inputs, step wizards, and inline validation feedback without duplicating validation logic across event handlers.

### Implementation

```javascript
import { useState, useCallback } from "react";

export function useStateWithValidation(validationFunc, initialValue) {
  const [state, setState] = useState(initialValue);
  const [isValid, setIsValid] = useState(() => {
    const resolvedInitial =
      typeof initialValue === "function" ? initialValue() : initialValue;
    return Boolean(validationFunc(resolvedInitial));
  });

  const onChange = useCallback(
    (nextState) => {
      const value =
        typeof nextState === "function" ? nextState(state) : nextState;
      setState(value);
      setIsValid(Boolean(validationFunc(value)));
    },
    [validationFunc, state],
  );

  return [state, onChange, isValid];
}
```

### Usage Example

```js
import { useStateWithValidation } from "./useStateWithValidation";

function UsernameInput() {
  const [username, setUsername, isValid] = useStateWithValidation(
    (name) => name.trim().length >= 5,
    "",
  );

  return (
    <div>
      <label htmlFor="username">Username (min 5 characters):</label>
      <input
        id="username"
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <span>
        {isValid ? "Valid username" : "Must be at least 5 characters"}
      </span>
    </div>
  );
}
```

### How It Works & Key Details

- **Lazy initial validation:** Passing an initializer function to `useState(() => ...)` ensures `validationFunc` evaluates `initialValue` once on mount (including unwrapping lazy state initializers) rather than re-running on every render.
- **Functional updater support:** Just like standard `setState`, `onChange` checks whether `nextState` is a function (`setCount(prev => prev + 1)`), resolves the next value first, and passes that exact resolved value into `validationFunc`.
- **Derived state alternative:** If your `validationFunc` is fast and pure (such as checking string length or a regex), you can simplify the hook by computing `const isValid = Boolean(validationFunc(state))` directly during render instead of storing `isValid` in a second `useState`—eliminating an extra state variable and keeping `onChange` referentially stable without depending on `state`.

| Approach                                        | Pros                                                                 | Cons                                                      |
| ----------------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------- |
| **Dual `useState` (`[state, isValid]`)**        | Skips re-running expensive validators on unrelated parent re-renders | `onChange` identity changes whenever `state` changes      |
| **Derived `isValid` (`validationFunc(state)`)** | Simpler code, guaranteed sync, stable `onChange` via `useCallback`   | Re-runs `validationFunc` on every render of the component |
