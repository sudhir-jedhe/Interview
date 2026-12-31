# **3. React Fiber Architecture**

Fiber is React's internal architecture for representing and scheduling rendering work.

It became the foundation of React's modern concurrent rendering capabilities.

Before Fiber, React's reconciliation work was largely synchronous and difficult to interrupt.

Fiber allows React to organize rendering work into smaller units and schedule that work according to priority.

## **3.1 What is a Fiber?**

A Fiber is an internal JavaScript object representing a unit of work associated with a component or another element in the React tree.

A Fiber node contains information such as:

- Component type.
- Pending props and memoized props.
- State and update queue.
- Parent, child, and sibling links.
- Effect flags indicating work to perform.
- Alternate reference to the corresponding Fiber in another tree.

Simplified conceptual structure:

```javascript
const fiber = {
  type: Component,

  pendingProps: {},

  memoizedProps: {},

  memoizedState: {},

  stateNode: null,

  return: null,
  child: null,
  sibling: null,

  alternate: null,

  flags: 0
};
```

This is an illustrative representation, not the complete internal Fiber implementation.

## **3.2 Fiber tree structure**

React represents component work using linked Fiber nodes.

**App**

**Header**

**Main**

Logo

**ProductList**

Simplified component hierarchy. Fiber nodes are linked through child, sibling, and return references.

The important relationships are:

| Property    | Meaning                               |
| ----------- | ------------------------------------- |
| `child`     | First child Fiber                     |
| `sibling`   | Next sibling Fiber                    |
| `return`    | Parent Fiber                          |
| `alternate` | Corresponding Fiber in the other tree |

## **3.3 Current tree and work-in-progress tree**

React maintains two important versions of the Fiber tree conceptually:

- **Current tree:** Represents the UI currently committed.
- **Work-in-progress tree:** Represents the next UI React is preparing.

When React starts rendering an update, it works on the work-in-progress tree.

After the render work completes successfully, React commits the necessary changes and makes the finished tree current.

```plaintext
Current Fiber Tree
       |
       |
State update
       |
       ↓
Create/update Work-in-Progress Tree
       |
       ↓
Reconciliation
       |
       ↓
Render work completed
       |
       ↓
Commit phase
       |
       ↓
New tree becomes Current Tree
```

This architecture allows React to prepare updates without immediately changing the visible DOM.

## **3.4 Why Fiber is important**

Suppose a page contains:

- 5,000 product cards.
- A complex sidebar.
- Search suggestions.
- Cart information.
- Several dashboard widgets.

A large synchronous rendering task could make the interface feel unresponsive.

Fiber gives React more control over scheduling and prioritizing rendering work.

React can:

- Pause rendering work.
- Resume rendering work.
- Restart work with newer updates.
- Abandon outdated work.
- Prioritize urgent updates over less urgent work.

**Important:** React does not interrupt the commit phase in the same way it can interrupt render work. The commit phase is performed synchronously.

