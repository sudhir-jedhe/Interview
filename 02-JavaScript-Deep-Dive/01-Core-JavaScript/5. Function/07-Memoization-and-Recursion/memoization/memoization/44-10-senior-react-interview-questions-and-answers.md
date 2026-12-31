# **10. Senior React interview questions and answers**

## **Q1. Does React update the DOM every time a component renders?**

No. Rendering calculates the next UI. Reconciliation determines what changed, and the commit phase applies necessary host updates.

## **Q2. What is the difference between rendering and reconciliation?**

- Rendering: React evaluates components and produces the next element descriptions.
- Reconciliation: React compares the previous and next descriptions to determine what work is needed.

They are closely related parts of React's update process.

## **Q3. What is Fiber architecture?**

Fiber is React's internal architecture that represents rendering work as units and allows React to schedule, prioritize, pause, resume, and restart render work.

## **Q4. Can React interrupt rendering?**

Yes. Concurrent rendering allows React to yield during render work and resume later. The commit phase is not interrupted in the same way.

## **Q5. Why does a child component render when its parent state changes?**

Because, by default, React renders the parent's subtree as part of the update. A child can avoid some parent-driven renders using `React.memo` when its props remain equal.

## **Q6. Does React.memo prevent state updates inside a child?**

No. A component's own state updates can still cause it to render.

## **Q7. Does React.memo prevent context updates?**

No. A change in a context consumed by the component can still cause it to render.

## **Q8. What is the purpose of the alternate property in Fiber?**

It connects a Fiber to its corresponding node in the other tree, supporting current and work-in-progress tree management.

## **Q9. Why are keys important in reconciliation?**

Keys help React identify which list items correspond to one another across renders, preserving the correct identity when items are inserted, deleted, or reordered.

## **Q10. What is the difference between useMemo and React.memo?**

`useMemo` caches a computed value. `React.memo` can skip rendering a component when its props are unchanged.

## **Q11. Does useCallback stop the child from rendering?**

Not by itself. It preserves a function reference. It helps a memoized child skip rendering if the other relevant props are also unchanged.

## **Q12. What happens if a component returns the same JSX as its previous render?**

React can determine that no host DOM changes are needed. However, the component function may still have executed.

