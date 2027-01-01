# Todoapp

```js
import React, { useState } from "react";
import useList from "./useList";

const TodoApp = () => {
  const { list, addItem, removeItem, updateItem, clearList } = useList();
  const [newTask, setNewTask] = useState("");
  const [editTask, setEditTask] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleAddTask = () => {
    if (newTask) {
      addItem(newTask);
      setNewTask("");
    }
  };

  const handleEditTask = () => {
    if (editIndex !== null && editTask) {
      updateItem(editIndex, editTask);
      setEditIndex(null);
      setEditTask("");
    }
  };

  return (
    <div>
      <h2>Todo App</h2>

      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Add new task"
      />
      <button onClick={handleAddTask}>Add Task</button>

      {editIndex !== null && (
        <>
          <input
            type="text"
            value={editTask}
            onChange={(e) => setEditTask(e.target.value)}
            placeholder="Edit task"
          />
          <button onClick={handleEditTask}>Update Task</button>
        </>
      )}

      <ul>
        {list.map((task, index) => (
          <li key={index}>
            {task}
            <button onClick={() => removeItem(index)}>Remove</button>
            <button
              onClick={() => {
                setEditTask(task);
                setEditIndex(index);
              }}
            >
              Edit
            </button>
          </li>
        ))}
      </ul>

      <button onClick={clearList}>Clear All</button>
    </div>
  );
};

export default TodoApp;
```

This **`TodoApp`** is a clean, minimal consumer of your `useList` hook. Since it shares the same core structure as `ListManager`, here is a concise code review focused on the exact edge cases and upgrades to watch out for, plus a few quick interview talking points.

---

### **1. Subtle Bugs & Quick Upgrades**

- **`editIndex` drift on remove / clear:**
- Removing an item _before_ the task currently being edited shifts the array, so `editIndex` silently points to the wrong task when you click **Update Task**.
- Removing the task currently being edited—or clicking **Clear All**—leaves the edit `<input>` mounted with stale `editTask` text.
- **Fix:** Decrement `editIndex` when `index < editIndex`, cancel edit mode when `index === editIndex`, and reset `editIndex` + `editTask` on `clearList`. (Long-term, switching `useList` to objects with `crypto.randomUUID()` eliminates index drift completely.)

- **Whitespace-only tasks slip through:**
  `if (newTask)` and `if (editTask)` accept `"   "`. Check `const trimmed = newTask.trim(); if (!trimmed) return;` and pass `trimmed` to `addItem` / `updateItem`.
- **Form semantics & keyboard support:**
  Wrapping both the **Add** and **Edit** inputs in `<form onSubmit={...}>` gives users native `Enter`-to-submit behavior. Adding a **Cancel** button, an `Escape` handler to exit edit mode, and explicit `type="button"` on **Remove** / **Edit** / **Clear All** rounds out keyboard ergonomics.
- **Accessibility & empty state:**
- Add `aria-label`s to the inputs and row buttons (`aria-label={`Remove ${task}`}`, `aria-label={`Edit ${task}`}`).
- Disable **Clear All** when `list.length === 0` and show a short empty-state message.
- Add an always-mounted `aria-live="polite"` region if you want screen readers to announce task additions, edits, removals, and clears.

---

### **2. High-Signal Interview Questions from This Snippet**

- **Q1. Why is `key={index}` risky specifically in a Todo app with `removeItem`?**
- _Answer:_ When a task is removed from the middle of the list, every subsequent item gets a new index key—which can cause React to pair existing DOM/component state (like focus or uncontrolled input values) with the wrong task.

- **Q2. What's the benefit of pairing this component with your `useList` hook instead of keeping `useState([])` inside `TodoApp`?**
- _Answer:_ It decouples collection mutations (`addItem`, `removeItem`, `updateItem`, `clearList`) from UI concerns (`newTask`, `editTask`, `editIndex`), keeps the component readable, and lets `useList` enforce functional updaters, bounds checks, and memoized `useCallback` references in one place.

Here is the refactored **`TodoApp`** with all requested improvements applied while staying compatible with your existing **`useList`** hook:

- **Fixes the `editIndex` shift bug:**
- Removing a task _before_ the row being edited (`index < editIndex`) decrements `editIndex` by `1` so it stays locked onto the same task.
- Removing the exact task currently being edited (`index === editIndex`) or clicking **Clear All** resets edit state cleanly.

- **Trims inputs:** Rejects whitespace-only entries and passes trimmed text to `addItem` / `updateItem`.
- **Form semantics & keyboard ergonomics:** Wraps both **Add** and **Edit** inputs in `<form onSubmit={...}>` for native `Enter`-to-submit, adds a **Cancel** button, supports `Escape` to exit edit mode, auto-focuses and selects text when editing begins, and adds explicit `type="button"` on non-submit buttons.
- **Accessible live region (`aria-live="polite"`):** Uses an always-mounted, visually hidden status region with a brief reset trick so back-to-back identical announcements are still read aloud by screen readers.

---

### `TodoApp.jsx`

```js
import React, { useEffect, useRef, useState } from "react";
import useList from "./useList";

const TodoApp = () => {
  const { list, addItem, removeItem, updateItem, clearList } = useList();
  const [newTask, setNewTask] = useState("");
  const [editTask, setEditTask] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Screen-reader live region state + timer ref
  const [announcement, setAnnouncement] = useState("");
  const announceTimerRef = useRef(null);
  const editInputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    };
  }, []);

  // Auto-focus & select text whenever a task enters edit mode
  useEffect(() => {
    if (editIndex !== null && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [editIndex]);

  // Brief clear before setting ensures consecutive identical messages are still announced
  const announce = (message) => {
    if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    setAnnouncement("");
    announceTimerRef.current = setTimeout(() => {
      setAnnouncement(message);
    }, 30);
  };

  const cancelEdit = (shouldAnnounce = true) => {
    if (shouldAnnounce && editIndex !== null) {
      announce("Edit canceled.");
    }
    setEditIndex(null);
    setEditTask("");
  };

  // CREATE
  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmed = newTask.trim();
    if (!trimmed) return;

    addItem(trimmed);
    setNewTask("");
    announce(`Added task "${trimmed}".`);
  };

  // UPDATE
  const handleEditTask = (e) => {
    e.preventDefault();
    const trimmed = editTask.trim();
    if (editIndex === null || !trimmed) return;

    const previousTask = list[editIndex];
    updateItem(editIndex, trimmed);
    setEditIndex(null);
    setEditTask("");

    if (previousTask && previousTask !== trimmed) {
      announce(`Updated task "${previousTask}" to "${trimmed}".`);
    } else {
      announce(`Saved task "${trimmed}".`);
    }
  };

  const handleEditKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      cancelEdit(true);
    }
  };

  // DELETE (keeps editIndex aligned with the task being edited)
  const handleRemoveTask = (index) => {
    const removedTask = list[index];
    removeItem(index);

    if (editIndex !== null) {
      if (index === editIndex) {
        cancelEdit(false);
      } else if (index < editIndex) {
        setEditIndex((prev) => (prev !== null ? prev - 1 : null));
      }
    }

    if (removedTask !== undefined) {
      announce(`Removed task "${removedTask}".`);
    }
  };

  // CLEAR ALL
  const handleClearAll = () => {
    if (list.length === 0) return;
    clearList();
    cancelEdit(false);
    announce("Cleared all tasks.");
  };

  return (
    <div
      style={{
        maxWidth: "480px",
        margin: "2rem auto",
        fontFamily: "sans-serif",
      }}
    >
      <h2>Todo App</h2>

      {/* Visually hidden live region (always mounted so screen readers catch updates) */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        style={srOnlyStyle}
      >
        {announcement}
      </div>

      {/* Add Task Form */}
      <form
        onSubmit={handleAddTask}
        style={{ display: "flex", gap: "8px", marginBottom: "1rem" }}
      >
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add new task"
          aria-label="New task"
          style={{ flex: 1, padding: "8px" }}
        />
        <button type="submit" style={{ padding: "8px 14px" }}>
          Add Task
        </button>
      </form>

      {/* Edit Task Form */}
      {editIndex !== null && (
        <form
          onSubmit={handleEditTask}
          onKeyDown={handleEditKeyDown}
          style={{ display: "flex", gap: "8px", marginBottom: "1rem" }}
        >
          <input
            ref={editInputRef}
            type="text"
            value={editTask}
            onChange={(e) => setEditTask(e.target.value)}
            placeholder="Edit task"
            aria-label="Edit task"
            style={{ flex: 1, padding: "8px" }}
          />
          <button type="submit" style={{ padding: "8px 12px" }}>
            Update Task
          </button>
          <button
            type="button"
            onClick={() => cancelEdit(true)}
            style={{ padding: "8px 12px" }}
          >
            Cancel
          </button>
        </form>
      )}

      {/* Task List */}
      {list.length === 0 ? (
        <p style={{ color: "#666" }}>No tasks yet. Add one above.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {list.map((task, index) => (
            <li
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px 0",
                borderBottom: "1px solid #eee",
              }}
            >
              <span>
                {task}
                {editIndex === index && (
                  <em
                    style={{
                      marginLeft: "6px",
                      fontSize: "0.85em",
                      color: "#6b7280",
                    }}
                  >
                    (editing)
                  </em>
                )}
              </span>
              <div style={{ display: "flex", gap: "6px" }}>
                <button
                  type="button"
                  onClick={() => {
                    setEditTask(task);
                    setEditIndex(index);
                    announce(`Editing task "${task}".`);
                  }}
                  aria-label={`Edit ${task}`}
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleRemoveTask(index)}
                  aria-label={`Remove ${task}`}
                  style={{ color: "red" }}
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Clear All */}
      <button
        type="button"
        onClick={handleClearAll}
        disabled={list.length === 0}
        style={{ marginTop: "1rem", padding: "8px 14px" }}
      >
        Clear All
      </button>
    </div>
  );
};

// Standard visually-hidden CSS (keeps element accessible to screen readers)
const srOnlyStyle = {
  position: "absolute",
  width: "1px",
  height: "1px",
  padding: 0,
  margin: "-1px",
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: 0,
};

export default TodoApp;
```

Here is the refactored **`useList`** hook and **`TodoApp`** component using stable **`{ id, text, completed }`** objects powered by `crypto.randomUUID()`, completely removing index-based keying and `editIndex` drift bugs.

### What Changed

- **`useList.js`:**
- Stores objects shaped as `{ id, text, completed }`.
- `addItem(text)` generates a unique `id` via `crypto.randomUUID()` and defaults `completed: false`.
- `removeItem(id)`, `updateItem(id, newText)`, and `toggleItem(id)` operate by stable `id` using functional `setState` updaters and `useCallback`.

- **`TodoApp.jsx`:**
- Uses `key={task.id}` and `editingId` instead of `index` / `editIndex`.
- Adds a **toggle-completed checkbox** with strikethrough styling and accessible labels (`aria-label={`Mark "${task.text}" as ...`}`).
- Preserves **trimmed inputs**, **form semantics (`Enter` to save, `Escape` to cancel)**, **auto-focus + text selection**, and the **`aria-live="polite"`** status region.

---

### 1. `useList.js`

```javascript
import { useCallback, useState } from "react";

export default function useList(initialList = []) {
  const [list, setList] = useState(initialList);

  const addItem = useCallback((text) => {
    const newItem = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    };
    setList((prev) => [...prev, newItem]);
    return newItem;
  }, []);

  const removeItem = useCallback((id) => {
    setList((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateItem = useCallback((id, newText) => {
    setList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, text: newText } : item)),
    );
  }, []);

  const toggleItem = useCallback((id) => {
    setList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  }, []);

  const clearList = useCallback(() => {
    setList([]);
  }, []);

  return {
    list,
    addItem,
    removeItem,
    updateItem,
    toggleItem,
    clearList,
  };
}
```

---

### 2. `TodoApp.jsx`

```js
import React, { useEffect, useRef, useState } from "react";
import useList from "./useList";

const TodoApp = () => {
  const { list, addItem, removeItem, updateItem, toggleItem, clearList } =
    useList();
  const [newTask, setNewTask] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTask, setEditTask] = useState("");

  // Screen-reader live region state + timer ref
  const [announcement, setAnnouncement] = useState("");
  const announceTimerRef = useRef(null);
  const editInputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    };
  }, []);

  // Auto-focus & select text whenever edit mode opens or switches rows
  useEffect(() => {
    if (editingId !== null && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [editingId]);

  // Brief clear before setting ensures consecutive identical messages are still announced
  const announce = (message) => {
    if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    setAnnouncement("");
    announceTimerRef.current = setTimeout(() => {
      setAnnouncement(message);
    }, 30);
  };

  const cancelEdit = (shouldAnnounce = true) => {
    if (shouldAnnounce && editingId !== null) {
      announce("Edit canceled.");
    }
    setEditingId(null);
    setEditTask("");
  };

  // CREATE
  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmed = newTask.trim();
    if (!trimmed) return;

    addItem(trimmed);
    setNewTask("");
    announce(`Added task "${trimmed}".`);
  };

  // UPDATE
  const handleUpdateTask = (e) => {
    e.preventDefault();
    const trimmed = editTask.trim();
    if (editingId === null || !trimmed) return;

    const previousTask = list.find((task) => task.id === editingId);
    updateItem(editingId, trimmed);
    setEditingId(null);
    setEditTask("");

    if (previousTask && previousTask.text !== trimmed) {
      announce(`Updated task "${previousTask.text}" to "${trimmed}".`);
    } else {
      announce(`Saved task "${trimmed}".`);
    }
  };

  const handleEditKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      cancelEdit(true);
    }
  };

  // TOGGLE COMPLETED
  const handleToggleTask = (task) => {
    toggleItem(task.id);
    announce(
      `Marked "${task.text}" as ${!task.completed ? "completed" : "incomplete"}.`,
    );
  };

  // DELETE
  const handleRemoveTask = (task) => {
    removeItem(task.id);
    if (editingId === task.id) {
      cancelEdit(false);
    }
    announce(`Removed task "${task.text}".`);
  };

  // CLEAR ALL
  const handleClearAll = () => {
    if (list.length === 0) return;
    clearList();
    cancelEdit(false);
    announce("Cleared all tasks.");
  };

  return (
    <div
      style={{
        maxWidth: "480px",
        margin: "2rem auto",
        fontFamily: "sans-serif",
      }}
    >
      <h2>Todo App</h2>

      {/* Visually hidden live region (always mounted so screen readers catch updates) */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        style={srOnlyStyle}
      >
        {announcement}
      </div>

      {/* Add Task Form */}
      <form
        onSubmit={handleAddTask}
        style={{ display: "flex", gap: "8px", marginBottom: "1rem" }}
      >
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add new task"
          aria-label="New task"
          style={{ flex: 1, padding: "8px" }}
        />
        <button type="submit" style={{ padding: "8px 14px" }}>
          Add Task
        </button>
      </form>

      {/* Edit Task Form */}
      {editingId !== null && (
        <form
          onSubmit={handleUpdateTask}
          onKeyDown={handleEditKeyDown}
          style={{ display: "flex", gap: "8px", marginBottom: "1rem" }}
        >
          <input
            ref={editInputRef}
            type="text"
            value={editTask}
            onChange={(e) => setEditTask(e.target.value)}
            placeholder="Edit task"
            aria-label="Edit task"
            style={{ flex: 1, padding: "8px" }}
          />
          <button type="submit" style={{ padding: "8px 12px" }}>
            Update Task
          </button>
          <button
            type="button"
            onClick={() => cancelEdit(true)}
            style={{ padding: "8px 12px" }}
          >
            Cancel
          </button>
        </form>
      )}

      {/* Task List */}
      {list.length === 0 ? (
        <p style={{ color: "#666" }}>No tasks yet. Add one above.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {list.map((task) => (
            <li
              key={task.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px 0",
                borderBottom: "1px solid #eee",
              }}
            >
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  flex: 1,
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleTask(task)}
                  aria-label={`Mark "${task.text}" as ${
                    task.completed ? "incomplete" : "completed"
                  }`}
                />
                <span
                  style={{
                    textDecoration: task.completed ? "line-through" : "none",
                    color: task.completed ? "#6b7280" : "inherit",
                  }}
                >
                  {task.text}
                </span>
                {editingId === task.id && (
                  <em style={{ fontSize: "0.85em", color: "#6b7280" }}>
                    (editing)
                  </em>
                )}
              </label>

              <div style={{ display: "flex", gap: "6px" }}>
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(task.id);
                    setEditTask(task.text);
                    announce(`Editing task "${task.text}".`);
                  }}
                  aria-label={`Edit ${task.text}`}
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleRemoveTask(task)}
                  aria-label={`Remove ${task.text}`}
                  style={{ color: "red" }}
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Clear All */}
      <button
        type="button"
        onClick={handleClearAll}
        disabled={list.length === 0}
        style={{ marginTop: "1rem", padding: "8px 14px" }}
      >
        Clear All
      </button>
    </div>
  );
};

// Standard visually-hidden CSS (keeps element accessible to screen readers)
const srOnlyStyle = {
  position: "absolute",
  width: "1px",
  height: "1px",
  padding: 0,
  margin: "-1px",
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: 0,
};

export default TodoApp;
```

Yes, add All, Active, and Completed filter tabs plus a Clear Completed button and remaining-count indicator to TodoApp.

Here is the updated **`useList`** hook and **`TodoApp`** component with **All / Active / Completed filter tabs**, a **remaining-count indicator**, and a **Clear Completed** button—keeping the existing `crypto.randomUUID()` IDs, keyboard shortcuts (`Enter`/`Escape`), auto-focus, and `aria-live="polite"` announcements intact.

### What Was Added

- **`useList.js`:** Added `clearCompleted` (memoized with `useCallback` and a functional `setList` updater).
- **`TodoApp.jsx`:**
- Accessible tab bar (`role="tablist"`, `role="tab"`, `aria-selected`) for **All**, **Active**, and **Completed** with live counts on each tab.
- Derived `remainingCount`, `completedCount`, and `filteredList` via `useMemo`.
- **Remaining-count indicator** (`"2 items left"`, properly pluralized).
- **Clear Completed** button (disabled when `completedCount === 0`), which also cancels edit mode cleanly if the currently edited task was completed and cleared.
- Context-aware empty states for each filter tab (e.g., _"No active tasks."_ / _"No completed tasks yet."_).

---

### 1. `useList.js`

```javascript
import { useCallback, useState } from "react";

export default function useList(initialList = []) {
  const [list, setList] = useState(initialList);

  const addItem = useCallback((text) => {
    const newItem = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    };
    setList((prev) => [...prev, newItem]);
    return newItem;
  }, []);

  const removeItem = useCallback((id) => {
    setList((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateItem = useCallback((id, newText) => {
    setList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, text: newText } : item)),
    );
  }, []);

  const toggleItem = useCallback((id) => {
    setList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  }, []);

  const clearCompleted = useCallback(() => {
    setList((prev) => prev.filter((item) => !item.completed));
  }, []);

  const clearList = useCallback(() => {
    setList([]);
  }, []);

  return {
    list,
    addItem,
    removeItem,
    updateItem,
    toggleItem,
    clearCompleted,
    clearList,
  };
}
```

---

### 2. `TodoApp.jsx`

```js
import React, { useEffect, useMemo, useRef, useState } from "react";
import useList from "./useList";

const FILTERS = ["all", "active", "completed"];

const TodoApp = () => {
  const {
    list,
    addItem,
    removeItem,
    updateItem,
    toggleItem,
    clearCompleted,
    clearList,
  } = useList();

  const [newTask, setNewTask] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTask, setEditTask] = useState("");
  const [filter, setFilter] = useState("all");

  // Screen-reader live region state + timer ref
  const [announcement, setAnnouncement] = useState("");
  const announceTimerRef = useRef(null);
  const editInputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    };
  }, []);

  // Auto-focus & select text whenever edit mode opens or switches rows
  useEffect(() => {
    if (editingId !== null && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [editingId]);

  const announce = (message) => {
    if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    setAnnouncement("");
    announceTimerRef.current = setTimeout(() => {
      setAnnouncement(message);
    }, 30);
  };

  // Derived counts & filtered list
  const remainingCount = useMemo(
    () => list.filter((task) => !task.completed).length,
    [list],
  );
  const completedCount = list.length - remainingCount;

  const filteredList = useMemo(() => {
    if (filter === "active") return list.filter((task) => !task.completed);
    if (filter === "completed") return list.filter((task) => task.completed);
    return list;
  }, [list, filter]);

  const cancelEdit = (shouldAnnounce = true) => {
    if (shouldAnnounce && editingId !== null) {
      announce("Edit canceled.");
    }
    setEditingId(null);
    setEditTask("");
  };

  // CREATE
  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmed = newTask.trim();
    if (!trimmed) return;

    addItem(trimmed);
    setNewTask("");
    announce(`Added task "${trimmed}".`);
  };

  // UPDATE
  const handleUpdateTask = (e) => {
    e.preventDefault();
    const trimmed = editTask.trim();
    if (editingId === null || !trimmed) return;

    const previousTask = list.find((task) => task.id === editingId);
    updateItem(editingId, trimmed);
    setEditingId(null);
    setEditTask("");

    if (previousTask && previousTask.text !== trimmed) {
      announce(`Updated task "${previousTask.text}" to "${trimmed}".`);
    } else {
      announce(`Saved task "${trimmed}".`);
    }
  };

  const handleEditKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      cancelEdit(true);
    }
  };

  // TOGGLE COMPLETED
  const handleToggleTask = (task) => {
    toggleItem(task.id);
    announce(
      `Marked "${task.text}" as ${!task.completed ? "completed" : "incomplete"}.`,
    );
  };

  // DELETE
  const handleRemoveTask = (task) => {
    removeItem(task.id);
    if (editingId === task.id) {
      cancelEdit(false);
    }
    announce(`Removed task "${task.text}".`);
  };

  // CLEAR COMPLETED
  const handleClearCompleted = () => {
    if (completedCount === 0) return;

    const editingTask = list.find((task) => task.id === editingId);
    if (editingTask?.completed) {
      cancelEdit(false);
    }

    clearCompleted();
    announce(
      `Cleared ${completedCount} completed ${
        completedCount === 1 ? "task" : "tasks"
      }.`,
    );
  };

  // CLEAR ALL
  const handleClearAll = () => {
    if (list.length === 0) return;
    clearList();
    cancelEdit(false);
    announce("Cleared all tasks.");
  };

  const getTabCount = (tab) => {
    if (tab === "active") return remainingCount;
    if (tab === "completed") return completedCount;
    return list.length;
  };

  const getEmptyMessage = () => {
    if (list.length === 0) return "No tasks yet. Add one above.";
    if (filter === "active") return "No active tasks.";
    if (filter === "completed") return "No completed tasks yet.";
    return "No tasks found.";
  };

  return (
    <div
      style={{
        maxWidth: "480px",
        margin: "2rem auto",
        fontFamily: "sans-serif",
      }}
    >
      <h2>Todo App</h2>

      {/* Visually hidden live region (always mounted) */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        style={srOnlyStyle}
      >
        {announcement}
      </div>

      {/* Add Task Form */}
      <form
        onSubmit={handleAddTask}
        style={{ display: "flex", gap: "8px", marginBottom: "1rem" }}
      >
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add new task"
          aria-label="New task"
          style={{ flex: 1, padding: "8px" }}
        />
        <button type="submit" style={{ padding: "8px 14px" }}>
          Add Task
        </button>
      </form>

      {/* Edit Task Form */}
      {editingId !== null && (
        <form
          onSubmit={handleUpdateTask}
          onKeyDown={handleEditKeyDown}
          style={{ display: "flex", gap: "8px", marginBottom: "1rem" }}
        >
          <input
            ref={editInputRef}
            type="text"
            value={editTask}
            onChange={(e) => setEditTask(e.target.value)}
            placeholder="Edit task"
            aria-label="Edit task"
            style={{ flex: 1, padding: "8px" }}
          />
          <button type="submit" style={{ padding: "8px 12px" }}>
            Update Task
          </button>
          <button
            type="button"
            onClick={() => cancelEdit(true)}
            style={{ padding: "8px 12px" }}
          >
            Cancel
          </button>
        </form>
      )}

      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter tasks"
        style={{ display: "flex", gap: "6px", marginBottom: "1rem" }}
      >
        {FILTERS.map((tab) => {
          const isActive = filter === tab;
          const label = tab.charAt(0).toUpperCase() + tab.slice(1);
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setFilter(tab);
                announce(`Showing ${tab} tasks.`);
              }}
              style={{
                padding: "6px 12px",
                cursor: "pointer",
                border: "1px solid #d1d5db",
                borderRadius: "4px",
                background: isActive ? "#111827" : "#fff",
                color: isActive ? "#fff" : "#111827",
                fontWeight: isActive ? 600 : 400,
              }}
            >
              {label} ({getTabCount(tab)})
            </button>
          );
        })}
      </div>

      {/* Task List */}
      {filteredList.length === 0 ? (
        <p style={{ color: "#666" }}>{getEmptyMessage()}</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {filteredList.map((task) => (
            <li
              key={task.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px 0",
                borderBottom: "1px solid #eee",
              }}
            >
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  flex: 1,
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleTask(task)}
                  aria-label={`Mark "${task.text}" as ${
                    task.completed ? "incomplete" : "completed"
                  }`}
                />
                <span
                  style={{
                    textDecoration: task.completed ? "line-through" : "none",
                    color: task.completed ? "#6b7280" : "inherit",
                  }}
                >
                  {task.text}
                </span>
                {editingId === task.id && (
                  <em style={{ fontSize: "0.85em", color: "#6b7280" }}>
                    (editing)
                  </em>
                )}
              </label>

              <div style={{ display: "flex", gap: "6px" }}>
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(task.id);
                    setEditTask(task.text);
                    announce(`Editing task "${task.text}".`);
                  }}
                  aria-label={`Edit ${task.text}`}
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleRemoveTask(task)}
                  aria-label={`Remove ${task.text}`}
                  style={{ color: "red" }}
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Footer: Remaining Count & Bulk Actions */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "1rem",
          fontSize: "0.9rem",
          color: "#374151",
        }}
      >
        <span>
          {remainingCount} {remainingCount === 1 ? "item" : "items"} left
        </span>
        <div style={{ display: "flex", gap: "6px" }}>
          <button
            type="button"
            onClick={handleClearCompleted}
            disabled={completedCount === 0}
            style={{ padding: "6px 10px" }}
          >
            Clear Completed
          </button>
          <button
            type="button"
            onClick={handleClearAll}
            disabled={list.length === 0}
            style={{ padding: "6px 10px" }}
          >
            Clear All
          </button>
        </div>
      </div>
    </div>
  );
};

// Standard visually-hidden CSS (keeps element accessible to screen readers)
const srOnlyStyle = {
  position: "absolute",
  width: "1px",
  height: "1px",
  padding: 0,
  margin: "-1px",
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: 0,
};

export default TodoApp;
```

Here is the updated **`TodoApp`** component with the **All / Active / Completed** filter tabs synced to the URL query string (`?filter=active` / `?filter=completed`) using `useSearchParams` from `react-router-dom`.

### What Was Added

- **Validated `filter` URL param:** Reads `searchParams.get('filter')`, validates it against `['all', 'active', 'completed']`, and falls back to `'all'` if someone manually edits the URL to an invalid value.
- **Clean URLs:** Removes `?filter` entirely when **All** is selected so the default route stays clean.
- **Browser history support:** Changing tabs pushes to history (so **Back** / **Forward** navigates between filter tabs cleanly), while keeping all other query parameters intact via `new URLSearchParams(prevParams)`.

---

### `TodoApp.jsx`

```js
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import useList from "./useList";

const FILTERS = ["all", "active", "completed"];

function parseFilter(value) {
  return FILTERS.includes(value) ? value : "all";
}

const TodoApp = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const filter = parseFilter(searchParams.get("filter"));

  const {
    list,
    addItem,
    removeItem,
    updateItem,
    toggleItem,
    clearCompleted,
    clearList,
  } = useList();

  const [newTask, setNewTask] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTask, setEditTask] = useState("");

  // Screen-reader live region state + timer ref
  const [announcement, setAnnouncement] = useState("");
  const announceTimerRef = useRef(null);
  const editInputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    };
  }, []);

  // Auto-focus & select text whenever edit mode opens or switches rows
  useEffect(() => {
    if (editingId !== null && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [editingId]);

  const announce = (message) => {
    if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    setAnnouncement("");
    announceTimerRef.current = setTimeout(() => {
      setAnnouncement(message);
    }, 30);
  };

  // Update URL query param while preserving any other existing params
  const handleFilterChange = (nextTab) => {
    setSearchParams((prevParams) => {
      const nextParams = new URLSearchParams(prevParams);
      if (nextTab === "all") {
        nextParams.delete("filter");
      } else {
        nextParams.set("filter", nextTab);
      }
      return nextParams;
    });
    announce(`Showing ${nextTab} tasks.`);
  };

  // Derived counts & filtered list
  const remainingCount = useMemo(
    () => list.filter((task) => !task.completed).length,
    [list],
  );
  const completedCount = list.length - remainingCount;

  const filteredList = useMemo(() => {
    if (filter === "active") return list.filter((task) => !task.completed);
    if (filter === "completed") return list.filter((task) => task.completed);
    return list;
  }, [list, filter]);

  const cancelEdit = (shouldAnnounce = true) => {
    if (shouldAnnounce && editingId !== null) {
      announce("Edit canceled.");
    }
    setEditingId(null);
    setEditTask("");
  };

  // CREATE
  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmed = newTask.trim();
    if (!trimmed) return;

    addItem(trimmed);
    setNewTask("");
    announce(`Added task "${trimmed}".`);
  };

  // UPDATE
  const handleUpdateTask = (e) => {
    e.preventDefault();
    const trimmed = editTask.trim();
    if (editingId === null || !trimmed) return;

    const previousTask = list.find((task) => task.id === editingId);
    updateItem(editingId, trimmed);
    setEditingId(null);
    setEditTask("");

    if (previousTask && previousTask.text !== trimmed) {
      announce(`Updated task "${previousTask.text}" to "${trimmed}".`);
    } else {
      announce(`Saved task "${trimmed}".`);
    }
  };

  const handleEditKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      cancelEdit(true);
    }
  };

  // TOGGLE COMPLETED
  const handleToggleTask = (task) => {
    toggleItem(task.id);
    announce(
      `Marked "${task.text}" as ${!task.completed ? "completed" : "incomplete"}.`,
    );
  };

  // DELETE
  const handleRemoveTask = (task) => {
    removeItem(task.id);
    if (editingId === task.id) {
      cancelEdit(false);
    }
    announce(`Removed task "${task.text}".`);
  };

  // CLEAR COMPLETED
  const handleClearCompleted = () => {
    if (completedCount === 0) return;

    const editingTask = list.find((task) => task.id === editingId);
    if (editingTask?.completed) {
      cancelEdit(false);
    }

    clearCompleted();
    announce(
      `Cleared ${completedCount} completed ${
        completedCount === 1 ? "task" : "tasks"
      }.`,
    );
  };

  // CLEAR ALL
  const handleClearAll = () => {
    if (list.length === 0) return;
    clearList();
    cancelEdit(false);
    announce("Cleared all tasks.");
  };

  const getTabCount = (tab) => {
    if (tab === "active") return remainingCount;
    if (tab === "completed") return completedCount;
    return list.length;
  };

  const getEmptyMessage = () => {
    if (list.length === 0) return "No tasks yet. Add one above.";
    if (filter === "active") return "No active tasks.";
    if (filter === "completed") return "No completed tasks yet.";
    return "No tasks found.";
  };

  return (
    <div
      style={{
        maxWidth: "480px",
        margin: "2rem auto",
        fontFamily: "sans-serif",
      }}
    >
      <h2>Todo App</h2>

      {/* Visually hidden live region (always mounted) */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        style={srOnlyStyle}
      >
        {announcement}
      </div>

      {/* Add Task Form */}
      <form
        onSubmit={handleAddTask}
        style={{ display: "flex", gap: "8px", marginBottom: "1rem" }}
      >
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add new task"
          aria-label="New task"
          style={{ flex: 1, padding: "8px" }}
        />
        <button type="submit" style={{ padding: "8px 14px" }}>
          Add Task
        </button>
      </form>

      {/* Edit Task Form */}
      {editingId !== null && (
        <form
          onSubmit={handleUpdateTask}
          onKeyDown={handleEditKeyDown}
          style={{ display: "flex", gap: "8px", marginBottom: "1rem" }}
        >
          <input
            ref={editInputRef}
            type="text"
            value={editTask}
            onChange={(e) => setEditTask(e.target.value)}
            placeholder="Edit task"
            aria-label="Edit task"
            style={{ flex: 1, padding: "8px" }}
          />
          <button type="submit" style={{ padding: "8px 12px" }}>
            Update Task
          </button>
          <button
            type="button"
            onClick={() => cancelEdit(true)}
            style={{ padding: "8px 12px" }}
          >
            Cancel
          </button>
        </form>
      )}

      {/* Filter Tabs (URL-synced) */}
      <div
        role="tablist"
        aria-label="Filter tasks"
        style={{ display: "flex", gap: "6px", marginBottom: "1rem" }}
      >
        {FILTERS.map((tab) => {
          const isActive = filter === tab;
          const label = tab.charAt(0).toUpperCase() + tab.slice(1);
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleFilterChange(tab)}
              style={{
                padding: "6px 12px",
                cursor: "pointer",
                border: "1px solid #d1d5db",
                borderRadius: "4px",
                background: isActive ? "#111827" : "#fff",
                color: isActive ? "#fff" : "#111827",
                fontWeight: isActive ? 600 : 400,
              }}
            >
              {label} ({getTabCount(tab)})
            </button>
          );
        })}
      </div>

      {/* Task List */}
      {filteredList.length === 0 ? (
        <p style={{ color: "#666" }}>{getEmptyMessage()}</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {filteredList.map((task) => (
            <li
              key={task.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px 0",
                borderBottom: "1px solid #eee",
              }}
            >
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  flex: 1,
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleTask(task)}
                  aria-label={`Mark "${task.text}" as ${
                    task.completed ? "incomplete" : "completed"
                  }`}
                />
                <span
                  style={{
                    textDecoration: task.completed ? "line-through" : "none",
                    color: task.completed ? "#6b7280" : "inherit",
                  }}
                >
                  {task.text}
                </span>
                {editingId === task.id && (
                  <em style={{ fontSize: "0.85em", color: "#6b7280" }}>
                    (editing)
                  </em>
                )}
              </label>

              <div style={{ display: "flex", gap: "6px" }}>
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(task.id);
                    setEditTask(task.text);
                    announce(`Editing task "${task.text}".`);
                  }}
                  aria-label={`Edit ${task.text}`}
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleRemoveTask(task)}
                  aria-label={`Remove ${task.text}`}
                  style={{ color: "red" }}
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Footer: Remaining Count & Bulk Actions */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "1rem",
          fontSize: "0.9rem",
          color: "#374151",
        }}
      >
        <span>
          {remainingCount} {remainingCount === 1 ? "item" : "items"} left
        </span>
        <div style={{ display: "flex", gap: "6px" }}>
          <button
            type="button"
            onClick={handleClearCompleted}
            disabled={completedCount === 0}
            style={{ padding: "6px 10px" }}
          >
            Clear Completed
          </button>
          <button
            type="button"
            onClick={handleClearAll}
            disabled={list.length === 0}
            style={{ padding: "6px 10px" }}
          >
            Clear All
          </button>
        </div>
      </div>
    </div>
  );
};

// Standard visually-hidden CSS (keeps element accessible to screen readers)
const srOnlyStyle = {
  position: "absolute",
  width: "1px",
  height: "1px",
  padding: 0,
  margin: "-1px",
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: 0,
};

export default TodoApp;
```

> Make sure `<TodoApp/>` is rendered inside a `<BrowserRouter>` (or `MemoryRouter` in tests) so `useSearchParams` has router context.

Yes, add Left/Right arrow-key navigation between the All, Active, and Completed filter tabs in TodoApp following the WAI-ARIA tablist pattern.

Here is the updated **`TodoApp`** component implementing the **WAI-ARIA tablist keyboard pattern** for the **All / Active / Completed** filter tabs.

### What Was Added

- **Roving `tabIndex`:** Only the currently selected tab has `tabIndex={0}` (in the normal Tab order), while inactive tabs have `tabIndex={-1}` so keyboard users press `Tab` once to enter or leave the tab bar.
- **Arrow-key, `Home`, and `End` navigation:**
- `ArrowRight` / `ArrowLeft` cycles through the tabs with wrap-around.
- `Home` jumps to **All**; `End` jumps to **Completed**.
- Automatically activates the target tab (syncing the URL via `setSearchParams`) and moves DOM focus to that tab button via `tabRefs`.

- **`role="tabpanel"` association:** Connects the task list container with `aria-labelledby` pointing to the active tab's `id` (`tab-all`, `tab-active`, `tab-completed`) for complete screen-reader semantics.

---

### `TodoApp.jsx`

```js
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import useList from "./useList";

const FILTERS = ["all", "active", "completed"];

function parseFilter(value) {
  return FILTERS.includes(value) ? value : "all";
}

const TodoApp = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const filter = parseFilter(searchParams.get("filter"));

  const {
    list,
    addItem,
    removeItem,
    updateItem,
    toggleItem,
    clearCompleted,
    clearList,
  } = useList();

  const [newTask, setNewTask] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTask, setEditTask] = useState("");

  // Screen-reader live region state + timer ref
  const [announcement, setAnnouncement] = useState("");
  const announceTimerRef = useRef(null);
  const editInputRef = useRef(null);
  const tabRefs = useRef(new Map());

  useEffect(() => {
    return () => {
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    };
  }, []);

  // Auto-focus & select text whenever edit mode opens or switches rows
  useEffect(() => {
    if (editingId !== null && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [editingId]);

  const announce = (message) => {
    if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    setAnnouncement("");
    announceTimerRef.current = setTimeout(() => {
      setAnnouncement(message);
    }, 30);
  };

  // Update URL query param while preserving any other existing params
  const handleFilterChange = (nextTab) => {
    setSearchParams((prevParams) => {
      const nextParams = new URLSearchParams(prevParams);
      if (nextTab === "all") {
        nextParams.delete("filter");
      } else {
        nextParams.set("filter", nextTab);
      }
      return nextParams;
    });
    announce(`Showing ${nextTab} tasks.`);
  };

  // WAI-ARIA tablist keyboard navigation (ArrowLeft, ArrowRight, Home, End)
  const handleTabKeyDown = (e, currentIndex) => {
    let nextIndex = null;

    if (e.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % FILTERS.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + FILTERS.length) % FILTERS.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = FILTERS.length - 1;
    } else {
      return;
    }

    e.preventDefault();
    const nextTab = FILTERS[nextIndex];
    handleFilterChange(nextTab);
    tabRefs.current.get(nextTab)?.focus();
  };

  // Derived counts & filtered list
  const remainingCount = useMemo(
    () => list.filter((task) => !task.completed).length,
    [list],
  );
  const completedCount = list.length - remainingCount;

  const filteredList = useMemo(() => {
    if (filter === "active") return list.filter((task) => !task.completed);
    if (filter === "completed") return list.filter((task) => task.completed);
    return list;
  }, [list, filter]);

  const cancelEdit = (shouldAnnounce = true) => {
    if (shouldAnnounce && editingId !== null) {
      announce("Edit canceled.");
    }
    setEditingId(null);
    setEditTask("");
  };

  // CREATE
  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmed = newTask.trim();
    if (!trimmed) return;

    addItem(trimmed);
    setNewTask("");
    announce(`Added task "${trimmed}".`);
  };

  // UPDATE
  const handleUpdateTask = (e) => {
    e.preventDefault();
    const trimmed = editTask.trim();
    if (editingId === null || !trimmed) return;

    const previousTask = list.find((task) => task.id === editingId);
    updateItem(editingId, trimmed);
    setEditingId(null);
    setEditTask("");

    if (previousTask && previousTask.text !== trimmed) {
      announce(`Updated task "${previousTask.text}" to "${trimmed}".`);
    } else {
      announce(`Saved task "${trimmed}".`);
    }
  };

  const handleEditKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      cancelEdit(true);
    }
  };

  // TOGGLE COMPLETED
  const handleToggleTask = (task) => {
    toggleItem(task.id);
    announce(
      `Marked "${task.text}" as ${!task.completed ? "completed" : "incomplete"}.`,
    );
  };

  // DELETE
  const handleRemoveTask = (task) => {
    removeItem(task.id);
    if (editingId === task.id) {
      cancelEdit(false);
    }
    announce(`Removed task "${task.text}".`);
  };

  // CLEAR COMPLETED
  const handleClearCompleted = () => {
    if (completedCount === 0) return;

    const editingTask = list.find((task) => task.id === editingId);
    if (editingTask?.completed) {
      cancelEdit(false);
    }

    clearCompleted();
    announce(
      `Cleared ${completedCount} completed ${
        completedCount === 1 ? "task" : "tasks"
      }.`,
    );
  };

  // CLEAR ALL
  const handleClearAll = () => {
    if (list.length === 0) return;
    clearList();
    cancelEdit(false);
    announce("Cleared all tasks.");
  };

  const getTabCount = (tab) => {
    if (tab === "active") return remainingCount;
    if (tab === "completed") return completedCount;
    return list.length;
  };

  const getEmptyMessage = () => {
    if (list.length === 0) return "No tasks yet. Add one above.";
    if (filter === "active") return "No active tasks.";
    if (filter === "completed") return "No completed tasks yet.";
    return "No tasks found.";
  };

  return (
    <div
      style={{
        maxWidth: "480px",
        margin: "2rem auto",
        fontFamily: "sans-serif",
      }}
    >
      <h2>Todo App</h2>

      {/* Visually hidden live region (always mounted) */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        style={srOnlyStyle}
      >
        {announcement}
      </div>

      {/* Add Task Form */}
      <form
        onSubmit={handleAddTask}
        style={{ display: "flex", gap: "8px", marginBottom: "1rem" }}
      >
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add new task"
          aria-label="New task"
          style={{ flex: 1, padding: "8px" }}
        />
        <button type="submit" style={{ padding: "8px 14px" }}>
          Add Task
        </button>
      </form>

      {/* Edit Task Form */}
      {editingId !== null && (
        <form
          onSubmit={handleUpdateTask}
          onKeyDown={handleEditKeyDown}
          style={{ display: "flex", gap: "8px", marginBottom: "1rem" }}
        >
          <input
            ref={editInputRef}
            type="text"
            value={editTask}
            onChange={(e) => setEditTask(e.target.value)}
            placeholder="Edit task"
            aria-label="Edit task"
            style={{ flex: 1, padding: "8px" }}
          />
          <button type="submit" style={{ padding: "8px 12px" }}>
            Update Task
          </button>
          <button
            type="button"
            onClick={() => cancelEdit(true)}
            style={{ padding: "8px 12px" }}
          >
            Cancel
          </button>
        </form>
      )}

      {/* Filter Tabs (WAI-ARIA tablist + URL-synced) */}
      <div
        role="tablist"
        aria-label="Filter tasks"
        style={{ display: "flex", gap: "6px", marginBottom: "1rem" }}
      >
        {FILTERS.map((tab, index) => {
          const isActive = filter === tab;
          const label = tab.charAt(0).toUpperCase() + tab.slice(1);
          return (
            <button
              key={tab}
              id={`tab-${tab}`}
              ref={(el) => {
                if (el) {
                  tabRefs.current.set(tab, el);
                } else {
                  tabRefs.current.delete(tab);
                }
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="todo-tabpanel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => handleFilterChange(tab)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              style={{
                padding: "6px 12px",
                cursor: "pointer",
                border: "1px solid #d1d5db",
                borderRadius: "4px",
                background: isActive ? "#111827" : "#fff",
                color: isActive ? "#fff" : "#111827",
                fontWeight: isActive ? 600 : 400,
              }}
            >
              {label} ({getTabCount(tab)})
            </button>
          );
        })}
      </div>

      {/* Task List Panel */}
      <div id="todo-tabpanel" role="tabpanel" aria-labelledby={`tab-${filter}`}>
        {filteredList.length === 0 ? (
          <p style={{ color: "#666" }}>{getEmptyMessage()}</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {filteredList.map((task) => (
              <li
                key={task.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "8px 0",
                  borderBottom: "1px solid #eee",
                }}
              >
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    flex: 1,
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => handleToggleTask(task)}
                    aria-label={`Mark "${task.text}" as ${
                      task.completed ? "incomplete" : "completed"
                    }`}
                  />
                  <span
                    style={{
                      textDecoration: task.completed ? "line-through" : "none",
                      color: task.completed ? "#6b7280" : "inherit",
                    }}
                  >
                    {task.text}
                  </span>
                  {editingId === task.id && (
                    <em style={{ fontSize: "0.85em", color: "#6b7280" }}>
                      (editing)
                    </em>
                  )}
                </label>

                <div style={{ display: "flex", gap: "6px" }}>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(task.id);
                      setEditTask(task.text);
                      announce(`Editing task "${task.text}".`);
                    }}
                    aria-label={`Edit ${task.text}`}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemoveTask(task)}
                    aria-label={`Remove ${task.text}`}
                    style={{ color: "red" }}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Footer: Remaining Count & Bulk Actions */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "1rem",
          fontSize: "0.9rem",
          color: "#374151",
        }}
      >
        <span>
          {remainingCount} {remainingCount === 1 ? "item" : "items"} left
        </span>
        <div style={{ display: "flex", gap: "6px" }}>
          <button
            type="button"
            onClick={handleClearCompleted}
            disabled={completedCount === 0}
            style={{ padding: "6px 10px" }}
          >
            Clear Completed
          </button>
          <button
            type="button"
            onClick={handleClearAll}
            disabled={list.length === 0}
            style={{ padding: "6px 10px" }}
          >
            Clear All
          </button>
        </div>
      </div>
    </div>
  );
};

// Standard visually-hidden CSS (keeps element accessible to screen readers)
const srOnlyStyle = {
  position: "absolute",
  width: "1px",
  height: "1px",
  padding: 0,
  margin: "-1px",
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: 0,
};

export default TodoApp;
```

Refactor useList to persist the { id, text, completed } array using useSyncLocalStorage so TodoApp stays synced across browser tabs.

Here is the refactored **`useList`** hook backed by **`useSyncLocalStorage`** (powered by `useSyncExternalStore`) so the `{ id, text, completed }` array persists across refreshes, stays synchronized within the same tab, and syncs live across multiple browser tabs.

### What Changed

- **`useList.js`:**
- Accepts an optional `storageKey` parameter (defaulting to `'todo_list'`) alongside `initialList`.
- Replaces `useState(initialList)` with `useSyncLocalStorage(storageKey, initialList)`.
- Keeps all existing memoized `useCallback` handlers (`addItem`, `removeItem`, `updateItem`, `toggleItem`, `clearCompleted`, `clearList`) using functional `setList((prev) => ...)` updaters.
- Exposes `clearList` using `removeList` (or `setList([])`) — here `setList([])` keeps an explicit empty array persisted rather than falling back to `initialList` on refresh, while also exposing `resetList` if you ever want to restore defaults.

- **No changes required in `TodoApp.jsx`:** The returned API shape (`list`, `addItem`, `removeItem`, `updateItem`, `toggleItem`, `clearCompleted`, `clearList`) remains 100% compatible with your existing `TodoApp`.

---

### `useList.js`

```javascript
import { useCallback } from "react";
import { useSyncLocalStorage } from "./useSyncLocalStorage";

const DEFAULT_STORAGE_KEY = "todo_list";

export default function useList(
  initialList = [],
  storageKey = DEFAULT_STORAGE_KEY,
) {
  const [list, setList, resetList] = useSyncLocalStorage(
    storageKey,
    initialList,
  );

  const addItem = useCallback(
    (text) => {
      const newItem = {
        id: crypto.randomUUID(),
        text,
        completed: false,
      };
      setList((prev) => [...prev, newItem]);
      return newItem;
    },
    [setList],
  );

  const removeItem = useCallback(
    (id) => {
      setList((prev) => prev.filter((item) => item.id !== id));
    },
    [setList],
  );

  const updateItem = useCallback(
    (id, newText) => {
      setList((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, text: newText } : item,
        ),
      );
    },
    [setList],
  );

  const toggleItem = useCallback(
    (id) => {
      setList((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, completed: !item.completed } : item,
        ),
      );
    },
    [setList],
  );

  const clearCompleted = useCallback(() => {
    setList((prev) => prev.filter((item) => !item.completed));
  }, [setList]);

  const clearList = useCallback(() => {
    setList([]);
  }, [setList]);

  return {
    list,
    addItem,
    removeItem,
    updateItem,
    toggleItem,
    clearCompleted,
    clearList,
    resetList,
  };
}
```

### Usage in `TodoApp.jsx` (Optional Custom Key)

If you want multiple independent lists in the same app (e.g., work vs. personal), pass a distinct `storageKey`—otherwise the default `'todo_list'` works out of the box:

```js
const {
  list,
  addItem,
  removeItem,
  updateItem,
  toggleItem,
  clearCompleted,
  clearList,
} = useList([], "todo_app_tasks");
```
