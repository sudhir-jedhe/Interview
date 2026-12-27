Let's design a **Jira-style Kanban Project Management Board** using React + TypeScript.

The main functionality will be drag-and-drop task management, where developers can move tasks between different workflow states.

## **1. Application design**

# **Project Board**

Sprint 12

**Frontend Development**

3 workflow stages

**To Do**

2

**PROJ-101**

Create login page

Sudhir · High

**PROJ-102**

API integration

Developer 2 · Medium

**In Progress**

1

**PROJ-103**

Build dashboard

Developer 3 · High

**Dev Complete**

1

**PROJ-104**

Header component

Sudhir · Low

Illustrative Kanban board layout.

### **Required functionality**

1. Create a new task.
2. Display tasks in three columns:
   - To Do
   - In Progress
   - Dev Complete
3. Drag and drop cards between columns.
4. Update task status automatically after moving.
5. Display task ID, title, assignee and priority.
6. Save board data in localStorage.
7. Restore board data after refreshing the page.

## **2. Recommended component architecture**

```plaintext
src/
 ├── components/
 │    ├── Board/
 │    │    ├── Board.tsx
 │    │    └── Board.css
 │    ├── Column/
 │    │    ├── Column.tsx
 │    │    └── Column.css
 │    ├── TaskCard/
 │    │    ├── TaskCard.tsx
 │    │    └── TaskCard.css
 │    └── CreateTask/
 │         └── CreateTask.tsx
 │
 ├── hooks/
 │    └── useBoard.ts
 │
 ├── types/
 │    └── board.types.ts
 │
 └── App.tsx
```

For drag-and-drop functionality, I recommend `@dnd-kit/core`.

```bash
npm install @dnd-kit/core
```

## **3. Define TypeScript interfaces**

**types/board.types.ts**

```typescript

export type TaskStatus =
  | "todo"
  | "inProgress"
  | "devComplete";

export type Priority = "Low" | "Medium" | "High";

export interface Task {
  id: string;
  title: string;
  assignee: string;
  priority: Priority;
  status: TaskStatus;
}

export interface Column {
  id: TaskStatus;
  title: string;
}

```

## **4. Implement the board**

**Board.tsx**

This is the main component. It handles task creation, drag-and-drop, status updates and localStorage persistence.

```typescript

import { useEffect, useState } from "react";

import {
  DndContext,
  closestCorners,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors
} from "@dnd-kit/core";

import type { DragEndEvent } from "@dnd-kit/core";

import { Column } from "./Column";
import type { Task, TaskStatus } from "./board.types";

const STORAGE_KEY = "jira-board";

const initialTasks: Task[] = [
  {
    id: "PROJ-101",
    title: "Create login page",
    assignee: "Sudhir",
    priority: "High",
    status: "todo"
  },
  {
    id: "PROJ-102",
    title: "Integrate authentication API",
    assignee: "Developer 2",
    priority: "Medium",
    status: "todo"
  },
  {
    id: "PROJ-103",
    title: "Build dashboard",
    assignee: "Developer 3",
    priority: "High",
    status: "inProgress"
  },
  {
    id: "PROJ-104",
    title: "Create header component",
    assignee: "Sudhir",
    priority: "Low",
    status: "devComplete"
  }
];

const columns = [
  { id: "todo", title: "To Do" },
  { id: "inProgress", title: "In Progress" },
  { id: "devComplete", title: "Dev Complete" }
] as const;

function getSavedTasks(): Task[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return initialTasks;

    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) return initialTasks;

    const validStatuses = [
      "todo",
      "inProgress",
      "devComplete"
    ];

    return parsed.every(
      (task: Task) =>
        task &&
        typeof task.id === "string" &&
        typeof task.title === "string" &&
        typeof task.assignee === "string" &&
        ["Low", "Medium", "High"].includes(task.priority) &&
        validStatuses.includes(task.status)
    )
      ? parsed
      : initialTasks;
  } catch {
    return initialTasks;
  }
}

function Board() {
  const [tasks, setTasks] = useState<Task[]>(getSavedTasks);
  const [newTask, setNewTask] = useState("");

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5
      }
    }),
    useSensor(KeyboardSensor)
  );

  // Persist tasks
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(tasks)
      );
    } catch (error) {
      console.error("Unable to save board", error);
    }
  }, [tasks]);

  // Create task
  const addTask = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newTask.trim()) return;

    const task: Task = {
      id: `PROJ-${Date.now()}`,
      title: newTask.trim(),
      assignee: "Unassigned",
      priority: "Medium",
      status: "todo"
    };

    setTasks(prev => [...prev, task]);
    setNewTask("");
  };

  // Move task between columns
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const taskId = String(active.id);
    const newStatus = String(over.id) as TaskStatus;

    const validStatus = columns.some(
      column => column.id === newStatus
    );

    if (!validStatus) return;

    setTasks(prev =>
      prev.map(task =>
        task.id === taskId
          ? { ...task, status: newStatus }
          : task
      )
    );
  };

  return (
    <div className="board">

      <h2>Frontend Development Board</h2>

      {/* Create task */}
      <form onSubmit={addTask} className="create-task">
        <input
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
          placeholder="Enter task title..."
        />

        <button type="submit">
          + Create Task
        </button>
      </form>

      {/* Drag and Drop */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragEnd={handleDragEnd}
      >
        <div className="board-columns">

          {columns.map(column => (
            <Column
              key={column.id}
              column={column}
              tasks={tasks.filter(
                task => task.status === column.id
              )}
            />
          ))}

        </div>
      </DndContext>

    </div>
  );
}

export default Board;

```

## **5. Implement the Column component**

Each column acts as a drop target.

**Column.tsx**

```typescript

import { useDroppable } from "@dnd-kit/core";
import { TaskCard } from "./TaskCard";
import type { Task, Column as ColumnType } from "./board.types";

interface Props {
  column: ColumnType;
  tasks: Task[];
}

export function Column({ column, tasks }: Props) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id
  });

  return (
    <div
      ref={setNodeRef}
      className={`board-column ${isOver ? "drag-over" : ""}`}
    >
      <div className="column-header">
        <h3>{column.title}</h3>
        <span>{tasks.length}</span>
      </div>

      <div className="task-list">
        {tasks.map(task => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}

```

## **6. Implement the draggable Task Card**

**TaskCard.tsx**

```typescript

import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import type { Task } from "./board.types";

interface Props {
  task: Task;
}

export function TaskCard({ task }: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging
  } = useDraggable({
    id: task.id
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    opacity: isDragging ? 0.4 : 1
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="task-card"
      {...listeners}
      {...attributes}
    >
      <small>{task.id}</small>

      <h4>{task.title}</h4>

      <div className="task-details">
        <span>{task.assignee}</span>

        <span className={`priority ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
      </div>
    </div>
  );
}

```

## **7. CSS styling**

**Board.css**

```css

.board {
  padding: 24px;
  background: #f4f5f7;
  min-height: 100vh;
}

.create-task {
  display: flex;
  gap: 10px;
  margin-bottom: 24px;
}

.create-task input {
  padding: 12px;
  flex: 1;
  min-width: 0;
}

.create-task button {
  padding: 12px 20px;
  cursor: pointer;
  background: #2563eb;
  color: white;
  border: none;
  border-radius: 5px;
}

.board-columns {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  align-items: start;
}

.board-column {
  background: #e9ebef;
  padding: 12px;
  border-radius: 8px;
  min-height: 350px;
  transition: background 0.2s;
}

.board-column.drag-over {
  background: #dbeafe;
}

.column-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 280px;
}

.task-card {
  background: white;
  padding: 14px;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.12);
  cursor: grab;
  touch-action: none;
}

.task-card:active {
  cursor: grabbing;
}

.task-card h4 {
  margin: 10px 0;
}

.task-details {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
}

.priority.high {
  color: #dc2626;
}

.priority.medium {
  color: #d97706;
}

.priority.low {
  color: #16a34a;
}

@media (max-width: 768px) {
  .board-columns {
    grid-template-columns: 1fr;
  }
}

```

Install the additional utility used by the card:

```bash
npm install @dnd-kit/utilities
```

## **8. How drag and drop works**

**User drags PROJ-101**

**useDraggable identifies the task**

**useDroppable identifies destination column**

**onDragEnd receives active and over**

**Update task status using setTasks**

**React renders the task in the new column**

**useEffect persists updated board**

## **9. Senior-level considerations**

For an actual Jira-like application, I would improve this implementation in the following ways:

| Area               | Production-level approach                                |
| ------------------ | -------------------------------------------------------- |
| Drag and drop      | Add card reordering using sortable functionality         |
| Persistence        | Store tasks in backend APIs and database                 |
| State management   | Redux Toolkit or TanStack Query, depending on data flow  |
| API integration    | Fetch tasks, update status and handle failures           |
| Optimistic updates | Move the card immediately, then synchronize with backend |
| Error handling     | Roll back the card if the API update fails               |
| Permissions        | Only authorized users can transition tasks               |
| Workflow           | Validate allowed transitions                             |
| Performance        | Virtualize large task lists                              |
| Testing            | React Testing Library and Playwright                     |

**Important:** localStorage is fine for this interview exercise, but a real Jira-style multi-user application needs a backend as the source of truth.

## **10. Senior React interview questions**

1. How would you implement drag-and-drop without using a third-party library?
2. What happens if two developers update the same task simultaneously?
3. How would you implement optimistic UI updates when moving a card?
4. How would you roll back a card if the status update API fails?
5. How would you prevent a developer from moving a task directly from To Do to Dev Complete?
6. How would you handle 10,000 tasks without degrading performance?
7. How would you implement real-time updates when another developer moves a card?
8. How would you design role-based permissions for moving cards?

**My recommendation:** For a senior-level coding interview, the most important follow-up is optimistic updates with API failure rollback. It demonstrates React state management, asynchronous API handling and real-world application architecture.

# **Senior React Interview: Jira-style Kanban Board**

Let's discuss all eight scenarios using a realistic banking project management application.

Assume our board has three statuses:

- **To Do**
- **In Progress**
- **Dev Complete**

Developers can move tasks between columns, but the application must handle concurrent updates, API failures, permissions and thousands of tasks.

# **1. How would you implement drag-and-drop without a third-party library?**

**Answer:** I would use the native HTML5 Drag and Drop API with React event handlers.

Important events:

| Event         | Purpose                            |
| ------------- | ---------------------------------- |
| `onDragStart` | Identify the dragged card          |
| `onDragOver`  | Allow an element to receive a drop |
| `onDrop`      | Handle the drop operation          |
| `onDragEnd`   | Clean up drag state                |

**Implementation:**

```typescript

import { useState } from "react";

interface Task {
  id: number;
  title: string;
  status: string;
}

const initialTasks: Task[] = [
  { id: 1, title: "Login Page", status: "todo" },
  { id: 2, title: "Dashboard", status: "inProgress" },
  { id: 3, title: "Header Component", status: "devComplete" }
];

function KanbanBoard() {
  const [tasks, setTasks] = useState(initialTasks);
  const [draggedTaskId, setDraggedTaskId] =
    useState<number | null>(null);

  const columns = [
    { id: "todo", title: "To Do" },
    { id: "inProgress", title: "In Progress" },
    { id: "devComplete", title: "Dev Complete" }
  ];

  const handleDragStart = (
    e: React.DragEvent,
    taskId: number
  ) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(taskId));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (
    e: React.DragEvent,
    status: string
  ) => {
    e.preventDefault();

    const taskId = Number(
      e.dataTransfer.getData("text/plain")
    );

    setTasks(prev =>
      prev.map(task =>
        task.id === taskId
          ? { ...task, status }
          : task
      )
    );

    setDraggedTaskId(null);
  };

  return (
    <div className="board">
      {columns.map(column => (
        <div
          key={column.id}
          className="column"
          onDragOver={handleDragOver}
          onDrop={e => handleDrop(e, column.id)}
        >
          <h3>{column.title}</h3>

          {tasks
            .filter(task => task.status === column.id)
            .map(task => (
              <div
                key={task.id}
                draggable
                onDragStart={e =>
                  handleDragStart(e, task.id)
                }
                onDragEnd={() => setDraggedTaskId(null)}
                className={
                  draggedTaskId === task.id
                    ? "task dragging"
                    : "task"
                }
              >
                {task.title}
              </div>
            ))}
        </div>
      ))}
    </div>
  );
}

export default KanbanBoard;

```

**Important points:**

- `e.preventDefault()` inside `onDragOver` is essential to allow dropping.
- React state is updated immutably using `map()`.
- Use stable task IDs as React keys.
- Native HTML drag-and-drop needs additional touch and keyboard support for mobile and accessibility.

**Interview answer:** I can implement drag-and-drop using native HTML5 events without adding dependencies. I would track the dragged task ID, identify the target column and update the task status on drop. For production, I would also support keyboard and touch interactions.

# **2. What happens if two developers update the same task simultaneously?**

This is a **concurrency problem**.

Example:

**Task PROJ-101: Create Login Page**

**Developer A**

In Progress

Changes status to In Progress

**Developer B**

Dev Complete

Changes status to Dev Complete

**Both requests reach the backend**

Without concurrency control, the last write could overwrite the earlier update.

There are two common approaches:

### **A. Optimistic locking (recommended)**

Maintain a version number for every task.

Initial database record:

```json
{
  "id": "PROJ-101",
  "status": "todo",
  "version": 1
}
```

Developer A sends:

```json
{
  "status": "inProgress",
  "expectedVersion": 1
}
```

Developer B also sends version 1.

If Developer A's update succeeds, the backend changes the version to 2.

Developer B's request is rejected because its expected version is outdated.

Example SQL:

```sql
UPDATE tasks
SET status = 'inProgress',
    version = version + 1
WHERE id = 'PROJ-101'
AND version = 1;
```

If zero rows are updated, a concurrent modification occurred.

### **B. Pessimistic locking**

The backend locks the record while one developer is updating it. Another update must wait until the lock is released.

**Which would I choose?**

For a Jira-style application, I would generally prefer optimistic locking because simultaneous updates are relatively uncommon and developers should not have to wait for record locks during normal work.

# **3. How would you implement optimistic UI updates when moving a card?**

**Answer:** Optimistic UI means updating the React UI immediately without waiting for the backend API response.

For example, when a developer moves a task from To Do to In Progress:

1. Update the task's status in React state immediately.
2. Send the status update request to the backend.
3. If the API succeeds, keep the updated state.
4. If the API fails, restore the previous state.

**Optimistic update flow**

Developer moves card

Update React state immediately

Send API request

Success

Keep updated state

Failure

Roll back state

### **React implementation**

Assume the backend exposes:

```http
PATCH /api/tasks/PROJ-101/status
```

Request:

```json
{
  "status": "inProgress",
  "expectedVersion": 1
}
```

Implementation:

```typescript

import { useRef, useState } from "react";

interface Task {
  id: string;
  title: string;
  status: string;
  version: number;
}

async function updateTaskStatus(
  taskId: string,
  status: string,
  version: number
) {
  const response = await fetch(
    `/api/tasks/${taskId}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        status,
        expectedVersion: version
      })
    }
  );

  if (!response.ok) {
    throw new Error("Unable to update task");
  }

  return response.json();
}

function Board({ initialTasks }: { initialTasks: Task[] }) {
  const [tasks, setTasks] = useState(initialTasks);

  // Prevent overlapping moves for the same task
  const pendingTasks = useRef(new Set<string>());

  const moveTask = async (
    taskId: string,
    newStatus: string
  ) => {
    if (pendingTasks.current.has(taskId)) return;

    const previousTask = tasks.find(
      task => task.id === taskId
    );

    if (!previousTask || previousTask.status === newStatus) {
      return;
    }

    pendingTasks.current.add(taskId);

    // 1. Optimistic update
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId
          ? { ...task, status: newStatus }
          : task
      )
    );

    try {
      // 2. Call backend
      const updatedTask = await updateTaskStatus(
        taskId,
        newStatus,
        previousTask.version
      );

      // 3. Reconcile with server response
      setTasks(prev =>
        prev.map(task =>
          task.id === taskId
            ? updatedTask
            : task
        )
      );

    } catch (error) {
      // 4. Roll back previous state
      setTasks(prev =>
        prev.map(task =>
          task.id === taskId
            ? previousTask
            : task
        )
      );

      console.error("Task update failed:", error);

    } finally {
      pendingTasks.current.delete(taskId);
    }
  };

  return (
    <div>
      {tasks.map(task => (
        <div key={task.id}>
          {task.title} - {task.status}

          <button
            disabled={pendingTasks.current.has(task.id)}
            onClick={() =>
              moveTask(task.id, "inProgress")
            }
          >
            Move to In Progress
          </button>
        </div>
      ))}
    </div>
  );
}

```

**Important:** This is an illustrative implementation. In a production application, I would also handle stale server responses, network retries, authorization errors and conflicts. I would use the latest server-returned task version rather than blindly replacing newer state.

# **4. How would you roll back a card if the status update API fails?**

This is closely related to question 3.

Suppose:

- Initial status: To Do
- User moves card to In Progress.
- UI immediately displays In Progress.
- API returns HTTP 500.
- We restore the previous status: To Do.

The key concept is taking a snapshot before updating the state.

```typescript
const previousTask = tasks.find(
  task => task.id === taskId
);

// Optimistic update
setTasks(prev =>
  prev.map(task =>
    task.id === taskId
      ? { ...task, status: "inProgress" }
      : task
  )
);

try {
  await updateTaskStatus(taskId, "inProgress", previousTask.version);
} catch {
  // Rollback
  setTasks(prev =>
    prev.map(task =>
      task.id === taskId
        ? previousTask
        : task
    )
  );
}
```

### **What if the API returns different errors?**

| API response     | Expected handling                      |
| ---------------- | -------------------------------------- |
| 400 Bad Request  | Show validation error and roll back    |
| 401 Unauthorized | Handle authentication                  |
| 403 Forbidden    | Show permission error and roll back    |
| 409 Conflict     | Fetch latest task and reconcile        |
| 500 Server Error | Roll back and show retry option        |
| Network failure  | Roll back or mark as pending for retry |

**Senior-level point:** Don't blindly retry a failed update if another developer may have changed the task. First check the current server state. Use version numbers or ETags to detect stale updates.

# **5. How would you prevent a developer from moving a task directly from To Do to Dev Complete?**

**Answer:** I would implement workflow transition rules.

For example, the allowed transitions are:

To Do

In Progress

Dev Complete

To Do → Dev Complete is not allowed directly.

### **Step 1: Define workflow rules**

```typescript
const allowedTransitions: Record<string, string[]> = {
  todo: ["inProgress"],
  inProgress: ["todo", "devComplete"],
  devComplete: ["inProgress"]
};

function canMoveTask(
  currentStatus: string,
  newStatus: string
) {
  return allowedTransitions[currentStatus]?.includes(
    newStatus
  ) ?? false;
}
```

### **Step 2: Validate before updating**

```typescript
const moveTask = (task: Task, newStatus: string) => {
  if (!canMoveTask(task.status, newStatus)) {
    alert("Invalid workflow transition");
    return;
  }

  setTasks(prev =>
    prev.map(item =>
      item.id === task.id
        ? { ...item, status: newStatus }
        : item
    )
  );
};
```

### **Step 3: Validate on the backend too**

The frontend validation is only for user experience.

A developer can bypass frontend restrictions by directly calling the API.

The backend must independently validate the transition:

```javascript
const allowedTransitions = {
  todo: ["inProgress"],
  inProgress: ["todo", "devComplete"],
  devComplete: ["inProgress"]
};

function validateTransition(current, next) {
  return allowedTransitions[current]?.includes(next) ?? false;
}
```

**Interview answer:** I would maintain a workflow configuration that defines allowed transitions. Before moving a card, I would validate the current and destination statuses. I would enforce the same rules on the backend because frontend validation alone is not secure.

# **6. How would you handle 10,000 tasks without degrading performance?**

This is an important senior-level performance question.

If we render 10,000 cards directly, we may experience:

- Slow initial rendering.
- Large DOM size.
- Excessive React reconciliation.
- Slow drag-and-drop interactions.
- Increased memory consumption.

I would use these techniques:

### **A. Virtualization**

Render only the visible cards instead of all 10,000.

For example, use react-window or another suitable virtualization library.

[Supercharge the Way You Render Large Lists in React](https://images.openai.com/static-rsc-4/Og-Bt_DRS0UyMWM3lkHxHLQD9Ph5HwGq08VHxMhud-iPtrGsTpAt5TZ_FEYkT9ZQvbd_Wyn7bxOi8PDOrw2qVIxnpIIM7MjBvXHoJ-QbN7DjM1JD-nMGxVhzsSTAEvMBU4yfdvijIsbc9TwNTX0qkHimSH-o0EgPmBwjMvSiCxU?purpose=inline)

[uber.com](https://www.uber.com/au/en/blog/supercharge-the-way-you-render-large-lists-in-react/?utm_source=chatgpt.com)

Concept:

```plaintext
10,000 tasks
      |
      v
Virtualization
      |
      v
Render visible tasks only
      |
      v
Scroll to load more visible rows
```

### **B. Server-side pagination**

Instead of fetching all 10,000 tasks:

```http
GET /api/tasks?page=1&limit=50
```

Fetch more when needed.

### **C. Memoization**

Use `React.memo` for task cards when profiling shows unnecessary re-renders.

```typescript
const TaskCard = React.memo(({ task }) => {
  return (
    <div>
      {task.title}
    </div>
  );
});
```

Use `useMemo` to group tasks by status instead of repeatedly filtering the entire list for each column.

```typescript
const groupedTasks = useMemo(() => ({
  todo: tasks.filter(t => t.status === "todo"),
  inProgress: tasks.filter(t => t.status === "inProgress"),
  devComplete: tasks.filter(t => t.status === "devComplete")
}), [tasks]);
```

For very large lists, perform filtering and pagination on the server.

### **D. Optimize drag-and-drop**

- Avoid recalculating all cards during every drag event.
- Use a lightweight drag overlay.
- Update only the affected task.
- Virtualize carefully, ensuring drag-and-drop works with visible and off-screen targets.

### **E. Measure performance**

Use:

- React Profiler
- Chrome Performance tab
- Lighthouse
- Browser memory profiling

**Interview answer:** For 10,000 tasks, I would use server-side pagination, virtualization, memoized task components and optimized state updates. I would profile the application to identify actual bottlenecks rather than blindly adding memoization.

# **7. How would you implement real-time updates when another developer moves a card?**

**Answer:** I would use WebSockets or Server-Sent Events (SSE), depending on the communication requirements.

For a Jira-like collaborative application, WebSockets are a good choice because they support two-way communication.

**Developer A**

Moves task

**Developer B**

Receives update

**Backend API + Database**

**WebSocket event broadcast**

Developer B's board updates automatically.

### **Example implementation**

**Backend event payload:**

```json
{
  "type": "TASK_STATUS_UPDATED",
  "task": {
    "id": "PROJ-101",
    "status": "inProgress",
    "version": 2
  }
}
```

**React implementation:**

```typescript
useEffect(() => {
  const socket = new WebSocket(
    "wss://example.com/board"
  );

  socket.onmessage = (event) => {
    const message = JSON.parse(event.data);

    if (message.type === "TASK_STATUS_UPDATED") {
      const updatedTask = message.task;

      setTasks(prev =>
        prev.map(task =>
          task.id === updatedTask.id &&
          task.version < updatedTask.version
            ? { ...task, ...updatedTask }
            : task
        )
      );
    }
  };

  return () => {
    socket.close();
  };
}, []);
```

### **Important production considerations**

1. Authenticate WebSocket connections.
2. Subscribe users only to authorized project boards.
3. Include task version numbers in events.
4. Ignore duplicate or outdated events.
5. Handle reconnection and missed events.
6. Fetch a fresh board snapshot or replay missed events after reconnecting.
7. Reconcile incoming events with pending optimistic updates.

**Interview answer:** I would establish a WebSocket connection when the board loads. When one developer moves a task, the backend persists the change and broadcasts an event to other authorized users. Their React state updates automatically without requiring a page refresh.

# **8. How would you design role-based permissions for moving cards?**

**Answer:** I would implement Role-Based Access Control (RBAC).

For example:

| Role            | To Do → In Progress | In Progress → Dev Complete | Dev Complete → In Progress |
| --------------- | ------------------- | -------------------------- | -------------------------- |
| Developer       | Yes                 | Yes                        | Yes                        |
| QA              | No                  | No                         | Yes                        |
| Project Manager | Yes                 | Yes                        | Yes                        |
| Viewer          | No                  | No                         | No                         |

### **Step 1: Define permissions**

```typescript
const rolePermissions = {
  developer: [
    "START_TASK",
    "COMPLETE_DEVELOPMENT",
    "REOPEN_TASK"
  ],

  qa: [
    "REOPEN_TASK"
  ],

  manager: [
    "START_TASK",
    "COMPLETE_DEVELOPMENT",
    "REOPEN_TASK"
  ],

  viewer: []
};
```

### **Step 2: Validate permissions in React**

```typescript
function hasPermission(
  role: keyof typeof rolePermissions,
  permission: string
) {
  return rolePermissions[role].includes(permission);
}
```

Usage:

```typescript
{hasPermission(user.role, "START_TASK") && (
  <button onClick={startTask}>
    Move to In Progress
  </button>
)}
```

### **Step 3: Enforce permissions in backend**

The backend should check:

1. Is the user authenticated?
2. What role does the user have?
3. Does the user have permission for this action?
4. Is this workflow transition allowed?
5. Is the task part of a project the user can access?

Never rely only on hiding buttons in React. A user can call the API directly.

**Interview answer:** I would define permissions based on roles and workflow actions. The frontend would use those permissions to show or hide actions, while the backend would enforce authorization on every status update request.

# **9. How I would combine all eight concepts in a real application**

For a senior-level architecture discussion, I would organize the application like this:

```plaintext
React Kanban Board
       |
       v
Board Components
       |
       v
Board State Management
(Redux Toolkit / TanStack Query)
       |
       v
Task Service
       |
       v
REST API
       |
       v
Backend Authorization
       |
       v
Workflow Validation
       |
       v
Database
       |
       v
WebSocket Event Broadcasting
       |
       v
Other Developers' Boards
```

| Requirement             | Solution                        |
| ----------------------- | ------------------------------- |
| Drag and drop           | HTML5 API or dnd-kit            |
| Concurrent updates      | Optimistic locking / versioning |
| Immediate UI updates    | Optimistic updates              |
| API failure             | Rollback                        |
| Workflow restrictions   | Transition validation           |
| 10,000 tasks            | Virtualization + pagination     |
| Real-time collaboration | WebSockets                      |
| Role-based permissions  | RBAC                            |

## **10. Most important interview question: Optimistic update + rollback**

If the interviewer asks only one deep scenario, explain this:

Suppose a developer moves a task from To Do to In Progress.

I would implement optimistic UI updates so that the card immediately appears in the In Progress column without waiting for the API response.

Before updating the state, I would capture the previous task status.

Then I would send a PATCH request to the backend to persist the new status.

If the API succeeds, I would reconcile the UI with the server response.

If the API fails, I would restore the previous task state and display an appropriate error message.

I would also handle concurrent updates using version numbers or ETags to prevent one developer from overwriting another developer's changes.

For production, I would combine optimistic updates with workflow validation, role-based permissions and real-time updates using WebSockets.

**My suggestion:** Master questions 2, 3, 4 and 7 together. They are closely related and demonstrate senior-level understanding of asynchronous operations, React state management, distributed systems and real-time collaboration.
