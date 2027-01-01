# System Design Taxonomy: The 4 Types of State

In a front-end system design interview, candidates often make the mistake of picking a favorite state management tool (e.g., Redux) and applying it to everything. High-scoring candidates treat state management as an **architectural tradeoff exercise** centered on re-render performance, mental overhead, bundle size, and separation of concerns.

Here is how to frame and deliver this topic in a system design interview.

---

## 1. System Design Taxonomy: The 4 Types of State

Before choosing a library, classify the data. Storing all four types in a single global store is an immediate red flag.

```text
┌─────────────────────────────────────────────────────────────┐
│                   Front-End State Engine                    │
└──────┬────────────────┬──────────────────┬──────────────────┘
       │                │                  │                  │
       ▼                ▼                  ▼                  ▼
  Local / UI       Server Cache       Global Sync         URL State
  (useState)     (TanStack Query)  (Zustand/Redux)    (Search Params)

```

1. **Local / Component State:** Transient UI state scoped to one component or a tight subtree (e.g., dropdown `isOpen`, form field inputs).
2. **Server / Remote State:** Asynchronous data owned by an external backend; client holds a cached copy (e.g., user profiles, product lists).
3. **Global / Client Sync State:** Sync, client-only data needed across non-adjacent DOM branches (e.g., user session, theme toggle, drawer stack).
4. **URL State:** Data reflected in the browser address bar for shareability and deep linking (e.g., search queries, active pagination, filter tags).

---

## 2. Comparing the Top Three: Context, Zustand, and Redux

| Criteria                       | React Context API                                       | Zustand                                          | Redux Toolkit (RTK)                                           |
| ------------------------------ | ------------------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------- |
| **Primary Use Case**           | Low-velocity dependency injection                       | Medium-to-high velocity global state             | Enterprise application state with complex updates             |
| **Performance (Re-renders)**   | **Poor:** Updates trigger re-renders in _all_ consumers | **Optimal:** Atomic selector-based subscriptions | **Optimal:** Selector-based (`useSelector`) subscriptions     |
| **Boilerplate & Mental Model** | Minimal (Built-in to React)                             | Tiny setup (Hooks & simple store objects)        | High (Actions, reducers, slices, middleware)                  |
| **DevTools & Debugging**       | Basic React DevTools                                    | Redux DevTools integration supported             | **Best-in-class:** Time-travel debugging, full action history |
| **Bundle Size Impact**         | 0 KB                                                    | ~1 KB                                            | ~10-15 KB                                                     |

---

## 3. Deep Dive into Architectural Mechanics

### A. React Context API

- **How it works:** Context provides a way to pass data down the component tree without passing props manually at every level.
- **The Catch:** Context is **not** a state engine—it is a dependency injection tool. When `value` in `<Context.Provider value="{value}">` changes, **every component that calls `useContext(MyContext)` re-renders**, regardless of whether it uses the changed property.

```js
// ❌ Architectural Flaw: High-velocity data in Context
const AppContext = createContext();

export function Provider({ children }) {
  const [theme, setTheme] = useState("dark");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 }); // High-velocity!

  return (
    <AppContext.Provider value={{ theme, mousePosition }}>
      {children}
    </AppContext.Provider>
  );
}
// Consequence: Moving the mouse re-renders every single theme-consuming button across the entire app!
```

### B. Zustand (Unidirectional Atomic Store)

- **How it works:** Uses an external store outside the React fiber tree and subscribes components using selector functions.
- **Why it wins for modern FE design:** Highly performant, negligible bundle footprint, and doesn't require wrapping the app in context providers.

```js
// ✅ Selective Subscription Pattern
const useStore = create((set) => ({
  bears: 0,
  fish: 0,
  increaseBears: () => set((state) => ({ bears: state.bears + 1 })),
}));

function BearCounter() {
  // ONLY re-renders when 'bears' changes; ignores changes to 'fish'
  const bears = useStore((state) => state.bears);
  return <h1>{bears}</h1>;
}
```

### C. Redux Toolkit (RTK)

- **How it works:** Explicit event-driven architecture using single store, immutable state updates via Immer, and explicit action dispatches.
- **When it shines:** Multi-team micro-frontends, highly strict governance standards, complex side-effect workflows (Sagas/Epics), and requirement for strict audit logging.

---

## 4. When NOT to Use Them (Anti-Patterns)

Interviewers love asking negative constraints. Here is when _not_ to use each tool:

### 🚫 When NOT to use Context API

- **High-velocity state:** Mouse coordinates, real-time scroll positions, streaming WebSocket ticks, interactive form inputs.
- **Large composite objects:** If an object has 20 properties, updating 1 property forces re-renders on components that only care about the other 19.

### 🚫 When NOT to use Redux or Zustand

- **For Server / API Data:** Using global client stores for fetching, caching, and invalidating API data requires writing hundreds of lines of tedious loading/error/cache management code. Use **TanStack Query** or **RTK Query** instead.
- **Form State:** Storing individual keystrokes in Redux/Zustand causes excessive global updates and performance degradation on low-end devices. Use local state or dedicated form engines like React Hook Form.
- **Component-local UI logic:** Modals, accordions, and dropdown state should stay in local component state. Storing them globally destroys component reusability.

---

## 5. System Design Interview Golden Strategy

If asked: _"How would you architect state management for a complex app like Figma or Trello?"_

1. **Establish the Data Layer Boundaries:**

- **Server State:** Handled by TanStack Query (caching, optimistic updates, automatic refetching).
- **URL State:** Handled by React Router / SearchParams (deep linking, active tab, paginated page/filter).
- **Global Client State:** Handled by Zustand (active user session, canvas tools, sidebar expanded state).
- **Local State:** Handled by `useState` / `useReducer` (modal toggles, unsubmitted local inputs).

1. **Address Performance:** Mention selector subscriptions (Zustand/Redux) to avoid whole-tree re-renders, and explicit decoupling of server caching from client state.
2. **Address Developer Experience (DX) & Maintainability:** Propose centralized custom hooks to hide state implementation details from presentational components.

Here is your front-end system design interview scenario. You are in the driver's seat.

---

### Scenario: Design the State Architecture for "ProjectFlow" (A Trello/Kanban Hybrid)

**Background:**

You are the Lead Front-End Engineer designing the architecture for **ProjectFlow**, a real-time collaborative Kanban board application used by large teams.

#### Core Product Requirements & Features

1. **Interactive Kanban Board:**

- A board contains multiple **Columns** (e.g., "To Do", "In Progress", "Done").
- Columns contain multiple **Cards** (Task details, assignees, tags, due dates).
- Users can **drag-and-drop** cards across columns or reorder them within a column.

1. **Real-Time Collaboration:**

- Multiple team members view and edit the same board simultaneously.
- When User A moves a card or updates a card title, User B sees the board update in real-time via WebSocket/Server-Sent Events (SSE).

1. **Card Detail Modal & In-Line Form Editing:**

- Clicking a card opens a detailed view modal with rich text descriptions, comment threads, and activity logs.
- While editing a card description locally, unsubmitted changes should _not_ overwrite or be overwritten by incoming real-time updates from other users until the user clicks "Save".

1. **Filtering, Searching, & Deep-Linking:**

- Users can filter cards by assignee (`?assignee=alex`) or search text (`?q=auth`).
- Clicking a card opens its modal, updating the URL (`/board/123?cardId=card-456`) so team members can share direct links to specific cards.

---

### Your Interview Task

Break down the **State Management Architecture** for ProjectFlow. Structure your answer around these four key areas:

1. **State Taxonomy & Classification:** How do you categorize the various data pieces in this app across the 4 state tiers (**Server State**, **Global Client State**, **Local Component State**, and **URL State**)?
2. **Real-Time & Cache Synchronization Strategy:** How do you handle optimistic UI updates when dragging a card across columns while keeping incoming WebSockets in sync without race conditions or UI flickering?
3. **Drafting vs. Remote Conflict Prevention:** How do you isolate local card edit drafts (e.g., typing a comment or editing a description) from incoming real-time server updates?
4. **Tool Selection & Rationale:** Which state management libraries or patterns (e.g., TanStack Query, Zustand, React Context, URL search params) would you select for each tier, and why?

---

_Take your time to structure your response as if you were speaking directly to a senior staff interviewer._

Here is a complete, staff-level system design response for **ProjectFlow’s State Management Architecture**.

---

## 1. State Taxonomy & Classification Matrix

To keep components isolated and re-renders optimal, state is split into four distinct layers:

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│                            ProjectFlow State Engine                          │
└──────────┬──────────────────┬──────────────────┬─────────────────────────────┘
           │                  │                  │                             │
           ▼                  ▼                  ▼                             ▼
     Server State       Global Client       URL State               Local Component
  (TanStack Query)        (Zustand)       (Search Params)             (useState)
  ─────────────────    ───────────────    ───────────────          ─────────────────
  • Board & Columns    • Active Drag      • Filter params          • Description draft
  • Cards & Meta       • Active Modal ID  • Active card ID         • Unsaved comments
  • Comment threads    • User Presence    • View mode (List/Board) • Dropdown toggle

```

| State Tier                | Specific Data Items                                                                                                    | Ownership / Lifecycle                                                             |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| **Server State**          | Board structures, Columns, Cards, Assignees, Comments, Activity Logs.                                                  | Backend single source of truth; cached asynchronously on client.                  |
| **Global Client State**   | Drag-and-Drop active item state, global overlay/modal stack, live user presence (cursors/active viewers).              | Client-only, ephemeral, required across non-adjacent DOM trees.                   |
| **URL State**             | Filter criteria (`assignee`, `q`), pagination/view mode (`view=board`), open card modal deep-link (`cardId=card-456`). | Address bar source of truth; shareable, bookmarkable, supports browser history.   |
| **Local Component State** | Unsaved rich-text card description edits, new comment draft text, hover states, menu open/close toggles.               | Scoped tightly to individual components; discarded on unmount or explicit cancel. |

---

## 2. Tooling Selection & Architectural Rationale

- **Server State → TanStack Query (`@tanstack/react-query`):** Handles automatic query deduplication, background revalidation, stale-time management, and built-in mutation rollbacks for optimistic updates.
- **Global Client State → Zustand:** Lightweight (~1KB), atomic selector-driven store. Used strictly for sync, high-velocity client state (e.g., DnD coordinates, active modal IDs, WebSocket presence) to avoid whole-tree re-renders associated with React Context.
- **URL State → Router SearchParams (`useSearchParams` / TanStack Router):** Keeps filters and modal states linkable without touching global store boilerplates.
- **Local State → React Primitives (`useState`, `useReducer`):** Prevents form typing and local interaction lag from causing global store updates or re-renders.

---

## 3. Real-Time Sync & Drag-and-Drop (DnD) Cache Strategy

When dragging a card from _Column A_ to _Column B_, the user expects **0ms visual latency**. Concurrently, external users on WebSockets need real-time updates without destroying local drag states.

```text
[User Drags Card] ────► 1. Optimistic Update (Mutate Local Cache)
                               │
                               ▼
                        2. Fire Mutation API Call ───(Success)───► 3. Revalidate Server Key
                               │
                           (Failure)
                               │
                               ▼
                        4. Rollback to Pre-Drag Cache Snapshot

```

### Optimistic DnD Flow Implementation

1. **Immediate Cache Mutation (`onMutate`):**

- Cancel outgoing re-fetches for query key `['board', boardId]`.
- Snapshot current cache state for rollback.
- Direct cache update: Remove card from `Column A` list and push to target position in `Column B` list.

1. **Asynchronous Dispatch:**

- Fire backend API request: `PATCH /api/cards/123/move` with new column ID and index position.

1. **Rollback & Revalidation Mechanics:**

- **If API Fails (`onError`):** Automatically revert cache to pre-drag snapshot and show a notification toast.
- **If API Succeeds (`onSettled`):** Invalidate query key `['board', boardId]` to reconcile client ordering with true backend database sorting.

### Inbound Real-Time (WebSocket) Reconciler Strategy

WebSockets send granular delta events (e.g., `CARD_MOVED`, `CARD_UPDATED`):

- **Active Drag Protection:** If an incoming WebSocket event modifies a card _currently held in an active DnD interaction_ (checked via `useZustandStore(state => state.activeDragCardId)`), defer applying the WebSocket payload to the cache until `onDragEnd` fires.
- **Direct Cache Patching:** When a `CARD_MOVED` event arrives from User B, directly patch TanStack Query’s cache via `queryClient.setQueryData(['board', boardId], updater)` rather than triggering a full board re-fetch. This eliminates UI flickering.

---

## 4. Isolation Strategy: Unsaved Drafts vs. Remote Conflicts

A critical issue in collaborative apps is **incoming real-time updates clobbering local user text inputs**.

```text
            Incoming WebSocket (User B changed title)
                               │
                               ▼
               Is User A currently editing card-123?
                      /                 \
                    YES                 NO
                    /                     \
       Isolate Text Area             Update Local Cache &
    (Keep Draft intact)             Render Remote Update

```

### Architecture for Conflict Prevention

1. **Separation of Real-Time Props from Local Drafts:**

- The card modal component receives server values (`card.description`) via TanStack Query.
- Local draft state (`draftDescription`) is initialized in a local `useState` hook when the editor opens.

1. **Selective Auto-Merge & Indication:**

- If User B updates the description while User A is editing, the remote cache (`card.description`) updates in the background without affecting User A’s active `draftDescription`.
- Display a subtle UI banner: _"User B updated this description 10s ago. [View Incoming Changes] [Merge]"_.

1. **Explicit Submission Handshake:**

- When User A clicks "Save", fire the mutation with optimistic concurrency control using an `updatedAt` timestamp or version vector (`version: 4`).
- If the backend returns a `409 Conflict` (indicating another edit landed first), present a side-by-side diff modal allowing User A to manually resolve conflicts before committing.

When building collaborative applications (like Figma, Trello, or Google Docs), conflict resolution determines how the system handles simultaneous edits from multiple clients to the same resource.

The two primary paradigms for resolving conflicts at the application level are **Last-Write-Wins (LWW)** and **Version Vectors (Optimistic Concurrency Control)**.

---

## 1. Conflict Resolution Strategies Compared

```text
┌─────────────────────────────────────────────────────────────┐
│                 Conflict Resolution Models                 │
└───────────────┬─────────────────────────────┬───────────────┘
                │                             │
                ▼                             ▼
     Last-Write-Wins (LWW)                 Version Vectors
   • Simple, deterministic              • Prevents silent overwrites
   • Clock-dependent                   • Causality tracking
   • Silent data loss possible          • Requires conflict UI / merging

```

| Dimension            | Last-Write-Wins (LWW)                                                       | Version Vectors (OCC)                                                                    |
| -------------------- | --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| **Mechanic**         | Timestamp comparison; latest timestamp overwrites older ones.               | Numeric version counter or vector clock comparison per update.                           |
| **Complexity**       | Very low                                                                    | Moderate to High                                                                         |
| **Data Integrity**   | **Destructive:** Concurrent edits silently overwrite each other.            | **Non-destructive:** Rejects stale updates; preserves data integrity.                    |
| **Clock Dependence** | **High:** Requires tightly synchronized client/server clocks (NTP).         | **None:** Relies on logical ordering, not wall-clock time.                               |
| **Best For**         | Low-stakes settings (e.g., user presence, cursor tracking, simple toggles). | High-stakes settings (e.g., text document edits, financial records, Kanban board moves). |

---

## 2. Strategy A: Last-Write-Wins (LWW) Implementation

LWW assigns a timestamp to every field or record mutation. When two conflicting writes hit the server (or client cache), the write with the higher timestamp wins.

### LWW System Flow

```text
Client A (Time: 10:00.01) ──► Mutate Title: "Alpha" ──┐
                                                    ├──► Server compares timestamps:
Client B (Time: 10:00.05) ──► Mutate Title: "Beta"  ──┘    10:00.05 > 10:00.01 ──► "Beta" Wins

```

### TypeScript / React LWW Implementation

```typescript
interface LWWRegister<T> {
  value: T;
  timestamp: number; // UTC Epoch milliseconds
}

// Function to resolve field-level LWW
export function resolveLWW<T>(
  current: LWWRegister<T>,
  incoming: LWWRegister<T>,
): LWWRegister<T> {
  if (incoming.timestamp > current.timestamp) {
    return incoming;
  }
  // Tie-breaker: Deterministic string comparison on value if timestamps match exactly
  if (
    incoming.timestamp === current.timestamp &&
    JSON.stringify(incoming.value) > JSON.stringify(current.value)
  ) {
    return incoming;
  }
  return current;
}
```

### Critical Gotchas with LWW

1. **Clock Drift:** If Client A's laptop clock is 5 minutes ahead of Client B's, Client A's edits will silently overwrite Client B's edits for the next 5 minutes.
2. **Mitigation:** **Server-Assigned Timestamps.** Do not trust the client's wall-clock time (`Date.now()`). Assign the timestamp at the API Gateway or Server ingestion layer when the HTTP/WebSocket packet arrives.

---

## 3. Strategy B: Version Vectors / Optimistic Concurrency Control (OCC)

Optimistic Concurrency Control (OCC) via Version Vectors ensures that a user cannot overwrite data without first having seen the latest state of that data.

### OCC System Flow

```text
Client A reads Card (Version: 5) ──► Edits Title to "New Title" (Submits Version: 5) ──► Server Accepts (Increments to V6)
                                                                                               │
Client B reads Card (Version: 5) ──► Edits Title to "Diff Title" (Submits Version: 5) ─────────┴──► Server Rejects (HTTP 409 Conflict)
                                                                                                    (Expected V6, Received V5)

```

### Step 1: Server Contract & API Payload

When fetching a resource, the server provides an explicit `version` tag (or `updatedAt` / `etag`). When updating the resource, the client **must pass that version back**.

```json
// GET /api/cards/card-123 response
{
  "id": "card-123",
  "title": "Fix Auth Bug",
  "version": 4
}
```

### Step 2: Front-End Mutation with OCC (TanStack Query Example)

```js
import { useMutation, useQueryClient } from '@tanstack/react-query';

interface CardUpdatePayload {
  id: string;
  title: string;
  version: number; // Current version client is editing against
}

export function useUpdateCardWithOCC() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CardUpdatePayload) => {
      const response = await fetch(`/api/cards/${payload.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.status === 409) {
        // Fetch fresh server state for conflict resolution UI
        const latestServerData = await response.json();
        const error = new Error('VERSION_CONFLICT');
        (error as any).serverData = latestServerData;
        throw error;
      }

      if (!response.ok) throw new Error('Network error');
      return response.json(); // Returns updated card with version: 5
    },
    onSuccess: (updatedCard) => {
      // Update cache with server's new incremented version
      queryClient.setQueryData(['cards', updatedCard.id], updatedCard);
    },
  });
}

```

---

## 4. Resolving Conflicts in the UI (User Experience)

When a 409 `VERSION_CONFLICT` occurs, the front end must handle the resolution gracefully rather than failing silently.

```text
┌─────────────────────────────────────────────────────────────┐
│                   Version Conflict Modal                    │
├─────────────────────────────────────────────────────────────┤
│ Remote changes were made while you were editing this card.  │
│                                                             │
│ YOUR DRAFT (v4):           SERVER VERSION (v5 - User B):    │
│ "Fix Auth Redirect Bug"    "Fix SSO Authentication Bug"     │
│                                                             │
│  [ Keep My Draft ]   [ Accept Server Version ]  [ Merge ]   │
└─────────────────────────────────────────────────────────────┘

```

### Front-End Conflict Resolution Component Pattern

```js
import React, { useState } from 'react';

interface ConflictModalProps {
  localDraft: { title: string; version: number };
  serverVersion: { title: string; version: number };
  onResolve: (resolvedData: { title: string; version: number }) => void;
  onCancel: () => void;
}

export const ConflictResolutionModal: React.FC<ConflictModalProps> = ({
  localDraft,
  serverVersion,
  onResolve,
  onCancel,
}) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg p-6 max-w-lg w-full space-y-4 shadow-xl">
        <h3 className="text-lg font-bold text-red-600">Conflict Detected</h3>
        <p className="text-sm text-gray-600">
          Another user modified this item while you were making changes. Choose how to resolve this conflict:
        </p>

        <div className="grid grid-cols-2 gap-4 my-4">
          <div className="p-3 border rounded bg-blue-50 border-blue-200">
            <span className="text-xs font-bold text-blue-700">YOUR DRAFT (v{localDraft.version})</span>
            <p className="text-sm mt-1">{localDraft.title}</p>
          </div>

          <div className="p-3 border rounded bg-gray-50 border-gray-200">
            <span className="text-xs font-bold text-gray-700">SERVER DATA (v{serverVersion.version})</span>
            <p className="text-sm mt-1">{serverVersion.title}</p>
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <button
            onClick={onCancel}
            className="px-3 py-1.5 text-sm border rounded text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </button>

          {/* Overwrite Server: Send local draft paired with the latest SERVER version number */}
          <button
            onClick={() => onResolve({ title: localDraft.title, version: serverVersion.version })}
            className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Overwrite with My Draft
          </button>

          {/* Accept Server: Discard local draft */}
          <button
            onClick={() => onResolve({ title: serverVersion.title, version: serverVersion.version })}
            className="px-3 py-1.5 text-sm bg-gray-800 text-white rounded hover:bg-gray-900"
          >
            Accept Server Version
          </button>
        </div>
      </div>
    </div>
  );
};

```

---

## 5. Architectural Recommendations for Front-End Engineers

1. **Hybrid Approach:**

- Use **LWW** for granular, independent properties where order doesn't cause data corruption (e.g., drag-and-drop column positioning, checkbox toggles, user avatars).
- Use **Version Vectors / OCC** for human-written text fields, descriptions, and structural entity deletions where overwriting causes data loss.

1. **Multi-User Real-time (CRDTs):**

- If requirement expands to _true collaborative rich-text typing_ (like Google Docs or Figma canvas), transition from version vectors to **CRDTs** (Conflict-free Replicated Data Types) like **Yjs** or **Automerge**.
