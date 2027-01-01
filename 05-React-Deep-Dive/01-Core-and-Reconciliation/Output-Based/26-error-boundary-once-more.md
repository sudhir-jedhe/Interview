# Error Boundary Once More

```js
// This is a React Quiz from BFE.dev

import * as React from 'react';
import { Component } from 'react';
import { createRoot } from 'react-dom';

function renderWithError() {
  console.log('throw')
  throw new Error('error');
}

function A() {
  return <ErrorBoundary name="boundary-2">
    {renderWithError()}
  </ErrorBoundary>;
}

function App() {
  return (
    <ErrorBoundary name="boundary-1">
      <A />
    </ErrorBoundary>
  )
}


class ErrorBoundary extends Component<
  { name: string; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return {
      hasError: true
    }
  }

  render() {
    console.log('render')
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }

    return this.props.children;
  }
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);

```

The console will log:

```text
"render"
"throw"
"render"

```

### Step-by-Step Execution

1. **Initial Mount of `App`:**

* `<App>` returns `<ErrorBoundary name="boundary-1">`.
* `boundary-1` runs its `render()` method, logging `"render"`, and returns its child `<A/>`.

1. **Evaluating Component `A`:**

* React attempts to render `<A/>`.
* In JavaScript, JSX is transformed to function calls (`jsx(ErrorBoundary, { children: renderWithError() })`).
* Because `renderWithError()` is an immediate function call passed as a child expression, it executes **inside `A**` before `<ErrorBoundary name="boundary-2">` is ever instantiated or rendered.
* `renderWithError()` logs `"throw"` and immediately throws an error.

1. **Error Handling:**

* Since the error occurred directly inside `A`, `<ErrorBoundary name="boundary-2">` cannot catch it (an error boundary only catches errors thrown by its descendants down the tree, not during its parent's evaluation).
* The error bubbles up to the nearest ancestor boundary: `<ErrorBoundary name="boundary-1">`.

1. **Error Recovery & Re-render:**

* `boundary-1` triggers `getDerivedStateFromError()`, updating its state to `{ hasError: true }`.
* `boundary-1` re-renders to display the fallback UI, logging `"render"` a second time.
