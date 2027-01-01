# Error Boundary

```js
// This is a React Quiz from BFE.dev

import * as React from 'react';
import {Component} from 'react';
import {createRoot} from 'react-dom/client';

function renderWithError() {
  throw new Error('error');
}

function A() {
  return <ErrorBoundary name="boundary-2">{renderWithError()}</ErrorBoundary>;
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
    return { hasError: true };
  }

  componentDidCatch() {
    console.log(this.props.name);
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }

    return this.props.children;
  }
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);

```

```text
"boundary-1"

```

### Step-by-Step Breakdown

1. **Evaluation Order in JSX:**

* Inside component `A`, `{renderWithError()}` is evaluated as a JavaScript expression to create the `children` prop for `<ErrorBoundary name="boundary-2">`.
* `renderWithError()` executes **during the render of component `A**`, before `ErrorBoundary name="boundary-2"` is ever created or mounted.

1. **Error Boundary Scope:**

* Because `renderWithError()` throws inside `A` itself, the error occurs in the render phase of `A`.
* An error boundary cannot catch errors that occur in its parent or before its own mounting; it only catches errors thrown inside its rendered subtree (`children`).
* The nearest ancestor boundary wrapping `A` is `<ErrorBoundary name="boundary-1">`.

1. **Catch & Log:**

* `ErrorBoundary name="boundary-1"` catches the error.
* Its `componentDidCatch` lifecycle method triggers, logging `this.props.name`: **`"boundary-1"`**.
