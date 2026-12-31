import React, { useState } from "react"
import { v4 as uuidv4 } from "uuid"

const TaskList = () => {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState("")
  const [editingTask, setEditingTask] = useState(null)
  const [filter, setFilter] = useState("all")

  const addTask = (e) => {
    e.preventDefault()
    if (newTask.trim() !== "") {
      setTasks([...tasks, { id: uuidv4(), text: newTask, completed: false }])
      setNewTask("")
    }
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const startEditing = (task) => {
    setEditingTask({ ...task })
  }

  const saveEdit = () => {
    setTasks(tasks.map((task) => (task.id === editingTask.id ? editingTask : task)))
    setEditingTask(null)
  }

  const cancelEdit = () => {
    setEditingTask(null)
  }

  const toggleComplete = (id) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)))
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed
    if (filter === "completed") return task.completed
    return true
  })

  return (
    <div>
      <form onSubmit={addTask} className="mb-4">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter a new task"
          className="border p-2 mr-2"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Add Task
        </button>
      </form>
      <div className="mb-4">
        <button
          onClick={() => setFilter("all")}
          className={`mr-2 p-2 rounded ${filter === "all" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
        >
          All
        </button>
        <button
          onClick={() => setFilter("active")}
          className={`mr-2 p-2 rounded ${filter === "active" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
        >
          Active
        </button>
        <button
          onClick={() => setFilter("completed")}
          className={`p-2 rounded ${filter === "completed" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
        >
          Completed
        </button>
      </div>
      <ul>
        {filteredTasks.map((task) => (
          <li key={task.id} className={`mb-2 p-2 border ${task.completed ? "bg-green-100" : ""}`}>
            {editingTask && editingTask.id === task.id ? (
              <div>
                <input
                  type="text"
                  value={editingTask.text}
                  onChange={(e) => setEditingTask({ ...editingTask, text: e.target.value })}
                  className="border p-1 mr-2"
                />
                <button onClick={saveEdit} className="bg-green-500 text-white p-1 rounded mr-2">
                  Save
                </button>
                <button onClick={cancelEdit} className="bg-gray-500 text-white p-1 rounded">
                  Cancel
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleComplete(task.id)}
                    className="mr-2"
                  />
                  <span className={task.completed ? "line-through" : ""}>{task.text}</span>
                </div>
                <div>
                  <button onClick={() => startEditing(task)} className="bg-yellow-500 text-white p-1 rounded ml-2 mr-2">
                    Edit
                  </button>
                  <button onClick={() => deleteTask(task.id)} className="bg-red-500 text-white p-1 rounded">
                    Delete
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TaskList



This is a good **React Task Management / Todo List machine-coding implementation**. It covers the essential CRUD operations and demonstrates several important React concepts.

For a senior React interview, however, I would improve state management, edge-case handling, accessibility, performance, and component structure.

# **1. What your implementation already covers**

| Feature          | React concept                      |
| ---------------- | ---------------------------------- |
| Add task         | Controlled input, form submission  |
| Delete task      | Array filtering, immutable updates |
| Edit task        | Local component state              |
| Save / Cancel    | State management                   |
| Complete task    | Conditional state updates          |
| Filter tasks     | Derived data                       |
| Unique task ID   | UUID                               |
| Render task list | `map()` and React keys             |

# **2. Issues and improvements**

### **Issue 1: State updates can use stale values**

Your code:

```javascript
setTasks([...tasks, newTask]);
```

Prefer functional updates:

```javascript
setTasks((prevTasks) => [...prevTasks, newTask]);
```

Why?

React can batch state updates. Functional updates calculate the next state from the latest pending state.

Apply this to delete, edit, and toggle operations too.

### **Issue 2: Editing a task that gets deleted**

Suppose:

1. User starts editing Task A.
2. Task A is deleted from another interaction.
3. The user clicks Save.
4. Your editing state still contains Task A.

The save operation should safely handle this situation.

```javascript
setTasks((prevTasks) =>
  prevTasks.map((task) =>
    task.id === editingTask.id
      ? editingTask
      : task
  )
);
```

For a production application, also clear the editing state when the edited task is deleted.

### **Issue 3: Save allows empty task names**

Currently, users can save an empty string.

```javascript
const saveEdit = () => {
  const text = editingTask.text.trim();

  if (!text) return;

  setTasks((prevTasks) =>
    prevTasks.map((task) =>
      task.id === editingTask.id
        ? { ...task, text }
        : task
    )
  );

  setEditingTask(null);
};
```

### **Issue 4: Filtered task editing**

Imagine the user edits a task and marks it completed while the Active filter is selected.

The task disappears from the list immediately.

This is expected behavior, but you should decide whether to:

- Allow the task to disappear immediately.
- Switch the filter to All.
- Show a notification explaining that the task no longer matches the filter.

### **Issue 5: Button types**

Your Edit, Delete, Save, and Cancel buttons should explicitly use `type="button"`.

Otherwise, if the component is later placed inside a form, buttons may accidentally submit it.

### **Issue 6: Accessibility**

Add:

- Labels for text inputs.
- Accessible checkbox names.
- `aria-pressed` for filter buttons.
- Visible focus indicators.
- An accessible message when no tasks match the filter.

# **3. Improved senior-level implementation**

I would use `useReducer` because this component has multiple related state transitions.

```javascript

import React, { useMemo, useReducer, useState } from "react";
import { v4 as uuidv4 } from "uuid";

const initialState = {
  tasks: [],
};

function taskReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };

    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter(
          (task) => task.id !== action.payload
        ),
      };

    case "UPDATE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, text: action.payload.text }
            : task
        ),
      };

    case "TOGGLE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload
            ? { ...task, completed: !task.completed }
            : task
        ),
      };

    default:
      return state;
  }
}

export default function TaskList() {
  const [state, dispatch] = useReducer(
    taskReducer,
    initialState
  );

  const [newTask, setNewTask] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState("all");

  const addTask = (e) => {
    e.preventDefault();

    const text = newTask.trim();

    if (!text) return;

    dispatch({
      type: "ADD_TASK",
      payload: {
        id: uuidv4(),
        text,
        completed: false,
      },
    });

    setNewTask("");
  };

  const saveEdit = () => {
    if (!editingTask) return;

    const text = editingTask.text.trim();

    if (!text) return;

    dispatch({
      type: "UPDATE_TASK",
      payload: {
        id: editingTask.id,
        text,
      },
    });

    setEditingTask(null);
  };

  const filteredTasks = useMemo(() => {
    return state.tasks.filter((task) => {
      if (filter === "active") return !task.completed;
      if (filter === "completed") return task.completed;
      return true;
    });
  }, [state.tasks, filter]);

  return (
    <div>
      <form onSubmit={addTask}>
        <label htmlFor="new-task">New task</label>

        <input
          id="new-task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter a new task"
        />

        <button type="submit">Add Task</button>
      </form>

      <div aria-label="Task filters">
        {["all", "active", "completed"].map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
          >
            {value}
          </button>
        ))}
      </div>

      <ul>
        {filteredTasks.map((task) => (
          <li key={task.id}>
            {editingTask?.id === task.id ? (
              <>
                <input
                  aria-label="Edit task"
                  value={editingTask.text}
                  onChange={(e) =>
                    setEditingTask((prev) => ({
                      ...prev,
                      text: e.target.value,
                    }))
                  }
                />

                <button type="button" onClick={saveEdit}>
                  Save
                </button>

                <button
                  type="button"
                  onClick={() => setEditingTask(null)}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <label>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() =>
                      dispatch({
                        type: "TOGGLE_TASK",
                        payload: task.id,
                      })
                    }
                  />

                  <span>{task.text}</span>
                </label>

                <button
                  type="button"
                  onClick={() => setEditingTask({ ...task })}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => {
                    dispatch({
                      type: "DELETE_TASK",
                      payload: task.id,
                    });

                    if (editingTask?.id === task.id) {
                      setEditingTask(null);
                    }
                  }}
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>

      {filteredTasks.length === 0 && (
        <p role="status">No tasks found.</p>
      )}
    </div>
  );
}

```

**Why useReducer here?**

- All task modifications are centralized.
- State transitions are easier to test.
- Adding features such as priority, due date, and task status is easier.
- Business logic is separated from UI event handlers.

Note: `useMemo` is optional for a small task list. It becomes useful when filtering is measurably expensive.

# **4. Senior-level architecture**

For a larger task-management application, split the implementation into components:

**TaskApp**

State ownership / orchestration

**TaskForm**

Add tasks

**TaskFilters**

All / Active / Completed

**TaskList**

**TaskItem**

Edit / Delete / Complete

Suggested folder structure:

```plaintext
src/
 ├── components/
 │    ├── TaskForm.jsx
 │    ├── TaskFilters.jsx
 │    ├── TaskList.jsx
 │    └── TaskItem.jsx
 │
 ├── reducers/
 │    └── taskReducer.js
 │
 ├── hooks/
 │    └── useTasks.js
 │
 ├── utils/
 │    └── taskHelpers.js
 │
 └── App.jsx
```

# **5. Ten senior React interview scenarios based on this task**

These are useful extensions to your machine-coding exercise.

| #  | Interview scenario                                         | Concept being tested           |
| -- | ---------------------------------------------------------- | ------------------------------ |
| 1  | How would you persist tasks after browser refresh?         | LocalStorage / API             |
| 2  | How would you handle two users editing the same task?      | Optimistic concurrency         |
| 3  | How would you implement Select All and Clear All?          | Bulk state updates             |
| 4  | How would you add task search with debounce?               | Custom hooks / timers          |
| 5  | How would you handle 50,000 tasks?                         | Virtualization                 |
| 6  | How would you prevent duplicate task creation?             | Idempotency                    |
| 7  | How would you implement undo after deletion?               | Reducer / history state        |
| 8  | How would you support offline task updates?                | Offline-first architecture     |
| 9  | How would you avoid unnecessary renders of every TaskItem? | React.memo / selectors         |
| 10 | How would you handle API failures during task updates?     | Error handling / optimistic UI |

## **6. Important senior-level edge cases**

A strong implementation should also consider:

1. User deletes a task while editing it.
2. User rapidly clicks Add Task multiple times.
3. Two API updates finish out of order.
4. Task changes from Active to Completed while Active filter is selected.
5. Browser refreshes while an edit is in progress.
6. Backend updates successfully, but the response is lost.
7. User opens the same task in two browser tabs.
8. A task is deleted by another user while the current user edits it.

**My recommendation:** For a senior React machine-coding round, be comfortable implementing this first with `useState`, then explaining how you would evolve it using `useReducer`, reusable components, persistence, API integration, and optimistic updates.


# **Senior React Task Management: 8 Production-Level Edge Cases**

These scenarios test more than React hooks. They test state consistency, asynchronous operations, concurrency, browser behavior, and backend reliability.

## **1. User deletes a task while editing it**

**Problem:**

1. User starts editing Task A.
2. The task is deleted.
3. The edit form is still open.
4. User clicks Save.
5. The application attempts to update a task that no longer exists.

**Solution:** Clear the editing state when the corresponding task is deleted, and make the update operation safe if the task no longer exists.

```javascript
const deleteTask = (id) => {
  setTasks((prev) =>
    prev.filter((task) => task.id !== id)
  );

  setEditingTask((prev) =>
    prev?.id === id ? null : prev
  );
};

const saveEdit = () => {
  if (!editingTask) return;

  const text = editingTask.text.trim();

  if (!text) return;

  setTasks((prev) => {
    const exists = prev.some(
      (task) => task.id === editingTask.id
    );

    if (!exists) return prev;

    return prev.map((task) =>
      task.id === editingTask.id
        ? { ...task, text }
        : task
    );
  });

  setEditingTask(null);
};
```

**Senior considerations:**

- Check whether the task still exists before saving.
- If the backend owns the task, verify its existence there too.
- Show a message if another operation deleted the task.

## **2. User rapidly clicks Add Task multiple times**

**Problem:**

A user clicks Add Task several times before the first API request completes.

This can create duplicate tasks.

**Solution:** Use a loading state, a synchronous ref guard, and backend idempotency.

```javascript
const [isSubmitting, setIsSubmitting] = useState(false);
const submitLock = useRef(false);

const addTask = async (e) => {
  e.preventDefault();

  if (submitLock.current) return;

  const text = newTask.trim();

  if (!text) return;

  submitLock.current = true;
  setIsSubmitting(true);

  try {
    await createTaskApi({ text });
    setNewTask("");
  } catch (error) {
    console.error("Unable to create task", error);
  } finally {
    submitLock.current = false;
    setIsSubmitting(false);
  }
};
```

Button:

```javascript
<button type="submit" disabled={isSubmitting}>
  {isSubmitting ? "Adding..." : "Add Task"}
</button>
```

**Why use both&#x20;**`useRef`**&#x20;and&#x20;**`useState`**?**

| useRef                                     | useState                 |
| ------------------------------------------ | ------------------------ |
| Synchronous lock                           | UI loading indicator     |
| Does not trigger render                    | Triggers render          |
| Prevents rapid duplicate handler execution | Displays disabled button |

**Backend requirement:** Send an idempotency key with the request. The backend should return the original result when the same operation is retried.

A client-side lock alone cannot guarantee exactly-once task creation.

## **3. Two API updates finish out of order**

**Problem:**

The user edits a task twice:

1. First request: `Task A → Task B`.
2. Second request: `Task B → Task C`.
3. Second request completes first.
4. First request completes later.

Without protection, the older response might overwrite the newer state.

**Solution A: Request sequence number**

For a simple client-side latest-response-wins policy:

```javascript
const requestVersion = useRef({});

async function updateTask(taskId, text) {
  const version =
    (requestVersion.current[taskId] || 0) + 1;

  requestVersion.current[taskId] = version;

  try {
    const updatedTask = await updateTaskApi(
      taskId,
      text
    );

    if (requestVersion.current[taskId] !== version) {
      return;
    }

    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? updatedTask : task
      )
    );
  } catch (error) {
    console.error(error);
  }
}
```

This prevents an older response from overwriting a newer response in this client.

**Solution B: Backend versioning**

For production applications, use optimistic concurrency control.

Example:

```json
{
  "id": "task-101",
  "text": "Prepare React interview",
  "version": 5
}
```

Send the expected version with the update:

```http
PATCH /api/tasks/task-101
```

```json
{
  "text": "Prepare senior React interview",
  "expectedVersion": 5
}
```

The backend updates only if the current version is still 5. Otherwise, it returns `409 Conflict` or an appropriate precondition failure.

**Senior point:** Client request IDs protect the UI from stale responses. Backend version checks protect the actual data from concurrent writes.

## **4. Task changes from Active to Completed while Active filter is selected**

**Problem:**

The user is viewing Active tasks and marks one as completed.

Should the task remain visible?

**Expected behavior:** It should disappear because it no longer matches the Active filter.

The important point is that filtered tasks should be derived from the original task state.

```javascript
const filteredTasks = useMemo(() => {
  if (filter === "active") {
    return tasks.filter((task) => !task.completed);
  }

  if (filter === "completed") {
    return tasks.filter((task) => task.completed);
  }

  return tasks;
}, [tasks, filter]);
```

Toggle completion:

```javascript
const toggleTask = (id) => {
  setTasks((prev) =>
    prev.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    )
  );
};
```

**Avoid this approach:**

```javascript
const [filteredTasks, setFilteredTasks] = useState([]);
```

Maintaining both `tasks` and a separate `filteredTasks` state can cause synchronization bugs.

**Senior consideration:** If the task disappears immediately after clicking Complete, provide accessible feedback such as:

```javascript
<p role="status">
  Task marked as completed.
</p>
```

## **5. Browser refreshes while an edit is in progress**

**Problem:**

1. User starts editing a task.
2. Changes the task text.
3. Refreshes the browser.
4. Unsaved changes disappear.

First decide whether the product should preserve unsaved drafts.

**Solution: Persist the draft separately from the saved task.**

```javascript
const DRAFT_KEY = "task-edit-draft";

const [editingTask, setEditingTask] = useState(() => {
  try {
    const saved = localStorage.getItem(DRAFT_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
});

useEffect(() => {
  try {
    if (editingTask) {
      localStorage.setItem(
        DRAFT_KEY,
        JSON.stringify(editingTask)
      );
    } else {
      localStorage.removeItem(DRAFT_KEY);
    }
  } catch (error) {
    console.error("Unable to persist draft", error);
  }
}, [editingTask]);
```

When saving or cancelling, clear the draft.

**Production considerations:**

- Validate the restored draft.
- Check whether the task still exists.
- Check whether the server version has changed.
- Handle corrupted or unavailable local storage.
- Avoid storing sensitive information in browser storage.

For collaborative applications, server-side draft persistence may be more appropriate.

## **6. Backend updates successfully, but the response is lost**

Important distributed-systems scenario

**Problem:**

1. User clicks Save.
2. Backend successfully updates the task.
3. Network connection drops.
4. Browser never receives the response.
5. UI shows an error.

The important question is:

**Did the operation fail, or did only the response fail?**

The client cannot safely assume the operation failed.

**Solution: Use an idempotency key and reconcile with the backend.**

Example request:

```http
PATCH /api/tasks/task-101
Idempotency-Key: update-task-abc123
```

```json
{
  "text": "Complete React preparation"
}
```

Backend responsibilities:

1. Receive the idempotency key.
2. Check whether that operation was already processed.
3. If processed, return the stored result.
4. Otherwise, perform the update and persist the operation result.
5. Return the updated task.

Client retry:

```javascript
async function saveTaskWithRetry(task, operationId) {
  return updateTaskApi(task.id, {
    text: task.text,
    idempotencyKey: operationId,
  });
}
```

Use the **same operation ID** when retrying the same logical operation.

If the client still cannot determine the result, fetch the task from the backend and reconcile the UI.

**Senior point:** A timeout does not mean the backend transaction failed. This is an ambiguous operation outcome.

## **7. User opens the same task in two browser tabs**

**Problem:**

Both tabs load the same task.

- Tab A changes the task to Completed.
- Tab B changes the task name.
- Both save their updates.

Without concurrency protection, one update could overwrite the other.

**Solution A: Optimistic concurrency control**

Use a version number.

Initial task:

```json
{
  "id": "task-101",
  "text": "Prepare interview",
  "completed": false,
  "version": 3
}
```

Tab A updates using version 3. Backend saves version 4.

Tab B also submits using version 3.

Backend detects that the version has changed and returns a conflict.

Tab B can then:

- Fetch the latest task.
- Compare the changes.
- Merge compatible changes.
- Ask the user to resolve conflicting changes.

**Solution B: BroadcastChannel**

The browser's BroadcastChannel API can notify other tabs belonging to the same origin.

```javascript
useEffect(() => {
  const channel = new BroadcastChannel("task-updates");

  channel.onmessage = (event) => {
    if (event.data.type === "TASK_UPDATED") {
      refreshTasks();
    }
  };

  return () => channel.close();
}, []);

function notifyOtherTabs(taskId) {
  const channel = new BroadcastChannel("task-updates");

  channel.postMessage({
    type: "TASK_UPDATED",
    taskId,
  });

  channel.close();
}
```

This is useful for refreshing other tabs when a task changes.

**Important:** BroadcastChannel provides notification, not concurrency control. The backend must still validate versions.

## **8. A task is deleted by another user while the current user edits it**

Collaborative application scenario

**Problem:**

1. User A opens Task 101.
2. User B deletes Task 101.
3. User A edits Task 101.
4. User A clicks Save.
5. Backend discovers that the task no longer exists.

The backend should reject the update rather than silently recreating the deleted task.

**Solution: Handle the API response and reconcile local state.**

```javascript
async function saveTask(task) {
  try {
    const updatedTask = await updateTaskApi(task);

    setTasks((prev) =>
      prev.map((item) =>
        item.id === updatedTask.id
          ? updatedTask
          : item
      )
    );

    setEditingTask(null);
  } catch (error) {
    if (error.status === 404 || error.status === 410) {
      setTasks((prev) =>
        prev.filter((item) => item.id !== task.id)
      );

      setEditingTask(null);

      setMessage(
        "This task was deleted by another user."
      );

      return;
    }

    if (error.status === 409) {
      setMessage(
        "This task was modified by another user. Refresh and review the changes."
      );

      return;
    }

    setMessage("Unable to save task. Please try again.");
  }
}
```

The backend should enforce:

- Task existence.
- User authorization.
- Version checks.
- Atomic updates.

For collaborative applications, WebSocket or Server-Sent Events can notify other users about task deletion immediately. The API must still enforce correctness if notifications are delayed or missed.

# **9. Summary: Which technology solves which problem?**

| Scenario                  | Main solution                              |
| ------------------------- | ------------------------------------------ |
| Delete while editing      | Clear editing state and validate existence |
| Multiple Add clicks       | Ref lock + loading state + idempotency     |
| Out-of-order requests     | Request IDs + backend versions             |
| Filter changes            | Derived state with filtering               |
| Refresh during editing    | Draft persistence                          |
| Response lost             | Idempotent retry + reconciliation          |
| Multiple browser tabs     | BroadcastChannel + backend versioning      |
| Another user deletes task | Backend validation + conflict handling     |

# **10. Senior React interview: architecture to remember**

**Task Management Architecture**

**React UI**

TaskForm · TaskList · TaskItem · TaskFilters

**Client State Management**

useReducer · Optimistic UI · Draft state

**API / Backend**

Validation · Authorization · Idempotency · Versioning

**Database**

Persistent tasks · Transactions · Concurrency control

**Interview-ready answer:**

"For a production task-management application, I would use React state or useReducer for client-side task management, derive filtered data instead of duplicating state, and use optimistic updates where appropriate. I would handle duplicate submissions using idempotency keys, stale responses using request identifiers, and concurrent edits using backend versioning. For multiple tabs or collaborative users, I would use browser messaging or WebSockets for notifications, while keeping the backend as the source of truth."

**The most important senior-level principle:** React handles UI consistency; the backend must guarantee data consistency.