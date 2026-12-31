Combining **`useActionState`** (for managing server state, validation errors, and submission status) with **`useOptimistic`** (for instantaneous client-side UI rendering) requires structuring your form around a unified action flow.

The key challenge is handling **error rollbacks**: when a Server Action fails or returns validation errors, `useOptimistic` automatically discards temporary updates once the transition completes, while `useActionState` preserves the error messages and previous valid state so the user can fix the input.

---

### Step 1: Define Schemas & Server Action

The Server Action validates data, introduces potential errors, and returns a structured response contract (`status`, `data`, `error`, `fieldErrors`):

```typescript
// app/actions/todos.ts
'use server';

import { z } from 'zod';

const TodoSchema = z.object({
  id: z.string(),
  text: z.string().min(3, 'Todo must be at least 3 characters long'),
  completed: z.boolean().default(false),
});

export type Todo = z.infer<typeof TodoSchema>;

export type TodoActionState = {
  status: 'idle' | 'success' | 'error';
  todos: Todo[];
  error?: string | null;
  fieldErrors?: Record<string, string[]>;
};

export async function createTodoAction(
  prevState: TodoActionState,
  formData: FormData
): Promise<TodoActionState> {
  const text = formData.get('text') as string;

  // 1. Zod Validation
  const parsed = TodoSchema.safeParse({
    id: crypto.randomUUID(),
    text,
    completed: false,
  });

  if (!parsed.success) {
    return {
      ...prevState,
      status: 'error',
      error: 'Please fix validation errors.',
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  // 2. Simulate potential server/network failure
  if (parsed.data.text.toLowerCase().includes('fail')) {
    return {
      ...prevState,
      status: 'error',
      error: 'Server error: Simulated network failure on write.',
    };
  }

  // Artificial latency
  await new Promise((res) => setTimeout(res, 800));

  // 3. Successful database insertion
  const newTodo = parsed.data;
  return {
    status: 'success',
    todos: [...prevState.todos, newTodo],
    error: null,
    fieldErrors: undefined,
  };
}

```

---

### Step 2: Client Component Wiring

To trigger both `useOptimistic` and `useActionState` within a single transition:

1. `useActionState` exposes the base `state` and the bound `formAction`.
2. Wrap `formAction` in a custom `formSubmitHandler` using `startTransition`.
3. Call `setOptimisticTodos` immediately inside the transition before invoking `formAction(formData)`.

```tsx
// app/components/OptimisticTodoManager.tsx
'use client';

import { useActionState, useOptimistic, startTransition, useRef } from 'react';
import { createTodoAction, type Todo, type TodoActionState } from '@/app/actions/todos';

interface Props {
  initialTodos: Todo[];
}

export function OptimisticTodoManager({ initialTodos }: Props) {
  const formRef = useRef<HTMLFormElement>(null);

  // 1. Base Server State via useActionState
  const [state, formAction, isPending] = useActionState(createTodoAction, {
    status: 'idle',
    todos: initialTodos,
    error: null,
  });

  // 2. Instant Visual Layer via useOptimistic
  const [optimisticTodos, setOptimisticTodos] = useOptimistic(
    state.todos,
    (currentTodos: Todo[], newOptimisticTodo: Todo) => [
      ...currentTodos,
      newOptimisticTodo,
    ]
  );

  // 3. Combined submission handler
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const text = (formData.get('text') as string)?.trim();

    if (!text) return;

    // Reset input field on the DOM immediately
    formRef.current?.reset();

    // Run optimistic paint + server action in a single concurrent transition
    startTransition(async () => {
      // (a) Optimistic paint (marked with isOptimistic flag or temp ID)
      setOptimisticTodos({
        id: `temp-${crypto.randomUUID()}`,
        text,
        completed: false,
      });

      // (b) Trigger Server Action
      await formAction(formData);
    });
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white border rounded-xl shadow-sm space-y-4">
      <div className="flex justify-between items-center border-b pb-3">
        <h2 className="text-base font-bold text-gray-900">Task List</h2>
        {isPending && (
          <span className="text-xs text-amber-600 font-medium flex items-center gap-1.5 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            Syncing with server...
          </span>
        )}
      </div>

      {/* Server-Side Error Banner */}
      {state.status === 'error' && state.error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700 space-y-1">
          <p className="font-semibold">⚠️ Action Failed</p>
          <p>{state.error}</p>
        </div>
      )}

      {/* Todo List */}
      <ul className="divide-y border rounded-lg overflow-hidden min-h-[120px]">
        {optimisticTodos.map((todo) => {
          const isOptimistic = todo.id.startsWith('temp-');

          return (
            <li
              key={todo.id}
              className={`p-3 text-sm flex items-center justify-between transition-opacity ${
                isOptimistic ? 'opacity-50 bg-amber-50/40' : 'bg-white'
              }`}
            >
              <span className="text-gray-800 font-medium">{todo.text}</span>
              {isOptimistic && (
                <span className="text-[10px] uppercase font-bold tracking-wider text-amber-600">
                  Saving...
                </span>
              )}
            </li>
          );
        })}

        {optimisticTodos.length === 0 && (
          <li className="p-6 text-center text-xs text-gray-400">No items available.</li>
        )}
      </ul>

      {/* Form Submission */}
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-2 pt-2">
        <div className="flex gap-2">
          <input
            name="text"
            placeholder="Type task name (type 'fail' to test rollback)..."
            className="flex-1 border rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
          <button
            type="submit"
            disabled={isPending}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition disabled:opacity-50"
          >
            Add
          </button>
        </div>

        {state.fieldErrors?.text && (
          <p className="text-xs text-red-500">{state.fieldErrors.text[0]}</p>
        )}
      </form>
    </div>
  );
}

```

---

### Step 3: Server Component Page Setup

```tsx
// app/todos/page.tsx (Server Component)
import { OptimisticTodoManager } from '@/app/components/OptimisticTodoManager';
import type { Todo } from '@/app/actions/todos';

export default async function TodosPage() {
  const initialTodos: Todo[] = [
    { id: '1', text: 'Configure optimistic updates', completed: true },
    { id: '2', text: 'Set up Server Actions error boundaries', completed: false },
  ];

  return (
    <main className="p-8 bg-gray-50 min-h-screen">
      <OptimisticTodoManager initialTodos={initialTodos} />
    </main>
  );
}

```

---

### How Error Rollback & State Synchronization Work

1. **Keystroke / Submit:** When the user clicks *Add*, `setOptimisticTodos` immediately pushes the new item to `optimisticTodos`. The item paints on screen with 50% opacity and a `"Saving..."` badge.
2. **Success Flow:** If the Server Action succeeds, `useActionState` receives the new server-confirmed state `{ todos: [...prev, newTodo] }`. When the transition ends, `useOptimistic` reconciles against the newly updated base state, replacing the temporary ID (`temp-uuid`) with the real database ID without layout shifts.
3. **Failure / Rollback Flow:** If the Server Action throws or returns `{ status: 'error' }`, `state.todos` does not include the new item. When the transition concludes, `useOptimistic` automatically drops the temporary item and snaps back to the original `state.todos`, while `state.error` is populated to render the error banner.

# **Combining&#x20;**`useActionState`**&#x20;and&#x20;**`useOptimistic`**&#x20;– Senior React Review**

Your overall architecture is correct: `useActionState` manages the result of a Server Action, while `useOptimistic` provides immediate UI feedback before the server confirms the operation.

However, there are some important implementation details to correct, particularly around duplicate rendering, form validation, rollback, and server-side persistence.

## **1. Understanding the two hooks**

| Feature                  | `useActionState`              | `useOptimistic`                                             |
| ------------------------ | ----------------------------- | ----------------------------------------------------------- |
| Main purpose             | Manage action results         | Display temporary UI updates                                |
| Server validation errors | Yes                           | No                                                          |
| Submission status        | Provides `isPending`          | No                                                          |
| Optimistic rendering     | No                            | Yes                                                         |
| Rollback                 | Not its responsibility        | Reverts temporary state when the Action/transition finishes |
| Persistent data          | Depends on the action/backend | No                                                          |

The architecture is:

**User submits form**

**useOptimistic**

Immediately displays temporary todo

**useActionState**

Executes Server Action

**Server response**

Success

Update base state with confirmed todo.

Failure

Discard temporary todo and display error.

## **2. Important issues in your implementation**

### **Issue 1: Potential duplicate todo during optimistic reconciliation**

This is the most important issue in your example.

Your optimistic update adds:

```typescript
setOptimisticTodos({
  id: `temp-${crypto.randomUUID()}`,
  text,
  completed: false,
});
```

Your Server Action then returns:

```typescript
{
  id: "server-generated-id",
  text,
  completed: false
}
```

These are two different IDs.

When the base state changes to include the server-confirmed todo, React may reapply the pending optimistic update against that new base state before the transition finishes.

This can temporarily display both entries.

**Solution: Use a client-generated ID as a correlation ID.**

Generate one ID before submission and send it to the server. Have the server return the same ID for the created todo.

```typescript
const clientId = crypto.randomUUID();

const optimisticTodo = {
  id: clientId,
  text,
  completed: false,
};

const formData = new FormData();
formData.set("text", text);
formData.set("clientId", clientId);
```

The server uses that ID when creating the todo:

```typescript
const clientId = String(formData.get("clientId"));

const newTodo = {
  id: clientId,
  text,
  completed: false,
};
```

Now both the optimistic and confirmed entries have the same identity.

For a real database, keep a distinction between the database ID and client correlation ID if necessary. The correlation ID should be unique and validated.

### **Issue 2: Input resets before server validation**

Your implementation does this:

```typescript
formRef.current?.reset();
```

before the Server Action finishes.

Consider this sequence:

1. User enters a todo.
2. User submits it.
3. Input immediately clears.
4. Server rejects the todo.
5. User sees an error but has lost their input.

This creates a poor user experience.

**Better approach:** Clear the input only after successful submission.

For example, keep the input controlled:

```typescript
const [text, setText] = useState("");
```

Then:

```typescript
const handleSubmit = (event) => {
  event.preventDefault();

  // Submit the current text.
  // Clear it only after confirmed success.
};
```

You can also track a submission ID or previous successful result to determine when to clear the input.

### **Issue 3: Client validation and server validation differ**

Your client uses:

```typescript
const text = (
  formData.get("text") as string
)?.trim();
```

But the Server Action validates the original value:

```typescript
text: z.string().min(3)
```

This can produce inconsistent behavior.

For example, a string containing only spaces may pass the server's minimum-length validation.

Use normalization in the schema:

```typescript
const TodoSchema = z.object({
  id: z.string(),
  text: z.string()
    .trim()
    .min(3, "Todo must contain at least 3 characters"),
  completed: z.boolean().default(false),
});
```

**Important:** Client-side validation improves user experience, but server-side validation is mandatory for security and data integrity.

### **Issue 4: Returning previous state is not database persistence**

Your Server Action returns:

```typescript
return {
  status: "success",
  todos: [...prevState.todos, newTodo],
};
```

This updates the action state, but it does not save anything to a database.

The `prevState` argument is not a trusted database record.

In a production application, the Server Action should:

1. Authenticate the user.
2. Validate the submitted data.
3. Check authorization.
4. Insert the todo into the database.
5. Return the persisted result.
6. Revalidate or refresh relevant cached data when appropriate.

For example:

```typescript
const newTodo = await db.todo.create({
  data: {
    text: parsed.data.text,
    userId: authenticatedUser.id,
  },
});

return {
  status: "success",
  todo: newTodo,
  error: null,
  fieldErrors: undefined,
};
```

The example is illustrative; the actual database API depends on your backend.

## **3. Correct error rollback understanding**

There are two different failure situations.

**Case A: Server Action returns a validation error**

```typescript
return {
  ...prevState,
  status: "error",
  error: "Todo validation failed",
};
```

Expected behavior:

- `useActionState` receives the error result.
- The base todo state remains unchanged.
- The optimistic todo is removed when the transition finishes.
- The error message remains available in `state`.

**Case B: Server Action throws an exception**

```typescript
throw new Error("Database unavailable");
```

This is different.

The exception propagates through React's error handling rather than becoming an ordinary `status: "error"` response.

If you want to display a recoverable error inside the form, catch expected failures in the Server Action and return a structured error result. Use error boundaries for unexpected exceptions.

The distinction is important:

| Failure                     | Handling                                    |
| --------------------------- | ------------------------------------------- |
| Validation error            | Return structured field errors              |
| Expected business error     | Return structured error                     |
| Unexpected server exception | Error boundary / centralized error handling |
| Network interruption        | Reconcile with server before retrying       |

## **4. A cleaner client implementation**

Here is a simplified example showing the main pattern with a shared ID, optimistic state, and success-only input clearing.

```typescript
"use client";

import {
  useActionState,
  useOptimistic,
  useRef,
  useState,
  startTransition,
} from "react";

import { createTodoAction } from "@/app/actions/todos";

const initialState = {
  status: "idle",
  todos: [],
  error: null,
  fieldErrors: undefined,
};

export function OptimisticTodoManager({ initialTodos }) {
  const [text, setText] = useState("");

  const [
    state,
    formAction,
    isPending
  ] = useActionState(createTodoAction, {
    ...initialState,
    todos: initialTodos,
  });

  const [optimisticTodos, addOptimisticTodo] =
    useOptimistic(
      state.todos,
      (currentTodos, newTodo) => {
        const alreadyExists = currentTodos.some(
          todo => todo.id === newTodo.id
        );

        return alreadyExists
          ? currentTodos
          : [...currentTodos, newTodo];
      }
    );

  const previousStatus = useRef(state.status);

  function handleSubmit(event) {
    event.preventDefault();

    const normalizedText = text.trim();

    if (normalizedText.length < 3 || isPending) {
      return;
    }

    const clientId = crypto.randomUUID();

    const formData = new FormData();

    formData.set("text", normalizedText);
    formData.set("clientId", clientId);

    startTransition(async () => {
      addOptimisticTodo({
        id: clientId,
        text: normalizedText,
        completed: false,
      });

      await formAction(formData);
    });
  }

  // Clear input only after successful action completion.
  // A real implementation should also account for overlapping
  // submissions and correlate the response to the submitted ID.
  if (
    state.status === "success" &&
    previousStatus.current !== "success"
  ) {
    // Prefer handling this with an effect or submission ID
    // rather than performing a state update during rendering.
  }

  return (
    <div>
      <h2>Todo List</h2>

      {state.error && (
        <p role="alert">{state.error}</p>
      )}

      <form onSubmit={handleSubmit}>
        <input
          value={text}
          onChange={event => setText(event.target.value)}
          name="text"
          placeholder="Enter a todo"
        />

        <button
          type="submit"
          disabled={isPending}
        >
          {isPending ? "Saving..." : "Add Todo"}
        </button>
      </form>

      <ul>
        {optimisticTodos.map(todo => (
          <li key={todo.id}>
            {todo.text}
            {isPending && (
              <span> Saving...</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

This is a teaching example, not a complete production component. In particular, the success-only input reset should be implemented with an effect tied to a submission identifier or a form-action result, rather than updating state during rendering.

## **5. Senior-level interview scenarios**

These are particularly important when an interviewer asks about optimistic UI in a production application.

| #   | Scenario                                       | Expected solution                                                   |
| --- | ---------------------------------------------- | ------------------------------------------------------------------- |
| 1   | Server rejects optimistic todo                 | Roll back temporary UI                                              |
| 2   | Two todos submitted quickly                    | Track separate submission IDs                                       |
| 3   | Server returns duplicate todo                  | Deduplicate using stable identity                                   |
| 4   | User loses network after submission            | Reconcile server state before retry                                 |
| 5   | Server succeeds but browser loses response     | Idempotency key and status lookup                                   |
| 6   | User navigates away during submission          | Handle transition lifecycle and server-side operation independently |
| 7   | Two users update the same todo                 | Server-side concurrency control                                     |
| 8   | Server returns validation errors               | Preserve input and show field errors                                |
| 9   | Multiple requests finish out of order          | Use versions or request correlation                                 |
| 10  | Database insertion succeeds but cache is stale | Revalidate or refresh authoritative data                            |

## **6. Ten interview questions with short answers**

**1. Does&#x20;**`useOptimistic`**&#x20;update the database?**

No. It only updates the temporary UI representation.

**2. Does&#x20;**`useActionState`**&#x20;automatically make an API call?**

No. It manages the result of the function passed to it. That function can be a Server Action.

**3. What happens when an optimistic update fails?**

The temporary optimistic state is discarded when its associated Action/transition completes, and the UI returns to the current base state.

**4. Can we use&#x20;**`useOptimistic`**&#x20;without&#x20;**`useActionState`**?**

Yes. It can work with any asynchronous operation managed through a React transition.

**5. Why do we use&#x20;**`startTransition`**?**

It marks updates as transition work and provides the context needed for optimistic updates. It also lets React manage non-urgent rendering work.

**6. What is the difference between&#x20;**`isPending`**&#x20;and an optimistic item?**

`isPending` indicates that the action is pending. An optimistic item represents the temporary UI result.

**7. What happens if the Server Action returns an error instead of throwing?**

The returned error becomes part of the action state. The optimistic update is rolled back when the transition completes.

**8. Can we use multiple optimistic updates?**

Yes. Each optimistic update can be applied to the optimistic state, provided the reducer handles the operations correctly.

**9. How do we prevent duplicate submissions?**

Use client-side submission guards for UX and backend idempotency keys for correctness.

**10. Is optimistic UI always recommended?**

No. It is useful when immediate feedback improves the experience. For financial transactions, irreversible operations, or highly sensitive workflows, carefully consider whether optimistic confirmation could mislead the user.

## **7. Final comparison: Normal UI vs Optimistic UI**

| Step              | Normal submission      | Optimistic submission                      |
| ----------------- | ---------------------- | ------------------------------------------ |
| User clicks Add   | Submit request         | Submit request                             |
| Immediately       | Show loading           | Show new todo                              |
| Server processing | Wait                   | Display Saving...                          |
| Success           | Display confirmed todo | Reconcile with confirmed todo              |
| Failure           | Display error          | Roll back temporary todo and display error |

**Interview-ready answer:**

"I use `useActionState` to manage Server Action results, submission status, and validation errors. I use `useOptimistic` to render temporary changes immediately while the server operation is running. Both are coordinated inside a React transition. If the server confirms the operation, the optimistic UI reconciles with the authoritative state. If the operation returns an error, React discards the optimistic update and the error remains available through `useActionState`. For production, I also handle stable IDs, duplicate submissions, server authorization, persistence, and uncertain network outcomes."

**The key senior-level principle:** Optimistic UI improves perceived responsiveness; it does not replace backend validation, persistence, authorization, or transaction correctness.
