# State Corruption in Uncontrolled and Stateful Children

Using array indices as keys ties an element's identity to its **position** rather than its **data**.

When an array is static and never reorders, filters, prepends, or deletes, index keys appear to work fine. The moment the list mutates, index keys subvert React's reconciliation engine, causing three major classes of bugs: state pollution, animation glitches, and performance degradation.

---

### 1. State Corruption in Uncontrolled and Stateful Children

React preserves component state based on identity (key) and position in the tree. If the key is the index, React assumes the component at index `0` is always the same component, regardless of what item is currently at that position.

#### Concrete Scenario: Deleting the First Item

Imagine a list of users with local draft inputs:

```js
// Initial Render
[
  <TodoItem key={0} initialText="Buy milk" />, // State: "Milk brand X"
  <TodoItem key={1} initialText="Call doctor" />, // State: "Dr. Smith"
];
```

If you delete `"Buy milk"`:

- `"Call doctor"` moves from index `1` to index `0`.
- The array length changes from 2 to 1.

```js
// Next Render with index keys
[<TodoItem key={0} initialText="Call doctor" />];
```

**What React sees during reconciliation:**

1. At key `0`: An existing Fiber node with key `0` already exists!
2. React reuses that existing Fiber instance, keeping its internal `useState` intact.
3. React destroys the Fiber node with key `1` (because index `1` no longer exists).

**The Bug:** The component now displays the text `"Call doctor"` from props, but its input field still holds the local state `"Milk brand X"`. The user’s input state has silently attached to the wrong item.

---

### 2. Destruction of DOM Identity (Focus, Animations, Transitions)

Browser DOM nodes carry implicit native state that lives outside React's virtual tree:

- Text selection and active cursor focus (`document.activeElement`)
- CSS transition/animation states
- Media playback positions (`<video>`, `<audio>`)
- Uncontrolled `<input type="file">` selections

When you prepend an item using array index keys:

- Every existing element's key increments by 1 (`0 -> 1`, `1 -> 2`).
- React's reconciliation algorithm (`placeChild`) cannot match the old Fiber instances to their respective DOM nodes because every single key changed.
- Active focus drops, CSS entrance animations replay on every item, and active transitions are abruptly canceled.

With stable IDs (`key={item.id}`):

- React recognizes that `item.id` simply shifted its slot in the array.
- The DOM node moves via `parent.insertBefore()`.
- Focus, cursor position, and in-flight animations are preserved.

---

### 3. Rendering Performance Degradation

As seen in React’s array reconciliation algorithm (`reconcileChildrenArray`):

- **With Stable IDs:**
  When prepending an item, React matches existing items by their IDs in $O(1)$ time using the internal child map. Existing Fiber instances are reused without running full render pipelines or thrashing attributes.
- **With Indices:**
  Prepending an item mutates the props of **every single element** in the array:
- Index `0` receives Item 1's props.
- Index `1` receives Item 2's props.
- Index `N` receives Item N+1's props.

Even if wrapped in `React.memo`, every child component fails the shallow props comparison (`prevProps.item !== nextProps.item`) and is forced to re-render. A simple 1-item insertion turns into an $O(N)$ re-render cascade.

---

### Comparison Summary

| Operation                   | Stable Key (`key={item.id}`)         | Index Key (`key={index}`)                   |
| --------------------------- | ------------------------------------ | ------------------------------------------- |
| **Append to end**           | Optimal                              | Functional                                  |
| **Prepend to start**        | Moves existing nodes; 1 insert       | Mutates all existing nodes; re-renders all  |
| **Delete from middle**      | Unmounts target; preserves neighbors | Destroys last item; shifts stale state down |
| **Reorder / Sort**          | Reorders DOM nodes natively          | Re-renders all; inputs fail to follow items |
| **Input / Focus stability** | Completely preserved                 | Displaced or lost                           |

---

### When Is an Index Key Acceptable?

Using `key={index}` is safe only when **all three** of these criteria are met:

1. The list is completely static (no adding, removing, filtering, or sorting).
2. The rendered components have no internal state (`useState`, `useReducer`, or refs).
3. The rendered items contain no uncontrolled inputs or focusable forms.

If items lack IDs from an API, generate stable UUIDs when the items are **created or fetched** (e.g., `crypto.randomUUID()`), never dynamically inside the JSX render loop.

How do you properly assign and manage stable IDs for dynamically added items without mutating props or causing render issues?

The golden rule of stable IDs in React: **assign the ID once at the point of creation (inside event handlers or boundary mappers), never during render.**

Generating IDs inside JSX (`key={crypto.randomUUID()}`) causes every render to generate a new key, forcing React to unmount and recreate the component tree on every keystroke.

---

### 1. Adding New Items Locally (Generate in Event Handlers)

When a user adds an item via an action or button click, generate the ID inside the event handler before pushing the item into state.

```js
interface Todo {
  id: string;
  text: string;
}

export function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [draft, setDraft] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;

    // ✅ Generate the ID once, right here at creation time
    const newItem: Todo = {
      id: crypto.randomUUID(),
      text: draft.trim(),
    };

    setTodos((prev) => [...prev, newItem]);
    setDraft("");
  };

  return (
    <form onSubmit={handleAdd}>
      <input value={draft} onChange={(e) => setDraft(e.target.value)} />
      <button type="submit">Add</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </form>
  );
}

```

---

### 2. Handling External Items Lacking IDs (Normalize at the Boundary)

When props or API responses lack unique identifiers, **do not** generate IDs in the `.map()` loop during render. Instead, normalize the collection at the state boundary when the data enters the component.

```js
interface RawItem {
  name: string;
  score: number;
}

interface IdentifiedItem {
  clientId: string;
  data: RawItem;
}

export function Scoreboard({ rawItems }: { rawItems: RawItem[] }) {
  // ✅ Wrap raw data into stable envelope objects with unique client IDs
  const [items, setItems] = useState<IdentifiedItem[]>(() =>
    rawItems.map((item) => ({
      clientId: crypto.randomUUID(),
      data: item,
    }))
  );

  return (
    <ul>
      {items.map((item) => (
        <li key={item.clientId}>
          {item.data.name}: {item.data.score}
        </li>
      ))}
    </ul>
  );
}

```

> **Why wrap instead of mutating?** Mutating props directly (`rawItems[0].id = uuid`) breaks referential transparency, can violate frozen object constraints in strict mode, and triggers unexpected bugs across sibling components sharing the prop.

---

### 3. High-Frequency Local Lists (Sequential Ref Counter)

For purely local, ephemeral list items (such as animation particles, toast notifications, or draft form rows) where `crypto.randomUUID()` overhead is undesirable, a `useRef` counter provides zero-collision, lightweight sequence IDs:

```js
export function DynamicFieldList() {
  const nextId = useRef(0);
  const [fields, setFields] = useState<{ id: number; value: string }[]>([]);

  const addField = () => {
    // Increment the ref inside the handler
    const id = nextId.current++;
    setFields((prev) => [...prev, { id, value: "" }]);
  };

  return (
    <div>
      <button onClick={addField}>Add Row</button>
      {fields.map((field) => (
        <input key={field.id} placeholder={`Row ${field.id}`} />
      ))}
    </div>
  );
}

```

---

### 4. Reconciling Client IDs with Server IDs (Optimistic Updates)

When creating items that eventually get assigned a database ID from the server, keep a dedicated `clientId` on the record to prevent React from unmounting inputs when the server response arrives:

```js
interface Post {
  clientId: string; // Stays stable across renders
  serverId?: string; // Assigned when server responds
  title: string;
}

function useCreatePost() {
  const [posts, setPosts] = useState<Post[]>([]);

  const addPost = async (title: string) => {
    const tempPost: Post = {
      clientId: crypto.randomUUID(),
      title,
    };

    // 1. Optimistic insert using clientId
    setPosts((prev) => [...prev, tempPost]);

    // 2. Network call
    const res = await api.createPost({ title });

    // 3. Update without changing clientId
    setPosts((prev) =>
      prev.map((p) =>
        p.clientId === tempPost.clientId ? { ...p, serverId: res.id } : p
      )
    );
  };

  return { posts, addPost };
}

// In JSX: always use clientId as the key
// {posts.map((post) => <PostCard key={post.clientId} post={post} />)}

```

By retaining `clientId` as the React `key`, React recognizes the post as the exact same Fiber instance before and after the database ID resolves, preserving ongoing typing, animations, and focus state.

---

### Anti-Patterns to Avoid

| Anti-Pattern                            | Why It Breaks                                         | Correct Alternative                         |
| --------------------------------------- | ----------------------------------------------------- | ------------------------------------------- |
| `key={crypto.randomUUID()}` in `.map()` | Re-generates key every render; unmounts whole subtree | Assign ID in event handler on creation      |
| `key={index}` on mutable lists          | Shifts state to wrong sibling on prepend/delete       | Use stable unique identifier                |
| `item.id = uuid` on incoming props      | Mutates upstream shared data objects                  | Wrap in `{ clientId, data: item }`          |
| `key={item.name}`                       | Duplicate keys crash list when items share names      | Ensure uniqueness via UUID or composite key |

Show me a full implementation of an optimistic list with client-side temporary IDs that seamlessly swaps in server IDs upon sync.

The core problem when handling optimistic inserts is **key instability**: if you swap the React `key` from a temporary client ID (`client_123`) to a permanent database ID (`server_987`), React considers it a completely different component instance. It tears down the old DOM node, wipes local component state (like an in-flight comment or edit input), and cancels active entrance animations.

The solution is **Identity Separation**:

1. Assign a permanent **`clientId`** that is created once and **never changes** for the lifetime of that row in memory.
2. Use **`clientId` exclusively as the React `key**`.
3. Keep an optional **`serverId`** field that populates asynchronously when the backend responds.

---

### Complete Implementation

```js
import React, { useState } from "react";

// 1. Data Contract
export interface Item {
  clientId: string;           // Immutable key for React identity
  serverId?: string;          // Assigned by DB once committed
  text: string;
  status: "pending" | "synced" | "error";
  errorMessage?: string;
}

// Simulated backend API
const mockServerApi = {
  async createItem(text: string): Promise<{ id: string }> {
    await new Promise((res) => setTimeout(res, 1200));
    // Simulate occasional random failure
    if (Math.random() < 0.2) {
      throw new Error("Failed to save to database");
    }
    return { id: `srv_${Date.now()}_${Math.floor(Math.random() * 1000)}` };
  },
};

export function OptimisticItemList() {
  const [items, setItems] = useState<Item[]>([]);
  const [inputVal, setInputVal] = useState("");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = inputVal.trim();
    if (!text) return;

    // Create the immutable client ID at the moment of user action
    const clientGeneratedId = `cli_${crypto.randomUUID()}`;

    const optimisticItem: Item = {
      clientId: clientGeneratedId,
      text,
      status: "pending",
    };

    // 1. Optimistic insertion: immediately update UI
    setItems((prev) => [optimisticItem, ...prev]);
    setInputVal("");

    // 2. Dispatch network request
    try {
      const { id: assignedServerId } = await mockServerApi.createItem(text);

      // 3. Reconcile: Update serverId and status WITHOUT mutating clientId
      setItems((prev) =>
        prev.map((item) =>
          item.clientId === clientGeneratedId
            ? { ...item, serverId: assignedServerId, status: "synced" }
            : item
        )
      );
    } catch (err: any) {
      // 4. Handle failure: mark row as errored for retry or rollback
      setItems((prev) =>
        prev.map((item) =>
          item.clientId === clientGeneratedId
            ? { ...item, status: "error", errorMessage: err.message }
            : item
        )
      );
    }
  };

  const handleRetry = async (clientId: string) => {
    const target = items.find((i) => i.clientId === clientId);
    if (!target) return;

    // Reset status to pending
    setItems((prev) =>
      prev.map((i) =>
        i.clientId === clientId ? { ...i, status: "pending", errorMessage: undefined } : i
      )
    );

    try {
      const { id: assignedServerId } = await mockServerApi.createItem(target.text);
      setItems((prev) =>
        prev.map((i) =>
          i.clientId === clientId
            ? { ...i, serverId: assignedServerId, status: "synced" }
            : i
        )
      );
    } catch (err: any) {
      setItems((prev) =>
        prev.map((i) =>
          i.clientId === clientId
            ? { ...i, status: "error", errorMessage: err.message }
            : i
        )
      );
    }
  };

  const handleRemove = (clientId: string) => {
    setItems((prev) => prev.filter((i) => i.clientId !== clientId));
  };

  return (
    <div style={{ maxWidth: 480, margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h3>Optimistic Task List</h3>

      <form onSubmit={handleCreate} style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <input
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="What needs to be done?"
          style={{ flex: 1, padding: "0.5rem" }}
        />
        <button type="submit" style={{ padding: "0.5rem 1rem" }}>
          Add
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {items.map((item) => (
          // CRITICAL: Always use clientId as the key, NEVER the serverId!
          <ItemRow
            key={item.clientId}
            item={item}
            onRetry={() => handleRetry(item.clientId)}
            onRemove={() => handleRemove(item.clientId)}
          />
        ))}
      </ul>
    </div>
  );
}

// Child item component to demonstrate state and DOM retention
function ItemRow({
  item,
  onRetry,
  onRemove,
}: {
  item: Item;
  onRetry: () => void;
  onRemove: () => void;
}) {
  // Local state to prove component is NOT torn down when status changes
  const [localNote, setLocalNote] = useState("");

  return (
    <li
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "0.3rem",
        padding: "0.75rem",
        marginBottom: "0.5rem",
        borderRadius: "4px",
        background: item.status === "error" ? "#fee" : "#f4f4f5",
        opacity: item.status === "pending" ? 0.7 : 1,
        transition: "opacity 0.2s ease, background 0.2s ease",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: 500 }}>{item.text}</span>
        <span style={{ fontSize: "0.75rem", color: "#666" }}>
          {item.status === "pending" && "Saving..."}
          {item.status === "synced" && `Synced (${item.serverId})`}
          {item.status === "error" && "Failed"}
        </span>
      </div>

      {/* Internal input retains focus/value seamlessly during the sync swap */}
      <input
        placeholder="Add temporary draft note..."
        value={localNote}
        onChange={(e) => setLocalNote(e.target.value)}
        style={{ fontSize: "0.8rem", padding: "0.25rem" }}
      />

      {item.status === "error" && (
        <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.25rem" }}>
          <button onClick={onRetry} style={{ fontSize: "0.75rem" }}>Retry</button>
          <button onClick={onRemove} style={{ fontSize: "0.75rem", color: "red" }}>Discard</button>
        </div>
      )}
    </li>
  );
}

```

---

### Key Architectural Highlights

1. **Fiber Identity Preservation:** Because `key={item.clientId}` stays identical across state transitions (`pending` $\to$ `synced`), React executes an **in-place fiber update** rather than an unmount/mount cycle. Any cursor focus, in-progress typing in `localNote`, or CSS animations are preserved without a flicker.
2. **Deterministic Mutation Targeting:** By matching against `item.clientId === clientGeneratedId` during the API resolution, rapid asynchronous responses don't accidentally update the wrong row if the user prepends multiple items in quick succession.
3. **Downstream API Requests:** If the user updates or deletes an item before it finishes syncing (when `serverId` is still `undefined`), your client can either queue the pending operation until `serverId` resolves or pass the `clientId` header so the backend can idempotently correlate the requests.
