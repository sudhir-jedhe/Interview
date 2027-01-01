# Method 3: Using Error Boundaries (For Unhandled Action Errors)

## Method 3: Using Error Boundaries (For Unhandled Action Errors)

If an async action throws an uncaught error (or if you intentionally re-throw an error inside an action), React 19 will bubble the exception up to the nearest **Error Boundary**.

This is best for **fatal errors** (e.g., database connection down, unauthorized access) where rendering a fallback UI for the entire section is preferred.

```js
import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

// React Error Boundary Component
export class ActionErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

```

### Wrapping the Action Form in an Error Boundary

```js
import { ActionErrorBoundary } from './ActionErrorBoundary';

async function fatalAction(formData: FormData) {
  'use server';
  // Throwing uncaught error deliberately
  throw new Error('Database connection failed!');
}

export function App() {
  return (
    <ActionErrorBoundary fallback={<div>Something went terribly wrong! Please try again later.</div>}>
      <form action={fatalAction}>
        <button type="submit">Execute Critical Task</button>
      </form>
    </ActionErrorBoundary>
  );
}

```

---
