# **13. Final mental model**

Remember these four concepts as one connected process:

## **1. Rendering lifecycle**

When and how React processes a component update.

## **2. Reconciliation**

How React determines what changed between the previous and next UI trees.

## **3. Fiber architecture**

How React represents, schedules, and prioritizes rendering work.

## **4. Memoization**

How React can avoid some unnecessary calculations and component rendering.

**The most important senior-level distinction:**

- Rendering is not the same as DOM updating.
- Reconciliation is not the same as rendering.
- Fiber is the architecture that manages rendering work.
- Memoization is an optimization that can reduce some rendering work.
- React does not guarantee that a component renders only once or that a memoized value is retained forever.

