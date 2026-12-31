***Explain why props changing is technically a symptom, not a trigger.md***

In React, a component **never re-renders simply because its props changed**. Instead, a prop change is a **symptom (downstream result)** of an ancestor component having already triggered and executed a re-render.

---

**The Cause-and-Effect Chain**

Props are just arguments passed to a function. In JavaScript, arguments cannot change themselves; a caller must invoke the function with new arguments.

```
[Actual Trigger]
1. State update (`setState`), Context change, or Force update in Parent Component
       │
       ▼
[Parent Renders]
2. Parent executes its function body and generates a new React Element tree:
   `<Child count={newCount} />`  ──▶  `jsx(Child, { count: newCount })`
       │
       ▼
[Symptom Appears]
3. React evaluates the child Fiber and passes the newly created props object.
       │
       ▼
[Child Renders]
4. Child component executes.

```

The trigger happened at **Step 1** (in the parent). The child receives new props at **Step 3** solely because the parent ran and created a fresh JSX/element descriptor.

---

**Two Proofs That Props Do Not Trigger Renders**

**1. A Child Re-renders Even If Props NEVER Change**
By default in React, if a parent component re-renders, **all child components re-render recursively**, even if their props are 100% identical:

```jsx
function Parent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
      {/* <StaticChild /> receives NO props or unchanging props, 
          yet it STILL re-renders every time Parent re-renders */}
      <StaticChild />
    </div>
  );
}

```

If props were the trigger, `<StaticChild/>` would not re-render. It re-renders because parent re-renders cascade top-down by default.

**2. `React.memo` Inverts the Mental Model**
`React.memo` does not add a listener for "re-render when props change." It does the opposite: it acts as an **early exit (bailout)** during the parent-driven render pass:

* Parent re-renders $\to$ React visits the memoized child.
* React checks: *Are the new props shallowly equal to the old props?*
* If **equal**, React bails out and skips the child render.
* If **different**, React proceeds with the parent-initiated render.

---

**Why the Distinction Matters**

| Misconception ("Props trigger renders")                                    | Reality ("Parent execution is the trigger")                                                                                    |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Trying to fix child re-renders by micro-optimizing props inside the child. | Fixing child re-renders requires either memoizing the child (`React.memo`) or moving state down so the parent stops rendering. |
| Assuming passing static primitives prevents child renders.                 | Static props do not prevent renders unless wrapped in `React.memo` or hoisted via `children`.                                  |
| Thinking `useEffect(..., [prop])` detects a standalone prop event.         | The effect runs because the component was already re-rendered by its parent and the dependency comparison found a change.      |

**The actual triggers of a render:**

1. A state setter (`useState` / `useReducer`).
2. A context provider value mutation (`useContext`).
3. An external store snapshot mutation (`useSyncExternalStore`).

Changing props is simply data flowing downstream along the render tree that was already set in motion by one of those three triggers.

*********************

# **Explain: Why changing props is a symptom, not an independent trigger**

Your explanation captures an important React concept: **props do not independently notify a component to render.** A parent render normally causes React to evaluate its children and pass their latest props.

Let's understand it with a practical example.

## **1. What actually happens?**

```javascript
import { useState } from "react";

function Parent() {
  const [count, setCount] = useState(0);

  console.log("Parent rendered");

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>

      <Child count={count} />
    </>
  );
}

function Child({ count }) {
  console.log("Child rendered");

  return <h2>Count: {count}</h2>;
}
```

When the button is clicked:

1. `setCount()` schedules a state update.
2. React renders `Parent` again.
3. Parent creates a new React element for `Child`.
4. React passes the latest `count` prop.
5. `Child` renders by default.

The important distinction:

**Trigger**

Parent state update: `setCount(1)`

**Parent render**

React executes the Parent component again.

**New props**

Child receives `count={1}`.

**Child render**

Child executes with the new props.

## **2. What if props don't change?**

Consider:

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>

      <StaticChild />
    </>
  );
}

function StaticChild() {
  console.log("StaticChild rendered");
  return <h2>Hello</h2>;
}
```

Even though `StaticChild` receives no props, it normally renders again when its parent renders.

Why?

Because React's default behavior is to recursively evaluate child components during a parent-driven render, unless an optimization allows React to bail out.

## **3. How does React.memo change this?**

```javascript
const StaticChild = React.memo(function StaticChild() {
  console.log("StaticChild rendered");
  return <h2>Hello</h2>;
});
```

Now React can skip rendering `StaticChild` when its props are unchanged and it has no other reason to render.

| Situation                                 | Child renders? |
| ----------------------------------------- | -------------- |
| Parent renders, ordinary child            | Normally yes   |
| Parent renders, memo child, same props    | Normally no    |
| Parent renders, memo child, changed props | Normally yes   |
| Memo child updates its own state          | Yes            |
| Context consumed by memo child changes    | Yes            |

Remember: `React.memo` is an optimization, not a guarantee that a component will never render.

## **4. Important senior-level correction**

Your statement that props changing is only a symptom needs one qualification:

**A component can render because React is rendering its parent, and the new props are the data supplied during that render.** However, React's rendering model is not limited to a simple parent-state-update chain. Root renders, context updates, external-store updates, and other React scheduling mechanisms can also cause rendering.

Also, a prop's object identity can change even when its contents appear identical:

```javascript
<Child user={{ name: "Alex" }} />
```

Every execution of the parent creates a new object reference. This matters when using `React.memo`, which compares props shallowly by default.

## **5. Senior React interview question**

Imagine this component:

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  const user = { name: "Alex" };

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>

      <Child user={user} />
    </>
  );
}

const Child = React.memo(({ user }) => {
  console.log("Child rendered");
  return <h2>{user.name}</h2>;
});
```

**Question:** Every time you click Increment, why does the memoized `Child` still render even though `user.name` never changes?

Think about object references, shallow comparison, and `useMemo`.

This is a common senior React interview question.
