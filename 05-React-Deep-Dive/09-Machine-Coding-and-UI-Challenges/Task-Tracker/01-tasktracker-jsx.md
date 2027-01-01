Here is a complete, self-contained **Task Tracker** component written in modern React (with hooks). It includes:

- Adding new tasks with basic validation.
- Toggling completion status.
- Deleting tasks.
- Filtering (`All`, `Active`, `Completed`).
- Persistent state using `localStorage`.
- Styled using clean, responsive Tailwind CSS (or inline styles/classes easily swappable).

---

### `TaskTracker.jsx`

```js
import React, { useState, useEffect } from "react";

export default function TaskTracker() {
  // Initialize state from localStorage or fallback to default sample tasks
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("react_tasks");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved tasks", e);
      }
    }
    return [
      { id: 1, text: "Set up Vite and Tailwind CSS", completed: true },
      { id: 2, text: "Implement task filtering logic", completed: false },
      { id: 3, text: "Connect state to localStorage", completed: false },
    ];
  });

  const [inputVal, setInputVal] = useState("");
  const [filter, setFilter] = useState("all"); // 'all' | 'active' | 'completed'

  // Persist tasks whenever they change
  useEffect(() => {
    localStorage.setItem("react_tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Handler: Add a new task
  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmed = inputVal.trim();
    if (!trimmed) return;

    const newTask = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now(),
      text: trimmed,
      completed: false,
    };

    setTasks((prev) => [newTask, ...prev]);
    setInputVal("");
  };

  // Handler: Toggle complete status
  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  // Handler: Delete task
  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // Filtered task computation
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const activeCount = tasks.filter((t) => !t.completed).length;

  return (
    <div className="max-w-md mx-auto my-10 p-6 bg-white rounded-xl shadow-lg border border-slate-100 font-sans">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Task Tracker</h1>
        <p className="text-sm text-slate-500">
          {activeCount} {activeCount === 1 ? "task" : "tasks"} remaining
        </p>
      </header>

      {/* Input Form */}
      <form onSubmit={handleAddTask} className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="What needs to be done?"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          className="flex-1 px-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition shadow-sm"
        >
          Add
        </button>
      </form>

      {/* Filter Tabs */}
      <div className="flex justify-center gap-2 mb-4 p-1 bg-slate-100 rounded-lg text-xs font-medium">
        {["all", "active", "completed"].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`flex-1 py-1.5 capitalize rounded-md transition ${
              filter === type
                ? "bg-white text-slate-800 shadow-sm font-semibold"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Task List */}
      <ul className="divide-y divide-slate-100">
        {filteredTasks.length === 0 ? (
          <li className="py-8 text-center text-sm text-slate-400">
            No {filter !== "all" ? filter : ""} tasks found.
          </li>
        ) : (
          filteredTasks.map((task) => (
            <li
              key={task.id}
              className="group flex items-center justify-between py-3 gap-3 transition"
            >
              <label className="flex items-center gap-3 flex-1 cursor-pointer overflow-hidden">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleTask(task.id)}
                  className="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500 cursor-pointer"
                />
                <span
                  className={`text-sm truncate select-none ${
                    task.completed
                      ? "line-through text-slate-400"
                      : "text-slate-700"
                  }`}
                >
                  {task.text}
                </span>
              </label>

              <button
                onClick={() => handleDeleteTask(task.id)}
                title="Delete task"
                className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 rounded transition"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
```

---

### Key React Concepts Used

1. **Lazy State Initialization (`useState(() => ...))`:** Prevents reading from `localStorage` on every render, executing the parsing only during initial mount.
2. **Derived State:** The filtered task list (`filteredTasks`) and remaining count (`activeCount`) are computed during render rather than kept in redundant state variables, preventing state desynchronization.
3. **Controlled Component:** The input box binds its value directly to `inputVal` and updates via `onChange`.
4. **Immutable Updates:** State setters update arrays using the spread operator (`[...prev]`) and array methods like `.map()` and `.filter()`.

---

Your Task Tracker is a good example of a React CRUD application. Let's review it from a **Senior React Developer interview perspective**, including production improvements and real-world scenarios.

# **1. Understand the architecture**

**TaskTracker**

Parent component

**TaskForm**

Add tasks

**TaskFilters**

All / Active / Completed

**TaskList**

Render tasks

**TaskSummary**

Remaining count

**State and persistence**

useState · useEffect · localStorage

# **2. Important improvements to your implementation**

Your implementation is correct for a basic task tracker, but I would improve these areas before using it in production.

| Area              | Current implementation | Improvement               |
| ----------------- | ---------------------- | ------------------------- |
| Persistence       | localStorage           | Handle storage errors     |
| IDs               | randomUUID / Date.now  | Use guaranteed unique IDs |
| Filtering         | Array filter           | Keep as derived state     |
| State updates     | Functional updates     | Already good              |
| Large task lists  | Render all tasks       | Virtualization            |
| Cross-tab updates | Not implemented        | BroadcastChannel          |
| Data validation   | Basic empty check      | Validate task schema      |
| Editing           | Not implemented        | Add edit functionality    |

### **Important issue: localStorage**

This code can fail in environments where browser storage is unavailable:

```javascript
const saved = localStorage.getItem("react_tasks");
```

Also, malformed or outdated stored data should not be trusted.

A safer storage helper:

```javascript
function loadTasks() {
  try {
    const saved = localStorage.getItem("react_tasks");

    if (!saved) return [];

    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (task) =>
        task &&
        typeof task.id === "string" &&
        typeof task.text === "string" &&
        typeof task.completed === "boolean",
    );
  } catch {
    return [];
  }
}
```

For this approach, make sure newly generated IDs are strings.

# **3. Senior React interview questions**

Here are 15 practical questions based on your implementation.

| #   | Interview question                             | Concept           |
| --- | ---------------------------------------------- | ----------------- |
| 1   | Why use lazy initialization with useState?     | Initial rendering |
| 2   | Why calculate filteredTasks during rendering?  | Derived state     |
| 3   | Why use functional state updates?              | State batching    |
| 4   | How would you implement task editing?          | Immutable updates |
| 5   | How would you implement undo/redo?             | State history     |
| 6   | How would you synchronize tasks across tabs?   | BroadcastChannel  |
| 7   | What happens if localStorage fails?            | Error handling    |
| 8   | How would you handle 100,000 tasks?            | Virtualization    |
| 9   | How would you implement server persistence?    | API integration   |
| 10  | How would you prevent duplicate task creation? | Validation        |
| 11  | How would you implement search and sorting?    | Derived state     |
| 12  | How would you avoid unnecessary re-renders?    | React.memo        |
| 13  | When would you use useReducer?                 | Complex state     |
| 14  | How would you implement optimistic updates?    | Server state      |
| 15  | How would you handle concurrent updates?       | Data consistency  |

# **4. Advanced real-world scenario**

Imagine this Task Tracker becomes an enterprise application used by 1,000 employees.

Requirements:

1. Users can create, update, and delete tasks.
2. Tasks are stored in MongoDB.
3. Multiple users can collaborate on shared tasks.
4. Users can edit tasks from multiple browser tabs.
5. WebSocket updates synchronize changes.
6. Users can work offline.
7. API responses can arrive out of order.
8. Users can undo and redo changes.
9. Task permissions can change dynamically.
10. The application must prevent stale updates from overwriting newer data.

### **Proposed architecture**

```plaintext
React Application
│
├── TaskForm
├── TaskList
├── TaskFilters
├── TaskEditor
│
├── useTasks
├── useTaskMutations
├── useTaskHistory
└── useTaskSync
       │
       ├── REST API
       ├── WebSocket
       └── IndexedDB
             │
             ▼
       Node.js / Express
             │
       ├── Authorization
       ├── Task Service
       ├── Conflict Resolution
       └── Audit Service
             │
             ▼
           MongoDB
```

## **5. Important distributed systems concepts**

### **A. Prevent stale updates using optimistic concurrency control**

Suppose two employees open the same task at version 5.

- Employee A updates the title.
- Employee B updates the description.
- Employee A saves version 6.
- Employee B tries to save using version 5.

The backend should detect the stale version.

Example:

```javascript
const result = await Task.updateOne(
  {
    _id: taskId,
    version: expectedVersion,
  },
  {
    $set: {
      description: newDescription,
    },
    $inc: {
      version: 1,
    },
  },
);

if (result.modifiedCount === 0) {
  throw new Error("TASK_VERSION_CONFLICT");
}
```

The client receives a conflict response and reconciles with the latest task.

### **B. Synchronize browser tabs**

Use BroadcastChannel:

```javascript
const channel = new BroadcastChannel("task_updates");

channel.postMessage({
  type: "TASK_UPDATED",
  taskId: "task-101",
  version: 6,
});
```

Other tabs receive the notification and refresh the relevant task.

The backend remains authoritative; BroadcastChannel is only a same-browser notification mechanism.

### **C. Handle offline changes**

Use IndexedDB for durable offline task operations.

When connectivity returns:

1. Fetch the latest server state.
2. Replay pending operations.
3. Check expected versions.
4. Resolve conflicts.
5. Remove successfully synchronized operations.

Do not blindly upload an entire outdated task list.

# **6. Next senior-level coding challenge**

Consider this production scenario:

**Two browser tabs update the same task simultaneously.**

Initial task:

```json
{
  "id": "T101",
  "title": "Complete banking dashboard",
  "status": "Pending",
  "version": 10
}
```

Events:

1. Tab A changes status to `Completed`.
2. Tab B changes title to `Dashboard development`.
3. Both tabs submit version 10.
4. Tab A's request reaches the backend first.
5. Backend saves version 11.
6. Tab B receives a version conflict.
7. A delayed WebSocket message containing version 10 arrives in Tab B.
8. Tab B also has an unsaved local edit.

**Interview question:**

How would you design conflict resolution so that:

- Tab B does not lose its unsaved title.
- The old WebSocket message cannot overwrite version 11.
- Independent field updates can be preserved when safe.
- Concurrent updates to the same field are detected.
- Undo/redo still works correctly?

This is an excellent senior React + Node.js + MongoDB concurrency interview problem.
