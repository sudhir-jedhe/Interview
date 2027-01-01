# Vanilla JavaScript: The Observer / Proxy Pattern

Two-way data binding synchronizes a JavaScript state property with a form input so that:

1. **Model to View:** Changing the state updates the input's displayed value.
2. **View to Model:** User input in the browser immediately updates the state.

Here is how two-way binding is implemented in pure vanilla JavaScript (using ES6 `Proxy` / `Object.defineProperty`) and in idiomatic React.

---

### 1. Vanilla JavaScript: The Observer / Proxy Pattern

In vanilla JavaScript, native two-way binding requires intercepting state mutations via a `Proxy` and listening to DOM `input` events.

```html
<!DOCTYPE html>
<html lang="en">
  <body>
    <div>
      <!-- Data-bind targets the state property name -->
      <input type="text" data-bind="username" placeholder="Enter username" />
      <p>Current State: <span data-binding-preview="username"></span></p>

      <input type="checkbox" data-bind="subscribe" />
      <label>Subscribe to newsletter</label>
    </div>

    <script>
      function createTwoWayBinding(initialState) {
        const state = new Proxy(initialState, {
          set(target, prop, value) {
            target[prop] = value;
            // Sync Model -> View
            updateDOMBindings(prop, value);
            return true;
          },
        });

        function updateDOMBindings(prop, value) {
          // Update input elements
          document
            .querySelectorAll(`[data-bind="${String(prop)}"]`)
            .forEach((el) => {
              if (el.type === "checkbox" || el.type === "radio") {
                if (el.checked !== value) el.checked = Boolean(value);
              } else {
                if (el.value !== value) el.value = value ?? "";
              }
            });

          // Update read-only textual outputs
          document
            .querySelectorAll(`[data-binding-preview="${String(prop)}"]`)
            .forEach((el) => {
              el.textContent = value ?? "";
            });
        }

        // Sync View -> Model via delegated DOM event listener
        document.addEventListener("input", (e) => {
          const target = e.target;
          if (!target || !target.hasAttribute("data-bind")) return;

          const propKey = target.getAttribute("data-bind");
          const nextValue =
            target.type === "checkbox" ? target.checked : target.value;

          // Mutating the proxy triggers the internal `set` trap
          state[propKey] = nextValue;
        });

        // Initial DOM hydration from seed state
        Object.keys(initialState).forEach((key) => {
          updateDOMBindings(key, initialState[key]);
        });

        return state;
      }

      // Usage:
      const formState = createTwoWayBinding({
        username: "sudhir_dev",
        subscribe: true,
      });

      // Programmatic mutation updates the DOM automatically:
      // setTimeout(() => { formState.username = 'new_username'; }, 2000);
    </script>
  </body>
</html>
```

---

### 2. React: Controlled Components

React enforces a one-way data flow model ($Model \rightarrow View$), but achieves declarative two-way synchronization using **Controlled Components**:

- `value` (or `checked`) binds Model $\rightarrow$ View.
- `onChange` binds View $\rightarrow$ Model.

#### Reusable Multi-Input Form Synchronization Hook

To avoid writing repetitive `onChange` handlers for every field, abstract the two-way binding logic into a generic controller hook:

```js
import React, { useState, ChangeEvent } from 'react';

export function useFormBinding<T extends Record<string, any>>(initialValues: T) {
  const [values, setValues] = useState<T>(initialValues);

  // Generates binding props for any input element
  const bind = (name: keyof T) => {
    const value = values[name];

    if (typeof value === 'boolean') {
      return {
        name: String(name),
        checked: Boolean(value),
        onChange: (e: ChangeEvent<HTMLInputElement>) => {
          setValues((prev) => ({ ...prev, [name]: e.target.checked }));
        },
      };
    }

    return {
      name: String(name),
      value: value ?? '',
      onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setValues((prev) => ({ ...prev, [name]: e.target.value }));
      },
    };
  };

  const reset = () => setValues(initialValues);

  return { values, setValues, bind, reset };
}

```

#### Component Implementation

```js
interface ProfileFormState {
  fullName: string;
  email: string;
  role: string;
  receiveUpdates: boolean;
}

export function ProfileForm() {
  const { values, setValues, bind, reset } = useFormBinding<ProfileFormState>({
    fullName: 'Sudhir Jedhe',
    email: '',
    role: 'engineer',
    receiveUpdates: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Synchronized State Payload:', values);
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div>
        <label htmlFor="fullName">Full Name:</label>
        <input id="fullName" type="text" {...bind('fullName')} />
      </div>

      <div>
        <label htmlFor="email">Email Address:</label>
        <input id="email" type="email" {...bind('email')} />
      </div>

      <div>
        <label htmlFor="role">Role:</label>
        <select id="role" {...bind('role')}>
          <option value="engineer">Engineer</option>
          <option value="lead">Lead</option>
          <option value="architect">Architect</option>
        </select>
      </div>

      <div>
        <label>
          <input type="checkbox" {...bind('receiveUpdates')} />
          Receive system updates
        </label>
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <button type="submit">Submit</button>
        <button type="button" onClick={reset}>Reset</button>
        {/* Model -> View demo: External programmatic update */}
        <button
          type="button"
          onClick={() => setValues((prev) => ({ ...prev, fullName: 'Arvind' }))}
        >
          Set to 'Arvind'
        </button>
      </div>

      <pre style={{ background: '#f4f4f4', padding: 8 }}>
        {JSON.stringify(values, null, 2)}
      </pre>
    </form>
  );
}

```

---

### Core Mechanics & Edge Cases

| Aspect                                | `input` event                                                                                                                                                                                                                                                                            | `change` event                                                                                |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| **Real-time Synchronization**         | Fires immediately on every keystroke, paste, or cut. Required for responsive two-way binding.                                                                                                                                                                                            | Fires only on blur for text inputs, delaying synchronization until the user leaves the field. |
| **Cursor Jumps (Selection Range)**    | In pure DOM proxy bindings, setting `el.value = state.value` can force the browser caret to jump to the end of the input if done on every keystroke. React avoids this by comparing the existing DOM `.value` with the next property and skipping assignment if they are strictly equal. |                                                                                               |
| **IME Composition (Non-Latin Input)** | Rapid two-way updates during Japanese, Chinese, or Korean keyboard composition can interrupt active glyph selection. Production binders guard mutations by tracking `compositionstart` and `compositionend` events.                                                                      |                                                                                               |
