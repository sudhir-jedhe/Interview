# The Default Cascade: Everything Renders Downstream

In React, **reconciliation** is the recursive diffing algorithm that compares the previous Virtual DOM / Fiber tree against the newly returned tree.

To understand how reconciliation decides what to re-render, it is essential to distinguish between **component rendering** (executing your function component to produce a React element) and **DOM mutation** (modifying actual browser DOM nodes during the commit phase).

---

### 1. The Default Cascade: Everything Renders Downstream

By default, when a component's state changes via `useState` or `useReducer`:

1. React marks that component's Fiber node as dirty (`lanes` scheduled).
2. React executes that component function.
3. React **recursively calls every child component down the tree**, generating a new React Element tree (`{ type, props, key, ... }`), even if the children's props haven't changed.

Reconciliation then determines which elements in that tree can be reused and which require real DOM updates.

---

### 2. The Heuristic Diffing Rules ($O(n)$)

A generic tree-diff algorithm runs in $O(n^3)$ time. React reduces this to $O(n)$ by relying on two heuristics:

#### Rule A: Different Element Types $\to$ Full Subtree Teardown

If the `type` field of an element changes between renders, React treats the subtree as completely incompatible:

```js
// Render 1
<div>
  <Counter />
</div>

// Render 2 (Type changed from <div> to <section>)
<section>
  <Counter />
</section>

```

- React destroys the old `<div>` and unmounts `<Counter/>`, permanently wiping out all of `<Counter/>`'s local state and DOM nodes.
- React mounts the new `<section>` and mounts a completely fresh `<Counter/>` with initial state.

> **Common trap:** Declaring a component inside another component creates a new function reference (`type`) on every parent render, forcing React to tear down and reconstruct the child on every update.

#### Rule B: Same Element Type $\to$ In-Place Update

If the `type` is identical, React preserves the underlying DOM node or Fiber instance:

- **DOM elements (`<div className="foo" />` $\to$ `<div className="bar" />`):** React retains the exact DOM node and mutates only the changed attributes (`className`) via host config operations.
- **Component elements (`<Profile user="{u1}"/>` $\to$ `<Profile user="{u2}"/>`):** React keeps the existing Fiber node, retains its state, updates its `props`, and executes the component function to see what it returns.

#### Rule C: Keys Match Identity Across Siblings

When diffing children arrays, React iterates through old and new children simultaneously:

- **Without keys (or using array index as key):** React compares nodes by index position (`0` vs `0`, `1` vs `1`). If you prepend an item to the list, every single subsequent sibling has its props updated, leading to unnecessary re-renders and potential input state mismatches.
- **With stable, unique keys:** React maps previous fibers by key into a Map. It matches nodes by identity, shifting existing DOM nodes with `move` operations instead of destroying or re-initializing them.

---

### 3. How React Bails Out (Skipping Subtrees)

React checks three gates before deciding whether to call a component function or skip it:

```text
                  State or Prop change?
                           │
                 Is Object.is(prev, next)?
                  ├── Yes ──> [BAILOUT: No render]
                  └── No
                           │
             Has a Parent re-rendered?
                  ├── No ──> [BAILOUT: No render]
                  └── Yes
                           │
             Wrapped in React.memo / PureComponent?
                  ├── Yes ──> Shallow compare props
                  │             ├── Equal ──> [BAILOUT: Skip execution]
                  │             └── Changed ─> [RENDER: Call component]
                  └── No
                           │
             Did element reference change (===)?
                  ├── Yes ──> [RENDER: Call component]
                  └── No ───> [BAILOUT: Same-element reference optimization]

```

1. **State Eager Bailout (`Object.is`):** If you call `setState(x)` where `Object.is(current, x) === true`, React exits before even entering the render phase for that component.
2. **`React.memo` / `shouldComponentUpdate`:** Performs a shallow equality check (`===` on each prop key). If props are identical, React reuses the previous Fiber's output and skips executing that component and its entire sub-tree.
3. **Same-Element Reference Optimization (`props.children` pattern):** If JSX was created in a parent that did _not_ re-render (e.g., passed as `children`), `oldFiber.memoizedProps === newFiber.pendingProps`. Because the object reference in memory is identical, React skips re-rendering the child:

```js
function ScrollContainer({ children }) {
  const [pos, setPos] = useState(0); // changing pos won't re-render `children`!
  return <div onScroll={...}>{children}</div>;
}

```

---

### 4. How Reconciliation Becomes DOM Mutations (Fiber Flags)

Reconciliation operates on the **Work-in-Progress (WIP) Fiber tree**:

1. **Tagging Effects:** As React traverses and diffs fibers in memory, it assigns bitwise mutation flags (`Placement`, `Update`, `ChildDeletion`) to fibers that have structural or attribute differences.
2. **Commit Phase:** Only fibers carrying mutation flags are touched during the Commit Phase. Even if 100 components re-executed in Javascript (render phase), if their returned JSX resolves to identical DOM representations, the commit phase performs **zero DOM operations**.

Walk through React's reconcileChildrenArray algorithm step-by-step to show how key lookups and index comparisons work in source code.

In React’s source code (`ReactChildFiber.js`), array reconciliation is handled by **`reconcileChildrenArray`**.

Because a full tree or list diff can easily devolve into $O(N^2)$ or $O(N^3)$ operations, React uses an optimized **two-pass algorithm** combined with a pointer called `lastPlacedIndex`. This keeps reconciliation at **$O(N)$** for the most common UI updates (append, pop, and in-place updates).

---

### Key Data Structures & Variables

Before looking at the passes, note the core pointers:

- **`currentFirstChild`**: Head of the existing linked list of Fiber nodes (`fiber.sibling`).
- **`newChildren`**: The incoming array of React Elements returned from `render()`.
- **`newIdx`**: Current loop index iterating through `newChildren`.
- **`lastPlacedIndex`**: The highest index from the _old_ list that has already been retained in relative sequence. It is the core mechanism that decides whether a DOM node can stay where it is or must receive a `Placement` flag (a DOM move).

---

### Pass 1: The Fast Path (In-Place Updates)

React assumes that lists are frequently modified at the end or updated in-place without shifting items.

```javascript
// Scan both lists in parallel from index 0
for (; oldFiber !== null && newIdx < newChildren.length; newIdx++) {
  if (oldFiber.index > newIdx) {
    nextOldFiber = oldFiber;
    oldFiber = null;
  } else {
    nextOldFiber = oldFiber.sibling;
  }

  // updateSlot checks if keys match
  const newFiber = updateSlot(
    returnFiber,
    oldFiber,
    newChildren[newIdx],
    lanes,
  );

  // KEY MISMATCH: Break immediately
  if (newFiber === null) {
    if (oldFiber === null) {
      oldFiber = nextOldFiber;
    }
    break;
  }

  // Track position and advance
  lastPlacedIndex = placeChild(newFiber, lastPlacedIndex, newIdx);
  // ... link newFiber into work-in-progress list ...
  oldFiber = nextOldFiber;
}
```

#### What happens inside `updateSlot`

1. **Key check**: If `newChild.key === oldFiber.key`, they match. React calls `updateElement` (reusing the old fiber instance, retaining state, and updating props).
2. **Key mismatch**: If `newChild.key !== oldFiber.key`, `updateSlot` returns `null`.
3. **The Break**: The moment `newFiber === null`, React immediately terminates Pass 1. It realizes elements have moved, been inserted, or been deleted.

---

### Intermediate Early Exits

Before doing a costly Map lookup, React evaluates two edge cases:

#### Case A: Old fibers remain, but new array is exhausted (Deletions)

```javascript
if (newIdx === newChildren.length) {
  // We reached the end of new elements. Delete any remaining old fibers.
  deleteRemainingChildren(returnFiber, oldFiber);
  return resultingFirstChild;
}
```

- React traverses the rest of the `oldFiber` sibling chain and tags each with the `ChildDeletion` effect flag.

#### Case B: Old fibers are exhausted, but new array remains (Appends/Insertions)

```javascript
if (oldFiber === null) {
  // Mount all remaining new elements as new fibers
  for (; newIdx < newChildren.length; newIdx++) {
    const newFiber = createChild(returnFiber, newChildren[newIdx], lanes);
    lastPlacedIndex = placeChild(newFiber, lastPlacedIndex, newIdx);
    // ... link newFiber ...
  }
  return resultingFirstChild;
}
```

- React instantiates new Fibers tagged with `Placement` (DOM insertions).

---

### Pass 2: The Map-Based Reorder Path

If both `oldFiber !== null` and `newIdx < newChildren.length`, the list underwent reordering, insertions, or deletions mid-stream.

#### 1. Hash Remaining Old Fibers into an $O(1)$ Map

```javascript
const existingChildren = mapRemainingChildren(returnFiber, oldFiber);
```

React iterates through the remaining old fibers and maps them:

- If a fiber has a key: `existingChildren.set(fiber.key, fiber)`
- If no key: `existingChildren.set(fiber.index, fiber)`

#### 2. Reconcile Remaining New Elements Against the Map

```javascript
for (; newIdx < newChildren.length; newIdx++) {
  // Lookup by key in Map and construct WIP Fiber
  const newFiber = updateFromMap(
    existingChildren,
    returnFiber,
    newIdx,
    newChildren[newIdx],
    lanes,
  );

  if (newFiber !== null) {
    if (newFiber.alternate !== null) {
      // Fiber was reused! Remove it from the Map so it won't be deleted later
      existingChildren.delete(newFiber.key === null ? newIdx : newFiber.key);
    }
    // Determine if DOM node needs to move
    lastPlacedIndex = placeChild(newFiber, lastPlacedIndex, newIdx);
    // ... link newFiber ...
  }
}

// 3. Any old fibers left in the map were never referenced in newChildren -> DELETE
existingChildren.forEach((child) => deleteChild(returnFiber, child));
```

---

### How `placeChild` and `lastPlacedIndex` Determine Moves

This is the mathematical core of reordering. React wants to avoid moving DOM nodes whenever possible.

```javascript
function placeChild(newFiber, lastPlacedIndex, newIndex) {
  newFiber.index = newIndex;
  const current = newFiber.alternate;

  if (current !== null) {
    const oldIndex = current.index;
    if (oldIndex < lastPlacedIndex) {
      // Node moved to the left in relative order -> Must move in real DOM
      newFiber.flags |= Placement;
      return lastPlacedIndex;
    } else {
      // Node appeared at or to the right of lastPlacedIndex -> Stays put
      return oldIndex;
    }
  } else {
    // Brand new item -> Must insert into real DOM
    newFiber.flags |= Placement;
    return lastPlacedIndex;
  }
}
```

#### Step-by-Step Walkthrough of a Reorder

Consider transforming:

- **Old List**: `[A, B, C, D]` (indices: A:0, B:1, C:2, D:3)
- **New List**: `[A, C, D, B]`

1. **Pass 1:**

- Index 0: `A` matches `A`. Reused. `lastPlacedIndex = 0`.
- Index 1: `C` vs `B` $\to$ Key mismatch! Pass 1 aborts.

1. **Pass 2 (Map created):**

- `existingChildren = { B: fiberB(1), C: fiberC(2), D: fiberD(3) }`

1. **Looping through remaining new items:**

- **Item `C**` (newIndex = 1):
- Found in Map. `oldIndex = 2`.
- Is `oldIndex (2) < lastPlacedIndex (0)`? **No**.
- Result: No DOM move! `lastPlacedIndex` advances to `2`.

- **Item `D**` (newIndex = 2):
- Found in Map. `oldIndex = 3`.
- Is `oldIndex (3) < lastPlacedIndex (2)`? **No**.
- Result: No DOM move! `lastPlacedIndex` advances to `3`.

- **Item `B**` (newIndex = 3):
- Found in Map. `oldIndex = 1`.
- Is `oldIndex (1) < lastPlacedIndex (3)`? **YES**.
- Result: `newFiberB.flags |= Placement`. React marks **only `B**` to be physically shifted in the real DOM.

> **Why Prepending Is Costly:**
> If you prepend an item to `[A, B, C, D]` yielding `[E, A, B, C, D]`, Pass 1 breaks immediately at index 0. `E` is inserted (`lastPlacedIndex = 0`). Then `A` (oldIndex 0) has `0 < 0` (False, sets index to 0). But every subsequent old item retains its order relative to 0.
> However, if you move the **last item to the front** (`[D, A, B, C]`), `D` is processed first with `oldIndex = 3`. This pushes `lastPlacedIndex` to `3`. Now `A` (0), `B` (1), and `C` (2) are all `< 3`, causing React to flag **A, B, and C as moved**, rather than just moving D.

Explain how React's commit phase processes the Placement flag to determine the exact DOM sibling anchor for insertBefore.

During the commit phase—specifically inside `commitMutationEffects` (and functions like `commitReconciliationEffects` $\to$ `commitPlacement`)—React turns the `Placement` effect flag into a real browser DOM operation:

```javascript
parentDOMNode.insertBefore(childDOMNode, beforeDOMNode);
// or parentDOMNode.appendChild(childDOMNode) if beforeDOMNode is null
```

The fundamental challenge React must solve is finding **`beforeDOMNode`** (the anchor).

Because the React Fiber tree is composed of both **Host Nodes** (actual DOM elements like `div`, `span`) and **Virtual Nodes** (custom components like `<UserCard/>`, `<Fragment>`, `<Suspense>`), the next sibling in the Fiber linked-list is rarely the immediate next node in the physical browser DOM.

---

### 1. Locating the Parent DOM Node

Before looking for a sibling anchor, React identifies the host container. It climbs up the `fiber.return` chain until it encounters a fiber whose tag is a host container:

```javascript
function getHostParentFiber(fiber) {
  let parent = fiber.return;
  while (parent !== null) {
    if (isHostParent(parent)) {
      return parent; // HostComponent (div, p) or HostRoot (document/root)
    }
    parent = parent.return;
  }
}
```

Once the host parent fiber is found, its `fiber.stateNode` serves as the `parentDOMNode`.

---

### 2. The Anchor Search: `getHostSibling`

To find the exact DOM node to pass as the second argument to `insertBefore`, React executes `getHostSibling(fiber)`.

The algorithm performs a traversal over the Fiber linked list (`sibling`, `child`, `return`) while navigating two major hurdles:

1. **Skipping uncommitted / placed nodes**: If a sibling fiber also has the `Placement` flag, its DOM node hasn't been inserted into the document yet (or is about to move), so it **cannot** serve as a stable anchor.
2. **Drilling through & bubbling out of non-host components**: Custom components, Context providers, and Fragments don't have their own DOM nodes. React must search _inside_ them or traverse past them.

Here is the logic adapted directly from React's `ReactFiberCommitWork.js`:

```javascript
function getHostSibling(fiber) {
  let node = fiber;

  findSibling: while (true) {
    // 1. If this fiber has no sibling, climb up to the parent
    while (node.sibling === null) {
      if (node.return === null || isHostParent(node.return)) {
        // We reached the host parent without finding a sibling DOM node.
        // Returning null means: append to the end (appendChild).
        return null;
      }
      node = node.return;
    }

    // 2. Move to the sibling
    node.sibling.return = node.return;
    node = node.sibling;

    // 3. Drill down if the sibling is NOT a host component
    while (node.tag !== HostComponent && node.tag !== HostText) {
      // CRITICAL CHECK:
      // If this sibling node itself is flagged for Placement, it's not in the
      // DOM yet or is in transition—it CANNOT be an anchor. Skip it!
      if (node.flags & Placement) {
        continue findSibling;
      }

      // If it's a component/fragment without children, climb to next sibling
      if (node.child === null) {
        continue findSibling;
      } else {
        // Drill down to inspect the first child of the component/fragment
        node.child.return = node;
        node = node.child;
      }
    }

    // 4. We found a HostComponent or HostText.
    // Check if it has a Placement flag.
    if (!(node.flags & Placement)) {
      // Valid, stable DOM node found! This is the anchor.
      return node.stateNode;
    }
  }
}
```

---

### 3. Concrete Traversal Example

Consider this component hierarchy where `ItemNew` is being inserted before `Item2`:

```text
<Parent> (Host: <div>)
  ├── <ItemNew />  (Tag: FunctionComponent, Flags: Placement)
  │     └── <span>New</span> (HostComponent, Flags: Placement)
  │
  └── <Item2 />    (Tag: FunctionComponent, Flags: 0)
        └── <Fragment> (Tag: Fragment, Flags: 0)
              └── <span>Two</span> (HostComponent: stateNode = span#two, Flags: 0)

```

When inserting the DOM node for `ItemNew`:

1. **React looks at `ItemNew.sibling**`, which points to Fiber `<Item2/>`.
2. `<Item2/>` is a `FunctionComponent`, not a `HostComponent`.
3. React checks `<Item2/>.flags & Placement`. It is `0` (clean), so it drills down into `<Item2/>.child` (`<Fragment/>`).
4. `<Fragment/>` is also not a `HostComponent`. It is clean (`flags & Placement === 0`), so React drills into `<Fragment/>.child` (`<span>Two</span>`).
5. `<span>Two</span>` is a `HostComponent` and its flags do **not** contain `Placement`.
6. `getHostSibling` returns `span#two.stateNode`.

---

### 4. Executing the DOM Mutation

Once both the parent and the anchor are known, React completes the insertion using the host environment's renderer methods (in `react-dom`, this calls native DOM APIs):

```javascript
function insertOrAppendPlacementNode(node, before, parent) {
  const { tag } = node;
  const isHost = tag === HostComponent || tag === HostText;

  if (isHost) {
    const stateNode = node.stateNode;
    if (before) {
      parent.insertBefore(stateNode, before);
    } else {
      parent.appendChild(stateNode);
    }
  } else {
    // If the placed node is a component/fragment, recursively insert all its host children
    const child = node.child;
    if (child !== null) {
      insertOrAppendPlacementNode(child, before, parent);
      let sibling = child.sibling;
      while (sibling !== null) {
        insertOrAppendPlacementNode(sibling, before, parent);
        sibling = sibling.sibling;
      }
    }
  }
}
```

### Summary of Rules

- If `getHostSibling` returns a DOM node: `parentDOM.insertBefore(newDOM, beforeDOM)`.
- If `getHostSibling` returns `null`: `parentDOM.appendChild(newDOM)`.
- Any candidate sibling carrying `flags & Placement` is skipped because it is not yet anchored in its final position in the DOM.

How does React process ChildDeletion flags during the commit phase, and how does it clean up refs and effects?

During the commit phase, React processes `ChildDeletion` flags inside **`commitMutationEffects`** via the deletion dispatcher (historically `commitDeletion` / `commitDeletionEffects`).

Unlike insertion or attribute updates—which only touch single nodes—deleting a component requires a **depth-first post-order traversal** of the entire unmounting subtree. React must simultaneously detach physical DOM elements, detach ref objects, fire synchronous layout cleanups, and schedule asynchronous passive effect cleanups.

---

### 1. Where the Flag Lives: `returnFiber.deletions`

During the render phase, when a child fiber is deleted, React does **not** keep the deleted child in the parent's normal `child` linked list.

Instead, React:

1. Tags the parent fiber with the `ChildDeletion` flag (`returnFiber.flags |= ChildDeletion`).
2. Appends the deleted child fiber to an array on the parent: `returnFiber.deletions.push(deletedFiber)`.

When the commit phase reaches the parent fiber, it checks `flags & ChildDeletion` and iterates over `parentFiber.deletions`:

```javascript
if (flags & ChildDeletion) {
  const deletions = finishedWork.deletions;
  if (deletions !== null) {
    for (let i = 0; i < deletions.length; i++) {
      const childToDelete = deletions[i];
      commitDeletionEffects(root, finishedWork, childToDelete);
    }
  }
}
```

---

### 2. The Teardown Traversal (`commitDeletionEffects`)

React traverses every descendant Fiber under `childToDelete`. The process is separated into distinct lifecycle passes:

```text
           Parent Fiber (flagged ChildDeletion)
                       │
             commitDeletionEffects
                       │
       ┌───────────────┴───────────────┐
       ▼                               ▼
1. Synchronous Work             2. Physical DOM Removal
   - Detach Refs (ref.current=null)  - parentDOM.removeChild(domNode)
   - Run useLayoutEffect cleanups    (Only top-most host nodes removed)
   - Call componentWillUnmount
   - Queue useEffect cleanups

```

#### Step A: Detaching Refs (`safelyDetachRef`)

Before any DOM nodes are removed or layout cleanups run, React detaches refs to prevent components from mutating nodes during unmount:

- For object refs (`useRef`): `ref.current = null`.
- For callback refs: React invokes the callback with `null` (`ref(null)`).
- In React 19: If the ref callback returned a cleanup function on attach, that cleanup function is executed instead.

```javascript
function safelyDetachRef(current) {
  const ref = current.ref;
  if (ref !== null) {
    if (typeof ref === "function") {
      ref(null); // Or call cleanup in React 19
    } else {
      ref.current = null;
    }
  }
}
```

#### Step B: Synchronous Cleanups (`useLayoutEffect` & Lifecycle)

React executes cleanup functions synchronously inside the mutation phase:

- **Function Components**: Runs the return function of **`useLayoutEffect`** (and `useInsertionEffect`).
- **Class Components**: Calls **`componentWillUnmount()`**.
- **Errors**: Wrapped in `try...catch` so an error in one component's unmount cleanup doesn't abort the deletion of sibling branches (errors are re-thrown to the nearest Error Boundary).

#### Step C: Queuing Asynchronous Cleanups (`useEffect`)

React **does not** execute `useEffect` cleanups immediately during the deletion step.

Instead, it extracts the destroy callback from the hook's effect tag (`HookHasEffect | HookPassive`) and pushes it onto the root's **passive effect unmount queue**:

```javascript
// Queued, not executed yet:
root.pendingPassiveHookEffectsUnmount.push(effect);
```

These cleanups are executed asynchronously _after_ the browser paints the screen, preventing heavy unmount logic from delaying visual updates.

---

### 3. Physical DOM Detachment: Top-Most Host Nodes Only

React does **not** call `removeChild` for every single descendant HTML node. Browsers destroy descendant DOM nodes automatically when their ancestor is detached from the DOM tree.

React only invokes `removeChild` on the **nearest top-most Host Components** within the deleted branch:

```javascript
function removeChildFromContainer(parentDOM, childDOM) {
  parentDOM.removeChild(childDOM);
}
```

#### Example

```js
// Before unmount:
<ParentHostDiv>        // <div> (HostComponent)
  <UserProfile>        // FunctionComponent (to be deleted)
    <section>          // HostComponent (Top-most host child)
      <h1>Title</h1>   // HostComponent
      <p>Body</p>      // HostComponent
    </section>
  </UserProfile>
</ParentHostDiv>

```

When `<UserProfile>` is unmounted:

1. React drills down `<UserProfile>` until it finds `<section>`.
2. React executes `parentDOM.removeChild(sectionDOM)`.
3. It does **not** call `removeChild` on `<h1>` or `<p>`—they are garbage-collected by the browser engine along with `<section>`.

---

### 4. Memory Detachment (Fiber Garbage Collection)

Once effects are cleaned up and the host DOM node is detached, React breaks internal Fiber references to allow the JavaScript garbage collector to reclaim memory:

- `fiber.child = null`
- `fiber.sibling = null`
- `fiber.return = null`
- `fiber.stateNode = null`
- `fiber.memoizedState = null` (detaches hook state closures)
- `fiber.alternate = null` (severs double-buffering link)

This prevents memory leaks from closures retaining references to unmounted components or stale props.

How does React's Offscreen (Activity) component hide DOM subtrees instead of deleting fibers?

The **Offscreen** component (internally identified as `OffscreenComponent`, surfaced publicly in React 19 via `<Activity>`) allows React to preserve component state and Fiber trees across navigation or view toggles without paying the cost of remounting.

Instead of tearing down Fibers and running standard unmount deletions, React transitions the subtree into a **hidden mode** using a combination of CSS tricks, low-priority lanes, and layout effect disconnection.

---

### 1. Preserving the Fiber Tree (Double Buffering Stays Intact)

When a regular component unmounts:

- React tags the parent with `ChildDeletion`.
- The child Fiber links (`child`, `sibling`, `return`, `stateNode`, `memoizedState`) are severed for garbage collection.

Under `<Activity mode="hidden">` (or `<Offscreen mode="hidden">`):

- **No `ChildDeletion` is scheduled.**
- The child Fiber tree remains fully intact in memory along with all its hook states (`useState`, `useReducer`, `useRef`).
- React updates the Offscreen fiber's `memoizedState` to reflect its hidden visibility state:

```typescript
type OffscreenState = {
  baseLanes: Lanes;
  // Tracks cache/pool state for subtrees
};
```

---

### 2. Physical DOM Hiding: `display: none` and `hidden="until-found"`

Rather than removing DOM nodes via `parentDOM.removeChild(childDOM)`, React hides the top-most host DOM nodes created by the Offscreen children.

Inside `ReactFiberCommitWork.js`, when React detects an Offscreen boundary transitioning to `hidden`:

1. It searches down the child Fiber tree to find the top-level **Host Components** (DOM nodes).
2. It toggles their visibility by injecting inline CSS styles or attributes:

```javascript
function hideInstance(instance) {
  // Sets inline style while saving the original display value
  instance._reactRetryDisplay = instance.style.display;
  instance.style.display = "none";
}
```

1. When transitioning back to `mode="visible"`:

```javascript
function unhideInstance(instance, props) {
  // Restores previous inline display style (e.g. 'flex', 'block', or '')
  instance.style.display = instance._reactRetryDisplay ?? "";
}
```

Because the DOM nodes remain connected to the browser's DOM tree (just with `display: none`), scroll positions, iframe states, video playback buffers, and focus contexts are far easier to restore without layout thrashing.

---

### 3. Disconnecting and Reconnecting Effects

Even though the DOM and Fiber states are retained, background components should not continue running timers, subscriptions, or animations. React mimics unmounting exclusively at the **effects layer**:

```text
Visible Mode                     Hidden Mode
────────────                     ───────────
DOM visible                      DOM style="display: none"
useLayoutEffect active    ───►   useLayoutEffect cleanup runs
useEffect active          ───►   useEffect cleanup runs
Normal render priority           OffscreenLane (idle priority)

```

#### During Hiding

- React executes the cleanup functions for **`useLayoutEffect`** and **`useEffect`**.
- Refs remain attached to the existing DOM nodes, but effect-driven listeners (e.g., `window.addEventListener`) are dismantled cleanly.

#### During Revealing

- React re-runs the setup functions for `useLayoutEffect` and `useEffect` as if the component had just mounted.
- **Component functions do not need to re-execute from scratch** if props/state haven't changed; React simply reactivates the passive and layout effects.

---

### 4. Background Rendering via `OffscreenLane`

The most powerful capability of Offscreen is **prerendering**. If state changes occur inside a hidden subtree (e.g., a data fetch resolves in a background tab):

1. **Deprioritized Work:** React schedules updates inside a hidden Offscreen boundary on the **`OffscreenLane`** (concurrent idle priority).
2. **Non-Blocking:** Rendering runs during idle browser deadlines without blocking high-priority user interactions (typing, clicking) on the active screen.
3. **Yielding Commit:** React prepares the entire new virtual tree in the background. When the user flips the tab back to visible, React only needs to flip `display: none` to visible and flush the effects—rendering is already complete.

---

### Summary Comparison

| Mechanism                | Standard Component Unmount      | Offscreen / `<Activity mode="hidden">`  |
| ------------------------ | ------------------------------- | --------------------------------------- |
| **Fiber Tree**           | Destroyed and garbage collected | Kept intact in memory                   |
| **Component State**      | Completely wiped                | Preserved (`useState`, `useRef`, etc.)  |
| **Real DOM Nodes**       | Removed via `removeChild()`     | Retained; styled with `display: none`   |
| **Effects**              | Destroyed permanently           | Cleanups run; re-run when unhidden      |
| **Updates While Hidden** | N/A (cannot update)             | Rendered in background at idle priority |

How does React use the Offscreen component internally when resolving and suspending Suspense boundaries?

React’s modern `<Suspense>` implementation is built directly on top of the internal **`Offscreen`** component (`OffscreenComponent`, tagged `OffscreenComponent = 14` in Fiber).

In legacy React, suspending discarded the suspended tree and rebuilt it from scratch upon resolution. Under modern Concurrent React, `<Suspense>` wraps its primary children inside an internal `Offscreen` boundary. This allows React to preserve partial work, retain client-side DOM nodes, and prerender resolved content in the background without tearing down existing Fiber state.

---

### 1. Structural Architecture of a Suspense Boundary

When you write:

```js
<Suspense fallback={<Spinner />}>
  <UserProfile />
</Suspense>
```

React constructs a two-branched Fiber structure beneath the `SuspenseComponent` Fiber:

```text
               [SuspenseComponent]
                        │
         ┌──────────────┴──────────────┐
         ▼                             ▼
  [OffscreenComponent]          [Fallback Component]
  (mode: visible | hidden)      (e.g., <Spinner />)
         │
  [UserProfile]

```

- **The Primary Tree** lives inside an implicit `OffscreenComponent`.
- **The Fallback Tree** sits alongside it as a conditional sibling.

---

### 2. What Happens When a Boundary Suspends

When a component inside `<UserProfile>` throws a Promise (or suspends via `use()` / resources):

#### A. The Unwind Phase

1. React catches the thrown Promise and unwinds the call stack up to the nearest `SuspenseComponent` boundary.
2. React marks the Suspense Fiber with the **`DidCapture`** flag (`flags |= DidCapture`).
3. React attaches a retry listener to the thrown Promise so it knows when to wake up the boundary.

#### B. Switching Offscreen to `mode="hidden"`

During re-render of the Suspense boundary:

1. Because `DidCapture` is set, React switches the `OffscreenComponent`’s mode to **`hidden`**.
2. React activates and mounts the `fallback` element (`<Spinner/>`).

#### C. Preserving Existing DOM (If Already Mounted)

If `<UserProfile>` was _already_ visible on screen before suspending (e.g., during an in-place mutation or navigation without `startTransition`):

- React does **not** call `parentDOM.removeChild()`.
- The mutation phase iterates down the `OffscreenComponent` and applies **`hideInstance()`** (`style.display = "none"`) to the top-level host nodes.
- Cleanups for `useLayoutEffect` and `useEffect` run to disconnect timers/listeners.
- Local state (`useState`, `useRef`, scroll state, input focus) is **retained in the Fiber tree**.

---

### 3. Background Prerendering on the `OffscreenLane`

While the fallback (`<Spinner/>`) is visible to the user, React does not stop working on the suspended tree:

1. **Ping Listeners:** When the thrown Promise resolves, it fires a "ping" to the React scheduler.
2. **Prioritization on `OffscreenLane`:** React schedules the reconciliation of the hidden `OffscreenComponent` at **`OffscreenLane`** priority (idle concurrent priority).
3. **Non-Blocking Background Work:** React renders the resolved `<UserProfile>` off-screen in the work-in-progress tree. If the user clicks or types on the active screen, React immediately pauses the background Suspense work, processes the user interaction, and resumes the background work later.

---

### 4. Resolving and Revealing the Boundary

Once the suspended data is ready and the background work completes:

1. **Commit Phase:** React commits the update. Because the primary tree has resolved, the Suspense boundary clears the `DidCapture` flag.
2. **Unmounting the Fallback:** React tags the fallback tree (`<Spinner/>`) with `ChildDeletion`, removing it from the DOM.
3. **Unhiding the Host Instances:**

- React calls `unhideInstance()` on the top-level DOM nodes in the `OffscreenComponent`, restoring their original `display` CSS property.
- If new DOM nodes were generated while suspended, React inserts them via `commitPlacement`.

1. **Re-attaching Effects:** React runs the setup functions for `useLayoutEffect` and `useEffect` across the primary tree.

---

### Why the Offscreen + Suspense Pairing Matters

| Feature                           | Legacy Behavior (No Offscreen)            | Modern Suspense (With Offscreen)                          |
| --------------------------------- | ----------------------------------------- | --------------------------------------------------------- |
| **Component State**               | Destroyed on suspend; reset on resolve    | Preserved across suspend/resume cycles                    |
| **DOM Thrashing**                 | Nodes deleted and re-created in DOM       | Nodes hidden via `display: none` and reused               |
| **Resolution Rendering**          | Blocks screen during re-mount             | Prerendered concurrently in the background                |
| **Transitions (`useTransition`)** | Hard to coordinate without dropping state | Keeps old UI active while prerendering new tree offscreen |

How does useTransition prevent Suspense from toggling Offscreen to hidden and showing a fallback?

When an update triggers a fetch or promise resolution without `useTransition`, React treats it as an **urgent update** (like user typing or a raw `setState`). Urgent updates must commit immediately: if data is not ready, React sets `flags |= DidCapture` on the Suspense boundary, toggles the inner `Offscreen` component to `hidden`, and flashes the fallback spinner to avoid blocking the frame.

`useTransition` prevents this by changing how React's scheduler assigns **lanes** and handles **render timeouts**.

---

### 1. Lane Assignment: Urgent vs. Transition Lanes

Inside `startTransition(scope)`, any state setter invoked runs with the current transition lane context:

```typescript
// ReactFiberWorkLoop.js (simplified)
const prevTransition = ReactSharedInternals.ReactCurrentBatchConfig.transition;
try {
  ReactSharedInternals.ReactCurrentBatchConfig.transition = currentTransition;
  scope(); // State setters called inside acquire a TransitionLane
} finally {
  ReactSharedInternals.ReactCurrentBatchConfig.transition = prevTransition;
}
```

- **Urgent Update (`SyncLane` / `InputContinuousLane`):** Must commit synchronously or in the current microtask. React cannot wait for promises.
- **Transition Update (`TransitionLane1` ... `TransitionLane16`):** Non-urgent. React treats the incoming tree as a speculative draft.

---

### 2. The Suspense Interception: `shouldCaptureSuspense`

When a component suspends (throws a Promise or suspends via `use()`), React unwinds the stack to the nearest parent `SuspenseComponent`. In `updateSuspenseComponent` / `renderDidSuspend`, React decides whether to capture the suspension:

```javascript
function shouldCaptureSuspense(workInProgress, currentLanes) {
  // 1. Is this the initial mount?
  if (workInProgress.alternate === null) {
    // Initial mount has no previous UI to keep showing -> MUST show fallback
    return true;
  }

  // 2. Is the render running on a Transition lane?
  if (includesOnlyTransitions(currentLanes)) {
    // We already have existing UI visible on screen!
    // Do NOT capture yet. Defer committing this render tree.
    return false;
  }

  // 3. Urgent update -> Capture immediately and display fallback
  return true;
}
```

- **If `shouldCaptureSuspense` returns `true` (Urgent):**
- Sets `workInProgress.flags |= DidCapture`.
- Switches the child `OffscreenComponent` to `mode="hidden"`.
- Renders and mounts the fallback spinner.
- Commits the fallback to the screen immediately.

- **If `shouldCaptureSuspense` returns `false` (Transition):**
- `DidCapture` is **not** set.
- The `OffscreenComponent` remains in `mode="visible"`.
- The fallback is **not** mounted.
- React tells the work loop: **"This render tree is suspended. Do not commit it to the real DOM."**

---

### 3. Yielding Without Committing: The Ping Listener

Because the transition render did not capture the suspension into a fallback, React simply **abandons the work-in-progress commit**.

1. **Old Screen Stays Interactive:** The active `current` Fiber tree remains untouched on screen. The user can still scroll, click, and interact with the old view.
2. **`isPending` is True:** React commits an initial high-priority update that solely flips `isPending = true` (providing feedback if you show a loading indicator or dim the container).
3. **Promise Ping:** React attaches a callback to the suspended Promise:

```javascript
promise.then(pingSuspenseBoundary, pingSuspenseBoundary);
```

1. **Retry on Transition Lane:** When the promise resolves, `pingSuspenseBoundary` wakes up the scheduler. React resumes or restarts rendering the work-in-progress tree on that exact same `TransitionLane`.

---

### 4. Committing Directly to the Final State

Once the data arrives and the component successfully renders without suspending:

1. React finishes the work-in-progress tree without ever toggling `Offscreen` to `hidden`.
2. The entire new view commits to the DOM in a single paint.
3. `isPending` transitions back to `false`.

The user experiences a seamless transition: **Old View $\to$ New View**, completely bypassing the intermediary **Old View $\to$ Spinner $\to$ New View** flicker.

---

### Summary Comparison

| Aspect                     | Urgent Update (`setState`)                    | Transition Update (`startTransition`)        |
| -------------------------- | --------------------------------------------- | -------------------------------------------- | ----------------------------- |
| **Scheduler Priority**     | High / Urgent (`SyncLane`)                    | Low / Non-blocking (`TransitionLane`)        |
| **On Suspend**             | Captures immediately (`flags                  | = DidCapture`)                               | Defers capture; pauses commit |
| **Inner `Offscreen` Mode** | Switched to `mode="hidden"` (`display: none`) | Stays `mode="visible"` in memory             |
| **Visible UI**             | Fallback spinner replaces current content     | Old UI remains on screen and interactive     |
| **Resolution**             | Spinner unmounts, resolved view mounts        | New view swaps in directly; no spinner shown |

How does React's scheduler prevent transitions from being starved when continuous user inputs keep arriving?

React prevents low-priority transitions from being starved by continuous, high-priority user interactions through an internal mechanism called **Lane Expiration** (or **Priority Escalation**).

If transitions were purely cooperative, a user rapidly typing or dragging a slider could schedule high-priority work (`SyncLane` or `InputContinuousLane`) on every frame, starving transition work indefinitely. React avoids this by treating every scheduled lane not just as a priority tier, but as a deadline.

---

### 1. The Clock and Expiration Timestamps

When an update is scheduled on a `TransitionLane`, React does not just push it to a queue—it stamps it with an expiration time based on `Scheduler.now()`:

```typescript
// Conceptual model inside ReactFiberLane.js
const TRANSITION_TIMEOUT = 5000; // Transitions generally get ~5 seconds

function markUpdateLaneFromFiberToRoot(root, updateLane) {
  // Compute when this transition MUST finish
  const currentTime = now();
  const expirationTime = computeExpirationTime(updateLane, currentTime);

  // Track the expiration timestamp on the root
  markRootUpdated(root, updateLane, expirationTime);
}
```

- **Urgent inputs (`InputContinuousLane`):** Have short timeouts (typically 250ms).
- **Transitions (`TransitionLanes`):** Have long timeouts (typically 5,000ms).

As long as the current time is less than the expiration timestamp, the transition yields to any urgent incoming work.

---

### 2. Escalation via `expiredLanes`

Every time the React Scheduler starts or resumes the work loop, it queries the root for the next batch of work to process via `getNextLanes`:

```javascript
function getNextLanes(root, wipLanes) {
  const pendingLanes = root.pendingLanes;

  // 1. Check if any lanes have starved and crossed their deadline
  const currentTime = now();
  checkForExpiredLanes(root, currentTime);

  const expiredLanes = root.expiredLanes;
  if (expiredLanes !== NoLanes) {
    // STARVATION DETECTED:
    // Return expired transition lanes directly, skipping priority sorting!
    return expiredLanes;
  }

  // 2. Otherwise, return the highest priority pending lanes (e.g., user inputs)
  return getHighestPriorityLanes(pendingLanes);
}
```

Inside `checkForExpiredLanes`:

1. React compares `currentTime` against the transition's deadline.
2. If `currentTime > expirationTime`, React executes a bitwise merge:

$$\text{root.expiredLanes} \mathrel{\vert{}}= \text{transitionLane}$$

1. The expired transition jumps to the front of the line, taking precedence over non-expired work.

---

### 3. Degrading from Concurrent to Synchronous Mode

Once a transition lane is marked as `expired`, React stops running it cooperatively.

Under normal concurrent conditions, React checks `shouldYield()` to surrender the main thread back to the browser:

```javascript
// Normal Concurrent Work Loop
while (workInProgress !== null && !shouldYield()) {
  performUnitOfWork(workInProgress);
}
```

When rendering an **expired lane**, React deliberately bypasses the `shouldYield()` check:

```javascript
// Synchronous Fallback Loop for Expired Lanes
if (includesExpiredLane(root, lanes)) {
  // Render synchronously: do NOT yield to browser or new incoming events
  do {
    performUnitOfWork(workInProgress);
  } while (workInProgress !== null);
}
```

React enters a synchronous blocking loop to force the transition to finish and commit to the DOM. If a user continues typing at this moment, their keystroke is briefly delayed while the starved transition completes. This intentional trade-off accepts a momentary dropped frame to prevent the interface state from falling infinitely behind.

---

### 4. Lane Entanglement

Another way transitions avoid being stranded is **entanglement**. If an urgent update or related state setter targets a component that shares state with a pending transition, React merges their lane bitmasks:

```text
root.entangledLanes |= transitionLane | urgentLane;

```

When lanes are entangled, React cannot commit one without the other. This ensures the starved transition is pulled forward and evaluated alongside the urgent update rather than lingering in the background.

---

### Summary Workflow

```text
[Continuous Typing] ──► Generates High-Priority Work (Sync / InputContinuous)
                              │
                              ▼
        Does transition's (now() > expirationTime)?
               ├── NO  ──► Yield thread to user input; transition waits
               └── YES ──► Escalate to `root.expiredLanes`
                              │
                              ▼
                   Bypass shouldYield()
                              │
                              ▼
           Force synchronous flush of the transition

```

How does React's Scheduler use MessageChannel and postMessage to implement cooperative multitasking and yielding?

React's Scheduler package (`scheduler`) achieves cooperative multitasking by breaking long-running JavaScript execution into small chunks (time slices), allowing the browser to paint, handle layout, and process user input between work units.

To yield control back to the browser and immediately pick up where it left off, Scheduler relies on a macro-task scheduled via **`MessageChannel`** and `postMessage`.

---

### 1. Why `MessageChannel` Over Other Web APIs?

When designing cooperative multitasking, React evaluated several browser scheduling primitives:

- **`setTimeout(fn, 0)`**: Clamped to a mandatory minimum delay of **4ms** after nested calls (HTML spec). Wasting 4ms every single time-slice destroys rendering budgets on a 60Hz (16.6ms) or 120Hz (8.3ms) display.
- **`requestAnimationFrame`**: Fired only once per frame _before_ layout and paint. It is coupled to the display refresh cycle and cannot be used to yield and resume repeatedly within the same frame.
- **`requestIdleCallback`**: Unpredictable execution frequencies (can be starved for hundreds of milliseconds under active user input) and has poor cross-browser support (notably missing in older Safari).
- **Microtasks (`queueMicrotask` / `Promise.resolve()`):** Run immediately after the current call stack before returning control to the browser. Yielding via a microtask **does not allow the browser to paint or accept user input**, defeating the entire purpose of yielding.
- **`MessageChannel`**: A **macro-task** mechanism that has **zero artificial clamping delay**, fires immediately after the browser finishes its layout/paint/event cycle, and runs consistently across all modern environments.

---

### 2. The Core Setup: Channel and Ports

Inside `SchedulerPostTask.js` / `forks/Scheduler.js`, React instantiates a dedicated `MessageChannel`:

```javascript
let isMessageLoopRunning = false;
let scheduledHostCallback = null;

const channel = new MessageChannel();
const port1 = channel.port1;
const port2 = channel.port2;

// port1 listens for the message scheduled by port2
port1.onmessage = performWorkUntilDeadline;

function requestHostCallback(callback) {
  scheduledHostCallback = callback;
  if (!isMessageLoopRunning) {
    isMessageLoopRunning = true;
    // Post to port2, which triggers port1.onmessage on the next turn of the event loop
    port2.postMessage(null);
  }
}
```

---

### 3. Time Slicing and `shouldYield()`

React defines a target frame slice duration—historically **5ms** by default (`frameInterval = 5`).

Every time React starts processing a batch, it captures the start time. During the work loop, after every fiber is completed, React evaluates whether it has exceeded its 5ms quota via `shouldYieldToHost()`:

```javascript
let startTime = -1;
let frameInterval = 5; // 5ms budget per slice

function shouldYieldToHost() {
  const timeElapsed = exports.unstable_now() - startTime;
  if (timeElapsed < frameInterval) {
    // Under budget: keep executing units of work synchronously
    return false;
  }
  // 5ms exceeded: yield control back to browser!
  return true;
}
```

---

### 4. The Yield and Resume Loop (`performWorkUntilDeadline`)

When `shouldYield()` returns `true`, React pauses the Fiber reconciliation loop and lets the current call stack finish.

`performWorkUntilDeadline` orchestrates the handoff and rescheduling:

```javascript
function performWorkUntilDeadline() {
  if (scheduledHostCallback !== null) {
    const currentTime = exports.unstable_now();
    startTime = currentTime; // Reset clock for this 5ms slice

    let hasMoreWork = true;
    try {
      // Execute React's work loop (workLoopConcurrent)
      hasMoreWork = scheduledHostCallback(hasTimeRemaining, currentTime);
    } finally {
      if (hasMoreWork) {
        // More work remains: post another message to keep loop going
        port2.postMessage(null);
      } else {
        isMessageLoopRunning = false;
        scheduledHostCallback = null;
      }
    }
  } else {
    isMessageLoopRunning = false;
  }
}
```

---

### 5. Browser Event Loop Lifecycle

Here is how the browser event loop coordinates with `MessageChannel`:

```text
   ┌───────────────────────────────────────────────────────────┐
   │ 1. Scheduler runs workLoop (performs units of work)       │
   │ 2. 5ms elapses -> shouldYieldToHost() returns true        │
   │ 3. React pauses fiber tree traversal                      │
   │ 4. port2.postMessage(null) queues a task on macro-queue   │
   └─────────────────────────────┬─────────────────────────────┘
                                 │
                                 ▼
   ┌───────────────────────────────────────────────────────────┐
   │ 5. Call stack empties: Browser takes over main thread     │
   │    - Handles user clicks/keypresses                       │
   │    - Runs style calculations, layout, and visual paint    │
   └─────────────────────────────┬─────────────────────────────┘
                                 │
                                 ▼
   ┌───────────────────────────────────────────────────────────┐
   │ 6. Browser event loop picks up port1.onmessage            │
   │ 7. performWorkUntilDeadline restarts timer (startTime)    │
   │ 8. Resumes workLoop from the exact last Fiber node        │
   └───────────────────────────────────────────────────────────┘

```

---

### Modern Evolution: `scheduler.yield()`

In modern browsers supporting the native **Prioritized Task Scheduling API** (`scheduler.yield()` / `scheduler.postTask()`), React can bypass the custom `MessageChannel` polyfill in favor of the browser's built-in `scheduler.yield()`.

When supported, `await scheduler.yield()` directly relinquishes the main thread to the browser's native scheduler and resumes with inherited task priority, without manual port management.
