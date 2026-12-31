### **Approach 4: State colocation**

Keep state close to the component that needs it.

For example, if only a search box needs its input state, don't necessarily store that state in a high-level page component. This can prevent unrelated parts of the page from rendering again.

**Important:** Don't use `memo`, `useMemo`, and `useCallback` everywhere. First identify an actual performance problem.

## **5. Does setting the same state value trigger a re-render?**

Example:

```javascript
const [count, setCount] = useState(10);

function handleClick() {
  setCount(10);
}
```

React compares the new state with the current state using `Object.is`.

If the values are identical, React can skip rendering the component.

However, React may still call the component in some situations, such as an internal scheduling or bailout path. Avoid treating console logs as a perfect measurement of committed renders.

## **6. React Compiler: Does it reduce unnecessary re-renders?**

Yes. Your notes mention React Compiler, and this is an important modern React interview topic.

Stable release: October 2025

React Compiler is a build-time optimization tool that automatically applies memoization to components, values, and functions where appropriate.

Before React Compiler, developers often used:

- `React.memo`
- `useMemo`
- `useCallback`

With React Compiler, many of these manual optimizations are no longer necessary. You can write normal React code and let the compiler optimize it. 

[image](https://www.google.com/s2/favicons?domain=https://react.dev\&sz=32)

React+1

For example:

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    console.log("Clicked");
  };

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        {count}
      </button>

      <Child onClick={handleClick} />
    </>
  );
}
```

With React Compiler enabled, it can automatically memoize appropriate values and avoid some unnecessary cascading renders.

However:

- It doesn't eliminate every re-render.
- State and context changes still need to update the relevant UI.
- It doesn't replace good state architecture.
- You should still profile performance.

Official documentation: [React Compiler introduction](https://react.dev/learn/react-compiler/introduction?utm_source=chatgpt.com).

## **7. Real-world senior React scenario**

Imagine a banking dashboard with:

- Account balance
- Transaction history
- Search field
- Transaction filters
- Profile information

When the user types into the transaction search field, should the entire dashboard re-render?

Ideally, no.

A good component structure:

```plaintext
Dashboard
 ├── AccountBalance
 ├── TransactionSearch
 ├── TransactionFilters
 ├── TransactionList
 └── ProfileInformation
```

Keep search state close to `TransactionSearch` and the components that need it. Use memoization where profiling shows it helps.

This reduces unnecessary work in unrelated dashboard sections.

## **8. Senior React interview questions**

Try answering these:

**Practice questions**

6/6 revealed

**Q1. Does a child component always re-render when its parent re-renders?**

<details><summary>Show Answer</summary>


By default, it normally renders again. React.memo or React Compiler can sometimes skip that work.


</details>

**Q2. Does every re-render update the real DOM?**

<details><summary>Show Answer</summary>


No. React can render and reconcile without making any DOM mutations.


</details>

**Q3. What is the difference between re-render and remount?**

<details><summary>Show Answer</summary>


Re-render recalculates output while preserving the component instance. Remount creates a new instance and resets its local state.


</details>

**Q4. Does changing a useRef value trigger a re-render?**

<details><summary>Show Answer</summary>


No. Updating ref.current does not schedule a render.


</details>

**Q5. Does React.memo prevent a component from rendering when its own state changes?**

<details><summary>Show Answer</summary>


No. React.memo primarily optimizes parent-driven renders when props are unchanged. Own state and consumed context updates can still trigger renders.


</details>

**Q6. How would you investigate unnecessary re-renders?**

<details><summary>Show Answer</summary>


Use React DevTools Profiler to identify which components render, why they render, and how much time they take.

Reset answers


</details>

## **Interview-ready answer**

"Re-rendering in React means executing a component again to calculate its latest UI based on state, props, and context. React then performs reconciliation to determine what needs to change. During the commit phase, React applies necessary DOM updates. A re-render does not necessarily mean a DOM mutation. We can optimize unnecessary rendering using state colocation, React.memo, useMemo, useCallback, and React Compiler."

**My recommendation for interview preparation:** Understand the difference between render, reconciliation, commit, and remount very clearly. These concepts frequently lead to deeper senior-level questions.
