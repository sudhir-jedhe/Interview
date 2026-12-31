***commitPhase.md***

![alt text](image-3.png)

𝗧𝗵𝗲 𝗥𝗲𝗻𝗱𝗲𝗿 𝗣𝗵𝗮𝘀𝗲 𝗱𝗲𝗰𝗶𝗱𝗲𝘀 𝘄𝗵𝗮𝘁 𝗻𝗲𝗲𝗱𝘀 𝘁𝗼 𝗰𝗵𝗮𝗻𝗴𝗲. 𝗧𝗵𝗲 𝗖𝗼𝗺𝗺𝗶𝘁 𝗣𝗵𝗮𝘀𝗲 𝗺𝗮𝗸𝗲𝘀 𝗶𝘁 𝗵𝗮𝗽𝗽𝗲𝗻. 𝗧𝗵𝗶𝘀 𝗶𝘀 𝘄𝗵𝗲𝗿𝗲 𝗥𝗲𝗮𝗰𝘁 𝗳𝗶𝗻𝗮𝗹𝗹𝘆 𝘁𝗼𝘂𝗰𝗵𝗲𝘀 𝘁𝗵𝗲 𝗿𝗲𝗮𝗹 𝗗𝗢𝗠. 𝗛𝗲𝗿𝗲'𝘀 𝗵𝗼𝘄 👇

In the last post (link in the comments) we covered how React prioritizes updates using Lanes.
Once React knows what to work on and has finished the Render Phase, then the Commit Phase begins.

𝗪𝗵𝗮𝘁 𝗶𝘀 𝘁𝗵𝗲 𝗖𝗼𝗺𝗺𝗶𝘁 𝗣𝗵𝗮𝘀𝗲?
This is where all the changes React prepared during the Render Phase are applied to the actual DOM.
𝗢𝗻𝗲 𝗸𝗲𝘆 𝗰𝗵𝗮𝗿𝗮𝗰𝘁𝗲𝗿𝗶𝘀𝘁𝗶𝗰 is that unlike the Render Phase, the Commit Phase is 𝘀𝘆𝗻𝗰𝗵𝗿𝗼𝗻𝗼𝘂𝘀 and 𝗯𝗹𝗼𝗰𝗸𝗶𝗻𝗴.
Once it starts, it cannot be paused or interrupted. It must finish before the browser can paint again.
This is intentional. Partial DOM updates would leave the UI in an inconsistent state visible to the user.

𝗧𝗵𝗲 𝗖𝗼𝗺𝗺𝗶𝘁 𝗣𝗵𝗮𝘀𝗲 𝗵𝗮𝘀 𝟰 𝘀𝘂𝗯-𝗽𝗵𝗮𝘀𝗲𝘀:

𝗕𝗲𝗳𝗼𝗿𝗲 𝗠𝘂𝘁𝗮𝘁𝗶𝗼𝗻
React's last chance to read the current DOM before any changes are made. This is where getSnapshotBeforeUpdate runs. (more on this in the next post)

𝗠𝘂𝘁𝗮𝘁𝗶𝗼𝗻 𝗣𝗵𝗮𝘀𝗲
The actual DOM changes happen here i.e deletions, insertions and updates applied in that exact order.

𝗟𝗮𝘆𝗼𝘂𝘁 𝗣𝗵𝗮𝘀𝗲
Runs after DOM mutations but before the browser paints. Refs are attached and useLayoutEffect callbacks fire synchronously here.

𝗣𝗮𝘀𝘀𝗶𝘃𝗲 𝗘𝗳𝗳𝗲𝗰𝘁𝘀
After the browser has painted, React runs useEffect callbacks asynchronously. This is non-blocking and does not delay what the user sees.

𝗧𝗵𝗲 𝘀𝗶𝗺𝗽𝗹𝗲 𝘄𝗮𝘆 𝘁𝗼 𝗿𝗲𝗺𝗲𝗺𝗯𝗲𝗿 𝗶𝘁:
𝗥𝗲𝗻𝗱𝗲𝗿 𝗣𝗵𝗮𝘀𝗲: figures out what to change, interruptible, no DOM touched. 𝗖𝗼𝗺𝗺𝗶𝘁 𝗣𝗵𝗮𝘀𝗲: applies the changes, synchronous, blocking, DOM is touched here

![alt text](image-5.png)
𝗣𝗮𝗿𝘁 𝟳: 𝗧𝗵𝗲 𝗖𝗼𝗺𝗺𝗶𝘁 𝗣𝗵𝗮𝘀𝗲

- How React shifts from planning to doing
- why the Commit Phase is synchronous and blocking
  and the 4 sub-phases that run in strict order before the user sees anything.

𝗣𝗮𝗿𝘁 𝟴: 𝗕𝗲𝗳𝗼𝗿𝗲 𝗠𝘂𝘁𝗮𝘁𝗶𝗼𝗻 𝗣𝗵𝗮𝘀𝗲

- React's last chance to read the DOM before it changes
- how getSnapshotBeforeUpdate captures scroll positions
  and layout measurements that would be permanently lost after the update.

𝗣𝗮𝗿𝘁 𝟵: 𝗠𝘂𝘁𝗮𝘁𝗶𝗼𝗻 𝗣𝗵𝗮𝘀𝗲

- Where React actually touches the real DOM
- why deletions always run before placements, placements before updates
  and why children are always committed before their parents.

𝗧𝗵𝗲 𝗠𝘂𝘁𝗮𝘁𝗶𝗼𝗻 𝗣𝗵𝗮𝘀𝗲 𝗶𝘀 𝘄𝗵𝗲𝗿𝗲 𝗥𝗲𝗮𝗰𝘁 𝗳𝗶𝗻𝗮𝗹𝗹𝘆 𝘁𝗼𝘂𝗰𝗵𝗲𝘀 𝘁𝗵𝗲 𝗿𝗲𝗮𝗹 𝗗𝗢𝗠. 𝗕𝘂𝘁 𝗶𝘁 𝗱𝗼𝗲𝘀𝗻'𝘁 𝗱𝗼 𝗶𝘁 𝗿𝗮𝗻𝗱𝗼𝗺𝗹𝘆. There is a strict order and breaking it would leave your UI in an inconsistent state. Here's how 👇

This is the second sub-phase of the Commit Phase. All the changes React prepared during the Render Phase get applied here i.e deletions, insertions and updates.

𝗪𝗵𝘆 𝘁𝗵𝗲 𝗼𝗿𝗱𝗲𝗿 𝗺𝗮𝘁𝘁𝗲𝗿𝘀: React applies mutations in a strict 3-step order. This is not arbitrary.

𝟭. 𝗗𝗲𝗹𝗲𝘁𝗶𝗼𝗻𝘀 𝗳𝗶𝗿𝘀𝘁: Old DOM nodes are removed before anything else which
prevents duplicate key or ID conflicts.

- If an element with the same key is being replaced, the old one must go before the new one comes in.
- Clears the position so new nodes can be inserted cleanly.
- Runs cleanup where event listeners are detached, refs are cleared, preventing memory leaks.

𝟮. 𝗣𝗹𝗮𝗰𝗲𝗺𝗲𝗻𝘁𝘀 𝗻𝗲𝘅𝘁: Newly created DOM nodes are inserted where

- Parent nodes already exist at this point.
- Deleted nodes are already gone/
- React inserts new elements into correct positions without interference.

𝟯. 𝗨𝗽𝗱𝗮𝘁𝗲𝘀 𝗹𝗮𝘀𝘁: Here, existing DOM nodes are updated like text changes, attribute modifications, style changes, event listener adjustments.

- Updates run last so React always operates against a stable, fully-formed DOM structure.

𝗧𝗿𝗮𝘃𝗲𝗿𝘀𝗮𝗹 𝗼𝗿𝗱𝗲𝗿: During the Mutation Phase, React walks the fiber tree in depth-first post-order i.e. children are always mutated before their parents.

- This guarantees DOM consistency and correct execution order for the effects that follow.

𝗧𝗵𝗲 𝘀𝗶𝗺𝗽𝗹𝗲 𝘄𝗮𝘆 𝘁𝗼 𝗿𝗲𝗺𝗲𝗺𝗯𝗲𝗿 𝗶𝘁:
𝗗𝗲𝗹𝗲𝘁𝗶𝗼𝗻𝘀: remove what's gone
𝗣𝗹𝗮𝗰𝗲𝗺𝗲𝗻𝘁𝘀: insert what's new
𝗨𝗽𝗱𝗮𝘁𝗲𝘀: change what's different

- Always in that order. Never the other way around.

𝗪𝗵𝘆 𝘁𝗵𝗶𝘀 𝗺𝗮𝘁𝘁𝗲𝗿𝘀:

- Now you know why React never partially updates the DOM. The strict order prevents inconsistent UI states
- Why key conflicts cause unexpected behaviour. Deletions run first to clear them
- Why children are always committed before parents. Post-order traversal guarantees this

# **React Commit Phase – Senior-Level Review**

Your notes explain the basic Render Phase versus Commit Phase distinction well. However, there are several important technical inaccuracies, particularly around the claimed strict mutation order, DOM traversal, and `useEffect` timing.

Let's refine this into an interview-ready explanation.

## **1. What is the Commit Phase?**

React updates the UI in two major stages:

## **1. Render Phase**

**Calculate what needs to change**

- Calls component functions.
- Processes state updates.
- Reconciles the resulting element trees.
- Prepares the work for commit.
- Can be interrupted or restarted in concurrent rendering.
- Does not apply React's host DOM mutations.

## **2. Commit Phase**

**Apply the completed update**

- Applies necessary DOM mutations.
- Updates refs.
- Runs layout effects.
- Schedules passive effects.
- Runs as a synchronous commit operation.

**Important:** React's commit phase is not interruptible in the same way as its concurrent render phase. Once a commit starts, React completes the commit work before yielding back to the browser.

However, avoid saying that the entire commit phase always finishes before the browser can paint in every possible situation. Passive effects have separate scheduling and timing behavior.

## **2. The Commit Phase sub-phases**

Your notes describe four conceptual stages:

| Stage           | What happens                              |
| --------------- | ----------------------------------------- |
| Before Mutation | Read the DOM before changes               |
| Mutation        | Apply DOM changes                         |
| Layout          | Attach/update refs and run layout effects |
| Passive Effects | Run `useEffect` cleanup and setup         |

These are useful conceptual categories. They should not be treated as four identical, strictly synchronous operations.

### **A. Before Mutation Phase**

React can read the existing DOM before modifying it.

The classic lifecycle method is:

```javascript
getSnapshotBeforeUpdate(
  prevProps,
  prevState
) {
  return this.container.scrollHeight;
}
```

Example: preserving scroll position when new messages are added to a chat.

```javascript
class Chat extends React.Component {
  containerRef = React.createRef();

  getSnapshotBeforeUpdate(prevProps) {
    if (
      prevProps.messages.length <
      this.props.messages.length
    ) {
      const element = this.containerRef.current;

      return element.scrollHeight - element.scrollTop;
    }

    return null;
  }

  componentDidUpdate(prevProps, prevState, snapshot) {
    if (snapshot !== null) {
      const element = this.containerRef.current;

      element.scrollTop =
        element.scrollHeight - snapshot;
    }
  }

  render() {
    return (
      <div ref={this.containerRef}>
        {this.props.messages.map(message => (
          <div key={message.id}>
            {message.text}
          </div>
        ))}
      </div>
    );
  }
}
```

The snapshot captures the old scroll relationship before DOM mutations. `componentDidUpdate` uses it after the DOM has changed.

This is especially useful for:

- Chat applications.
- Infinite scrolling.
- Preserving scroll position.
- Dynamic lists.

### **B. Mutation Phase**

This is where React applies changes to the host environment, such as the browser DOM.

Examples:

- Insert a new DOM node.
- Remove an existing DOM node.
- Update text content.
- Change attributes or styles.
- Apply relevant host event-related changes.

Example:

Before:

```javascript
<div>
  <h1>Dashboard</h1>
  <p>Welcome</p>
</div>
```

After:

```javascript
<div>
  <h1>Dashboard</h1>
  <p>Welcome back</p>
  <button>View Profile</button>
</div>
```

React determines that the paragraph text changed and a button needs to be inserted. It applies the necessary host mutations.

**Important correction to your notes:**

There is no general public React guarantee that every commit always executes all deletions first, then all placements, then all updates as three globally separated steps.

React processes different Fiber effects according to its internal commit traversal and host-operation logic. The precise implementation order is an internal detail and can vary across React versions and host renderers.

Also:

- Keys help React match elements across renders.
- Keys do not prevent DOM ID conflicts.
- Deletions are not performed first simply to avoid duplicate keys or IDs.
- A React key is not an HTML `id`.

### **C. Layout Phase**

After DOM mutations, React performs layout-related commit work.

This is where important operations include:

- Attaching relevant refs.
- Running `useLayoutEffect` cleanup and setup.
- Running class lifecycle methods such as `componentDidMount` and `componentDidUpdate`.

Example:

```javascript
import {
  useLayoutEffect,
  useRef,
  useState
} from "react";

function Tooltip() {
  const tooltipRef = useRef(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const element = tooltipRef.current;

    if (element) {
      setHeight(
        element.getBoundingClientRect().height
      );
    }
  }, []);

  return (
    <div ref={tooltipRef}>
      Tooltip height: {height}
    </div>
  );
}
```

Why use `useLayoutEffect`?

Because it executes after DOM mutations but before the browser repaints the screen. This is useful when measuring or correcting layout to avoid visible flicker.

**Performance warning:** `useLayoutEffect` blocks painting while its work runs. Avoid expensive calculations inside it.

### **D. Passive Effects Phase**

This is where React handles `useEffect`.

```javascript
useEffect(() => {
  console.log("Effect executed");

  return () => {
    console.log("Effect cleanup");
  };
}, []);
```

Typical use cases:

- API subscriptions.
- Event listeners.
- Timers.
- Synchronizing with external systems.
- WebSocket connections.

One correction: `useEffect` is not guaranteed to run only after the browser paints in every situation. React generally allows the browser to paint before running passive effects, but interaction-triggered effects can run before paint.

For ordinary UI synchronization, `useEffect` is generally preferred. Use `useLayoutEffect` only when pre-paint DOM work is necessary.

## **3. Understanding the complete commit sequence**

Here is a simplified conceptual example.

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  const ref = useRef(null);

  useLayoutEffect(() => {
    console.log("Layout effect:", ref.current?.textContent);

    return () => {
      console.log("Layout cleanup");
    };
  }, [count]);

  useEffect(() => {
    console.log("Passive effect:", count);

    return () => {
      console.log("Passive cleanup");
    };
  }, [count]);

  return (
    <div>
      <h1 ref={ref}>{count}</h1>

      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>
    </div>
  );
}
```

On an update, the conceptual sequence is:

1. **Render Phase**

   React calculates the updated component output.
2. **Before Mutation**

   React performs applicable pre-mutation work.
3. **Mutation**

   React updates the DOM.
4. **Layout**

   Relevant refs and layout effects are processed. Previous layout-effect cleanup runs before its replacement setup.
5. **Passive Effects**

   Previous passive-effect cleanup and new passive-effect setup are processed when React flushes passive effects.

The exact internal ordering includes more details, especially around ref detachment, effect cleanup, and class lifecycle methods.

## **4. Important senior-level corrections**

| Your original statement                           | More accurate explanation                                                                                              |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Deletions always happen first                     | No universal global deletion-placement-update ordering guarantee                                                       |
| Placements always happen before updates           | Host mutations follow internal Fiber commit processing                                                                 |
| Children are always mutated before parents        | Do not assume every commit operation follows one universal post-order rule                                             |
| `useEffect` always runs after paint               | Generally after paint, but interaction-triggered cases can differ                                                      |
| Commit phase has four strictly ordered sub-phases | Useful conceptual model, but passive effects have separate scheduling                                                  |
| React never partially updates the DOM             | React completes its commit work synchronously, but browser paint and external imperative changes are separate concerns |

## **5. Ten senior React interview questions**

| #   | Question                                       | Expected answer                                                                                                      |
| --- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| 1   | Can the Commit Phase be interrupted?           | Not like concurrent rendering; commit work runs synchronously.                                                       |
| 2   | Can Render Phase execute multiple times?       | Yes, React can restart or discard render work.                                                                       |
| 3   | Does every render produce DOM mutations?       | No, React may determine that no host changes are needed.                                                             |
| 4   | What is `getSnapshotBeforeUpdate`?             | A lifecycle method for reading DOM information before mutation.                                                      |
| 5   | Why use `useLayoutEffect`?                     | To measure or synchronize DOM before paint.                                                                          |
| 6   | Why use `useEffect`?                           | To synchronize with external systems without unnecessarily blocking paint.                                           |
| 7   | Does `useLayoutEffect` run before DOM updates? | No, it runs after relevant DOM mutations.                                                                            |
| 8   | Are refs available during render?              | A ref may contain its previous value; updated DOM refs are attached during commit.                                   |
| 9   | Can React render without committing?           | Yes, render work can be abandoned before commit.                                                                     |
| 10  | Does `React.memo` prevent the commit phase?    | Not necessarily; it can skip component rendering when props are equal, but other updates can still require a commit. |

## **6. Advanced scenario-based questions**

These are especially useful for a senior React interview:

**Scenario 1: A component renders five times, but the DOM doesn't change. Why?**

Because component rendering and DOM mutation are separate. React may execute the component and reconcile its output without finding host changes to apply.

**Scenario 2: Why can&#x20;**`useLayoutEffect`**&#x20;prevent visual flickering?**

It runs after the DOM is updated but before the browser paints, allowing layout measurements and corrections before the user sees the result.

**Scenario 3: What happens if a component suspends during rendering?**

React may abandon or delay that render attempt. The previous committed UI can remain visible, depending on the Suspense boundary and update type. The incomplete render does not get partially committed.

**Scenario 4: Why should you avoid expensive calculations in&#x20;**`useLayoutEffect`**?**

Because it delays browser painting and can make the interface feel unresponsive.

**Scenario 5: What happens when a component unmounts?**

React performs relevant ref detachment and effect cleanup as part of its commit processing. External resources such as timers and subscriptions should be cleaned up.

## **7. Interview-ready summary**

> React has two major phases: Render and Commit. During Render, React calculates the next UI and can interrupt or restart work. During Commit, React applies the completed changes to the host environment synchronously. The commit process includes pre-mutation work, DOM mutations, layout-related work, and passive-effect scheduling. `getSnapshotBeforeUpdate` is useful for reading old DOM information, `useLayoutEffect` handles pre-paint layout synchronization, and `useEffect` handles passive synchronization with external systems.

**Remember these three distinctions:**

- Render does not mean DOM update.
- Commit does not mean every component rendered.
- `useEffect` and `useLayoutEffect` have different timing and performance characteristics.

These distinctions are more important in senior interviews than memorizing an assumed fixed order of individual DOM operations.
